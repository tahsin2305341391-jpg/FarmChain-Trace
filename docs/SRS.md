# Software Requirements Specification (SRS)

## FarmChain Trace
### Farm-to-Table Supply Chain Traceability Platform

---

## Document Information

| Attribute | Details |
|---|---|
| Project Name | FarmChain Trace |
| Document Type | Software Requirements Specification |
| Version | 0.9 |
| Status | Draft |
| Created Date | 29 November 2026 |
| Institution | Daffodil International University |
| GitHub Repository | https://github.com/tahsin2305341391-jpg/FarmChain-Trace |

## Project Team

| Member | Student ID | Role |
|---|---|---|
| Tahsin | 2305341391 | Software Developer |
| Joya | 2305341509 | Software Developer |

## Document Revision History

| Version | Date | Description |
|---|---|---|
| 0.1 | 29 November 2026 | Initial SRS structure, introduction and product overview |
| 0.2 | 29 November 2026 | User classes, permissions, operating environment and system characteristics |
| 0.3 | 29 November 2026 | Functional requirements for authentication, farmer module and custody transfers |
| 0.4 | 29 November 2026 | Remaining functional requirements and functional requirements summary |
| 0.5 | 29 November 2026 | Non-functional requirements and quality acceptance targets |
| 0.6 | 29 November 2026 | External interface requirements and API communication conventions |
| 0.7 | 29 November 2026 | Data requirements, logical data model and security requirements |
| 0.8 | 29 November 2026 | Business rules and system constraints |
| 0.9 | 29 November 2026 | Assumptions, dependencies and system design references |

---

## Table of Contents

1. Introduction
2. Overall Description
3. Functional Requirements
4. Non-functional Requirements
5. External Interface Requirements
6. Data Requirements
7. Security Requirements
8. Business Rules
9. System Constraints
10. Assumptions and Dependencies
11. System Design References
12. Acceptance Criteria
13. Requirements Traceability Matrix
14. References

---

# 1. Introduction

## 1.1 Purpose

This Software Requirements Specification defines the
functional and non-functional requirements of FarmChain Trace,
a web-based agricultural supply chain traceability platform.

The document establishes a common understanding of the
system's objectives, scope, features, constraints, interfaces,
and expected behavior.

It serves as the foundation for system design, database
development, software implementation, testing, deployment,
and project evaluation.

## 1.2 Project Background

Agricultural products typically pass through multiple
participants before reaching consumers.

These participants include farmers, distributors, and
retailers. Limited visibility into product origin and
custody history can reduce transparency and accountability
within the supply chain.

Traditional record-keeping methods may also make it difficult
to identify missing, inconsistent, or modified records.

FarmChain Trace addresses these challenges through centralized
digital batch records, custody tracking, QR-code-based
traceability, and hash-linked integrity verification.

## 1.3 Problem Statement

The agricultural supply chain faces several traceability
challenges:

- Limited visibility into agricultural product origins.
- Fragmented supply chain records.
- Difficulty tracking product custody.
- Limited consumer access to product history.
- Potential unauthorized modification of records.
- Lack of centralized supply chain monitoring.
- Reduced accountability among supply chain participants.

FarmChain Trace aims to address these challenges through
a centralized and role-based traceability platform.

## 1.4 Project Objectives

The primary objectives of FarmChain Trace are:

- Digitize agricultural product batch registration.
- Track product movement across supply chain participants.
- Maintain chronological custody records.
- Provide public QR-code-based product traceability.
- Support verification of custody record integrity.
- Improve supply chain transparency and accountability.
- Provide administrative monitoring capabilities.
- Protect restricted system functions through role-based access.

## 1.5 Project Scope

FarmChain Trace will provide a centralized web application
for tracking agricultural products from farmers to
distributors, retailers, and consumers.

The system will support product batch registration,
custody transfer, product availability management,
QR-code generation, public traceability, and
administrative monitoring.

SHA-256 hash-linked custody records will be used to
support the detection of inconsistent or modified
custody history.

### 1.5.1 In-Scope Features

- User authentication.
- Role-based authorization.
- Farmer dashboard.
- Agricultural product batch registration.
- Batch information management.
- Distributor dashboard.
- Custody transfer management.
- Product movement and location records.
- Retailer dashboard.
- Product availability management.
- QR-code generation.
- QR-code scanning.
- Public product traceability.
- Custody history visualization.
- SHA-256 hash-chain verification.
- Administrative dashboard.
- User management.
- Batch and custody record monitoring.
- Responsive web interface.
- Public application deployment.

### 1.5.2 Out-of-Scope Features

The initial version will not include:

- Full blockchain network implementation.
- Cryptocurrency or token-based transactions.
- Online payment processing.
- Machine learning-based anomaly detection.
- Artificial intelligence-based product verification.
- Multilingual interface support.
- Dedicated native mobile applications.
- IoT sensor integration.
- Automated GPS tracking.

These features may be considered for future development.

## 1.6 Intended Audience

This document is intended for:

- Project developers.
- Project supervisor.
- Academic evaluators.
- System designers.
- Database designers.
- Software testers.
- Future system maintainers.

## 1.7 Definitions and Abbreviations

| Term | Definition |
|---|---|
| SRS | Software Requirements Specification |
| FR | Functional Requirement |
| NFR | Non-functional Requirement |
| API | Application Programming Interface |
| REST | Representational State Transfer |
| JWT | JSON Web Token |
| RBAC | Role-Based Access Control |
| QR Code | Quick Response Code |
| SHA-256 | Secure Hash Algorithm producing a 256-bit hash |
| DBMS | Database Management System |
| UI | User Interface |
| UX | User Experience |
| UML | Unified Modeling Language |
| DFD | Data Flow Diagram |
| ERD | Entity Relationship Diagram |
| Batch | A registered quantity of an agricultural product |
| Custody | Responsibility for holding or managing a product batch |
| Custody Log | A chronological record of a custody-related event |
| Hash Chain | A sequence of records linked through cryptographic hashes |
| Traceability | Ability to track product origin and supply chain history |
| Integrity Verification | Checking whether stored records remain consistent with their expected hash relationships |

## 1.8 Document Conventions

Functional requirements will use unique identifiers
such as FR-001, FR-002, and FR-003.

Non-functional requirements will use identifiers
such as NFR-001 and NFR-002.

Business rules will use identifiers such as BR-001.

Security requirements will use identifiers such as SEC-001.

Test cases will use identifiers such as TC-001.

The word "shall" indicates a mandatory requirement.

The word "should" indicates a recommended requirement.

The word "may" indicates an optional capability.

Requirement identifiers will be maintained consistently
across the SRS, system design, implementation,
test cases, and requirements traceability matrix.

---

# 2. Overall Description

## 2.1 Product Perspective

FarmChain Trace is a centralized web-based information
system designed to support agricultural supply chain
traceability.

The platform connects farmers, distributors, retailers,
consumers, and administrators through a common
application and database.

The system follows a planned three-tier architecture:

1. Presentation Layer
2. Application Layer
3. Data Layer

### Presentation Layer

The presentation layer provides role-specific dashboards
and public traceability interfaces using React.js
and Tailwind CSS.

### Application Layer

The application layer uses Node.js and Express.js
to process business logic, authentication, authorization,
batch operations, custody transfers, and integrity
verification.

### Data Layer

The data layer uses PostgreSQL to store user accounts,
product batches, custody records, and related system data.

The application communicates with the backend through
RESTful APIs.

## 2.2 Product Functions

### Authentication and Authorization

The system will authenticate registered users and
restrict access according to assigned roles.

### Agricultural Batch Registration

Farmers will register agricultural product batches
with relevant product and origin information.

### Custody Management

Authorized supply chain participants will record
custody transfers and product movement events.

### Retailer Product Management

Retailers will receive product batches, manage
availability, and generate traceability QR codes.

### Public Product Traceability

Consumers will access permitted product information
and custody history through QR codes without requiring
a registered account.

### Hash-chain Integrity Verification

The system will link custody records using SHA-256
hashes and verify the consistency of stored records.

Hash-chain verification alone does not guarantee the
physical authenticity of agricultural products or
prevent a privileged attacker from rewriting an entire
chain and its verification reference.

### Administrative Management

Administrators will manage user accounts and monitor
product batches, custody records, and integrity
verification results.

## 2.3 System Overview

The intended supply chain workflow is:

Farmer -> Distributor -> Retailer -> Consumer

The farmer registers a product batch.

The distributor receives the batch and records relevant
custody and movement information.

The retailer receives the batch, updates product
availability, and generates a QR code.

The consumer scans the QR code to access public
product information and traceability history.

The administrator monitors authorized system activity
and supports system management.

Detailed user roles, transfer rules, permissions,
functional requirements, and acceptance criteria
will be defined in subsequent sections.

---

## 2.4 User Classes and Characteristics

FarmChain Trace supports five primary user classes.
Each user class has specific responsibilities,
access permissions, and system interaction requirements.

### 2.4.1 Farmer

Farmers are responsible for registering agricultural
product batches and initiating supply chain traceability.

Primary responsibilities:

- Authenticate using a registered account.
- Access the farmer dashboard.
- Register agricultural product batches.
- Provide product name, quantity, unit, harvest date,
  and origin information.
- View registered product batches.
- Initiate custody transfers to authorized distributors.
- Monitor batch status and custody history.

User characteristics:

- Basic digital literacy.
- Ability to use a smartphone or computer.
- Limited technical knowledge may be expected.
- Requires a simple and accessible interface.

### 2.4.2 Distributor

Distributors are responsible for receiving, transporting,
and transferring agricultural product batches.

Primary responsibilities:

- Authenticate using a registered account.
- Access the distributor dashboard.
- View incoming custody transfer requests.
- Accept authorized product batch transfers.
- Record product movement and location information.
- View currently held product batches.
- Initiate custody transfers to authorized retailers.
- Review relevant custody history.

User characteristics:

- Basic knowledge of supply chain operations.
- Ability to maintain accurate digital records.
- Requires efficient batch and custody management tools.

### 2.4.3 Retailer

Retailers are responsible for receiving agricultural
products and making them available to consumers.

Primary responsibilities:

- Authenticate using a registered account.
- Access the retailer dashboard.
- Receive authorized product batch transfers.
- View product and custody information.
- Update product availability status.
- Generate product traceability QR codes.
- Display or print QR codes for consumer access.

User characteristics:

- Basic knowledge of product and inventory management.
- Ability to operate web-based applications.
- Requires convenient product management and QR tools.

### 2.4.4 Consumer

Consumers are public users who access agricultural
product traceability information.

Primary responsibilities:

- Scan a product QR code.
- Access the public traceability page.
- View permitted product origin information.
- View chronological custody history.
- View product availability information.
- View custody record integrity verification results.

User characteristics:

- No registered account is required.
- May have limited technical knowledge.
- Primarily expected to use mobile devices.
- Requires a simple and readable interface.

Consumers shall not have permission to modify
product batches, custody records, or user accounts.

### 2.4.5 Administrator

Administrators are responsible for authorized system
management and operational monitoring.

Primary responsibilities:

- Authenticate using an administrator account.
- Access the administrative dashboard.
- View and manage registered user accounts.
- Manage account activation status.
- Monitor agricultural product batches.
- Review custody history.
- Monitor integrity verification results.
- Review relevant system activity.

User characteristics:

- Familiarity with web-based administration tools.
- Understanding of user roles and system operations.
- Requires secure and organized monitoring interfaces.

Administrative privileges shall not permit ordinary
application-level modification or deletion of historical
custody records.

## 2.5 User Role and Permission Overview

The following matrix summarizes the planned access
permissions for each user class.

| System Function | Farmer | Distributor | Retailer | Consumer | Admin |
|---|---|---|---|---|---|
| Account authentication | Yes | Yes | Yes | Not required | Yes |
| Register product batch | Yes | No | No | No | No |
| View authorized batches | Yes | Yes | Yes | Public data only | Yes |
| Initiate custody transfer | Yes | Yes | No | No | No |
| Accept custody transfer | No | Yes | Yes | No | No |
| Record movement and location | No | Yes | No | No | No |
| Update product availability | No | No | Yes | No | No |
| Generate QR code | No | No | Yes | No | No |
| Access public traceability | Yes | Yes | Yes | Yes | Yes |
| View integrity verification | Authorized | Authorized | Authorized | Public result | Yes |
| Manage user accounts | No | No | No | No | Yes |
| Monitor system-wide records | No | No | No | No | Yes |
| Modify historical custody logs | No | No | No | No | No |

Detailed authorization requirements will be specified
in the functional and security requirements sections.

## 2.6 Operating Environment

FarmChain Trace will operate as a browser-based
application accessible through an internet connection.

### 2.6.1 Client Environment

Supported device categories:

- Desktop computers.
- Laptop computers.
- Smartphones.
- Tablets.

Target operating systems:

- Windows.
- macOS.
- Linux.
- Android.
- iOS.

Target web browsers:

- Google Chrome.
- Mozilla Firefox.
- Microsoft Edge.
- Safari.

Browser compatibility will be verified during testing.

The QR scanning feature requires a compatible camera
and browser camera permission.

Manual access through the traceability URL shall remain
available when camera scanning is unavailable.

### 2.6.2 Frontend Environment

The planned frontend technologies are:

- React.js.
- Tailwind CSS.
- JavaScript.
- HTML5.
- CSS3.
- html5-qrcode.

The frontend will provide responsive user interfaces,
role-specific dashboards, forms, and public
traceability pages.

### 2.6.3 Backend Environment

The planned backend technologies are:

- Node.js.
- Express.js.
- RESTful APIs.
- JSON.
- JWT-based authentication.
- bcrypt password hashing.
- SHA-256 cryptographic hashing.
- qrcode library.

The backend will process application requests,
enforce authorization, validate input, manage
custody operations, and perform integrity verification.

### 2.6.4 Database Environment

PostgreSQL will be used as the relational database
management system.

The database will maintain:

- User account information.
- Agricultural product batch records.
- Custody event records.
- Custody transfer information.
- Product availability information.
- Hash-chain verification data.

The final database schema will be defined during
the system design phase.

### 2.6.5 Development Environment

| Component | Planned Tool |
|---|---|
| Code Editor | Visual Studio Code |
| Version Control | Git |
| Repository Hosting | GitHub |
| Project Management | Notion |
| API Testing | Postman or equivalent |
| Database Management | PostgreSQL client tools |
| Package Management | npm |
| Documentation | Markdown |

### 2.6.6 Deployment Environment

The application is planned for public cloud deployment.

Candidate deployment services include:

- Vercel for frontend hosting.
- Render for backend hosting.
- Railway or another compatible PostgreSQL hosting service.

Final hosting providers will be selected according
to availability, compatibility, and project budget.

The deployed application shall use HTTPS for
network communication.

## 2.7 System Characteristics

### 2.7.1 Centralized Architecture

FarmChain Trace will maintain application data within
a centralized database rather than a distributed
blockchain network.

### 2.7.2 Role-Based Access

System functions will be restricted according to
authenticated user roles and resource ownership.

### 2.7.3 Batch-Based Traceability

Agricultural products will be tracked using unique
product batch identifiers.

### 2.7.4 Chronological Custody History

Custody events will be maintained in chronological
order to represent the recorded supply chain journey.

### 2.7.5 Hash-Linked Custody Records

Custody records will be linked using SHA-256 hashes.

Each record will reference the preceding record hash
where applicable.

Integrity verification will identify inconsistencies
in the stored hash chain.

This mechanism provides tamper evidence within its
defined trust assumptions. It does not guarantee
physical product authenticity or protection against
complete privileged database rewriting.

### 2.7.6 Public Traceability

Consumers will access permitted product information
without authentication through a unique traceability
URL encoded in a QR code.

### 2.7.7 Responsive Web Interface

The application will provide interfaces suitable
for desktop and mobile browser environments.

### 2.7.8 Data Privacy

Public traceability pages will expose only approved
product and custody information.

Passwords, authentication tokens, private contact
details, and restricted account information shall
not be exposed through public interfaces.

### 2.7.9 Maintainability

