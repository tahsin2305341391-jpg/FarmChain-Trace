# Software Requirements Specification (SRS)

## FarmChain Trace
### Farm-to-Table Supply Chain Traceability Platform

---

## Document Information

| Attribute | Details |
|---|---|
| Project Name | FarmChain Trace |
| Document Type | Software Requirements Specification |
| Version | 0.1 |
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

