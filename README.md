# N.O.I.S.E. 2026

**Night of Innovation in Silicon & Electronics** — a 24-hour overnight hardware hackathon organised by **Mixed Signals MEC**, Govt. Model Engineering College, Kochi.

> *May the silicon be with you.*

This repository holds the official event website. It is a single static page with no framework and no build step.

## Status

The event website is live in content structure, but several event details are still pending. All pending items are marked on the page as tentative or "to be announced". They will be replaced as soon as the organisers confirm them.

| Item | Status |
| --- | --- |
| Event dates | 6–7 March 2026 · tentative |
| Registrations | Opening soon |
| Eligibility | To be announced |
| Venue | On-site + online · venue to be confirmed |
| Event heads and contacts | To be announced |
| Social handles | [Instagram](https://www.instagram.com/mixedsignalsmec) · [LinkedIn](https://www.linkedin.com/company/mixed-signals-mec/) · [Website](https://mixedsignals.mec.ac.in/) |
| Sponsors and partners | To be announced |

## Tracks

Teams pick one track at registration.

| Track | Focus | Team limit | Prize pool |
| --- | --- | --- | --- |
| **01 · Embedded Systems** (green blade) | Complete sensor-driven prototypes: microcontrollers, sensors, actuators and firmware. | Up to 20 teams | ₹25,000 |
| **02 · FPGA / VLSI** (blue blade) | Digital hardware architectures and accelerators in Verilog / SystemVerilog, deployed on an FPGA board. Focus on edge AI and real-time signal processing. | Up to 15 teams | ₹20,000 |

Each track has its own prize pool.

- **Embedded Systems** expects a working hardware prototype with functional input, processing and output. Software-only projects are not sufficient.
- **FPGA / VLSI** requires the core computation in Verilog / SystemVerilog RTL. A Python model on the FPGA's embedded processor alone does not qualify.

## Event format

Teams of **2–4 members**, with one team lead as point of contact.

1. **Round 1 — Online screening.** Submit a short PDF abstract of about 300 words with track-specific details: title, track, team, problem, solution, what is distinctive, expected outcome and demo plan. Judged on relevance, feasibility, originality and readiness.
2. **Round 2 — On-site buildathon.** Shortlisted teams receive the final challenge, build and test for 24 hours, then present a live demo to the judging panel.

### Proposed 24-hour schedule

| Time | Activity |
| --- | --- |
| Hr 0–1 | Check-in, briefing, safety |
| Hr 1–2 | Planning and allocation |
| Hr 2–10 | Development Sprint 1 |
| Hr 10–11 | Mentor checkpoint |
| Hr 11–12 | Meal break and rest |
| Hr 12–19 | Sprint 2: integration and testing |
| Hr 19–21 | Validation and submission |
| Hr 21–23 | Demos and judging |
| Hr 23–24 | Results and awards |

This timetable is proposed. The final schedule will be announced.

### Key dates

| Milestone | Date |
| --- | --- |
| Registrations open | To be announced |
| Registrations close | To be announced |
| Shortlist announced | To be announced |
| Buildathon | 6–7 March 2026 · tentative |

## Rules

- Teams of 2–4 members; one track per team, chosen at registration.
- One team lead is the point of contact. Every member contributes and attends checkpoints.
- Build only within the competition period. No pre-built projects. Acknowledge third-party code.
- No external help unless authorised.
- No mains-voltage circuits, open flames or hazardous chemicals. Insulate wiring and care for shared equipment.
- Bring your own boards, sensors, modules and tools — no prior permission needed.
- The organisers lend boards and components from the published inventory first-come, first-served through the hardware request form.
- You keep ownership of your ideas and designs.

## Prizes and perks

Every selected team gets hardware access, mentor reviews, a live demo, and a showcase by Mixed Signals MEC — in addition to the track prize pools.

## Website

### Files

```text
index.html            Single page markup
assets/style.css      Theme, layout, animation and responsive rules
assets/script.js      Page interactions (vanilla JavaScript)
assets/og-image.png   Social share preview card (1200×630)
```

### Features

- Cinematic opening crawl that can be skipped (shown once per session)
- Hybrid theme: gold opening crawl that carries into the hero, over a black and white layout with magenta as the accent; green and blue mark the two tracks, red marks duel hazards
- Animated starfield background, scroll progress bar and nav scrollspy
- Interactive holocron cube and lightsaber track selector
- Countdown to the event with digit-tick motion
- Honest "registrations open soon" state with a sticky mobile details bar
- Open Graph and Twitter share preview card
- "Blaster duel" canvas mini-game in a collapsed panel (pointer, touch and arrow keys; best score saved in the browser)
- Scroll-reactive 24-hour timeline and expandable FAQ
- Short lightsaber and duel sounds generated in the browser (no audio files)
- Responsive layout, keyboard support and reduced-motion support

### Run locally

No installation or build is needed. Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8080 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8080/index.html>.

### Deploy

The site is fully static. Publish the repository root with GitHub Pages or any static host — no build command is required.

### Browser support

Current versions of Chrome, Edge, Firefox and Safari, on desktop and mobile. The page uses only standard HTML, CSS and JavaScript, and loads the Pathway Gothic One, Barlow and Share Tech Mono fonts from Google Fonts.

## Contributing

This site is maintained by Mixed Signals MEC. To report a problem or suggest a change, open an issue or contact the event team. Please do not add event details (dates, links, names, sponsors) unless the organisers have confirmed them.

## Contact

- **Organiser:** Mixed Signals MEC, Govt. Model Engineering College, Kochi
- **Event heads:** to be announced
- **Social handles:** [Instagram](https://www.instagram.com/mixedsignalsmec) · [LinkedIn](https://www.linkedin.com/company/mixed-signals-mec/)
- **Website:** <https://mixedsignals.mec.ac.in/>

## Disclaimer

N.O.I.S.E. is a fan-themed hackathon. It is not affiliated with or endorsed by any film studio.
