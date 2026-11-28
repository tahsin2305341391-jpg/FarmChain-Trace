# Software Requirements Specification (SRS)

## FarmChain Trace
### Farm-to-Table Supply Chain Traceability Platform

---

## Document Information

| Attribute | Details |
|---|---|
| Project Name | FarmChain Trace |
| Document Type | Software Requirements Specification |
| Version | 0.6 |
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
