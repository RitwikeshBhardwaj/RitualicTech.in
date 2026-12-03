# RitualicTech Workflow Hero Implementation Plan

> **For agentic workers:** Execute inline in the current checkout. Do not commit or push.

**Goal:** Replace the hero illustration with a concise, responsive five-second workflow animation and apply the user's premium visual principles throughout the landing page.

**Architecture:** Keep the static site and embed an accessible SVG workflow in the existing hero. CSS and SVG SMIL animate data packets, hub processing, and destination badges; reduced-motion users see the same completed diagram without movement.

**Tech Stack:** HTML, CSS, SVG, existing JavaScript; no animation package.

**Spec:** `docs/superpowers/specs/2026-12-03-ritualictech-workflow-hero-design.md`

## Global Constraints

- Keep the user-selected navy and teal brand palette.
- Hero headline: “Ritualize the way work gets done.”
- The map is illustrative and must not be labeled as a live workflow.
- Support reduced motion and mobile layouts.
- Keep copy simple and concise; preserve the current consultation form and Vercel endpoint.
- Never commit or push.

## Review Focus

- Calendar input reaches HR/Admin while inbound lead branches to Sales and Executive Brief.
- All node labels and status badges remain legible at narrow widths.
- Reduced-motion preference removes packet travel and pulsing while retaining the workflow map.
- SVG decorative animation does not interfere with keyboard navigation or accessible description.
- Changed typography and texture remain restrained and preserve text contrast.

---

### Task 1: Refresh the hero and brand presentation

**Files:** Modify `index.html`.

- Replace the current generic hero headline with the approved brand line and one-sentence explanation.
- Replace the CSS-grid demo with an inline SVG containing two inputs, one AI Ops Manager, and three destination agents.
- Use explicit SVG paths for lead → hub → Sales and Executive Brief, and calendar → hub → HR/Admin.
- Animate the inbound packet, central pulse, parallel branch packets, calendar packet, and outcome badges on a five-second loop.
- Add responsive SVG sizing, subtle grain/glass depth, type pairing, repeated circuit accents, and measured text opacity.
- Add an accessible title/description and a reduced-motion static state.

**Check:** Inspect the markup for the required nodes, paths, labels, heading, reduced-motion rule, and preservation of existing page sections and form.

### Task 2: Align supporting copy and notes

**Files:** Modify `README.md` if implementation details changed.

- Document that the workflow illustration is representative and describe the SVG/reduced-motion behavior.

**Check:** Confirm documentation describes the delivered assets and does not imply live workflow status.
