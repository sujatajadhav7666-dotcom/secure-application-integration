# Test Report
| Test | Input | Expected | Result |
|---|---|---|---|
| Load internships | GET /api/internships | 200 + list | Pass |
| Loading state | Refresh page | Loading... shown | Pass |
| Invalid email | email = abc | Client + Server error | Pass |
| Valid application | Correct data | 201 Success | Pass |
| Rate limit | Submit 6 times fast | 429 Too many requests | Pass |