# RMH Hospital Nellore — PRD

## Original Problem Statement
Create a website for RMH Hospital, Nellore.

## User Choices
- Informational site + online appointment booking
- Features: Departments & Services, Doctors listing, Patient testimonials, Contact form + map + emergency number
- Design: Modern & warm (earthy greens, sand, terracotta). No logo/brand provided — placeholders used.
- Appointment requests stored only (no email confirmation).

## Architecture
- Frontend: React (single page, section anchors), Tailwind, framer-motion, shadcn Dialog, sonner toasts. Design system in tailwind.config.js (brand/terracotta/sand). Fonts: Outfit + DM Sans.
- Backend: FastAPI + MongoDB (motor). Routes under /api. Models use BaseDocument/PyObjectId pattern.
- Data: departments/doctors/testimonials static in frontend/src/data.js.

## User Personas
- Patients/families in Nellore seeking appointments, department & doctor info, emergency contact.

## Core Requirements (static)
- Browse departments, doctors, testimonials, about, contact.
- Book appointment (stored in DB, returns reference ID).
- Send contact message (stored in DB).
- Prominent 24/7 emergency number.

## Implemented (2026-07-07)
- Full responsive landing page: navbar + emergency banner, hero with stats, about, departments bento grid, doctors grid, testimonials, contact (info cards + map iframe + form), footer.
- Appointment dialog reachable from navbar/hero/department/doctor/footer CTAs; validation + success screen with ref ID.
- Backend: POST/GET /api/appointments, POST /api/contact. Verified 100% by testing agent.

## Backlog
- P1: Admin dashboard to view/manage appointment & contact submissions.
- P1: Email/SMS confirmation on booking (Resend/Twilio).
- P2: Individual doctor profile pages, health packages, blog/news, multilingual (Telugu).

## Next Tasks
- Gather real content (doctors, departments, address, logo) and replace placeholders.
- Add admin dashboard if hospital wants to manage requests.
