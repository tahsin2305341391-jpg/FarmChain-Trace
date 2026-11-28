# Project Proposal

## 1. Project Title

FarmChain Trace: Farm-to-Table Supply Chain Traceability Platform

## 2. Introduction

FarmChain Trace is a proposed web-based platform for
tracking agricultural products throughout the supply chain,
from farmers to distributors, retailers, and consumers.

The platform will use QR codes and hash-linked custody
records to improve transparency and accountability.

## 3. Problem Statement

Traditional agricultural supply chains often lack reliable
and accessible product traceability information.

Consumers may have difficulty verifying product origin,
harvest information, and transportation history.
Centralized and manually maintained records may also
be vulnerable to unauthorized modification.

## 4. Proposed Solution

FarmChain Trace will provide a centralized digital platform
for registering agricultural product batches, recording
custody transfers, and displaying product history through
QR-code-based public traceability.

SHA-256 hash-linked records will support the detection
of unauthorized changes to custody history.

## 5. Project Objectives

- Improve agricultural supply chain transparency.
- Record product origin and harvest information.
- Track product custody and ownership transfers.
- Provide QR-code-based product traceability.
- Support custody record integrity verification.
- Improve consumer confidence and accountability.

## 6. System Users

### Farmer
- Register agricultural product batches.
- Provide product and harvest information.
- Initiate product custody transfers.

### Distributor
- Receive product batches.
- Record transportation and location information.
- Transfer batches to retailers.

### Retailer
- Receive product batches.
- Manage product availability.
- Generate QR codes for consumer traceability.

### Consumer
- Scan product QR codes.
- View product origin and supply chain history.
- View custody record integrity status.
- Access public traceability without registration.

### Administrator
- Manage system users.
- Monitor product batches.
- Monitor custody records and integrity status.

## 7. Project Scope

- Role-based authentication and authorization.
- Agricultural product batch registration.
- Supply chain custody management.
- QR code generation and scanning.
- Public product traceability.
- SHA-256 hash-linked custody records.
- Administrative monitoring.

## 8. Out of Scope

- Full blockchain implementation.
- Machine learning.
- Automated anomaly detection.
- Online payment processing.
- Multilingual support.

## 9. Proposed Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Authentication | JWT, bcrypt |
| Data Integrity | SHA-256 |
| QR Generation | qrcode |
| QR Scanning | html5-qrcode |
| Version Control | Git and GitHub |
| Project Management | Notion |
| Planned Deployment | Vercel, Render or Railway |

## 10. Proposed Development Methodology

The project will follow an iterative development approach.

1. Requirements analysis.
2. Software Requirements Specification.
3. System architecture and design.
4. Database development.
5. Backend implementation.
6. Frontend implementation.
7. System integration.
8. Testing and validation.
9. Deployment and documentation.

## 11. Expected Outcomes

- A functional web-based traceability platform.
- Role-based dashboards.
- Digital agricultural product batch records.
- Traceable custody transfer history.
- Public QR-code-based product information.
- Custody record integrity verification.
- Complete system documentation.
- A publicly accessible deployed application.

## 12. Limitations

Hash-linked records can support tamper detection but
cannot independently guarantee the accuracy of original
product information or prevent all database modifications.

## 13. Team Members

| Name | Student ID |
|---|---|
| Tahsin | 2305341391 |
| Joya | 2305341509 |

## 14. Institution

Daffodil International University (DIU)

