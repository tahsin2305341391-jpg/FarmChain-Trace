# Contribution Guidelines

## 1. Purpose

This document defines the development workflow,
responsibilities, coding standards, and contribution
tracking rules for the FarmChain Trace project.

## 2. Team Members

| Member | Student ID | GitHub Username |
|---|---|---|
| Tahsin | 2305341391 | tahsin2305341391-jpg |
| Joya | 2305341509 | joya2305341509-lab |

## 3. Planned Work Distribution

### Tahsin

- Repository initialization and maintenance
- README documentation
- System architecture design
- Authentication and authorization
- Farmer module
- Retailer module
- QR code generation
- Frontend integration
- Application deployment

### Joya

- Project proposal documentation
- Contribution guidelines
- Database design and implementation
- Distributor module
- Consumer module
- Admin module
- Hash-chain integrity verification
- System testing
- Notion project management

### Shared Responsibilities

- Software Requirements Specification
- System design documentation
- UML and system diagrams
- API documentation
- Integration testing
- Bug fixing
- Journal maintenance
- Notion progress updates
- Final project submission

## 4. Branch Strategy

- main: Stable production release
- develop: Development and integration
- feature/*: Individual feature development
- fix/*: Bug fixes
- docs/*: Documentation updates

## 5. Development Workflow

1. Select the assigned task.
2. Verify the correct Git identity and account.
3. Synchronize with the develop branch.
4. Create a feature branch when appropriate.
5. Implement the assigned task.
6. Review and test the changes.
7. Commit with a meaningful message.
8. Push the changes to GitHub.
9. Review and integrate the changes.
10. Update the project journal.
11. Update the Notion workspace.

## 6. Commit Message Convention

Use descriptive commit messages.

Examples:

- feat: implement farmer batch registration
- fix: resolve authentication validation error
- docs: update system requirements
- test: add custody transfer test cases
- chore: configure project environment
- refactor: improve backend service structure

## 7. Coding Standards

- Use meaningful variable and function names.
- Maintain a consistent project structure.
- Write reusable and maintainable code.
- Validate user inputs.
- Handle errors appropriately.
- Avoid committing sensitive information.
- Document complex business logic.

## 8. Security Guidelines

- Never commit passwords or access tokens.
- Store sensitive configuration in environment variables.
- Use password hashing.
- Enforce role-based access control.
- Validate and authorize API requests.
- Protect custody history against unauthorized changes.

## 9. Documentation Requirements

All implemented features must remain consistent with:

- Project Proposal
- Software Requirements Specification
- System Design
- API Documentation
- Test Cases
- Requirements Traceability Matrix

## 10. Contribution Tracking

Each team member must:

- Record actual completed tasks.
- Use their own authorized GitHub identity.
- Maintain date-wise journal entries.
- Include relevant Git commit references.
- Update the Notion workspace.
- Review assigned work before integration.

Joint contributions must be acknowledged accurately.

## 11. Testing Requirements

- Test individual modules.
- Test API endpoints.
- Test role-based access control.
- Test database operations.
- Test hash-chain integrity verification.
- Perform system integration testing.

## 12. Definition of Done

A task is considered completed when:

- The assigned requirements are implemented.
- Relevant tests are passed.
- Documentation is updated.
- Changes are committed and pushed.
- Journal entries are recorded.
- Notion progress is updated.
- Required reviews are completed.

