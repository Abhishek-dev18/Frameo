# Access Granted 21 — TOTP: how authenticator apps generate codes offline (treatment)
Level 03 — MFA and Passwordless · 21/148 · script: content/debug-diaries/iam-21/script.txt
Status: script only. Voice blocked on 2026-12-03 (Sarvam: "No credits available", HTTP 402), so no reel was rendered.
Next run: generate p1–p6.mp3 from the script, then build in Lemo isometric + neon look (lemo/iam-kit/PALETTE.md).

## Shots (one lobby, laid along one X−Y line)
1. Answer + hook: Priya stands at the turnstile, phone in hand, a "NO SIGNAL" orange tag over it; the gate still lights green. Floor: "Works *offline*".
2. Setup: a small kiosk with a QR panel on the wall; a key shape slides from the QR into two places at once (Priya's phone, the server box behind the guard desk). Floor: "One shared *secret*".
3. Analogy: the guard and Priya each hold the same orange card; a big wall clock (green ring, sweep hand) ticks; both write the same word. Floor: "Same card, same *clock*".
4. Tech: secret + time drop into an HMAC "mixer" box → six-dot code tile on the phone and on the server; tiles match, the gate goes green. Floor: "Secret + time = *code*".
5. Caveat: the wall clock nudges a little, the gate still opens (small window); then a fake door (orange, glitching sign) next to the real one, Priya's code drifts to it. Floor: "Still *phishable*".
6. Quiz card: A / B options in dark UI boxes; follow line. Floor: "Clearance *check*".

## Facts and sources
- TOTP = HOTP (HMAC-based) with the counter replaced by the time step, default 30 s; client and server share a secret and a clock, so no network is needed: RFC 6238 https://www.rfc-editor.org/rfc/rfc6238 , RFC 4226 https://www.rfc-editor.org/rfc/rfc4226
- Servers allow a small validation window for clock drift / network delay (RFC 6238 §5.2).
- OTPs are not phishing-resistant (a code typed into a fake page can be relayed in real time): NIST SP 800-63B https://pages.nist.gov/800-63-4/sp800-63b.html
- Quiz for reel 22: answer A, हाँ (real-time relay within the time window).
