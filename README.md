# Feature Control Panel (MERN Stack)

An architectural, high-fidelity Feature Flag Management Platform engineered from scratch using the MERN data pipeline. This internal administration portal allows development teams to dynamically orchestrate runtime toggles, monitor live telemetry, and filter configurations across multiple deployment environments in real-time without redeploying code.

---

## Features Engineered

* **Full-Stack CRUD Pipeline:** Complete visual lifecycle management including data ingestion (`POST`), dynamic fetching (`GET`), partial state updates (`PATCH`), and direct data purges (`DELETE`).
* **Glassmorphic Pastel Interface:** A high-fidelity, polished administration interface featuring responsive cards, subtle pastel environment badges, and interactive transition states.
* **Live System Metrics:** A dynamic monitoring sub-panel that computes and tracks system telemetry counters (`Total Flags`, `Active Live`, and `Offline Standby`) on the fly.
* **Architectural Token Normalization:** Automatic processing mechanics that sanitize messy user inputs into strict system-clean kebab-case tokens (e.g., `Dark Mode Feature` automatically maps as `dark-mode-feature`).
* **Context Lookup & Filters:** An instant, character-by-character search bar paired with clickable category filters to isolate environments (`Development`, `Testing`, `Production`) instantly.

---

## System Architecture

The platform operates via a secure, disconnected three-tier software architecture:

```text
  [ React Frontend ]  <--- (Axios HTTP) --->  [ Node/Express Backend ]  <--- (Mongoose) --->  [ MongoDB Database ]
   (Port 5173 / UI)                             (Port 5000 / REST API)                        (Local Storage Engine)
