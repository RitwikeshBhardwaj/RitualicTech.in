# RitualicTech workflow hero design

**Intent:** Make the hero explain RitualicTech's consulting promise in one glance: work enters, an AI operations hub routes it, and teams receive clear next steps. Keep the page premium, concise, and easy to scan.

**Approved direction:** The living workflow map (A), with a looping five-second SVG animation. An inbound lead travels to the AI Ops Manager and branches to Sales and Executive Brief. A separate calendar request routes through the hub to HR/Admin. Status badges communicate Quote ready, CRM updated, and Founder brief sent.

**Brand line:** Use “Ritualize the way work gets done.” as the hero headline. Keep supporting copy to one short sentence and one clear consultation action.

**Approaches considered:** Inline SVG with CSS/SMIL motion is compact, crisp, accessible, and suitable for this static Vercel site. Canvas would make labels and responsive/accessibility behavior harder to maintain. A large video would be less flexible and harder to adapt for reduced motion. Use inline SVG.

**Visual principles:** Distinct display and supporting typefaces; teal circuit paths and rounded node geometry recur across sections; layered navy glass and faint grain add depth; primary copy stays bright while supporting copy uses restrained opacity. Keep the animated map as the sole visual centerpiece and avoid adding more marketing copy.

**Constraints:** Vanilla HTML/CSS/JS on Vercel; no new animation dependency. The diagram is illustrative, not a claim that a live workflow is running. Respect reduced-motion preferences and keep the complete static diagram readable on small screens.
