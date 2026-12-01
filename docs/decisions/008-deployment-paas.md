date: 2026-12-01
decision-makers: Mark
---

# Choosing platform for app deployment

## Context and Problem Statement

The app should be accessed from the internet. There are many different ways to deploy the app.

## Decision Drivers

- The deployment should be free
- The configs should be easiy to set up, because I'm a beginner in the topic

## Considered Options

- Render (PaaS) with ephemeral storage
  - pros: it's free and works automatically with GitHub Actions (pulls Docker images)
  - cons: it does not include persistent storage: data is wiped after new deployment
- Oracle Cloud Infrastructure (OCI)
  - pros: completely free and gives persistent storage
  - cons: too many settings, tunings, does not pull images from repo automatically
- Switch to PostgreSQL and use any PaaS
  - pros: it's free (at least for first 90 or so days, some services give infinite free PosgreSQL) with persistent storage: data is preserved between deployments
  - cons: migrating to PosgreSQL is required, learning and setting it up from scratch, highly time-effort-consuming

## Decision Outcome

Chosen option: "Render (PaaS) with ephemeral storage", because it is free and is relatively easy to set up. Lack of persistent storage can be justified by learning purposes of the project: we do not need to have real best-in-the-world application in the end, configuring CI/CD and deployment is enough.

### Consequences

- Good, because it satisfies the decision drivers
- Bad, because the deployed app will be definitely not sufficient: data erased after each new deployment makes it impossible to either update the application as a developer or use it properly as a user
