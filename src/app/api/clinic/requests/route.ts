// Only the clinic's own computer uses this, with its secret token.
// GET  -> requests waiting to be collected
// POST {"done": ["<id>", ...]} -> those are saved at the clinic; delete them here
import { clinicAuthorized, pendingRequests, removeRequests, bookingOpen } from "@/lib/bookingStore";

export const dynamic = "force-dynamic";

const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };

function refuse() {
  return Response.json({ error: "Not allowed" }, { status: 401, headers });
}

export async function GET(request: Request) {
  if (!clinicAuthorized(request)) return refuse();
  if (!bookingOpen()) return Response.json({ requests: [] }, { headers });
  return Response.json({ requests: await pendingRequests() }, { headers });
}

export async function POST(request: Request) {
  if (!clinicAuthorized(request)) return refuse();
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Send JSON" }, { status: 400, headers });
  }
  const done = (body as { done?: unknown })?.done;
  if (!Array.isArray(done)) return Response.json({ error: "Send {done: [ids]}" }, { status: 400, headers });
  return Response.json({ removed: await removeRequests(done as string[]) }, { headers });
}
