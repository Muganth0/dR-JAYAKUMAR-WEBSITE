"use server";

import { headers } from "next/headers";
import { bookingOpen, saveRequest, senderHash, type DoctorChoice, type Session, type VisitType } from "@/lib/bookingStore";
import { requestableDates } from "./dates";

export type RequestState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "sent"; name: string; date: string; session: Session };

const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

export async function sendVisitRequest(_prev: RequestState, f: FormData): Promise<RequestState> {
  if (!bookingOpen()) return { status: "error", message: "Online requests are not open yet. Please call the clinic." };

  // Hidden field that people never see; automated spam fills it in.
  if (text(f, "website")) return { status: "sent", name: "", date: "", session: "M" };

  const name = text(f, "name").replace(/\s+/g, " ");
  if (name.length < 2 || name.length > 60 || /[<>{}]/.test(name)) {
    return { status: "error", message: "Please enter the patient's name (2 to 60 letters)." };
  }

  let phone = text(f, "phone").replace(/[\s\-()]/g, "");
  phone = phone.replace(/^(\+91|0091|91(?=\d{10}$)|0(?=\d{10}$))/, "");
  if (!/^[6-9]\d{9}$/.test(phone)) {
    return { status: "error", message: "Please enter a 10-digit Indian mobile number." };
  }

  const date = text(f, "date");
  if (!requestableDates().includes(date)) {
    return { status: "error", message: "Please choose a date from the list (no Sundays)." };
  }

  const session = text(f, "session") as Session;
  if (session !== "M" && session !== "E") return { status: "error", message: "Please choose morning or evening." };

  const doctor = (text(f, "doctor") || "any") as DoctorChoice;
  if (!["any", "senior", "junior"].includes(doctor)) return { status: "error", message: "Please choose a doctor." };

  const visitType = text(f, "visit_type") as VisitType;
  if (visitType !== "new" && visitType !== "returning") {
    return { status: "error", message: "Please say if this is the first visit." };
  }

  const note = text(f, "note").replace(/\s+/g, " ").slice(0, 200) || null;

  if (f.get("agree") !== "on") {
    return { status: "error", message: "Please tick the box so the clinic may call you on this number." };
  }

  const language = text(f, "language") === "ta" ? "ta" : "en";
  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";

  try {
    const saved = await saveRequest(
      { name, phone, preferred_date: date, session, doctor, visit_type: visitType, note, language },
      senderHash(ip),
    );
    if (saved === "too_many") {
      return { status: "error", message: "We already have your requests. The clinic will call you. For anything urgent, please call." };
    }
  } catch (e) {
    console.error("visit request not saved", e instanceof Error ? e.message : e);
    return { status: "error", message: "Sorry, the request could not be sent. Please call the clinic." };
  }
  return { status: "sent", name, date, session };
}