The system will use a modular architecture to support
development, testing, maintenance, and future extension.

### 2.7.10 Extensibility

The system architecture should support future
enhancements without requiring unnecessary changes
to existing core functionality.

---

# 3. Functional Requirements

## 3.1 Functional Requirement Conventions

Each functional requirement shall have a unique
identifier for implementation, testing, and traceability.

The following priority levels will be used:

- Must: Mandatory for the initial system release.
- Should: Important but not essential for the initial release.
- Could: Optional enhancement.

Unless otherwise specified, all functional requirements
in this section have Must priority.

## 3.2 Authentication and Authorization

| ID | Requirement | Priority |
|---|---|---|
| FR-001 | The system shall allow registered users to log in using their email address and password. | Must |
| FR-002 | The system shall validate user credentials before granting access. | Must |
| FR-003 | The system shall store passwords using bcrypt hashing rather than plaintext. | Must |
| FR-004 | The system shall issue a signed JWT after successful authentication. | Must |
| FR-005 | The system shall validate authentication tokens for protected API requests. | Must |
| FR-006 | The system shall restrict protected functions according to assigned user roles. | Must |
| FR-007 | The system shall redirect authenticated users to their appropriate role-specific dashboards. | Must |
| FR-008 | The system shall allow authenticated users to log out by clearing their client authentication state. | Must |
| FR-009 | The system shall reject invalid, expired, or improperly signed authentication tokens. | Must |
| FR-010 | The system shall prevent inactive user accounts from accessing protected functions. | Must |
| FR-011 | The system shall provide appropriate error messages for unsuccessful authentication without exposing sensitive account information. | Must |
| FR-012 | The system shall allow consumers to access public traceability pages without authentication. | Must |
| FR-013 | The system shall verify resource ownership and access permissions before performing protected operations. | Must |
| FR-014 | The system shall prevent unauthorized users from accessing administrative functions. | Must |
| FR-015 | The system shall allow authenticated users to view their own account profile. | Should |

## 3.3 Farmer Module

### 3.3.1 Farmer Dashboard

| ID | Requirement | Priority |
|---|---|---|
| FR-016 | The system shall provide a dedicated dashboard for authenticated farmers. | Must |
| FR-017 | The system shall display product batches registered by the authenticated farmer. | Must |
| FR-018 | The system shall display the current status of the farmer's registered batches. | Must |
| FR-019 | The system shall display a summary of registered batches and custody transfer activities. | Should |

### 3.3.2 Agricultural Batch Registration

| ID | Requirement | Priority |
|---|---|---|
| FR-020 | The system shall allow authorized farmers to register agricultural product batches. | Must |
| FR-021 | The system shall require product name, quantity, unit, harvest date, and origin information during batch registration. | Must |
| FR-022 | The system shall validate mandatory batch registration fields. | Must |
| FR-023 | The system shall generate a unique identifier for every successfully registered batch. | Must |
| FR-024 | The system shall associate each registered batch with the authenticated farmer. | Must |
| FR-025 | The system shall record the batch creation timestamp. | Must |
| FR-026 | The system shall reject invalid quantities and invalid harvest dates. | Must |
| FR-027 | The system shall create the initial custody record when a batch is registered. | Must |
| FR-028 | The system shall assign the registering farmer as the initial batch custodian. | Must |
| FR-029 | The system shall complete batch registration and initial custody record creation within a single database transaction. | Must |

### 3.3.3 Farmer Batch Management

| ID | Requirement | Priority |
|---|---|---|
| FR-030 | The system shall allow farmers to view detailed information about their registered batches. | Must |
| FR-031 | The system shall allow farmers to view the custody history of their registered batches. | Must |
| FR-032 | The system shall allow farmers to search and filter their registered batches. | Should |
| FR-033 | The system shall allow farmers to initiate custody transfers to active authorized distributors. | Must |
| FR-034 | The system shall prevent farmers from initiating transfers for batches outside their current custody. | Must |
| FR-035 | The system shall prevent unauthorized modification or deletion of historical custody records. | Must |

## 3.4 Custody Transfer Management

Custody transfer management controls the movement
of agricultural product batches between authorized
supply chain participants.

The initial system release will support the following
custody transfer sequence:

Farmer -> Distributor -> Retailer

Consumers access traceability information but do not
become registered custodians.

### 3.4.1 Transfer Initiation

| ID | Requirement | Priority |
|---|---|---|
| FR-036 | The system shall allow the current authorized custodian to initiate a valid custody transfer. | Must |
| FR-037 | The system shall require the selection of a valid recipient before initiating a transfer. | Must |
| FR-038 | The system shall validate the recipient's role and account status. | Must |
| FR-039 | The system shall create a pending transfer request after successful validation. | Must |
| FR-040 | The system shall prevent multiple simultaneous pending transfers for the same batch. | Must |
| FR-041 | The system shall retain the current custodian until the intended recipient accepts the transfer. | Must |

### 3.4.2 Transfer Acceptance and Rejection

| ID | Requirement | Priority |
|---|---|---|
| FR-042 | The system shall display pending transfer requests to their intended recipients. | Must |
| FR-043 | The system shall allow the intended recipient to accept a valid pending transfer request. | Must |
| FR-044 | The system shall allow the intended recipient to reject a pending transfer request. | Must |
| FR-045 | The system shall update the current custodian only after successful transfer acceptance. | Must |
| FR-046 | The system shall retain the existing custodian when a transfer is rejected. | Must |
| FR-047 | The system shall prevent unauthorized users from accepting or rejecting transfer requests. | Must |
| FR-048 | The system shall prevent completed or rejected transfers from being processed again. | Must |

### 3.4.3 Custody Record Management

| ID | Requirement | Priority |
|---|---|---|
| FR-049 | The system shall create a custody event record for each successfully accepted transfer. | Must |
| FR-050 | The system shall record the batch identifier, previous custodian, new custodian, event type, and event timestamp. | Must |
| FR-051 | The system shall maintain custody records in a deterministic chronological sequence. | Must |
| FR-052 | The system shall link custody records using SHA-256 hashes. | Must |
| FR-053 | The system shall prevent ordinary application-level modification and deletion of historical custody records. | Must |
| FR-054 | The system shall allow authorized users to view relevant custody history. | Must |
| FR-055 | The system shall complete transfer acceptance, custody update, and custody log creation within a single database transaction. | Must |
| FR-056 | The system shall prevent conflicting custody updates caused by concurrent requests. | Must |
| FR-057 | The system shall record transfer rejection status without changing batch ownership. | Must |
| FR-058 | The system shall provide clear confirmation or error messages after custody transfer operations. | Must |

---

## 3.5 Distributor Module

| ID | Requirement | Priority |
|---|---|---|
| FR-059 | The system shall provide a dedicated distributor dashboard. | Must |
| FR-060 | The system shall display incoming custody transfer requests assigned to the authenticated distributor. | Must |
| FR-061 | The system shall allow distributors to accept or reject authorized incoming transfers. | Must |
| FR-062 | The system shall display batches currently held by the distributor. | Must |
| FR-063 | The system shall allow distributors to view authorized batch details. | Must |
| FR-064 | The system shall allow distributors to record product movement events. | Must |
| FR-065 | The system shall require location information for movement events. | Must |
| FR-066 | The system shall record the timestamp and responsible distributor for each movement event. | Must |
| FR-067 | The system shall append movement events to the batch custody history. | Must |
| FR-068 | The system shall generate a hash for each recorded movement event. | Must |
| FR-069 | The system shall prevent distributors from recording movement events for batches outside their current custody. | Must |
| FR-070 | The system shall allow distributors to initiate custody transfers to active authorized retailers. | Must |
| FR-071 | The system shall allow distributors to view outgoing transfer statuses. | Must |
| FR-072 | The system shall allow distributors to view authorized custody history. | Must |
| FR-073 | The system shall allow distributors to search and filter authorized batches. | Should |

## 3.6 Retailer Module

| ID | Requirement | Priority |
|---|---|---|
| FR-074 | The system shall provide a dedicated retailer dashboard. | Must |
| FR-075 | The system shall display incoming transfer requests assigned to the authenticated retailer. | Must |
| FR-076 | The system shall allow retailers to accept or reject authorized incoming transfers. | Must |
| FR-077 | The system shall display batches currently held by the retailer. | Must |
| FR-078 | The system shall allow retailers to view product batch details. | Must |
| FR-079 | The system shall allow retailers to view the recorded custody history of received batches. | Must |
| FR-080 | The system shall allow retailers to update the availability status of batches under their current custody. | Must |
| FR-081 | The system shall support Available and Unavailable product availability statuses. | Must |
| FR-082 | The system shall record the timestamp of availability updates. | Must |
| FR-083 | The system shall prevent unauthorized availability updates. | Must |
| FR-084 | The system shall allow retailers to generate traceability QR codes for batches under their current custody. | Must |
| FR-085 | The system shall allow retailers to view previously generated QR codes. | Must |
| FR-086 | The system shall allow retailers to download QR codes for printing or display. | Must |
| FR-087 | The system shall allow retailers to search and filter authorized batches. | Should |

## 3.7 Consumer Module

| ID | Requirement | Priority |
|---|---|---|
| FR-088 | The system shall provide a publicly accessible product traceability interface. | Must |
| FR-089 | The system shall allow consumers to access traceability information without creating an account. | Must |
| FR-090 | The system shall provide a browser-based QR code scanning interface. | Must |
| FR-091 | The system shall request camera permission when browser-based QR scanning is initiated. | Must |
| FR-092 | The system shall support direct access through a valid traceability URL. | Must |
| FR-093 | The system shall display the public batch identifier and product name. | Must |
| FR-094 | The system shall display approved harvest date and product origin information. | Must |
| FR-095 | The system shall display approved quantity and unit information. | Must |
| FR-096 | The system shall display the recorded supply chain journey in chronological order. | Must |
| FR-097 | The system shall display approved custody event types, locations, and timestamps. | Must |
| FR-098 | The system shall display the current product availability status. | Must |
| FR-099 | The system shall display the custody record integrity verification result. | Must |
| FR-100 | The system shall provide an appropriate error message for invalid or unknown traceability identifiers. | Must |
| FR-101 | The system shall prevent public users from modifying batch or custody records. | Must |
| FR-102 | The system shall exclude private account information from public traceability responses. | Must |

## 3.8 Administrator Module

| ID | Requirement | Priority |
|---|---|---|
| FR-103 | The system shall provide a protected administrator dashboard. | Must |
| FR-104 | The system shall allow administrators to view registered user accounts. | Must |
| FR-105 | The system shall allow administrators to create authorized user accounts. | Must |
| FR-106 | The system shall allow administrators to assign supported user roles during account creation. | Must |
| FR-107 | The system shall allow administrators to activate or deactivate eligible user accounts. | Must |
| FR-108 | The system shall prevent administrators from accidentally deactivating the last active administrator account. | Must |
| FR-109 | The system shall allow administrators to view all registered product batches. | Must |
| FR-110 | The system shall allow administrators to view custody transfer records. | Must |
| FR-111 | The system shall allow administrators to inspect custody event history. | Must |
| FR-112 | The system shall allow administrators to initiate integrity verification for a selected batch. | Must |
| FR-113 | The system shall display detected custody record inconsistencies to administrators. | Must |
| FR-114 | The system shall display summary statistics for users, batches, and custody transfers. | Must |
| FR-115 | The system shall allow administrators to search and filter system records. | Should |
| FR-116 | The system shall prevent ordinary administrative operations from modifying or deleting historical custody logs. | Must |
| FR-117 | The system shall record relevant administrative account management activities. | Must |

## 3.9 QR Code Management

| ID | Requirement | Priority |
|---|---|---|
| FR-118 | The system shall associate each batch with a unique public traceability identifier. | Must |
| FR-119 | The system shall generate a traceability URL using the public application address and batch traceability identifier. | Must |
| FR-120 | The system shall encode the traceability URL within a QR code. | Must |
| FR-121 | The system shall ensure that repeated QR code generation for the same batch resolves to the same traceability record. | Must |
| FR-122 | The system shall support downloading QR codes in PNG format. | Must |
| FR-123 | The system shall generate QR codes that can be scanned using compatible smartphone cameras. | Must |
| FR-124 | The system shall prevent authentication credentials and private account information from being embedded in QR codes. | Must |
| FR-125 | The system shall display updated permitted batch information when an existing QR code is accessed. | Must |
| FR-126 | The system shall handle invalid QR code content without exposing sensitive system information. | Must |

## 3.10 Hash-chain Integrity Verification

### 3.10.1 Hash Generation

| ID | Requirement | Priority |
|---|---|---|
| FR-127 | The system shall generate custody event hashes using SHA-256. | Must |
| FR-128 | The system shall maintain an independent custody hash chain for each registered batch. | Must |
| FR-129 | The system shall use a documented deterministic serialization format for hash input. | Must |
| FR-130 | The system shall assign a predefined genesis previous-hash value to the first custody event. | Must |
| FR-131 | The system shall include the batch identifier, event sequence, event type, relevant custodian identifiers, timestamp, event data, and previous hash in the canonical hash input. | Must |
| FR-132 | The system shall store the generated hash and previous hash with each custody event. | Must |
| FR-133 | The system shall reference the preceding custody event hash when creating a subsequent custody event. | Must |
| FR-134 | The system shall generate and store custody hashes within the associated database transaction. | Must |

### 3.10.2 Integrity Verification

| ID | Requirement | Priority |
|---|---|---|
| FR-135 | The system shall retrieve custody events in their defined sequence during integrity verification. | Must |
| FR-136 | The system shall recompute each custody event hash using its stored canonical input fields. | Must |
| FR-137 | The system shall compare each recomputed hash with its corresponding stored hash. | Must |
| FR-138 | The system shall validate the previous-hash relationship between consecutive custody events. | Must |
| FR-139 | The system shall validate the genesis previous-hash value. | Must |
| FR-140 | The system shall detect missing or inconsistent event sequence numbers. | Must |
| FR-141 | The system shall compare the final event hash and event count against the maintained batch verification reference. | Must |
| FR-142 | The system shall report a failed integrity result when a hash, sequence, or verification reference inconsistency is detected. | Must |
| FR-143 | The system shall report a successful integrity result only when all required verification checks pass. | Must |
| FR-144 | The system shall distinguish verification failures from unavailable verification results caused by system errors. | Must |
| FR-145 | The system shall provide detailed verification failure information to authorized administrators. | Must |
| FR-146 | The system shall display a simplified integrity verification result to public consumers. | Must |
| FR-147 | The system shall perform integrity verification without modifying historical custody records. | Must |
| FR-148 | The system shall not represent a successful integrity result as proof of physical product authenticity. | Must |

### 3.10.3 Integrity Verification Limitations

FarmChain Trace uses a centralized hash-linked record
architecture rather than a distributed blockchain.

The verification mechanism is intended to detect
inconsistencies in recorded custody events.

A successful verification result indicates consistency
with the stored records and maintained verification
reference at the time of verification.

It does not independently prove that the recorded
physical supply chain events occurred.

A privileged attacker capable of rewriting the entire
custody chain and its verification reference may
circumvent this mechanism.

## 3.11 Functional Requirements Summary

| Requirement Group | Identifier Range | Count |
|---|---|---|
| Authentication and Authorization | FR-001 to FR-015 | 15 |
| Farmer Module | FR-016 to FR-035 | 20 |
| Custody Transfer Management | FR-036 to FR-058 | 23 |
| Distributor Module | FR-059 to FR-073 | 15 |
| Retailer Module | FR-074 to FR-087 | 14 |
| Consumer Module | FR-088 to FR-102 | 15 |
| Administrator Module | FR-103 to FR-117 | 15 |
| QR Code Management | FR-118 to FR-126 | 9 |
| Hash-chain Integrity Verification | FR-127 to FR-148 | 22 |
| Total | FR-001 to FR-148 | 148 |

All functional requirements shall be reviewed
against the project scope before the SRS is finalized.

Each mandatory requirement shall be mapped to
appropriate implementation components and test cases
in the Requirements Traceability Matrix.

