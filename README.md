# FarmChain Trace

## Project Title
FarmChain Trace: Farm-to-Table Supply Chain Traceability Platform

## Project Overview
FarmChain Trace is a web-based agricultural supply chain
traceability platform designed to track agricultural products
from farmers to distributors, retailers, and consumers.

The system aims to improve transparency, accountability,
product authenticity, and consumer trust through QR-code-based
traceability and SHA-256 hash-linked custody records.

## Project Objectives
- Track agricultural products throughout the supply chain.
- Maintain product batch and custody records.
- Provide QR-code-based product traceability.
- Detect unauthorized modifications to custody records.
- Improve transparency and consumer trust.

## Planned System Features
- Role-based authentication and authorization
- Farmer batch registration
- Distributor custody management
- Retailer product management
- QR code generation and scanning
- Public product traceability
- Hash-chain integrity verification
- Admin dashboard

## Planned Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Authentication | JWT, bcrypt |
| Data Integrity | SHA-256 |
| QR Code | qrcode, html5-qrcode |
| Version Control | Git, GitHub |
| Project Management | Notion |

## Repository Structure

    FarmChain-Trace/
    ├── frontend/
    ├── backend/
    ├── database/
    ├── tests/
    ├── docs/
    │   ├── diagrams/
    │   ├── Project-Proposal.md
    │   ├── SRS.md
    │   ├── System-Design.md
    │   ├── API-Documentation.md
    │   ├── Test-Cases.md
    │   └── Traceability-Matrix.md
    ├── README.md
    ├── JOURNAL.md
    ├── CONTRIBUTING.md
    ├── .env.example
    └── .gitignore

## Project Documentation

- [Project Proposal](docs/Project-Proposal.md)
- [Software Requirements Specification](docs/SRS.md)
- [System Design](docs/System-Design.md)
- [API Documentation](docs/API-Documentation.md)
- [Test Cases](docs/Test-Cases.md)
- [Requirements Traceability Matrix](docs/Traceability-Matrix.md)
- [Project Journal](JOURNAL.md)
- [Contribution Guidelines](CONTRIBUTING.md)

## Team Members

| Member | Student ID | GitHub |
|---|---|---|
| Tahsin | 2305341391 | [GitHub](https://github.com/tahsin2305341391-jpg) |
| Joya | 2305341509 | [GitHub](https://github.com/joya2305341509-lab) |

## Contribution Tracking

| Member | Completed Contributions |
|---|---|
| Tahsin | Repository initialization, project folder structure, Gitignore configuration, README documentation, development journal, Notion integration, SRS introduction and product overview, functional requirement conventions, authentication and authorization (FR-001 to FR-015), farmer module (FR-016 to FR-035), custody transfer management (FR-036 to FR-058), distributor module requirements (FR-059 to FR-073), retailer module requirements (FR-074 to FR-087), consumer module requirements (FR-088 to FR-102), administrator module requirements (FR-103 to FR-117), QR code management requirements (FR-118 to FR-126), hash-chain integrity requirements (FR-127 to FR-148), functional requirement ID validation, external interface requirements (EIR-001 to EIR-080), REST API communication conventions, HTTP methods and status codes, frontend-backend interface specification, QR and database interface requirements, external interface requirement ID validation |
| Joya | Project proposal documentation, contribution guidelines, team responsibility planning, development workflow definition |

Individual contributions will be updated based on actual
completed work, Git commit history, and project journal entries.

### Recorded SRS Git Contributions

| Git Author | Documented Work | Commit |
|---|---|---|
| joya2305341509-lab | SRS user classes, role permissions, operating environment and system characteristics | df50da9 |
| joya2305341509-lab | Non-functional requirements (NFR-001 to NFR-085), quality acceptance targets and requirement ID validation | 41c42c1 |
| joya2305341509-lab | Data requirements (DR-001 to DR-108), proposed logical data model, entity attributes and relationships, database integrity constraints, security requirements (SEC-001 to SEC-140), authentication, authorization, JWT, password protection, hash-chain security, privacy and security verification | e537ff5 |
| tahsin2305341391-jpg | Business rules (BR-001 to BR-120), account and authorization rules, batch registration, custody transfer, distributor movement, retailer availability, QR and consumer traceability rules, hash-chain integrity rules, administrative rules, system constraints (SC-001 to SC-080), technology, architecture, database, security, operational, deployment and development constraints, SRS version 0.8 and identifier validation | d5421ae |
| joya2305341509-lab | Assumptions (AS-001 to AS-050), dependencies (DEP-001 to DEP-040), project risks and mitigation strategies, system design references (SD-001 to SD-025), proposed design artifact locations, architecture design principles, requirements-to-design mapping guidelines, design consistency and verification, design change management, design completion criteria, SRS version 0.9 and identifier validation | e0aa84d |

Recorded Git authorship is distinguished from
verified individual contributions and planned
implementation responsibilities.

## Branch Strategy
- develop: Development and integration
- main: Planned stable production release
- feature branches: Individual feature development

## Project Management

The project is managed using Notion for task allocation,
development tracking, daily journals, team collaboration,
documentation, and milestone monitoring.

[FarmChain Trace - Notion Workspace](https://app.notion.com/p/426538abb49f81c48774d4c883f7cded)
## Live Deployment
Live Application URL: To be updated

## Project Status

Repository setup, initial documentation, and project
management workspace setup have been completed.

Current Phase: Requirements Engineering and SRS Development.

## Institution
Daffodil International University (DIU)
