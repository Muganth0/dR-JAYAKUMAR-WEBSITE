// Visit requests sent from the website's "Book a Visit" page.
//
// The website only holds a request until the clinic's own computer collects it.
// The clinic computer calls /api/clinic/requests (with a secret token), saves the
// requests in the clinic system, then confirms them, and they are deleted here.
// Anything not collected is deleted after 14 days.
//
// Needs DATABASE_URL (a Postgres database, e.g. Neon from the Vercel Marketplace).
// Without it the booking page explains that online requests are not open yet.
import { createHash, timingSafeEqual } from "node:crypto";
import { Pool } from "pg";

export type Session = "M" | "E";
export type DoctorChoice = "any" | "senior" | "junior";
export type VisitType = "new" | "returning";

export interface BookingRequest {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  preferred_date: string;
  session: Session;
  doctor: DoctorChoice;
  visit_type: VisitType;
  note: string | null;
  language: "en" | "ta";
}

const KEEP_DAYS = 14;

let pool: Pool | null = null;
let ready: Promise<void> | null = null;

function databaseUrl() {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
}

export function bookingOpen() {
  return Boolean(databaseUrl());
}

async function db(): Promise<Pool> {
  if (!pool) {
    const url = databaseUrl();
    if (!url) throw new Error("DATABASE_URL is not set");
    const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
    pool = new Pool({ connectionString: url, max: 3, ssl: local ? undefined : { rejectUnauthorized: true } });
  }
  if (!ready) {
    ready = pool
      .query(
        `CREATE TABLE IF NOT EXISTS booking_requests (
           id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
           created_at     timestamptz NOT NULL DEFAULT now(),
           name           text NOT NULL,
           phone          text NOT NULL,
           preferred_date date NOT NULL,
           session        text NOT NULL CHECK (session IN ('M','E')),
           doctor         text NOT NULL CHECK (doctor IN ('any','senior','junior')),
           visit_type     text NOT NULL CHECK (visit_type IN ('new','returning')),
           note           text,
           language       text NOT NULL DEFAULT 'en',
           sender         text NOT NULL
         );
         CREATE INDEX IF NOT EXISTS booking_requests_created_idx ON booking_requests (created_at);`,
      )
      .then(() => undefined)
      .catch((e) => {
        ready = null;
        throw e;
      });
  }
  await ready;
  return pool;
}

/** A one-way fingerprint of the sender's network address, for spam limits only. */
export function senderHash(ip: string) {
  const salt = process.env.CLINIC_SYNC_TOKEN || "maadurai";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

/** Saves a request. Returns false when the same phone or sender has sent too many. */
export async function saveRequest(
  r: Omit<BookingRequest, "id" | "created_at">,
  sender: string,
): Promise<"saved" | "too_many"> {
  const c = await db();
  const recent = await c.query<{ by_phone: string; by_sender: string }>(
    `SELECT count(*) FILTER (WHERE phone = $1 AND created_at > now() - interval '1 day') AS by_phone,
            count(*) FILTER (WHERE sender = $2 AND created_at > now() - interval '1 hour') AS by_sender
       FROM booking_requests`,
    [r.phone, sender],
  );
  if (Number(recent.rows[0].by_phone) >= 3 || Number(recent.rows[0].by_sender) >= 5) return "too_many";
  await c.query(
    `INSERT INTO booking_requests (name, phone, preferred_date, session, doctor, visit_type, note, language, sender)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
    [r.name, r.phone, r.preferred_date, r.session, r.doctor, r.visit_type, r.note, r.language, sender],
  );
  return "saved";
}

/** For the clinic computer: requests waiting to be collected, oldest first. */
export async function pendingRequests(limit = 100): Promise<BookingRequest[]> {
  const c = await db();
  await c.query(`DELETE FROM booking_requests WHERE created_at < now() - make_interval(days => $1)`, [KEEP_DAYS]);
  return (
    await c.query<BookingRequest>(
      `SELECT id, created_at, name, phone, to_char(preferred_date, 'YYYY-MM-DD') AS preferred_date,
              session, doctor, visit_type, note, language
         FROM booking_requests ORDER BY created_at LIMIT $1`,
      [limit],
    )
  ).rows;
}

/** For the clinic computer: these requests are saved at the clinic, so delete them here. */
export async function removeRequests(ids: string[]): Promise<number> {
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const valid = ids.filter((id) => typeof id === "string" && uuid.test(id)).slice(0, 500);
  if (!valid.length) return 0;
  const c = await db();
  return (await c.query("DELETE FROM booking_requests WHERE id = ANY($1::uuid[])", [valid])).rowCount ?? 0;
}

/** True only for the clinic computer's secret token. */
export function clinicAuthorized(request: Request) {
  const expected = process.env.CLINIC_SYNC_TOKEN || "";
  if (expected.length < 32) return false;
  const given = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