---

# 4. Non-functional Requirements

## 4.1 Overview

Non-functional requirements define the quality
attributes and operational expectations of
FarmChain Trace.

Each non-functional requirement is assigned a
unique identifier using the NFR prefix.

The specified quality targets shall be evaluated
during system testing under documented conditions.

## 4.2 Performance Requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-001 | At least 95 percent of standard API requests shall complete within 2 seconds under the defined test workload. | Must |
| NFR-002 | At least 95 percent of public traceability requests shall complete within 3 seconds for batches containing up to 100 custody events under the defined test workload. | Must |
| NFR-003 | QR code generation shall complete within 3 seconds under normal test conditions. | Must |
| NFR-004 | Integrity verification for a batch containing up to 100 custody events shall complete within 3 seconds under normal test conditions. | Must |
| NFR-005 | Standard record listing endpoints shall support pagination. | Must |
| NFR-006 | Frequently queried database fields shall be appropriately indexed. | Must |

## 4.3 Scalability Requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-007 | The system shall support at least 50 concurrent simulated users during controlled load testing. | Must |
| NFR-008 | The database shall support at least 1000 registered batches and 10000 custody events during baseline testing. | Must |
| NFR-009 | The system architecture shall allow application and database resources to be upgraded independently. | Should |
| NFR-010 | The application shall avoid loading complete system-wide record collections into memory for standard listing operations. | Must |

## 4.4 Security Requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-011 | The deployed application shall use HTTPS for network communication. | Must |
| NFR-012 | User passwords shall be stored using bcrypt password hashing with a documented cost factor of at least 10. | Must |
| NFR-013 | Authentication tokens shall have a defined expiration period. | Must |
| NFR-014 | Authentication signing secrets shall be stored outside the source code repository. | Must |
| NFR-015 | Protected API endpoints shall enforce server-side authentication and authorization. | Must |
| NFR-016 | Database operations involving user input shall use parameterized queries or equivalent safe query mechanisms. | Must |
| NFR-017 | The system shall validate untrusted input on the server before processing it. | Must |
| NFR-018 | Authentication endpoints shall implement rate limiting against repeated login attempts. | Must |
| NFR-019 | Production error responses shall not expose stack traces, database credentials, or authentication secrets. | Must |
| NFR-020 | Public traceability responses shall exclude private user account information. | Must |
| NFR-021 | Application database permissions shall follow the principle of least privilege. | Must |
| NFR-022 | Security-sensitive configuration values shall be managed through environment variables or secure deployment configuration. | Must |

## 4.5 Reliability Requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-023 | Failed batch registration transactions shall not leave partially created batch records. | Must |
| NFR-024 | Failed custody transfer transactions shall not leave inconsistent ownership or custody history. | Must |
| NFR-025 | Concurrent transfer acceptance requests shall not produce duplicate accepted transfers. | Must |
| NFR-026 | The system shall preserve committed database records after a normal application restart. | Must |
| NFR-027 | The system shall handle database connection failures without exposing sensitive information. | Must |
| NFR-028 | Integrity verification errors shall not be reported as successful verification results. | Must |
| NFR-029 | The system shall provide meaningful error responses for failed operations. | Must |

## 4.6 Availability and Recovery Requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-030 | The deployed application shall be accessible during scheduled project demonstrations. | Must |
| NFR-031 | The system shall support database backup and restoration procedures. | Must |
| NFR-032 | Database backups shall be created before destructive database maintenance or schema migration operations. | Must |
| NFR-033 | The project team shall document and test at least one database restoration procedure before final submission. | Must |
| NFR-034 | The application shall display an appropriate service error when required backend services are unavailable. | Must |

## 4.7 Usability Requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-035 | The system shall provide consistent navigation across authenticated dashboards. | Must |
| NFR-036 | User interface labels shall clearly describe their associated actions. | Must |
| NFR-037 | Mandatory form fields shall be visually identifiable. | Must |
| NFR-038 | Invalid form submissions shall provide understandable validation messages. | Must |
| NFR-039 | Successful operations shall provide visible confirmation. | Must |
| NFR-040 | Irreversible or consequential administrative actions shall require user confirmation. | Must |
| NFR-041 | The public traceability interface shall be understandable without prior knowledge of hash-chain technology. | Must |
| NFR-042 | Integrity verification results shall use clear descriptive labels. | Must |
| NFR-043 | The application shall provide responsive layouts for mobile and desktop devices. | Must |
| NFR-044 | The system shall provide appropriate loading and empty-state indicators. | Should |

## 4.8 Accessibility Requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-045 | Standard interactive controls shall be accessible using keyboard navigation. | Must |
| NFR-046 | Form controls shall have meaningful associated labels. | Must |
| NFR-047 | Normal text shall meet a minimum contrast ratio of 4.5 to 1 where applicable. | Must |
| NFR-048 | Status information shall not be communicated through color alone. | Must |
| NFR-049 | Meaningful non-text interface content shall have appropriate accessible descriptions. | Must |
| NFR-050 | Interactive controls shall provide visible keyboard focus indicators. | Must |

## 4.9 Compatibility Requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-051 | Core application functions shall be tested on current stable versions of Chrome, Firefox, Edge, and Safari. | Must |
| NFR-052 | Public traceability pages shall support compatible Android and iOS mobile browsers. | Must |
| NFR-053 | The interface shall support viewport widths from 360 pixels to 1920 pixels without unintended horizontal overflow on standard pages. | Must |
| NFR-054 | Browser-based QR scanning shall provide an alternative traceability URL access method when camera access is unavailable. | Must |
| NFR-055 | Frontend and backend components shall communicate through documented REST interfaces using JSON. | Must |

## 4.10 Maintainability Requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-056 | Frontend, backend, and database components shall be organized into separate project directories. | Must |
| NFR-057 | Backend implementation shall separate routing, business logic, and database access responsibilities. | Must |
| NFR-058 | Reusable frontend components shall be used for repeated interface elements. | Should |
| NFR-059 | Database schema changes shall be maintained through version-controlled migration scripts or equivalent documented scripts. | Must |
| NFR-060 | API endpoints shall be documented in the project API documentation. | Must |
| NFR-061 | Environment configuration requirements shall be documented without exposing actual secrets. | Must |
| NFR-062 | Source code changes shall be tracked using Git version control. | Must |
| NFR-063 | Significant development activities shall be documented in the project journal. | Must |
| NFR-064 | Critical business logic shall have corresponding automated or documented repeatable tests. | Must |

## 4.11 Data Integrity Requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-065 | The database shall enforce primary key uniqueness. | Must |
| NFR-066 | Relevant relationships shall be protected using foreign key constraints. | Must |
| NFR-067 | Mandatory database attributes shall enforce appropriate nullability constraints. | Must |
| NFR-068 | Invalid quantities and unsupported status values shall be rejected. | Must |
| NFR-069 | Custody event sequence numbers shall be unique within each batch. | Must |
| NFR-070 | Custody event hashes shall use a consistent SHA-256 representation. | Must |
| NFR-071 | System-generated timestamps shall use a consistent UTC-based representation. | Must |
| NFR-072 | Historical custody records shall be protected against ordinary application-level updates and deletions. | Must |

## 4.12 Privacy Requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-073 | The system shall collect only account information required for its documented functions. | Must |
| NFR-074 | Public responses shall expose only approved traceability fields. | Must |
| NFR-075 | Passwords and authentication tokens shall not be included in application logs. | Must |
| NFR-076 | Access to private account information shall be restricted to authorized users. | Must |

## 4.13 Logging and Monitoring Requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-077 | The backend shall record relevant application errors. | Must |
| NFR-078 | The system shall record security-relevant authentication failures without logging credentials. | Must |
| NFR-079 | Relevant administrative account management activities shall be auditable. | Must |
| NFR-080 | Application logs shall include timestamps and sufficient context for troubleshooting. | Must |
| NFR-081 | The backend shall provide a health-check endpoint that does not expose sensitive information. | Should |

## 4.14 Portability Requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-082 | The application shall support local development using documented installation instructions. | Must |
| NFR-083 | Deployment-specific configuration shall be separated from application source code. | Must |
| NFR-084 | The database schema shall use supported PostgreSQL features. | Must |
| NFR-085 | Project dependencies shall be recorded in version-controlled dependency manifests and lock files. | Must |

## 4.15 Baseline Performance Test Conditions

The proposed baseline performance evaluation shall use:

- 50 concurrent simulated users.
- At least 1000 registered product batches.
- At least 10000 custody events across the test dataset.
- Up to 100 custody events in selected verification batches.
- A 10-minute sustained test after application warm-up.
- A documented mix of authenticated and public requests.
- A documented application and database configuration.

Response-time measurements shall include the
95th percentile where specified.

Cold-start behavior shall be measured separately.

The test environment, workload distribution,
hardware or hosting configuration, and observed
results shall be documented in the testing report.

These targets represent proposed acceptance
criteria rather than measured system performance.

## 4.16 Non-functional Requirements Summary

| Requirement Category | Identifier Range | Count |
|---|---|---|
| Performance | NFR-001 to NFR-006 | 6 |
| Scalability | NFR-007 to NFR-010 | 4 |
| Security | NFR-011 to NFR-022 | 12 |
| Reliability | NFR-023 to NFR-029 | 7 |
| Availability and Recovery | NFR-030 to NFR-034 | 5 |
| Usability | NFR-035 to NFR-044 | 10 |
| Accessibility | NFR-045 to NFR-050 | 6 |
| Compatibility | NFR-051 to NFR-055 | 5 |
| Maintainability | NFR-056 to NFR-064 | 9 |
| Data Integrity | NFR-065 to NFR-072 | 8 |
| Privacy | NFR-073 to NFR-076 | 4 |
| Logging and Monitoring | NFR-077 to NFR-081 | 5 |
| Portability | NFR-082 to NFR-085 | 4 |
| Total | NFR-001 to NFR-085 | 85 |

All mandatory non-functional requirements shall
be mapped to appropriate verification methods
in the Requirements Traceability Matrix.

---

# 5. External Interface Requirements

## 5.1 Overview

This section defines the external interfaces required
for interaction between users, client devices,
application components, database services, and
supporting software libraries.

Each external interface requirement is assigned
a unique identifier using the EIR prefix.

## 5.2 User Interface Requirements

### 5.2.1 General User Interface

| ID | Requirement | Priority |
|---|---|---|
| EIR-001 | The application shall provide a responsive web-based graphical user interface. | Must |
| EIR-002 | Authenticated users shall receive role-specific navigation menus. | Must |
| EIR-003 | The interface shall provide consistent typography, colors, buttons, and form components. | Must |
| EIR-004 | The interface shall display appropriate loading, success, error, and empty states. | Must |
| EIR-005 | The application shall provide a consistent header and navigation structure. | Must |
| EIR-006 | Unauthorized interface routes shall display an access-denied message or redirect users to an authorized page. | Must |

### 5.2.2 Authentication Interface

| ID | Requirement | Priority |
|---|---|---|
| EIR-007 | The login interface shall provide email and password input fields. | Must |
| EIR-008 | Password input shall be masked by default. | Must |
| EIR-009 | The login interface shall provide validation feedback for missing or invalid input. | Must |
| EIR-010 | Successful authentication shall redirect users to their authorized dashboard. | Must |
| EIR-011 | Authenticated interfaces shall provide a logout control. | Must |

### 5.2.3 Farmer Interface

| ID | Requirement | Priority |
|---|---|---|
| EIR-012 | The farmer dashboard shall display registered batches and relevant status summaries. | Must |
| EIR-013 | The batch registration interface shall provide product name, quantity, unit, harvest date, and origin fields. | Must |
| EIR-014 | The farmer interface shall provide batch details and custody history views. | Must |
| EIR-015 | The farmer interface shall provide a custody transfer form with an authorized distributor selection control. | Must |
| EIR-016 | The farmer interface shall display outgoing transfer statuses. | Must |

### 5.2.4 Distributor Interface

| ID | Requirement | Priority |
|---|---|---|
| EIR-017 | The distributor dashboard shall display incoming transfers and currently held batches. | Must |
| EIR-018 | The distributor interface shall provide transfer acceptance and rejection controls. | Must |
| EIR-019 | The movement recording interface shall provide appropriate location and movement information fields. | Must |
| EIR-020 | The distributor interface shall provide a custody transfer form with an authorized retailer selection control. | Must |
| EIR-021 | The distributor interface shall display batch details, custody history, and transfer statuses. | Must |

### 5.2.5 Retailer Interface

| ID | Requirement | Priority |
|---|---|---|
| EIR-022 | The retailer dashboard shall display incoming transfers and currently held batches. | Must |
| EIR-023 | The retailer interface shall provide transfer acceptance and rejection controls. | Must |
| EIR-024 | The retailer interface shall provide controls for updating product availability. | Must |
| EIR-025 | The retailer interface shall provide QR code generation and preview functionality. | Must |
| EIR-026 | The retailer interface shall provide a PNG QR code download control. | Must |

### 5.2.6 Consumer Interface

| ID | Requirement | Priority |
|---|---|---|
| EIR-027 | The consumer interface shall provide public traceability access without authentication. | Must |
| EIR-028 | The consumer interface shall provide a browser-based QR scanning option. | Must |
| EIR-029 | The consumer interface shall support direct access through a valid public traceability URL. | Must |
| EIR-030 | The public traceability page shall display approved product and origin information. | Must |
| EIR-031 | The public traceability page shall display custody events in chronological order. | Must |
| EIR-032 | The public traceability page shall display product availability and integrity verification results. | Must |
| EIR-033 | Invalid or unavailable traceability records shall display understandable error messages. | Must |

### 5.2.7 Administrator Interface

| ID | Requirement | Priority |
|---|---|---|
| EIR-034 | The administrator dashboard shall display relevant system-wide summary information. | Must |
| EIR-035 | The administrator interface shall provide account creation and role assignment controls. | Must |
| EIR-036 | The administrator interface shall provide account activation and deactivation controls. | Must |
| EIR-037 | The administrator interface shall provide system-wide batch and custody history views. | Must |
| EIR-038 | The administrator interface shall provide integrity verification controls and detailed verification results. | Must |
| EIR-039 | The administrator interface shall not provide ordinary controls for modifying or deleting historical custody records. | Must |

## 5.3 Hardware Interface Requirements

| ID | Requirement | Priority |
|---|---|---|
| EIR-040 | The application shall support standard desktop, laptop, tablet, and smartphone input interfaces. | Must |
| EIR-041 | Browser-based QR scanning shall support compatible device cameras through browser media APIs. | Must |
| EIR-042 | Camera access shall require explicit browser permission. | Must |
| EIR-043 | Camera denial or unavailability shall not prevent direct URL-based traceability access. | Must |
| EIR-044 | Generated QR codes shall be suitable for printing using standard printing devices. | Must |

The system shall not require dedicated barcode
scanners, GPS tracking devices, IoT sensors,
or specialized hardware.

## 5.4 Software Interface Requirements

### 5.4.1 Frontend and Backend Interface

| ID | Requirement | Priority |
|---|---|---|
| EIR-045 | The React frontend shall communicate with the Express backend through documented REST API endpoints. | Must |
| EIR-046 | Structured application request and response data shall use JSON unless another content type is required. | Must |
| EIR-047 | The frontend shall obtain its backend API base URL from environment-specific configuration. | Must |
| EIR-048 | Protected API requests shall include a valid authentication credential. | Must |
| EIR-049 | The backend shall validate authentication credentials independently of frontend route protection. | Must |
| EIR-050 | The frontend shall handle expired authentication sessions and unauthorized responses appropriately. | Must |

### 5.4.2 Database Interface

| ID | Requirement | Priority |
|---|---|---|
| EIR-051 | The Express backend shall communicate with PostgreSQL through a compatible database client or data access layer. | Must |
| EIR-052 | Database connection settings shall be supplied through secure environment configuration. | Must |
| EIR-053 | The frontend shall not establish direct connections to the PostgreSQL database. | Must |
| EIR-054 | Operations requiring atomic consistency shall use database transactions. | Must |
| EIR-055 | Database connections shall be managed through an appropriate connection management mechanism. | Must |

