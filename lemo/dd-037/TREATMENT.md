# Debug Diaries #037 — "Wrong Label" · Treatment

**Incident:** Reddit Pi-Day outage, 14 Mar 2023 (314 min). Kubernetes 1.23 → 1.24 upgrade of the Legacy cluster; Calico
route reflectors were selected by the node label `node-role.kubernetes.io/master`, which 1.24 removed (now
`control-plane`); calico-node across the cluster dropped routes. Wrong suspects: DNS, admission webhooks; no supported
Kubernetes downgrade; >2 h of fix-forward, then control-plane restore from backup; traffic ramped 1→100 %.
Twist: the route-reflector config was undocumented, not in version control, its authors had left.
Source: r/RedditEng "You Broke Reddit: The Pi-Day Outage" (Jayme Howard, 21 Mar 2023).

**Style:** Transit Map (transit-map). Story shape = a request travelling routes between machines + a config/label flaw.
- Machines = stations (node-1…node-6), the control plane = the major interchange capsule that *falls* when the route
  reflectors arrive; the "traffic police" route tables = thin teal lines from the capsule to every node.
- Your click = one orange line drawn by a pen tip: YOU → reddit.com → node-2 → node-6 (follow one thing).
- Break: capsule rim turns accent red, teal lines drain back into the capsule, the click line stops with a red ring.
- Wrong guesses = printed callouts with a red strike (DNS?, WEBHOOKS?, DOWNGRADE?).
- Clue/root cause = a printed label block under the capsule: selector `…/master` vs node label `…/control-plane`,
  "matched: 0 nodes".
- Fix = green pen tips redraw the routes and the click line; the counter's drums land 1·5·10·20·35·55·80·100 %.
- Counter (enamel plate, top-left): DATE, DOWN MIN, FIX-FWD HRS, TRAFFIC % — sourced values only.
- Channel identity: top tag "DEBUG DIARIES · #037", 5-stop progress line (IMPACT · INVESTIGATE · CLUE · ROOT CAUSE ·
  FIX) drawn as a metro line with a pen tip, English subtitles on a paper block, end card printed on the sheet.
- Palette: paper #F2EEE5, ink #1B1C1E, grey #4A4740, accent/failure #E3002B, fix green #00985F, click orange #F08A00,
  route teal #00A3A6, node lines navy #24346E.
- Sound: marimba/glock ostinato that gains a voice per line, two-note station chime motif, felt-tip glide under tips,
  pop per stop, whistle + low hit for the falling capsule, ratchet on the counter, near-silence before the verdict.

**Deviation (time budget):** the camera is a top-view 2D camera (pan/zoom, the sheet edge on a dark table in wide
shots); the tilted perspective / depth-of-field plane pass of the reference engine is not used.
Network, node names and the YAML block are illustrative; the label names are quoted from the post-mortem.
