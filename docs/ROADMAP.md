# Implementation roadmap

0. Preview storefront and safe extension shortcuts (initial commit).
1. Lock dependencies and verify CI, mobile layouts and accessibility.
2. PostgreSQL schema, migrations, secure OTP with selected SMS provider, session cookies, RBAC and protected customer/admin routes.
3. Ticketing, audit logs, rate limits and data retention.
4. Verify actual service offering, official account-independent access and commercial cost; choose payment gateway. Keep checkout disabled until then.
5. Authenticated extension for MolaGPT service only; browser compatibility and review. No access to ChatGPT credentials or sessions.
6. Staging, security and load QA, HTTPS, backup/restore, production release.

Do not deploy the preview as a paid service. No secrets in this public repository.