### 5.4.3 Authentication and Integrity Libraries

| ID | Requirement | Priority |
|---|---|---|
| EIR-056 | Password hashing and verification shall use a compatible bcrypt library. | Must |
| EIR-057 | Authentication token generation and validation shall use a compatible JWT library. | Must |
| EIR-058 | Custody event hashing shall use a supported SHA-256 implementation. | Must |
| EIR-059 | Hash generation and verification shall use the same documented canonical serialization rules. | Must |

### 5.4.4 QR Code Libraries

| ID | Requirement | Priority |
|---|---|---|
| EIR-060 | QR code generation shall use the qrcode library or a compatible equivalent. | Must |
| EIR-061 | Browser-based QR scanning shall use html5-qrcode or a compatible equivalent. | Must |
| EIR-062 | Generated QR codes shall encode the public traceability URL associated with the selected batch. | Must |
| EIR-063 | QR code scanning shall validate decoded content before initiating traceability navigation. | Must |

## 5.5 Communication Interface Requirements

| ID | Requirement | Priority |
|---|---|---|
| EIR-064 | The application shall use HTTP-based REST communication between the frontend and backend. | Must |
| EIR-065 | Production frontend and backend communication shall use HTTPS. | Must |
| EIR-066 | API requests and responses shall use appropriate HTTP methods and status codes. | Must |
| EIR-067 | JSON requests shall specify the appropriate Content-Type header. | Must |
| EIR-068 | Protected requests shall transmit JWT credentials using the documented authentication mechanism. | Must |
| EIR-069 | Cross-origin requests shall be restricted to explicitly authorized application origins where applicable. | Must |
| EIR-070 | Public traceability endpoints shall support read-only access without authentication. | Must |
| EIR-071 | Database network communication shall use secure transport when required by the deployment environment. | Must |
| EIR-072 | The application shall handle network failures and request timeouts without exposing sensitive information. | Must |

## 5.6 API Interface Conventions

### 5.6.1 HTTP Methods

| Method | Intended Purpose |
|---|---|
| GET | Retrieve authorized or public information |
| POST | Create records or initiate defined operations |
| PATCH | Update permitted attributes or resource states |
| DELETE | Reserved for explicitly authorized deletions where permitted |

Historical custody records shall not be exposed
through ordinary update or deletion endpoints.

### 5.6.2 HTTP Status Codes

| Status Code | Intended Meaning |
|---|---|
| 200 OK | Successful request |
| 201 Created | Resource created successfully |
| 400 Bad Request | Invalid request or input |
| 401 Unauthorized | Missing or invalid authentication |
| 403 Forbidden | Insufficient authorization |
| 404 Not Found | Requested resource unavailable |
| 409 Conflict | Conflicting resource state |
| 429 Too Many Requests | Request rate limit exceeded |
| 500 Internal Server Error | Unexpected server error |
| 503 Service Unavailable | Required service temporarily unavailable |

### 5.6.3 Proposed API Response Format

Successful JSON response example:

    {
      "success": true,
      "message": "Operation completed successfully",
      "data": {}
    }

Error JSON response example:

    {
      "success": false,
      "message": "Request could not be completed",
      "error": {
        "code": "VALIDATION_ERROR"
      }
    }

These examples establish proposed response
conventions. Endpoint-specific request and
response schemas shall be documented in
docs/API-Documentation.md.

## 5.7 Interface Error Handling Requirements

| ID | Requirement | Priority |
|---|---|---|
| EIR-073 | The frontend shall display understandable messages for invalid user input. | Must |
| EIR-074 | The frontend shall handle authentication and authorization failures appropriately. | Must |
| EIR-075 | The application shall provide appropriate feedback for conflicting custody transfer operations. | Must |
| EIR-076 | The consumer interface shall handle invalid QR content and unavailable batch records. | Must |
| EIR-077 | Camera permission errors shall provide an alternative traceability access method. | Must |
| EIR-078 | Unexpected backend errors shall return sanitized error responses. | Must |
| EIR-079 | Failed state-changing operations shall not be displayed as successful. | Must |
| EIR-080 | The application shall distinguish integrity verification failures from service or communication errors. | Must |

## 5.8 External Interface Requirements Summary

| Interface Category | Identifier Range | Count |
|---|---|---|
| General User Interface | EIR-001 to EIR-006 | 6 |
| Authentication Interface | EIR-007 to EIR-011 | 5 |
| Farmer Interface | EIR-012 to EIR-016 | 5 |
| Distributor Interface | EIR-017 to EIR-021 | 5 |
| Retailer Interface | EIR-022 to EIR-026 | 5 |
| Consumer Interface | EIR-027 to EIR-033 | 7 |
| Administrator Interface | EIR-034 to EIR-039 | 6 |
| Hardware Interface | EIR-040 to EIR-044 | 5 |
| Software Interface | EIR-045 to EIR-063 | 19 |
| Communication Interface | EIR-064 to EIR-072 | 9 |
| Interface Error Handling | EIR-073 to EIR-080 | 8 |
| Total | EIR-001 to EIR-080 | 80 |

Detailed interface designs, API endpoint
specifications, and user interface wireframes
shall be maintained in the corresponding
system design documentation.

All mandatory external interface requirements
shall be mapped to appropriate verification
methods in the Requirements Traceability Matrix.

---

# 6. Data Requirements

## 6.1 Overview

FarmChain Trace shall maintain structured and
persistent data to support agricultural batch
registration, custody transfers, movement tracking,
product availability, public traceability,
user administration, and integrity verification.

PostgreSQL shall serve as the primary relational
database management system.

Each data requirement is assigned a unique
identifier using the DR prefix.

## 6.2 Logical Data Entities

The proposed logical data model consists of
the following primary entities.

| Entity | Purpose |
|---|---|
| Users | Stores authorized system accounts and roles |
| Batches | Stores agricultural batch information |
| CustodyTransfers | Stores custody transfer requests and decisions |
| CustodyLogs | Stores chronological hash-linked custody events |
| AuditLogs | Stores administrative and security-related activities |

CustodyTransfers and AuditLogs are supporting
entities introduced to satisfy the previously
defined functional and security requirements.

The final physical database schema shall be
documented in the system design and database
migration files.

## 6.3 User Data Requirements

| ID | Requirement | Priority |
|---|---|---|
| DR-001 | Each user account shall have a unique user identifier. | Must |
| DR-002 | Each user account shall contain a name and email address. | Must |
| DR-003 | User email addresses shall be unique after normalization. | Must |
| DR-004 | User passwords shall be stored only as secure password hashes. | Must |
| DR-005 | Each user account shall have one authorized operational role. | Must |
| DR-006 | Supported account roles shall include Farmer, Distributor, Retailer, and Administrator. | Must |
| DR-007 | Each user account shall contain an account activation status. | Must |
| DR-008 | User records shall contain creation and update timestamps. | Must |
| DR-009 | User identifiers referenced by historical records shall remain stable. | Must |
| DR-010 | Account deactivation shall preserve existing historical references. | Must |

### 6.3.1 Proposed User Attributes

| Attribute | Proposed Data Type | Constraint |
|---|---|---|
| user_id | UUID | Primary key |
| full_name | VARCHAR(150) | Not null |
| email | VARCHAR(254) | Unique, not null |
| password_hash | TEXT | Not null |
| role | VARCHAR(20) | Valid role |
| is_active | BOOLEAN | Not null |
| created_at | TIMESTAMPTZ | Not null |
| updated_at | TIMESTAMPTZ | Not null |

Public consumers shall not require stored user
accounts for traceability access.

## 6.4 Batch Data Requirements

| ID | Requirement | Priority |
|---|---|---|
| DR-011 | Each agricultural batch shall have a unique internal identifier. | Must |
| DR-012 | Each batch shall have a unique public traceability identifier. | Must |
| DR-013 | Each batch shall contain a product name. | Must |
| DR-014 | Each batch shall contain a positive quantity. | Must |
| DR-015 | Each batch shall contain a valid measurement unit. | Must |
| DR-016 | Each batch shall contain a valid harvest date. | Must |
| DR-017 | Each batch shall contain origin information. | Must |
| DR-018 | Each batch shall reference its registering farmer. | Must |
| DR-019 | Each batch shall reference its current custodian. | Must |
| DR-020 | Each batch shall maintain its current product availability status. | Must |
| DR-021 | Each batch shall contain creation and update timestamps. | Must |
| DR-022 | Each batch shall maintain its latest custody event hash. | Must |
| DR-023 | Each batch shall maintain its expected custody event count. | Must |
| DR-024 | Batch creation shall establish the initial custody event and verification reference atomically. | Must |
| DR-025 | Batch identifiers shall remain unchanged throughout the batch lifecycle. | Must |

### 6.4.1 Proposed Batch Attributes

| Attribute | Proposed Data Type | Constraint |
|---|---|---|
| batch_id | UUID | Primary key |
| public_id | UUID | Unique, not null |
| product_name | VARCHAR(150) | Not null |
| quantity | NUMERIC(12,3) | Greater than zero |
| unit | VARCHAR(30) | Not null |
| harvest_date | DATE | Not null |
| origin | VARCHAR(255) | Not null |
| farmer_id | UUID | Foreign key |
| current_custodian_id | UUID | Foreign key |
| availability_status | VARCHAR(20) | Valid status |
| latest_event_hash | CHAR(64) | Valid SHA-256 hash |
| event_count | INTEGER | Positive integer |
| created_at | TIMESTAMPTZ | Not null |
| updated_at | TIMESTAMPTZ | Not null |

The public identifier shall be generated using
a suitable random identifier generation mechanism.

Before retailer custody is established, product
availability shall not be presented as available
for retail purchase.

## 6.5 Custody Transfer Data Requirements

| ID | Requirement | Priority |
|---|---|---|
| DR-026 | Each custody transfer request shall have a unique identifier. | Must |
| DR-027 | Each transfer request shall reference an existing batch. | Must |
| DR-028 | Each transfer request shall reference the initiating custodian. | Must |
| DR-029 | Each transfer request shall reference the intended recipient. | Must |
| DR-030 | Each transfer request shall maintain a valid transfer status. | Must |
| DR-031 | Supported transfer statuses shall include Pending, Accepted, and Rejected. | Must |
| DR-032 | Each transfer request shall record its initiation timestamp. | Must |
| DR-033 | Completed transfer requests shall record their decision timestamp. | Must |
| DR-034 | Each batch shall have no more than one pending transfer request at a time. | Must |
| DR-035 | Transfer initiation shall not immediately change the current custodian. | Must |
| DR-036 | Accepted transfers shall update custody and create the corresponding custody event atomically. | Must |
| DR-037 | Rejected transfers shall preserve the existing custodian. | Must |

### 6.5.1 Proposed Custody Transfer Attributes

| Attribute | Proposed Data Type | Constraint |
|---|---|---|
| transfer_id | UUID | Primary key |
| batch_id | UUID | Foreign key |
| sender_id | UUID | Foreign key |
| recipient_id | UUID | Foreign key |
| status | VARCHAR(20) | Valid transfer status |
| requested_at | TIMESTAMPTZ | Not null |
| decided_at | TIMESTAMPTZ | Nullable while pending |

Transfer status transitions shall follow the
approved custody transfer business rules.

## 6.6 Custody Log Data Requirements

| ID | Requirement | Priority |
|---|---|---|
| DR-038 | Each custody event shall have a unique identifier. | Must |
| DR-039 | Each custody event shall reference an existing batch. | Must |
| DR-040 | Each custody event shall contain a positive sequence number. | Must |
| DR-041 | Event sequence numbers shall be unique within each batch. | Must |
| DR-042 | Each custody event shall contain a valid event type. | Must |
| DR-043 | Each custody event shall identify the responsible system user. | Must |
| DR-044 | Custody transfer events shall identify the previous and new custodians. | Must |
| DR-045 | Movement events shall contain the required location information. | Must |
| DR-046 | Each custody event shall contain a server-generated event timestamp. | Must |
| DR-047 | Each custody event shall contain its previous event hash. | Must |
| DR-048 | Each custody event shall contain its calculated SHA-256 hash. | Must |
| DR-049 | Event-specific data shall follow documented validation and serialization rules. | Must |
| DR-050 | Accepted transfer events shall reference the corresponding transfer request. | Must |
| DR-051 | Historical custody events shall not be modified through ordinary application operations. | Must |
| DR-052 | Historical custody events shall not be deleted through ordinary application operations. | Must |

### 6.6.1 Proposed Custody Log Attributes

| Attribute | Proposed Data Type | Constraint |
|---|---|---|
| log_id | UUID | Primary key |
| batch_id | UUID | Foreign key |
| sequence_number | INTEGER | Positive integer |
| event_type | VARCHAR(30) | Valid event type |
| actor_id | UUID | Foreign key |
| previous_custodian_id | UUID | Nullable for genesis event |
| new_custodian_id | UUID | Foreign key where applicable |
| transfer_id | UUID | Nullable foreign key |
| event_data | JSONB | Valid event-specific structure |
| event_timestamp | TIMESTAMPTZ | Not null |
| previous_hash | CHAR(64) | Valid hash or genesis value |
| current_hash | CHAR(64) | Valid SHA-256 hash |

### 6.6.2 Proposed Custody Event Types

| Event Type | Description |
|---|---|
| BATCH_CREATED | Initial batch registration and custody assignment |
| TRANSFER_ACCEPTED | Accepted transfer of custody |
| MOVEMENT_RECORDED | Recorded distributor movement or location |

Availability updates shall be stored in the
batch record. If availability updates are included
in the custody history, their event structure and
hashing rules shall be explicitly defined during
system design.

## 6.7 Audit Log Data Requirements

| ID | Requirement | Priority |
|---|---|---|
| DR-053 | Each persistent audit record shall have a unique identifier. | Must |
| DR-054 | Audit records shall identify the responsible actor when available. | Must |
| DR-055 | Audit records shall identify the recorded action. | Must |
| DR-056 | Audit records shall identify the affected resource where applicable. | Must |
| DR-057 | Audit records shall contain a server-generated timestamp. | Must |
| DR-058 | Audit records shall contain an appropriate action outcome. | Must |
| DR-059 | Audit records shall not contain plaintext passwords or complete authentication tokens. | Must |
| DR-060 | Audit records shall be accessible only through authorized administrative or operational mechanisms. | Must |

### 6.7.1 Proposed Audit Log Attributes

| Attribute | Proposed Data Type | Constraint |
|---|---|---|
| audit_id | UUID | Primary key |
| actor_id | UUID | Nullable foreign key |
| action | VARCHAR(100) | Not null |
| resource_type | VARCHAR(50) | Nullable |
| resource_id | UUID | Nullable |
| outcome | VARCHAR(30) | Not null |
| details | JSONB | Sanitized metadata |
| created_at | TIMESTAMPTZ | Not null |

## 6.8 Data Relationship Requirements

| ID | Requirement | Priority |
|---|---|---|
| DR-061 | One farmer may register multiple agricultural batches. | Must |
| DR-062 | Each batch shall reference exactly one registering farmer. | Must |
| DR-063 | One authorized custodian may hold multiple batches. | Must |
| DR-064 | Each batch shall have exactly one current custodian. | Must |
| DR-065 | One batch may have multiple custody transfer requests. | Must |
| DR-066 | Each custody transfer request shall belong to exactly one batch. | Must |
| DR-067 | One batch shall have one or more custody events after successful registration. | Must |
| DR-068 | Each custody event shall belong to exactly one batch. | Must |
| DR-069 | One user may be associated with multiple custody events and audit records. | Must |
| DR-070 | Each accepted transfer shall correspond to exactly one accepted transfer custody event. | Must |

### 6.8.1 Logical Relationship Summary

