# Software Requirements Specification (SRS)

## FarmChain Trace
### Farm-to-Table Supply Chain Traceability Platform

---

## Document Information

| Attribute | Details |
|---|---|
| Project Name | FarmChain Trace |
| Document Type | Software Requirements Specification |
| Version | 0.4 |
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
