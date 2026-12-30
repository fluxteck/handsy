/**
 * Liveness probe for the container healthcheck and the VPS deploy script.
 *
 * Touches nothing outside this process (no commerce API call), so a deploy is
 * judged on whether this build boots and serves: an API outage must not roll
 * back a good storefront release.
 */
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ status: "ok", service: "handsy-storefront" });
}
