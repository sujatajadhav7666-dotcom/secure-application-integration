# Security Checklist
- [x] Helmet used for secure HTTP headers
- [x] Rate limiting on API (100/15min) and form (5/15min)
- [x] Parameterized queries (?, ?) - prevents SQL Injection
- [x] Server-side validation for name, email, internshipId
- [x] Client-side validation for instant feedback
- [x] JSON body limit 10kb
- [x] Error messages do not expose server details