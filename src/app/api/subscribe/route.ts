// Adds a newsletter subscriber through Buttondown's API, so the signup form can show the real
// result on the page. Buttondown still emails a confirmation link (double opt-in).
// Needs BUTTONDOWN_API_KEY in Vercel's environment variables; without it the form falls back
// to posting straight to Buttondown.

const MESSAGES: Record<string, string> = {
  email_invalid: "That email address doesn't look right. Please check it and try again.",
  email_empty: "Please enter your email address.",
  email_already_exists: "This address is already on the list. If you haven't confirmed yet, look for the first email.",
  subscriber_already_exists:
    "This address is already on the list. If you haven't confirmed yet, look for the first email.",
  subscriber_suppressed: "This address unsubscribed earlier, so it has to be added again on Buttondown.",
  rate_limited: "Too many tries in a row. Please wait a minute and try again.",
  ip_address_spammy: "Buttondown's spam filter stopped this signup. Please use the link to subscribe on Buttondown.",
  email_blocked: "Buttondown's spam filter stopped this signup. Please use the link to subscribe on Buttondown.",
  subscriber_blocked: "Buttondown's spam filter stopped this signup. Please use the link to subscribe on Buttondown.",
};
const FALLBACK = "Something went wrong. Please try again in a minute.";

export async function POST(request: Request) {
  const apiKey = process.env.BUTTONDOWN_API_KEY;
  if (!apiKey) return Response.json({ code: "not_configured" }, { status: 503 });

  let email = "";
  try {
    email = String((await request.json()).email ?? "").trim();
  } catch {}
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ code: "email_invalid", message: MESSAGES.email_invalid }, { status: 400 });
  }

  // Buttondown's firewall judges the visitor's IP, not this server's
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const res = await fetch("https://api.buttondown.com/v1/subscribers", {
    method: "POST",
    headers: { Authorization: `Token ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      email_address: email,
      ...(ip ? { ip_address: ip } : {}),
      ...(request.headers.get("referer") ? { referrer_url: request.headers.get("referer") } : {}),
    }),
  });

  if (res.ok) return Response.json({ ok: true });

  const error = await res.json().catch(() => ({}));
  const code = typeof error.code === "string" ? error.code : `http_${res.status}`;
  if (!MESSAGES[code]) console.error("Buttondown signup failed", res.status, JSON.stringify(error));
  // The code is shown with the general message, so a new kind of failure can be looked up
  return Response.json(
    { code, message: MESSAGES[code] ?? `${FALLBACK} (Buttondown: ${code})` },
    { status: res.status >= 500 ? 502 : 400 },
  );
}
