// Do not read, log, or acknowledge submissions without durable storage.
export function POST() {
  return Response.json(
    { error: 'Signup is closed.' },
    { status: 503, headers: { 'Cache-Control': 'no-store' } },
  )
}