| Parent Entity | Child Entity | Cardinality |
|---|---|---|
| Users | Batches as farmer | One-to-many |
| Users | Batches as current custodian | One-to-many |
| Users | CustodyTransfers as sender | One-to-many |
| Users | CustodyTransfers as recipient | One-to-many |
| Batches | CustodyTransfers | One-to-many |
| Batches | CustodyLogs | One-to-many |
| Users | CustodyLogs as actor | One-to-many |
| CustodyTransfers | CustodyLogs | One-to-zero-or-one |
| Users | AuditLogs | One-to-many |

The detailed Entity Relationship Diagram shall
represent these relationships, role restrictions,
optional references, and cardinalities.

## 6.9 Data Validation Requirements

| ID | Requirement | Priority |
|---|---|---|
| DR-071 | Mandatory data fields shall reject missing values. | Must |
| DR-072 | Text fields shall enforce documented length limits. | Must |
| DR-073 | Email addresses shall undergo format validation and normalization. | Must |
| DR-074 | Batch quantities shall reject zero and negative values. | Must |
| DR-075 | Batch quantities shall conform to the supported numeric precision. | Must |
| DR-076 | Harvest dates shall reject invalid calendar dates and future dates. | Must |
| DR-077 | Measurement units shall conform to the supported unit definitions. | Must |
| DR-078 | Role values shall conform to the authorized role definitions. | Must |
| DR-079 | Transfer statuses shall conform to the authorized status definitions. | Must |
| DR-080 | Availability statuses shall conform to the authorized status definitions. | Must |
| DR-081 | Referenced identifiers shall correspond to valid records where required. | Must |
| DR-082 | Event-specific data shall be validated before custody event creation. | Must |
| DR-083 | Hash values shall conform to the documented SHA-256 representation. | Must |
| DR-084 | Server-side validation shall remain mandatory regardless of frontend validation. | Must |

## 6.10 Database Integrity Requirements

| ID | Requirement | Priority |
|---|---|---|
| DR-085 | Each primary database entity shall have a primary key. | Must |
| DR-086 | Required entity relationships shall enforce foreign key constraints. | Must |
| DR-087 | Mandatory attributes shall enforce appropriate nullability constraints. | Must |
| DR-088 | Unique account and public traceability identifiers shall enforce uniqueness constraints. | Must |
| DR-089 | Batch quantity constraints shall prevent invalid stored quantities. | Must |
| DR-090 | Role and status attributes shall enforce valid stored values. | Must |
| DR-091 | Batch and event sequence combinations shall enforce uniqueness. | Must |
| DR-092 | Pending transfer uniqueness shall be enforced using an appropriate database constraint. | Must |
| DR-093 | Accepted transfer event references shall prevent duplicate custody events for the same transfer. | Must |
| DR-094 | Custody-changing operations shall use concurrency-safe database transactions. | Must |
| DR-095 | Failed transactions shall roll back incomplete state changes. | Must |
| DR-096 | Referenced historical records shall be protected against unintended cascading deletion. | Must |
| DR-097 | Database indexes shall support frequently used retrieval and filtering operations. | Must |
| DR-098 | Database schema changes shall be maintained through version-controlled migration files. | Must |

## 6.11 Data Lifecycle and Retention Requirements

| ID | Requirement | Priority |
|---|---|---|
| DR-099 | Batch records shall remain traceable throughout the supported batch lifecycle. | Must |
| DR-100 | Account deactivation shall preserve required historical data relationships. | Must |
| DR-101 | Completed transfer records shall remain available for authorized historical review. | Must |
| DR-102 | Historical custody records shall be retained throughout the project demonstration lifecycle. | Must |
| DR-103 | Audit records shall follow a documented retention policy. | Must |
| DR-104 | Data retention policies shall consider privacy and operational requirements. | Must |
| DR-105 | Data backup and recovery procedures shall be documented. | Must |
| DR-106 | Backup restoration shall preserve required entity relationships and custody verification references. | Must |
| DR-107 | Data recovery procedures shall include post-restoration integrity verification. | Must |
| DR-108 | Public traceability responses shall expose only approved public attributes. | Must |

Production retention periods shall be determined
before any deployment involving real operational
or personal data.

## 6.12 Data Representation Conventions

The following conventions are proposed for
consistent implementation across the system.

| Data Category | Convention |
|---|---|
| Internal identifiers | UUID |
| Public traceability identifiers | Random UUID |
| Date-only values | ISO 8601 date format |
| Event timestamps | UTC with timezone-aware storage |
| API timestamps | ISO 8601 representation |
| Quantities | Fixed-precision decimal values |
| Password storage | bcrypt password hash |
| Integrity hashes | Lowercase hexadecimal SHA-256 |
| Genesis previous hash | 64 hexadecimal zero characters |
| Structured event data | Validated JSON |
| Database schema | Version-controlled PostgreSQL migrations |

The canonical hash serialization specification
shall define field ordering, null representation,
numeric representation, timestamp normalization,
character encoding, and event data ordering.

## 6.13 Data Requirements Summary

| Category | Identifier Range | Count |
|---|---|---|
| User Data | DR-001 to DR-010 | 10 |
| Batch Data | DR-011 to DR-025 | 15 |
| Custody Transfer Data | DR-026 to DR-037 | 12 |
| Custody Log Data | DR-038 to DR-052 | 15 |
| Audit Log Data | DR-053 to DR-060 | 8 |
| Data Relationships | DR-061 to DR-070 | 10 |
| Data Validation | DR-071 to DR-084 | 14 |
| Database Integrity | DR-085 to DR-098 | 14 |
| Data Lifecycle and Retention | DR-099 to DR-108 | 10 |
| Total | DR-001 to DR-108 | 108 |

All mandatory data requirements shall be mapped
to database design components, implementation
modules, and appropriate verification methods.

The proposed attributes and data types shall
undergo technical review before the physical
database schema is finalized.

---

# 7. Security Requirements

## 7.1 Overview

FarmChain Trace shall protect accounts, batches, custody records, administrative operations and public traceability. Backend and database controls are mandatory; frontend restrictions alone are insufficient. Security requirements use the SEC prefix.

## 7.2 Authentication Security

| ID | Requirement | Priority |
|---|---|---|
| SEC-001 | The system shall require authentication for protected functionality. | Must |
| SEC-002 | The system shall validate credentials against authorized accounts. | Must |
| SEC-003 | The system shall reject inactive accounts at login. | Must |
| SEC-004 | The system shall return generic authentication errors. | Must |
| SEC-005 | The system shall avoid disclosing whether an account exists. | Must |
| SEC-006 | The system shall rate-limit login endpoints. | Must |
| SEC-007 | The system shall log authentication failures without credentials. | Must |
| SEC-008 | The system shall transmit credentials over HTTPS in production. | Must |
| SEC-009 | The system shall validate authentication server-side for protected requests. | Must |
| SEC-010 | The system shall allow unauthenticated public traceability access. | Must |

## 7.3 Password Security

| ID | Requirement | Priority |
|---|---|---|
| SEC-011 | The system shall never store plaintext passwords. | Must |
| SEC-012 | The system shall hash passwords using bcrypt. | Must |
| SEC-013 | The system shall use a bcrypt work factor of at least 10. | Must |
| SEC-014 | The system shall use independently generated salts. | Must |
| SEC-015 | The system shall use supported bcrypt password verification. | Must |
| SEC-016 | The system shall exclude password hashes from API responses. | Must |
| SEC-017 | The system shall exclude passwords from application and audit logs. | Must |
| SEC-018 | The system shall enforce the documented password policy at account creation. | Must |
| SEC-019 | The system shall mask password inputs by default. | Must |
| SEC-020 | The system shall reject passwords exceeding bcrypt's supported byte limit without truncation. | Must |

### 7.3.1 Proposed Password Policy

Minimum length: 12 characters. Maximum: 72 UTF-8 bytes for direct bcrypt hashing. Minimum work factor: 10; review against deployment performance.

## 7.4 JWT and Session Security

| ID | Requirement | Priority |
|---|---|---|
| SEC-021 | The system shall use signed JSON Web Tokens. | Must |
| SEC-022 | The system shall store signing credentials outside source code. | Must |
| SEC-023 | The system shall verify token signatures. | Must |
| SEC-024 | The system shall enforce the configured signing algorithm. | Must |
| SEC-025 | The system shall reject unsigned or improperly signed tokens. | Must |
| SEC-026 | The system shall include token expiration times. | Must |
| SEC-027 | The system shall reject expired tokens. | Must |
| SEC-028 | The system shall validate required claims and expected values. | Must |
| SEC-029 | The system shall exclude passwords and sensitive personal information from token payloads. | Must |
| SEC-030 | The system shall verify current account activation on protected requests. | Must |
| SEC-031 | The system shall use trusted server-side role information for authorization. | Must |
| SEC-032 | The system shall exclude tokens from logs and public URLs. | Must |
| SEC-033 | The system shall remove client authentication state at logout. | Must |
| SEC-034 | The system shall address relevant XSS and CSRF risks in token storage design. | Must |
| SEC-035 | The system shall require reauthentication after invalid or expired sessions. | Must |

### 7.4.1 Proposed JWT Configuration

HS256 with a cryptographically random secret of at least 256 bits; 30-minute access tokens; required claims: sub, iat, exp, iss, aud. Final token storage and transport remain subject to design review. Client logout alone does not revoke issued tokens; account deactivation must block subsequent protected requests.

## 7.5 Authorization and Access Control

| ID | Requirement | Priority |
|---|---|---|
| SEC-036 | The system shall enforce backend role-based access control. | Must |
| SEC-037 | The system shall deny protected requests lacking required authorization. | Must |
| SEC-038 | The system shall check authorization independently of frontend navigation. | Must |
| SEC-039 | The system shall restrict farmer access according to ownership and custody relationships. | Must |
| SEC-040 | The system shall restrict distributor custody operations to authorized batches. | Must |
| SEC-041 | The system shall restrict retailer availability and QR operations to authorized batches. | Must |
| SEC-042 | The system shall allow only the current authorized custodian to initiate transfers. | Must |
| SEC-043 | The system shall allow only the intended authorized recipient to decide pending transfers. | Must |
| SEC-044 | The system shall require administrator authorization for administrative operations. | Must |
| SEC-045 | The system shall prevent ordinary users from modifying their own roles. | Must |
| SEC-046 | The system shall prevent public consumers from performing protected state changes. | Must |
| SEC-047 | The system shall check resource authorization independently of resource identifiers. | Must |
| SEC-048 | The system shall prevent unauthorized disclosure of restricted resource information. | Must |
| SEC-049 | The system shall prevent ordinary custody history edits or deletion even by administrators. | Must |
| SEC-050 | The system shall prevent unauthorized state changes on authorization failure. | Must |

## 7.6 API and Input Security

| ID | Requirement | Priority |
|---|---|---|
| SEC-051 | The system shall validate external input server-side. | Must |
| SEC-052 | The system shall enforce documented request field types and constraints. | Must |
| SEC-053 | The system shall use parameterized queries or equivalent safe query mechanisms. | Must |
| SEC-054 | The system shall escape user-supplied content appropriately when rendering. | Must |
| SEC-055 | The system shall enforce appropriate request body size limits. | Must |
| SEC-056 | The system shall reject unsupported request content types where applicable. | Must |
| SEC-057 | The system shall reject unauthorized attribute modifications. | Must |
| SEC-058 | The system shall exclude stack traces and sensitive configuration from API errors. | Must |
| SEC-059 | The system shall restrict production CORS origins where applicable. | Must |
| SEC-060 | The system shall configure appropriate security-related HTTP headers. | Must |
| SEC-061 | The system shall implement CSRF protection if cookie authentication is selected. | Must |
| SEC-062 | The system shall apply appropriate abuse prevention and limits to public endpoints. | Must |
| SEC-063 | The system shall validate decoded QR content against trusted origins and traceability URL formats. | Must |
| SEC-064 | The system shall reject arbitrary client-controlled custody hashes and sequence numbers. | Must |
| SEC-065 | The system shall prevent unauthorized database changes on security validation failure. | Must |

## 7.7 Database Security

| ID | Requirement | Priority |
|---|---|---|
| SEC-066 | The system shall exclude database credentials from Git. | Must |
| SEC-067 | The system shall apply least privilege to runtime database accounts. | Must |
| SEC-068 | The system shall never expose database credentials to the frontend. | Must |
| SEC-069 | The system shall restrict database access to authorized components. | Must |
| SEC-070 | The system shall use secure database transport as required by deployment architecture. | Must |
| SEC-071 | The system shall avoid unnecessary public database exposure. | Must |
| SEC-072 | The system shall separate migration and runtime privileges where supported. | Must |
| SEC-073 | The system shall enforce database relationship and uniqueness constraints. | Must |
| SEC-074 | The system shall use atomic transactions for custody changes. | Must |
| SEC-075 | The system shall protect database backups from unauthorized access. | Must |

## 7.8 Custody History and Hash-chain Security

| ID | Requirement | Priority |
|---|---|---|
| SEC-076 | The system shall generate custody hashes in trusted backend logic. | Must |
| SEC-077 | The system shall use SHA-256 for custody event hashes. | Must |
| SEC-078 | The system shall follow documented canonical serialization rules. | Must |
| SEC-079 | The system shall link non-genesis events to the preceding event hash. | Must |
| SEC-080 | The system shall use the predefined genesis previous hash. | Must |
| SEC-081 | The system shall assign event sequences in trusted backend logic. | Must |
| SEC-082 | The system shall prevent conflicting concurrent sequence assignments. | Must |
| SEC-083 | The system shall atomically create events and update verification references. | Must |
| SEC-084 | The system shall protect historical events from ordinary application modification. | Must |
| SEC-085 | The system shall protect historical events from ordinary application deletion. | Must |
| SEC-086 | The system shall recompute stored event hashes during verification. | Must |
| SEC-087 | The system shall validate sequence continuity and previous hash references. | Must |
| SEC-088 | The system shall compare final hash and event count with the maintained batch reference. | Must |
| SEC-089 | The system shall report detected inconsistencies as integrity failures. | Must |
| SEC-090 | The system shall never report verification errors as successful verification. | Must |
| SEC-091 | The system shall keep integrity verification read-only. | Must |
| SEC-092 | The system shall restrict detailed diagnostics to authorized users. | Must |
| SEC-093 | The system shall exclude sensitive internal details from public integrity results. | Must |
| SEC-094 | The system shall avoid representing integrity verification as proof of physical authenticity. | Must |
| SEC-095 | The system shall document centralized hash-chain limitations. | Must |

### 7.8.1 Hash-chain Security Limitations

The centralized hash chain is tamper-evident, not tamper-proof. A privileged attacker rewriting both the chain and verification reference may evade detection. Verification does not establish physical authenticity or truthfulness of submitted data.

## 7.9 Privacy and Public Data Protection

| ID | Requirement | Priority |
|---|---|---|
| SEC-096 | The system shall expose only approved public attributes. | Must |
| SEC-097 | The system shall exclude password hashes and credentials from public responses. | Must |
| SEC-098 | The system shall exclude private email addresses from public responses. | Must |
| SEC-099 | The system shall exclude internal administrative and audit information from public responses. | Must |
| SEC-100 | The system shall collect personal information only when necessary. | Must |
| SEC-101 | The system shall restrict protected account information to authorized operations. | Must |
| SEC-102 | The system shall exclude embedded personal information from public identifiers. | Must |
| SEC-103 | The system shall exclude credentials and private account information from QR codes. | Must |
| SEC-104 | The system shall avoid unnecessary personal information in logs. | Must |
| SEC-105 | The system shall consider privacy in retention and disposal procedures. | Must |

### 7.9.1 Proposed Public Data Exposure Policy

Use an explicit allowlist: public identifier, product name, quantity and unit, harvest date, approved origin, approved event types and locations, event timestamps, availability and simplified integrity result. Exclude internal account identifiers, private emails, password hashes, tokens, database credentials and audit records.

## 7.10 Secure Communication and Configuration

