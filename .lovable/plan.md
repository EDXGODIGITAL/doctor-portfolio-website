## Goal
Recreate the Dr. Rajat Gupta cardiology landing page (from the provided HTML) inside this Vite + TanStack Start project, faithful to the screenshot and reference HTML.

## Approach
Single-page site rendered at `/` (`src/routes/index.tsx`). All sections from the reference HTML in order:

1. Top nav (logo "Dr. Rajat Gupta", links: About, Services, Experience, Patients, Contact, "Message Doctor" CTA)
2. Hero — "Advanced Heart Care Driven By Precision, Expertise & Compassion" with doctor portrait, trust badges, Start Consultation / E-Files CTAs
3. About strip — "Interventional Cardiologist Committed to Your Heart Health" with clinic image + Read More
4. Specialization & Expertise — 4 cards (Percutaneous Mitral Valve Implantation, Abdominal Aortic Aneurysm (AAA), Coronary Angiography Angioplasty & Stenting, Robotic Mitral Valvuloplasty (RMV))
5. "We Make Treatments Easy!" — Meet Dr. Rajat Gupta block with portrait + bio + CTAs
6. Book an Appointment & Prioritize Your Heart Health! banner with clinic image
7. Media & Press gallery (2 images)
8. State-of-the-Art Diagnostics — 3 feature cards
9. Request a Consultation form (name, phone, procedure select, message, Schedule + WhatsApp buttons)
10. Footer (contact strip, columns: Health Hub / Quick Links / Practice / Business Hours, socials)

## Technical Details
- Replace placeholder `src/routes/index.tsx` with the new landing page; keep `__root.tsx` shell.
- Update `<head>` in route via `head: () => ({ meta: [...] })` with title "Dr. Rajat Gupta | Clinical Excellence in Cardiology" and description.
- Map the reference HTML's custom palette into `src/styles.css` design tokens (oklch):
  - `--primary` → crimson `#a3001f`
  - `--primary-foreground` → white
  - keep neutral surfaces close to `#f8f9fa` / `#191c1d`
  - add `--accent` for the soft pink section background (`#f5e1e1`-ish)
- Load Google Fonts (Playfair Display for display/headlines, Source Sans 3 / Inter for body, Material Symbols Outlined for icons) via `<link>` tags in `__root.tsx` `head().links`.
- Build with semantic Tailwind classes using existing shadcn primitives (`Button`, `Card`, `Input`, `Select`, `Textarea`, `Label`) styled via design tokens — no hardcoded hex in JSX.
- Hotlink the images directly from the reference HTML (no local copies, no image generation).
- Componentize sections inside `src/components/landing/` (Navbar, Hero, AboutStrip, Specializations, MeetDoctor, BookingBanner, MediaPress, Diagnostics, ConsultationForm, Footer) for readability.
- Consultation form is presentational only (no backend) — `onSubmit` shows a `sonner` toast and resets. WhatsApp button is a styled link.
- Mobile responsive via Tailwind breakpoints, mirroring the reference layout.
- No new dependencies needed (shadcn components, sonner, lucide-react already present).
- Vercel-ready: the existing Vite + TanStack Start setup builds to a deployable output; no extra config required.

## Out of Scope
- Backend (Lovable Cloud), auth, real form submission, CMS, multi-page routes.
