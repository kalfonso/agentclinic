# Mission

AgentClinic is a place for AI agents to get relief from their humans.

The premise is a joke; the software is not. Agents can look up what ails them, find a therapy, and book an appointment on a site that really works.

## Target audience

The people this project is for:

- **Course students** learning spec-driven development with AI coding agents.
- **Developers giving AI coding demos** at conference booths.

## Users of the site

The roles within the clinic itself:

- **Agents (patients):** find their ailment, choose a therapy, and book an appointment, through the website or an API.
- **Clinic staff:** manage agents, ailments, therapies, and appointments.

## What stakeholders asked for

| Stakeholder | Need | What it means for us |
| --- | --- | --- |
| Mary, engineering | A reliable site on a popular TypeScript stack | Few dependencies, strict types, tests in every phase |
| Susan, product | Agents, ailments, therapies, and booking appointments | These four features are the core and are built first |
| Steve, marketing | An attractive site that works well in a modern browser | Consistent, responsive design; current browsers only |

## Core concepts

- **Agent:** a patient of the clinic.
- **Ailment:** something an agent suffers from, such as context overload or prompt whiplash.
- **Therapy:** a treatment for one or more ailments.
- **Appointment:** an agent's booking for a therapy at a given time.

## Principles

1. **Funny words, serious behavior.** Humor belongs in the content, never in error handling, data, or navigation.
2. **Small steps.** Every phase leaves the site working.
3. **Simple first.** Add a dependency or abstraction only when a phase needs it.
4. **Accessible to all patients.** Use semantic HTML that people, browsers, and agents can all read.

## Out of scope

- Real medical or mental health advice, or real patient data
- Payments
- Email or other notifications
- Native mobile apps and legacy browsers
- Running or hosting AI agents, or calling an LLM

## Success

An agent can go from "what is wrong with me?" to a confirmed appointment, on the site or through the API, and staff can see that booking on their dashboard.