| ID | Requirement | Priority |
|---|---|---|
| SEC-106 | The system shall use HTTPS for production application communication. | Must |
| SEC-107 | The system shall supply sensitive configuration through secure environment variables or secret management. | Must |
| SEC-108 | The system shall exclude environment files containing real credentials from version control. | Must |
| SEC-109 | The system shall use placeholders in example environment files. | Must |
| SEC-110 | The system shall separate development and production configuration. | Must |
| SEC-111 | The system shall disable unnecessary production debugging. | Must |
| SEC-112 | The system shall exclude secrets from public frontend bundles. | Must |
| SEC-113 | The system shall document procedures for replacing compromised secrets. | Must |
| SEC-114 | The system shall use supported runtime and dependency versions in production. | Must |
| SEC-115 | The system shall review known relevant dependency vulnerabilities before deployment. | Must |

## 7.11 Security Logging and Monitoring

| ID | Requirement | Priority |
|---|---|---|
| SEC-116 | The system shall record authentication failures using sanitized logs. | Must |
| SEC-117 | The system shall record administrative account creation and activation changes. | Must |
| SEC-118 | The system shall record security-relevant authorization failures where appropriate. | Must |
| SEC-119 | The system shall include timestamps and relevant action context in security records. | Must |
| SEC-120 | The system shall exclude plaintext passwords and complete tokens from security logs. | Must |
| SEC-121 | The system shall protect persistent audit records from unauthorized access. | Must |
| SEC-122 | The system shall record detected custody integrity failures for authorized review. | Must |
| SEC-123 | The system shall record unexpected security errors without exposing sensitive information. | Must |
| SEC-124 | The system shall follow documented operational and privacy retention policies for logs. | Must |
| SEC-125 | The system shall document security incident handling before final deployment. | Must |

## 7.12 Security Verification Requirements

| ID | Requirement | Priority |
|---|---|---|
| SEC-126 | The system shall test valid and invalid login scenarios. | Must |
| SEC-127 | The system shall test inactive account rejection. | Must |
| SEC-128 | The system shall test invalid JWT signatures and expired token rejection. | Must |
| SEC-129 | The system shall test role-based endpoint restrictions. | Must |
| SEC-130 | The system shall test unauthorized resource access rejection. | Must |
| SEC-131 | The system shall test rejection of unauthorized custody transfers. | Must |
| SEC-132 | The system shall test malformed and invalid request rejection. | Must |
| SEC-133 | The system shall test detection of modified custody event data. | Must |
| SEC-134 | The system shall test detection of missing or inconsistent custody events. | Must |
| SEC-135 | The system shall test that public APIs do not disclose restricted account information. | Must |
| SEC-136 | The system shall review configuration to verify real secrets are excluded from version control. | Must |
| SEC-137 | The system shall use authorized test environments and synthetic test data for security tests. | Must |
| SEC-138 | The system shall resolve critical security defects before final acceptance. | Must |
| SEC-139 | The system shall record security test outcomes in project test documentation. | Must |
| SEC-140 | The system shall map mandatory security requirements to verification methods in the traceability matrix. | Must |

## 7.13 Security Requirements Summary

| Category | Identifier Range | Count |
|---|---|---|
| Authentication Security | SEC-001 to SEC-010 | 10 |
| Password Security | SEC-011 to SEC-020 | 10 |
| JWT and Session Security | SEC-021 to SEC-035 | 15 |
| Authorization and Access Control | SEC-036 to SEC-050 | 15 |
| API and Input Security | SEC-051 to SEC-065 | 15 |
| Database Security | SEC-066 to SEC-075 | 10 |
| Custody History and Hash-chain Security | SEC-076 to SEC-095 | 20 |
| Privacy and Public Data Protection | SEC-096 to SEC-105 | 10 |
| Secure Communication and Configuration | SEC-106 to SEC-115 | 10 |
| Security Logging and Monitoring | SEC-116 to SEC-125 | 10 |
| Security Verification Requirements | SEC-126 to SEC-140 | 15 |
| Total | SEC-001 to SEC-140 | 140 |

Proposed security configurations require technical review. Documented requirements are not evidence of implemented or tested controls.

---

# 8. Business Rules

## 8.1 Overview

The following mandatory business rules define permitted operations and domain invariants for FarmChain Trace. They complement existing functional, data and security requirements and are subject to cross-reference review.

## 8.2 User Account Rules

| ID | Business Rule |
|---|---|
| BR-001 | Operational users must have an account before accessing protected functions. |
| BR-002 | Each account must have a unique normalized email address. |
| BR-003 | An account must be associated with one supported operational role. |
| BR-004 | Only active accounts may perform protected operations. |
| BR-005 | Account credentials must not be shared between users. |
| BR-006 | Account deactivation must preserve historical references. |
| BR-007 | Consumers do not require an account for public traceability. |
| BR-008 | Account creation must follow the authorized administrative workflow. |
| BR-009 | Account credentials must not appear in public traceability records. |
| BR-010 | The last active administrator must not be deactivated. |

## 8.3 Role and Authorization Rules

| ID | Business Rule |
|---|---|
| BR-011 | Permissions must be determined by the authenticated account role. |
| BR-012 | Farmers may register batches under their own identity. |
| BR-013 | Farmers may initiate transfers only for batches in their custody. |
| BR-014 | Distributors may record movement only for batches in their custody. |
| BR-015 | Distributors may initiate transfers only to eligible retailers. |
| BR-016 | Retailers may manage availability only for batches in their custody. |
| BR-017 | Only the intended eligible recipient may decide a pending transfer. |
| BR-018 | Consumers may retrieve only approved public information. |
| BR-019 | Administrators may monitor all batches without ordinary historical editing privileges. |
| BR-020 | Knowing a resource identifier does not grant permission to modify it. |

## 8.4 Batch Registration Rules

| ID | Business Rule |
|---|---|
| BR-021 | Each registered batch must have a unique internal identifier. |
| BR-022 | Each batch must have a unique public traceability identifier. |
| BR-023 | Each batch must identify its originating farmer. |
| BR-024 | A batch must identify its product name. |
| BR-025 | A batch quantity must be positive. |
| BR-026 | A batch must specify a supported quantity unit. |
| BR-027 | A batch must specify a valid harvest date. |
| BR-028 | A harvest date must not be in the future. |
| BR-029 | A batch must specify its origin. |
| BR-030 | The originating farmer must be the initial custodian. |
| BR-031 | Registration must create an initial custody event. |
| BR-032 | Registration must not succeed without its initial custody event. |
| BR-033 | Batch identifiers must remain stable throughout the traceability lifecycle. |
| BR-034 | A batch must not be offered as available before retailer custody. |
| BR-035 | Batch registration must not imply independent verification of physical product authenticity. |

## 8.5 Custody Transfer Rules

| ID | Business Rule |
|---|---|
| BR-036 | A farmer may transfer a batch to an eligible distributor. |
| BR-037 | A distributor may transfer a batch to an eligible retailer. |
| BR-038 | A consumer cannot receive custody through the system. |
| BR-039 | A retailer cannot initiate a further custody transfer within the defined scope. |
| BR-040 | Only the current custodian may initiate a transfer. |
| BR-041 | A transfer must identify one existing batch. |
| BR-042 | A transfer must identify its sender. |
| BR-043 | A transfer must identify its intended recipient. |
| BR-044 | The intended recipient must be active when a transfer is initiated. |
| BR-045 | A transfer must follow the permitted role progression. |
| BR-046 | A newly initiated transfer must be pending. |
| BR-047 | A batch may have at most one pending transfer. |
| BR-048 | A pending transfer does not change current custody. |
| BR-049 | Only the intended recipient may accept a pending transfer. |
| BR-050 | Only the intended recipient may reject a pending transfer. |
| BR-051 | The recipient must remain eligible when accepting a transfer. |
| BR-052 | Acceptance must change custody and create its corresponding custody event atomically. |
| BR-053 | Rejection must preserve the existing custodian. |
| BR-054 | A decided transfer must not be processed again. |
| BR-055 | Concurrent decisions must not produce multiple successful custody changes for one transfer. |

## 8.6 Distributor Movement Rules

| ID | Business Rule |
|---|---|
| BR-056 | A distributor must hold current custody to record movement. |
| BR-057 | A movement record must refer to an existing batch. |
| BR-058 | A movement record must include the required location information. |
| BR-059 | A movement record must identify the responsible actor. |
| BR-060 | A movement record must have a server-assigned event timestamp. |
| BR-061 | A movement event must be appended to the batch history. |
| BR-062 | A movement event must not independently change custody. |
| BR-063 | A movement event must follow the batch event sequence. |
| BR-064 | Movement history must not be overwritten through ordinary operations. |
| BR-065 | Recorded locations represent submitted information rather than independently verified GPS evidence. |

## 8.7 Retailer Availability Rules

| ID | Business Rule |
|---|---|
| BR-066 | Availability management is restricted to the current retailer custodian. |
| BR-067 | A retailer must accept custody before managing availability. |
| BR-068 | Availability must use the supported Available or Unavailable states. |
| BR-069 | A batch outside retailer custody must not be presented as available. |
| BR-070 | Availability changes must refer to an existing batch. |
| BR-071 | Availability changes must be authorized on the server. |
| BR-072 | Availability changes must update the applicable batch timestamp. |
| BR-073 | Availability changes must not independently change custody. |
| BR-074 | Public traceability must reflect the current recorded availability. |
| BR-075 | Availability indicates a recorded status rather than a guarantee of physical stock. |

## 8.8 QR Code Rules

| ID | Business Rule |
|---|---|
| BR-076 | A retailer must hold current custody to generate a batch QR code. |
| BR-077 | A QR code must identify a single batch public traceability URL. |
| BR-078 | Repeated QR generation for a batch must refer to the same public record. |
| BR-079 | A QR code must not contain account credentials. |
| BR-080 | A QR code must not expose private account information. |
| BR-081 | A QR code must support access to the public traceability interface. |
| BR-082 | QR generation must not change custody. |
| BR-083 | QR generation must not create a duplicate batch. |
| BR-084 | Invalid QR content must not be treated as a valid traceability record. |
| BR-085 | A QR code identifies a digital record rather than certifying the physical product. |

## 8.9 Consumer Traceability Rules

| ID | Business Rule |
|---|---|
| BR-086 | Public traceability must be accessible without operational authentication. |
| BR-087 | Public lookup must use the approved public batch identifier. |
| BR-088 | Public access must be read-only. |
| BR-089 | Public information must be limited to approved fields. |
| BR-090 | Public custody history must be presented in chronological sequence. |
| BR-091 | Public traceability must display the recorded product origin. |
| BR-092 | Public traceability must display the recorded availability status. |
| BR-093 | Public integrity results must distinguish inconsistency from verification unavailability. |
| BR-094 | Invalid or unknown public identifiers must not expose private records. |
| BR-095 | Public traceability must not claim independent certification of product authenticity. |

## 8.10 Hash-chain Integrity Rules

| ID | Business Rule |
|---|---|
| BR-096 | Each batch must have an independent custody hash chain. |
| BR-097 | The first custody event must use the defined genesis previous hash. |
| BR-098 | Each subsequent event must reference its predecessor hash. |
| BR-099 | Event hashes must use SHA-256. |
| BR-100 | Hash inputs must follow the documented canonical representation. |
| BR-101 | Event sequence numbers must be unique within a batch. |
| BR-102 | Custody events must be appended rather than ordinarily overwritten. |
| BR-103 | The latest event hash must be maintained consistently with the event history. |
| BR-104 | The expected event count must be maintained consistently with the event history. |
| BR-105 | Custody event insertion and verification reference updates must be atomic. |
| BR-106 | Verification must recompute event hashes and check predecessor links. |
| BR-107 | Verification must check event sequence completeness. |
| BR-108 | Verification must compare the final hash and event count with the maintained reference. |
| BR-109 | Verification must not modify historical custody events. |
| BR-110 | A successful consistency check must not be represented as proof against privileged rewriting or physical fraud. |

## 8.11 Administrative Rules

| ID | Business Rule |
|---|---|
| BR-111 | Administrative account management must require administrator authorization. |
| BR-112 | Account creation must assign a supported operational role. |
| BR-113 | Account activation and deactivation must follow the authorized workflow. |
| BR-114 | Administrative account management actions must be audited. |
| BR-115 | Administrators may inspect system-wide batch records. |
| BR-116 | Administrators may inspect custody transfer records. |
| BR-117 | Administrators may initiate read-only integrity verification. |
| BR-118 | Detailed integrity diagnostics must be restricted to authorized users. |
| BR-119 | Administrative monitoring must not grant ordinary custody history modification rights. |
| BR-120 | Administrative audit records must not contain passwords or authentication tokens. |

## 8.12 Business Rules Summary

| Category | Count |
|---|---|
| User Account Rules | 10 |
| Role and Authorization Rules | 10 |
| Batch Registration Rules | 15 |
| Custody Transfer Rules | 20 |
| Distributor Movement Rules | 10 |
| Retailer Availability Rules | 10 |
| QR Code Rules | 10 |
| Consumer Traceability Rules | 10 |
| Hash-chain Integrity Rules | 15 |
| Administrative Rules | 10 |
| Total | 120 |

Business rules shall be cross-referenced to applicable requirements, design components and verification cases during traceability matrix preparation.

---

# 9. System Constraints

## 9.1 Overview

The following constraints define the technical, operational and project boundaries of FarmChain Trace. SC identifiers supplement existing requirements and do not replace them. Hosting choices remain subject to technical review.

## 9.2 Technology Constraints

| ID | Constraint |
|---|---|
| SC-001 | The web client shall use React. |
| SC-002 | The user interface shall use Tailwind CSS for styling. |
| SC-003 | The server shall use Node.js and Express. |
| SC-004 | Persistent application data shall use PostgreSQL. |
| SC-005 | Client-server communication shall use documented REST interfaces. |
| SC-006 | JSON shall be the default API data representation. |
| SC-007 | Password hashing shall use bcrypt. |
| SC-008 | Protected API authentication shall use signed JWTs. |
| SC-009 | Custody event hashing shall use SHA-256. |
| SC-010 | QR generation and scanning shall use compatible web libraries such as qrcode and html5-qrcode. |

## 9.3 Architecture Constraints

| ID | Constraint |
|---|---|
| SC-011 | The system shall follow a centralized client-server architecture. |
| SC-012 | The browser shall not connect directly to PostgreSQL. |
| SC-013 | Authorization decisions shall be enforced on the server. |
| SC-014 | Business logic shall be separated from presentation logic. |
| SC-015 | Database access shall be mediated by the backend data layer. |
| SC-016 | Public traceability shall use a read-only interface. |
| SC-017 | Each batch shall have an independent custody hash chain. |
| SC-018 | Hash-chain verification shall not require a distributed consensus network. |
| SC-019 | Environment-specific configuration shall be separated from application source. |
| SC-020 | Changes to documented interfaces shall be reflected in the API documentation. |

## 9.4 Database Constraints

| ID | Constraint |
|---|---|
| SC-021 | Persistent entities shall have stable primary keys. |
| SC-022 | Required entity relationships shall use foreign keys. |
| SC-023 | Public batch identifiers shall be unique. |
| SC-024 | Batch quantities shall be positive and respect the documented precision. |
| SC-025 | Custody event sequence numbers shall be unique within each batch. |
| SC-026 | At most one pending transfer shall exist per batch. |
| SC-027 | An accepted transfer shall correspond to exactly one acceptance event. |
| SC-028 | Batch creation and transfer acceptance shall use atomic transactions. |
| SC-029 | Ordinary application operations shall not delete historical custody records. |
| SC-030 | Schema changes shall be managed through documented migrations. |

## 9.5 Security and Privacy Constraints

| ID | Constraint |
|---|---|
| SC-031 | Production web communication shall use HTTPS. |
| SC-032 | Passwords shall not be stored in plaintext. |
| SC-033 | Secrets shall not be committed to the repository. |
| SC-034 | Protected requests shall validate authentication and authorization. |
| SC-035 | Public identifiers shall not substitute for authorization checks. |
| SC-036 | Public responses shall expose only approved traceability fields. |
| SC-037 | Passwords and authentication tokens shall not appear in application logs. |
| SC-038 | Database queries shall use parameterized operations. |
| SC-039 | Database credentials shall be restricted to authorized server processes. |
| SC-040 | Hash-chain results shall not be represented as proof of physical product authenticity. |

