# SmartFix

## 📎 Project Name

SmartFix — Home Maintenance & Technician Booking Platform

## 📌 Project Overview

SmartFix is a full-stack web platform that connects customers with home-service providers. Customers describe a problem (with photos), browse and book technicians, engineers or companies, and track the job to completion. Providers manage their work, build teams (companies employ engineers, engineers lead technicians), and showcase portfolios. An admin dashboard manages users, categories and all bookings. The app is fully bilingual (English / العربية with RTL) and supports light and dark themes.

## 👥 Team Members

- Anas Mohamed Gamal
- Sandy
- Mariam Wael
- Kareem
- Ahmed Mohamed

## 🎓 Instructor

Hesham Mohamed

## ⚒️ Technologies Used

- Frontend: React 18, TypeScript, Vite, Bootstrap 5, React Router
- Backend: Node.js, Express, TypeScript
- Database: MongoDB (Mongoose)
- Auth & validation: JWT, bcrypt, Zod
- Testing & DevOps: Vitest, Docker, GitHub Actions (CI)
- Hosting: Render + MongoDB Atlas

## 🎯 Project Objectives

- Let customers request home services with photo attachments and book the right provider
- Give technicians, engineers and companies a structured workflow: accept/reject, status flow (accepted → in progress → completed), work history
- Support real-world collaboration: companies employ engineers, engineers lead technician teams, with applications and hiring offers through an inbox
- Provide an admin dashboard for stats, user management and category management
- Deliver a bilingual (EN/AR, RTL), accessible UI with light and dark themes

## 📦 Project Scope

- Five account roles: customer, technician, engineer, company, admin
- Service requests with up to 3 photos, emergency requests sorted first, double-booking prevention
- Provider discovery with filters and portfolios; ratings and reviews
- Team/collaboration system: applications, offers, inbox, affiliation badges
- Admin dashboard: stats, activate/deactivate users, category CRUD, all bookings
- Full i18n (English/Arabic with RTL) and theme support
- Out of scope (roadmap): real-time chat, notifications, cost estimates, availability slots

## 📅 Project Plan (5 Weeks)

- Week 1: Requirements, UI design, project setup, database models, authentication (JWT + roles)
- Week 2: Customer flow — categories, provider browsing, service requests with photos, bookings
- Week 3: Provider flow — technician/engineer/company dashboards, job status flow, reviews, portfolios
- Week 4: Teams & collaboration — applications, hiring offers, inbox, affiliations; admin dashboard
- Week 5: Bilingual UI + themes, testing, Docker, CI, deployment, documentation and final presentation

## 🔗 Project Link

- GitHub: https://github.com/kareem6002/SmartFix
- Live demo: https://smartfix-2-9qng.onrender.com

---

## Run with Docker

```
node setup.mjs   # first run only: creates .env with generated secrets
docker compose up --build
```

App: http://localhost:5173 · API: http://localhost:4000/api

## Run locally

```
cd server && npm i && npm run dev   # needs MongoDB on :27017
cd client && npm i && npm run dev
npm test                            # in server/ and client/
```

## What's included

| Area     | Implemented                                                                                 |
| -------- | ------------------------------------------------------------------------------------------- |
| Auth     | Register/login, bcrypt, JWT, role guards (customer/technician/engineer/company/admin)       |
| Customer | Browse categories & providers, filter, request + booking, cancel, track status, rate/review |
| Provider | Profile at signup, accept/reject, status flow, work history, portfolios                     |
| Admin    | Stats, activate/deactivate users, category CRUD, all bookings                               |
| Extras   | Photo attachments, emergency requests first, double-booking prevention, Zod validation, CI  |

## API (summary)

`POST /auth/register|login` · `GET/PUT /me` · `GET /categories` (admin: POST/PUT/DELETE) · `GET /technicians?category=` · `POST /requests` · `GET /requests` · `GET /requests/:id/photos` · `PATCH /requests/:id/status` · `POST /reviews` · `GET /admin/stats|users|requests` · `PATCH /admin/users/:id/active`

## Languages

- English / العربية switch in the top bar; the choice is remembered, the page flips to RTL for Arabic.
- All text lives in `client/src/i18n/en.ts` and `ar.ts` (Arabic is type-checked against English).

## Roles, engineers and companies

A company employs engineers, and an engineer leads technicians. Everyone works alone by default. Invitations, applications and offers arrive in the Inbox; accepting replaces the previous employer. Customers see affiliation badges on provider cards.
