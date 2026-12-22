# Roadmap

Work is split into nano phases. Each one delivers a single visible or testable result and can be reviewed on its own.

A phase is done when its result works, its tests pass, type checking passes, and the site still runs. Finish phases in order unless this file is changed first.

## A. Running site

- [x] **1. Tooling:** update the Node, TypeScript, and package setup; type checking passes.
- [x] **2. Hello, clinic:** Hono serves a home page.
- [x] **3. First test:** Vitest checks that the home page responds.
- [x] **4. Layout:** a shared header, navigation, and footer.
- [ ] **5. Base styles:** colors, type, and spacing in one stylesheet, responsive from the start.
- [ ] **6. Error pages:** friendly 404 and 500 pages.

## B. Agents and ailments

- [ ] **7. Database:** connect to SQLite and run migrations.
- [ ] **8. Agent list:** an agents table, sample data, and a list page.
- [ ] **9. Agent detail:** a page for one agent.
- [ ] **10. Ailment list:** an ailments table, sample data, and a list page.
- [ ] **11. Ailment detail:** a page for one ailment.
- [ ] **12. Agent ailments:** link agents to ailments and show them on the agent page.

## C. Therapies

- [ ] **13. Therapy list:** a therapies table, sample data, and a list page.
- [ ] **14. Therapy detail:** a page for one therapy.
- [ ] **15. Recommended therapies:** link therapies to ailments and show them on the ailment page.

## D. Booking

- [ ] **16. Appointment data:** an appointments table and a tested function to create one.
- [ ] **17. Booking form:** choose an agent, therapy, and time; save and show a confirmation.
- [ ] **18. Booking rules:** reject past times and double bookings with clear messages.
- [ ] **19. Agent appointments:** show appointments on the agent page.
- [ ] **20. Cancel:** cancel an appointment.
- [ ] **21. Demo reset:** one command restores the local database to its original sample data; it refuses to run in production.

*Milestone: all of Susan's core features work, using sample data and no login. Do not deploy publicly yet.*

## E. Login and accounts

- [ ] **22. Accounts:** choose the authentication method; add accounts with agent and staff roles.
- [ ] **23. Log in and out:** secure sessions and form protection against cross-site requests.
- [ ] **24. Permissions:** agents can book, view, and cancel only their own appointments.

## F. Staff dashboard

- [ ] **25. Appointment dashboard:** a staff-only list of upcoming appointments.
- [ ] **26. Manage appointments:** staff can cancel or complete an appointment.
- [ ] **27. Manage the catalog:** staff can add and edit ailments and therapies.

## G. Agent-facing API

- [ ] **28. Read API:** JSON endpoints for ailments and therapies.
- [ ] **29. API tokens:** agents can create and revoke a token.
- [ ] **30. Booking API:** book, list, and cancel appointments under the same rules as the site.

## H. Launch

- [ ] **31. Hosting:** choose a host, deploy, and set up database backups.
- [ ] **32. Visual polish:** home page artwork and copy, reviewed with Steve.
- [ ] **33. Final checks:** accessibility, current browsers, and small screens.