## 9.6 Operational Constraints

| ID | Constraint |
|---|---|
| SC-041 | Online traceability requires network access to the deployed service. |
| SC-042 | Browser-based camera scanning requires a compatible camera and permission. |
| SC-043 | Direct traceability URLs shall remain an alternative to camera scanning. |
| SC-044 | The system shall not depend on dedicated scanning hardware. |
| SC-045 | Custody transfers shall follow the documented farmer-distributor-retailer workflow. |
| SC-046 | A pending transfer shall not itself change current custody. |
| SC-047 | Movement recording shall be restricted to authorized distributors with current custody. |
| SC-048 | Retailer availability updates shall require authorized current retailer custody. |
| SC-049 | The system shall distinguish verification failures from service unavailability. |
| SC-050 | Physical product handling and the accuracy of manually entered origin data remain outside automated verification. |

## 9.7 Deployment Constraints

| ID | Constraint |
|---|---|
| SC-051 | The frontend shall be deployable as a web application. |
| SC-052 | The backend hosting environment shall support the selected Node.js runtime. |
| SC-053 | The database hosting environment shall support PostgreSQL. |
| SC-054 | Production credentials shall be supplied through secure configuration. |
| SC-055 | Production API origins shall be explicitly configured. |
| SC-056 | The deployed public traceability URL shall be reachable without login. |
| SC-057 | Database persistence shall not rely on ephemeral application storage. |
| SC-058 | Deployment instructions shall identify required environment variables. |
| SC-059 | Backup and restore procedures shall be documented before final demonstration. |
| SC-060 | Hosting provider selection shall account for service limits and project resources; provider availability is not guaranteed. |

## 9.8 Project Scope Constraints

| ID | Constraint |
|---|---|
| SC-061 | The project shall not implement a full blockchain network. |
| SC-062 | Cryptocurrency and token transactions are outside scope. |
| SC-063 | Payment processing is outside scope. |
| SC-064 | Machine learning and automated anomaly detection are outside scope. |
| SC-065 | AI-based product authenticity verification is outside scope. |
| SC-066 | Native mobile applications are outside scope. |
| SC-067 | Multilingual interfaces are outside the initial scope. |
| SC-068 | IoT sensor integration is outside scope. |
| SC-069 | Automated GPS tracking is outside scope. |
| SC-070 | Consumer accounts and consumer custody transfers are outside the initial scope. |

## 9.9 Development Constraints

| ID | Constraint |
|---|---|
| SC-071 | Source code and project documentation shall be maintained in Git. |
| SC-072 | The develop branch shall serve as the integration branch under the documented workflow. |
| SC-073 | Contributions shall be recorded using accurate authorship and actual work records. |
| SC-074 | Development journal entries shall be maintained with dates and relevant commit references. |
| SC-075 | README contribution records shall distinguish planned responsibilities from completed work. |
| SC-076 | The Notion workspace shall reflect verified project progress. |
| SC-077 | Dependencies shall be recorded using appropriate package manifests and lockfiles. |
| SC-078 | Critical requirements shall be mapped to verification cases in the traceability matrix. |
| SC-079 | Testing shall use authorized environments and appropriate synthetic data. |
| SC-080 | Proposed design decisions and performance targets shall not be reported as implemented or achieved without evidence. |

## 9.10 System Constraints Summary

| Category | Count |
|---|---:|
| Technology Constraints | 10 |
| Architecture Constraints | 10 |
| Database Constraints | 10 |
| Security and Privacy Constraints | 10 |
| Operational Constraints | 10 |
| Deployment Constraints | 10 |
| Project Scope Constraints | 10 |
| Development Constraints | 10 |
| Total | 80 |

Constraints shall be reviewed for consistency with the functional and non-functional requirements and mapped to applicable design and verification evidence.

---

# 10. Assumptions and Dependencies

## 10.1 Overview

This section documents assumptions and dependencies that influence the design, implementation, operation and verification of FarmChain Trace. Assumptions are identified using AS identifiers and dependencies using DEP identifiers. These statements remain subject to technical review.

## 10.2 General System Assumptions

| ID | Description |
|---|---|
| AS-001 | The system operates as a centralized web application. |
| AS-002 | The system supports the agricultural supply chain. |
| AS-003 | Farmers register agricultural product batches. |
| AS-004 | Distributors record authorized custody and movement events. |
| AS-005 | Retailers manage received batches and product availability. |
| AS-006 | Consumers access approved traceability information. |
| AS-007 | Administrators manage authorized system operations. |
| AS-008 | Users understand their assigned responsibilities. |
| AS-009 | Physical product handling occurs outside the application. |
| AS-010 | Traceability records depend on information supplied by authorized users. |

## 10.3 User Assumptions

| ID | Description |
|---|---|
| AS-011 | Authorized users possess valid account credentials. |
| AS-012 | Users have basic web browsing knowledge. |
| AS-013 | Users provide accurate registration information. |
| AS-014 | Farmers provide accurate product and harvest information. |
| AS-015 | Distributors provide accurate movement information. |
| AS-016 | Retailers maintain accurate availability information. |
| AS-017 | Users protect their account credentials. |
| AS-018 | Users report suspected unauthorized account activity. |
| AS-019 | Consumers can access a supported web browser. |
| AS-020 | Camera access is optional when a direct traceability URL is available. |

## 10.4 Operational Assumptions

| ID | Description |
|---|---|
| AS-021 | Physical custody transfers are coordinated by participating organizations. |
| AS-022 | Recipients confirm custody only after receiving the corresponding batch. |
| AS-023 | Custody events are recorded within a reasonable operational period. |
| AS-024 | Product batches retain their assigned identifiers. |
| AS-025 | QR labels remain associated with the correct physical batches. |
| AS-026 | Users follow the documented custody workflow. |
| AS-027 | Administrators review reported operational problems. |
| AS-028 | Network interruptions may temporarily prevent online operations. |
| AS-029 | Operational corrections follow authorized procedures. |
| AS-030 | Participating organizations cooperate in maintaining traceability records. |

## 10.5 Technical Assumptions

| ID | Description |
|---|---|
| AS-031 | Supported browsers provide required web application capabilities. |
| AS-032 | Client devices can establish network connections to the application. |
| AS-033 | The backend runs in a supported Node.js environment. |
| AS-034 | PostgreSQL supports required relational database operations. |
| AS-035 | Deployment environments support secure configuration. |
| AS-036 | Cryptographic libraries provide SHA-256 functionality. |
| AS-037 | Password hashing libraries support bcrypt. |
| AS-038 | JWT libraries support signature and expiration validation. |
| AS-039 | Compatible devices support browser camera access when permitted. |
| AS-040 | Development environments support Git and package management. |

## 10.6 Data Assumptions

| ID | Description |
|---|---|
| AS-041 | Each batch has a unique system identifier. |
| AS-042 | Public traceability identifiers remain stable. |
| AS-043 | Authorized users provide required data fields. |
| AS-044 | Harvest dates represent the information declared by farmers. |
| AS-045 | Quantities and units follow documented validation rules. |
| AS-046 | Server timestamps are used for recorded custody events. |
| AS-047 | Database transactions support atomic state changes. |
| AS-048 | Historical custody events are retained according to documented policies. |
| AS-049 | Hash-chain verification depends on consistent canonical serialization. |
| AS-050 | Hash-chain consistency does not establish physical product authenticity. |

## 10.7 Software Dependencies

| ID | Description |
|---|---|
| DEP-001 | React supports frontend application development. |
| DEP-002 | Tailwind CSS supports frontend styling. |
| DEP-003 | Node.js provides the backend runtime. |
| DEP-004 | Express supports REST API implementation. |
| DEP-005 | A compatible PostgreSQL client supports database communication. |
| DEP-006 | bcrypt supports password hashing. |
| DEP-007 | A compatible JWT library supports token operations. |
| DEP-008 | Node.js cryptographic functionality supports SHA-256 hashing. |
| DEP-009 | A compatible QR generation library supports QR label creation. |
| DEP-010 | A compatible browser QR scanning library supports camera-based scanning. |

## 10.8 Infrastructure Dependencies

| ID | Description |
|---|---|
| DEP-011 | A supported PostgreSQL database service is required. |
| DEP-012 | A backend hosting environment is required. |
| DEP-013 | A frontend hosting environment is required. |
| DEP-014 | Reliable network connectivity supports online operations. |
| DEP-015 | HTTPS configuration is required for production communication. |
| DEP-016 | Secure environment variable configuration is required. |
| DEP-017 | Database backup facilities support recovery procedures. |
| DEP-018 | Persistent database storage supports historical records. |
| DEP-019 | Hosting resources must support the selected demonstration workload. |
| DEP-020 | Deployment environments must support documented runtime versions. |

## 10.9 External Service Dependencies

| ID | Description |
|---|---|
| DEP-021 | GitHub supports remote source code management. |
| DEP-022 | Notion supports project planning and documentation tracking. |
| DEP-023 | Package registries support dependency installation. |
| DEP-024 | Hosting providers support application deployment. |
| DEP-025 | Database providers support managed database operations where selected. |
| DEP-026 | Browser vendors maintain supported browser capabilities. |
| DEP-027 | Operating systems provide compatible camera permissions. |
| DEP-028 | DNS services support deployed application addressing. |
| DEP-029 | Certificate services support HTTPS configuration. |
| DEP-030 | External service availability may affect development or deployment. |

## 10.10 Project Dependencies

| ID | Description |
|---|---|
| DEP-031 | Team members coordinate assigned development responsibilities. |
| DEP-032 | Requirements are reviewed before final implementation decisions. |
| DEP-033 | System design artifacts guide application implementation. |
| DEP-034 | Database migrations establish the required schema. |
| DEP-035 | API documentation supports frontend and backend integration. |
| DEP-036 | Test cases support requirements verification. |
| DEP-037 | Git history records completed repository changes. |
| DEP-038 | The development journal records actual development activities. |
| DEP-039 | Deployment depends on successful integration and configuration. |
| DEP-040 | Final acceptance depends on documented verification and supervisor review. |

## 10.11 Risks and Mitigation Strategies

| Risk | Proposed mitigation |

|---|---|

| Inaccurate user-entered data | Input validation and operational review |

| Unauthorized access | Authentication, authorization and security testing |

| Database failure | Backups and tested recovery procedures |

| Concurrent custody transfers | Transactions and concurrency controls |

| QR label damage | Direct traceability URL and label regeneration |

| Network interruption | Clear error handling and safe retry procedures |

| Hosting service interruption | Documented deployment and recovery procedures |

| Privileged database modification | Restricted access and integrity verification, with documented limitations |

| Integration delays | Incremental integration and documented API contracts |

| Dependency vulnerabilities | Dependency review and supported versions |

## 10.12 Assumptions and Dependencies Summary

| Category | Count |

|---|---:|

| Assumptions | 50 |

| Dependencies | 40 |

| Total | 90 |

The assumptions, dependencies and proposed mitigation strategies shall be reviewed during detailed design and project verification.

---

# 11. System Design References

## 11.1 Overview

This section identifies the planned system design artifacts for FarmChain Trace. The artifacts shall translate the documented requirements into an implementable system design.

System design references use SD identifiers. These identifiers represent planned design deliverables rather than additional functional requirements.

## 11.2 System Design Documentation Structure

The primary system design document is docs/System-Design.md. Supporting design artifacts are planned under docs/diagrams/. API specifications and traceability records are maintained in their respective documentation files.

## 11.3 System Design Artifact Register

| ID | Design Artifact | Purpose | Related Categories | Status |
|---|---|---|---|---|
| SD-001 | System Architecture Diagram | Frontend, backend, database and communication boundaries | FR, NFR, EIR, SC | Planned |
| SD-002 | System Context Diagram | System boundary, external actors and information exchange | FR, EIR | Planned |
| SD-003 | Use Case Diagram | Farmer, distributor, retailer, consumer and administrator interactions | FR, BR | Planned |
| SD-004 | Use Case Specifications | Actors, preconditions, main flows, alternative flows and postconditions | FR, BR | Planned |
| SD-005 | DFD Level 0 | Major processes, external entities and data stores | FR, DR | Planned |
| SD-006 | DFD Level 1 | Detailed authentication, batch, custody and traceability processes | FR, DR, BR | Planned |
| SD-007 | Entity Relationship Diagram | Logical entities, relationships and cardinalities | DR, BR | Planned |
| SD-008 | Database Schema | Tables, columns, keys, constraints and indexes | DR, SEC, SC | Planned |
| SD-009 | Data Dictionary | Attribute definitions, types, validation and sensitivity | DR, SEC | Planned |
| SD-010 | Class Diagram | Application domain classes, services and relationships | FR, DR | Planned |
| SD-011 | Authentication Sequence Diagram | Login, password verification, JWT issuance and authorization | FR, SEC | Planned |
| SD-012 | Batch Registration Sequence Diagram | Batch validation, creation and initial custody event | FR, DR, BR | Planned |
| SD-013 | Custody Transfer Sequence Diagram | Transfer initiation, acceptance, rejection and atomic updates | FR, DR, BR | Planned |
| SD-014 | QR Traceability Sequence Diagram | QR generation, scanning and public traceability retrieval | FR, EIR, SEC | Planned |
| SD-015 | Hash-chain Verification Sequence Diagram | Event retrieval, hash recomputation and verification results | FR, DR, SEC | Planned |
| SD-016 | Activity Diagrams | Role-specific workflows and decision points | FR, BR | Planned |
| SD-017 | State Machine Diagrams | Batch custody, transfer status and availability transitions | FR, DR, BR | Planned |
| SD-018 | Component Diagram | Frontend modules, backend services and database access components | FR, NFR, SC | Planned |
| SD-019 | Deployment Diagram | Client devices, hosting environments and database infrastructure | NFR, EIR, SC, DEP | Planned |
| SD-020 | Hash-chain Integrity Design | Canonical serialization, genesis hash, event linking and verification limitations | FR, DR, SEC | Planned |
| SD-021 | Role-based Access Control Design | Role permissions, resource ownership and authorization boundaries | FR, SEC, BR | Planned |
| SD-022 | REST API Design | Endpoints, request schemas, response schemas and status codes | FR, EIR, SEC | Planned |
| SD-023 | User Interface Wireframes | Role dashboards, forms, QR scanning and public traceability screens | FR, EIR, NFR | Planned |
| SD-024 | Security Architecture | Authentication, authorization, secure communication and data protection | SEC, NFR, SC | Planned |
| SD-025 | Requirements-to-Design Mapping | Mapping individual requirements to design artifacts and verification evidence | FR, NFR, EIR, DR, SEC, BR, SC | Planned |

## 11.4 Proposed Design File Locations

| Reference | Proposed File Location |
|---|---|
| Design 001 | `docs/diagrams/architecture.md` |
| Design 002 | `docs/diagrams/context.md` |
| Design 003 | `docs/diagrams/use-case.md` |
| Design 004 | `docs/diagrams/use-case-specifications.md` |
| Design 005 | `docs/diagrams/dfd-level-0.md` |
| Design 006 | `docs/diagrams/dfd-level-1.md` |
| Design 007 | `docs/diagrams/erd.md` |
| Design 008 | `docs/diagrams/database-schema.md` |
| Design 009 | `docs/diagrams/data-dictionary.md` |
| Design 010 | `docs/diagrams/class-diagram.md` |
| Design 011 | `docs/diagrams/sequence-authentication.md` |
| Design 012 | `docs/diagrams/sequence-batch.md` |
| Design 013 | `docs/diagrams/sequence-custody.md` |
| Design 014 | `docs/diagrams/sequence-qr.md` |
| Design 015 | `docs/diagrams/sequence-integrity.md` |
| Design 016 | `docs/diagrams/activity.md` |
| Design 017 | `docs/diagrams/state-machine.md` |
| Design 018 | `docs/diagrams/component.md` |
| Design 019 | `docs/diagrams/deployment.md` |
| Design 020 | `docs/diagrams/hash-chain.md` |
| Design 021 | `docs/diagrams/rbac.md` |
| Design 022 | `docs/API-Documentation.md` |
| Design 023 | `docs/diagrams/wireframes.md` |
| Design 024 | `docs/diagrams/security-architecture.md` |
| Design 025 | `docs/Traceability-Matrix.md` |

## 11.5 Architecture Design Principles

- Separate presentation, business logic and persistence layers.
- Enforce authorization on the backend.
- Use documented REST API contracts.
- Maintain relational database integrity.
- Protect historical custody events from ordinary modification.
- Apply secure configuration and least privilege.
- Keep the design within the approved project scope.

## 11.6 Requirements-to-Design Mapping

Each applicable requirement shall be mapped to one or more design artifacts during detailed system design. Category-level references in the artifact register are preliminary and do not establish complete individual requirement coverage.

The detailed mapping shall be maintained in docs/Traceability-Matrix.md.

## 11.7 Design Consistency and Verification

- Review design artifacts against the approved SRS.
- Maintain consistent entity names and relationships.
- Maintain consistent roles and authorization rules.
- Verify workflow and state transitions.
- Review API contracts against frontend and backend responsibilities.
- Review database constraints against data requirements.
- Review security controls against documented threats and limitations.
- Record design changes and corresponding requirement revisions.

## 11.8 Design Change Management

Changes affecting approved requirements shall be documented through version-controlled updates. Related design artifacts, API documentation, test cases and traceability records shall be reviewed when affected requirements change.

## 11.9 Design Completion Criteria

A design artifact may be marked completed only after its actual content has been created, reviewed, committed and linked to the relevant requirements. Planned references alone do not establish design completion.

## 11.10 System Design References Summary

| Category | Count |

|---|---:|

| Planned system design artifacts | 25 |

| Completed artifacts confirmed by this section | 0 |

Detailed system design and diagram creation will be performed in the subsequent System Design phase.

---

# 12. Acceptance Criteria

## 12.1 Overview

This section defines proposed acceptance criteria for FarmChain Trace. Acceptance criteria use AC identifiers and establish observable conditions for evaluating the implemented system.

These criteria supplement the individual software requirements and do not replace their detailed verification obligations. All criteria remain unverified until supporting evidence is recorded.

## 12.2 Authentication and Authorization

| ID | Acceptance Criterion | Verification Method | Status |
|---|---|---|---|
| AC-001 | Valid active user credentials provide authorized access. | Functional test | Not Tested |
| AC-002 | Invalid credentials are rejected without revealing account existence. | Negative test | Not Tested |
| AC-003 | Inactive accounts cannot access protected resources. | Security test | Not Tested |
| AC-004 | Passwords are stored using bcrypt rather than plaintext. | Inspection | Not Tested |
| AC-005 | Successful authentication issues a valid signed JWT. | API test | Not Tested |
| AC-006 | Expired tokens are rejected. | Security test | Not Tested |
| AC-007 | Modified tokens are rejected. | Security test | Not Tested |
| AC-008 | Users are directed to their authorized dashboards. | UI test | Not Tested |
| AC-009 | Logout removes the client authentication state. | Functional test | Not Tested |
| AC-010 | Unauthorized roles cannot access protected operations. | Security test | Not Tested |

## 12.3 Farmer Module

| ID | Acceptance Criterion | Verification Method | Status |
|---|---|---|---|
| AC-011 | Farmers can access their authorized dashboards. | Functional test | Not Tested |
| AC-012 | Farmers can register batches using all required product information. | Functional test | Not Tested |
| AC-013 | Missing mandatory batch fields are rejected. | Negative test | Not Tested |
| AC-014 | Invalid quantities and future harvest dates are rejected. | Negative test | Not Tested |
| AC-015 | Every registered batch receives a unique identifier. | Integration test | Not Tested |
| AC-016 | Batch registration creates the initial custody event. | Integration test | Not Tested |
| AC-017 | The registering farmer becomes the initial custodian. | Integration test | Not Tested |
| AC-018 | Farmers can view their authorized batch information. | Functional test | Not Tested |
| AC-019 | Farmers can initiate transfers to authorized distributors. | Functional test | Not Tested |
| AC-020 | Farmers cannot modify unauthorized batches or historical custody events. | Security test | Not Tested |

## 12.4 Custody Transfer Management

| ID | Acceptance Criterion | Verification Method | Status |
|---|---|---|---|
| AC-021 | Transfers follow the permitted supply chain role sequence. | Integration test | Not Tested |
| AC-022 | Only the current custodian can initiate a transfer. | Security test | Not Tested |
| AC-023 | Transfers identify an active authorized recipient. | Functional test | Not Tested |
| AC-024 | A batch cannot have multiple simultaneous pending transfers. | Concurrency test | Not Tested |
| AC-025 | Pending transfers do not immediately change custody. | Integration test | Not Tested |
| AC-026 | Only the intended recipient can accept or reject a transfer. | Security test | Not Tested |
| AC-027 | Accepted transfers update the current custodian. | Integration test | Not Tested |
| AC-028 | Accepted transfers create the required custody event. | Integration test | Not Tested |
| AC-029 | Rejected transfers preserve existing custody. | Integration test | Not Tested |
| AC-030 | Transfer acceptance and associated updates are atomic. | Transaction test | Not Tested |

## 12.5 Distributor Module

| ID | Acceptance Criterion | Verification Method | Status |
|---|---|---|---|
| AC-031 | Distributors can access their authorized dashboards. | Functional test | Not Tested |
| AC-032 | Incoming transfers are visible to intended distributors. | Functional test | Not Tested |
| AC-033 | Distributors can accept valid incoming transfers. | Functional test | Not Tested |
| AC-034 | Distributors can reject valid incoming transfers. | Functional test | Not Tested |
| AC-035 | Distributors can view batches under their custody. | Functional test | Not Tested |
| AC-036 | Authorized movement information can be recorded. | Functional test | Not Tested |
| AC-037 | Movement events contain required location and timestamp information. | Integration test | Not Tested |
| AC-038 | Movement events are linked to the custody history. | Integration test | Not Tested |
| AC-039 | Distributors can initiate transfers to authorized retailers. | Functional test | Not Tested |
| AC-040 | Unauthorized distributor operations are rejected. | Security test | Not Tested |

## 12.6 Retailer Module

| ID | Acceptance Criterion | Verification Method | Status |
|---|---|---|---|
| AC-041 | Retailers can access their authorized dashboards. | Functional test | Not Tested |
| AC-042 | Retailers can view incoming transfers. | Functional test | Not Tested |
| AC-043 | Retailers can accept valid incoming transfers. | Functional test | Not Tested |
| AC-044 | Retailers can reject valid incoming transfers. | Functional test | Not Tested |
| AC-045 | Retailers can view batches under their custody. | Functional test | Not Tested |
| AC-046 | Authorized retailers can update product availability. | Functional test | Not Tested |
| AC-047 | Availability updates are persisted correctly. | Integration test | Not Tested |
| AC-048 | Retailers can generate QR labels for authorized batches. | Functional test | Not Tested |
| AC-049 | Generated QR labels can be downloaded as PNG images. | Functional test | Not Tested |
| AC-050 | Unauthorized availability and QR operations are rejected. | Security test | Not Tested |

## 12.7 Consumer and QR Traceability

| ID | Acceptance Criterion | Verification Method | Status |
|---|---|---|---|
| AC-051 | Consumers can access public traceability without an account. | Functional test | Not Tested |
| AC-052 | Supported devices can scan valid QR codes. | Compatibility test | Not Tested |
| AC-053 | Direct traceability URLs provide an alternative to camera scanning. | Functional test | Not Tested |
| AC-054 | Valid QR labels resolve to the correct batch. | Integration test | Not Tested |
| AC-055 | Approved product and origin information is displayed. | UI test | Not Tested |
| AC-056 | Custody events are displayed in chronological order. | Functional test | Not Tested |
| AC-057 | Current product availability is displayed. | Functional test | Not Tested |
| AC-058 | The public integrity verification result is displayed. | Integration test | Not Tested |
| AC-059 | Invalid traceability identifiers produce appropriate errors. | Negative test | Not Tested |
| AC-060 | Public users cannot access private data or modify records. | Security test | Not Tested |

## 12.8 Administrator Module

| ID | Acceptance Criterion | Verification Method | Status |
|---|---|---|---|
| AC-061 | Only authorized administrators can access administrative functions. | Security test | Not Tested |
| AC-062 | Administrators can view registered user accounts. | Functional test | Not Tested |
| AC-063 | Administrators can create authorized user accounts. | Functional test | Not Tested |
| AC-064 | Administrators can assign permitted roles during account creation. | Functional test | Not Tested |
| AC-065 | Administrators can activate and deactivate accounts. | Functional test | Not Tested |
| AC-066 | The last active administrator cannot be deactivated. | Negative test | Not Tested |
| AC-067 | Administrators can inspect system-wide batch information. | Functional test | Not Tested |
| AC-068 | Administrators can inspect custody and transfer histories. | Functional test | Not Tested |
| AC-069 | Administrators can initiate integrity verification. | Functional test | Not Tested |
| AC-070 | Administrative account management activities are recorded. | Integration test | Not Tested |

## 12.9 Hash-chain Integrity

| ID | Acceptance Criterion | Verification Method | Status |
|---|---|---|---|
| AC-071 | Custody event hashes use SHA-256. | Inspection | Not Tested |
| AC-072 | Initial custody events use the documented genesis reference. | Unit test | Not Tested |
| AC-073 | Each subsequent event references the preceding event hash. | Unit test | Not Tested |
| AC-074 | Canonical serialization produces deterministic hash inputs. | Unit test | Not Tested |
| AC-075 | Unmodified custody chains pass verification. | Integration test | Not Tested |
| AC-076 | Modified custody event content causes verification failure. | Negative test | Not Tested |
| AC-077 | Missing or inconsistent event sequences cause verification failure. | Negative test | Not Tested |
| AC-078 | Final hash and event count mismatches cause verification failure. | Negative test | Not Tested |
| AC-079 | Verification service errors are distinguished from valid integrity results. | Negative test | Not Tested |
| AC-080 | Integrity verification does not claim physical product authenticity. | Inspection | Not Tested |

## 12.10 Data and Database Integrity

| ID | Acceptance Criterion | Verification Method | Status |
|---|---|---|---|
| AC-081 | Required database entities are implemented using documented migrations. | Inspection | Not Tested |
| AC-082 | Primary and foreign key constraints are enforced. | Database test | Not Tested |
| AC-083 | Required attributes cannot contain invalid null values. | Database test | Not Tested |
| AC-084 | Duplicate unique identifiers are rejected. | Database test | Not Tested |
| AC-085 | Invalid quantities and unsupported status values are rejected. | Database test | Not Tested |
| AC-086 | Custody event sequence numbers are unique within each batch. | Database test | Not Tested |
| AC-087 | Historical records cannot be modified through ordinary application operations. | Security test | Not Tested |
| AC-088 | Failed atomic operations roll back associated database changes. | Transaction test | Not Tested |
| AC-089 | Committed data persists after application restart. | Integration test | Not Tested |
| AC-090 | Database backup and restoration procedures preserve required records. | Recovery test | Not Tested |

## 12.11 Security and Privacy

| ID | Acceptance Criterion | Verification Method | Status |
|---|---|---|---|
| AC-091 | Production communication uses HTTPS. | Deployment test | Not Tested |
| AC-092 | Sensitive configuration is excluded from the Git repository. | Inspection | Not Tested |
| AC-093 | Database queries use parameterized or equivalently safe operations. | Code review | Not Tested |
| AC-094 | Backend input validation rejects invalid request data. | Security test | Not Tested |
| AC-095 | Login rate limiting operates according to documented configuration. | Security test | Not Tested |
| AC-096 | Resource ownership and custody authorization are enforced. | Security test | Not Tested |
| AC-097 | Public responses exclude private account information. | Security test | Not Tested |
| AC-098 | Logs do not expose passwords or authentication tokens. | Inspection | Not Tested |
| AC-099 | Database access follows documented least privilege principles. | Inspection | Not Tested |
| AC-100 | Production errors do not expose sensitive implementation details. | Security test | Not Tested |

## 12.12 Non-functional Quality

| ID | Acceptance Criterion | Verification Method | Status |
|---|---|---|---|
| AC-101 | Standard API response times satisfy the documented performance target. | Performance test | Not Tested |
| AC-102 | Public traceability response times satisfy the documented target. | Performance test | Not Tested |
| AC-103 | QR generation and integrity verification satisfy documented timing targets. | Performance test | Not Tested |
| AC-104 | The documented concurrent user workload is supported. | Load test | Not Tested |
| AC-105 | The documented baseline dataset is supported. | Load test | Not Tested |
| AC-106 | Core workflows operate across the documented supported browsers. | Compatibility test | Not Tested |
| AC-107 | Interfaces operate within the documented responsive viewport range. | UI test | Not Tested |
| AC-108 | Applicable accessibility requirements are verified. | Accessibility test | Not Tested |
| AC-109 | Application failures provide appropriate user feedback. | Reliability test | Not Tested |
| AC-110 | Critical operations maintain consistent data during concurrent requests. | Concurrency test | Not Tested |

## 12.13 Deployment and Documentation

| ID | Acceptance Criterion | Verification Method | Status |
|---|---|---|---|
| AC-111 | The frontend is accessible through a documented public deployment URL. | Deployment test | Not Tested |
| AC-112 | The deployed frontend communicates with the configured backend. | Integration test | Not Tested |
| AC-113 | The deployed backend connects to the configured PostgreSQL database. | Deployment test | Not Tested |
| AC-114 | Production environment configuration excludes exposed secrets. | Inspection | Not Tested |
| AC-115 | Local installation instructions are documented and reproducible. | Installation test | Not Tested |
| AC-116 | System design artifacts are created and reviewed against the SRS. | Document review | Not Tested |
| AC-117 | API documentation matches implemented endpoint contracts. | Document review | Not Tested |
| AC-118 | Applicable requirements are mapped to design and verification records. | Traceability review | Not Tested |
| AC-119 | Git contribution records and development journals reflect actual work. | Document review | Not Tested |
| AC-120 | Required acceptance evidence is available for final supervisor review. | Acceptance review | Not Tested |

## 12.14 Acceptance Process

- Review the approved SRS and detailed system design.
- Prepare requirement-specific test cases and test data.
- Configure the documented verification environment.
- Execute functional, integration, security and quality tests.
- Record expected results, actual results and supporting evidence.
- Document identified defects and corrective actions.
- Retest affected requirements after corrections.
- Review individual requirement coverage in the traceability matrix.
- Resolve outstanding mandatory requirement failures before acceptance.
- Obtain final supervisor review and acceptance.

### 12.14.1 Acceptance Status Definitions

| Status | Meaning |
|---|---|
| Not Tested | Verification has not been performed. |
| Pass | Documented evidence demonstrates satisfaction of the criterion. |
| Fail | Verification demonstrates that the criterion is not satisfied. |
| Blocked | Verification cannot proceed due to an unresolved dependency. |
| Not Applicable | Applicability has been reviewed and an approved justification is recorded. |

### 12.14.2 Final Acceptance Conditions

Final acceptance requires verified mandatory requirements, completed applicable design artifacts, documented test evidence, resolved critical defects, successful deployment and supervisor review. Any approved deviations shall be documented explicitly.

## 12.15 Acceptance Criteria Summary

| Category | Count |
|---|---:|
| Authentication and Authorization | 10 |
| Farmer Module | 10 |
| Custody Transfer Management | 10 |
| Distributor Module | 10 |
| Retailer Module | 10 |
| Consumer and QR Traceability | 10 |
| Administrator Module | 10 |
| Hash-chain Integrity | 10 |
| Data and Database Integrity | 10 |
| Security and Privacy | 10 |
| Non-functional Quality | 10 |
| Deployment and Documentation | 10 |
| Total | 120 |

All acceptance criteria are initially classified as Not Tested. Verification results shall be recorded only after actual execution or documented review.

---
