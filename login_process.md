Step-by-Step Authentication Processes

A. Standard User Registration/Login Process

1. User visits the registration page and fills out the required fields (e.g., name, email, password).
2. The form data is validated on the client-side to ensure it meets the required criteria (e.g., password strength, email format).
3. If the validation fails, an error message is displayed to the user.
4. If the validation passes, the form data is sent to the server for further processing.
5. The server-side validation is performed to ensure the data is valid and secure.
6. If the server-side validation fails, an error message is returned to the client.
7. If the server-side validation passes, the user is registered in the database and a session is created.
8. The user is redirected to the login page.
9. The user visits the login page and enters their credentials.
10. The form data is validated on the client-side to ensure it meets the required criteria (e.g., password strength, email format).
11. If the validation fails, an error message is displayed to the user.
12. If the validation passes, the form data is sent to the server for further processing.
13. The server-side validation is performed to ensure the data is valid and secure.
14. If the server-side validation fails, an error message is returned to the client.
15. If the server-side validation passes, the user is logged in and a session is created.
16. The user is redirected to the dashboard.


B. Agent Verification Process (RERA Compliance)

1. The agent visits the registration page and fills out the required fields (e.g., name, email, password, RERA registration number).
2. The form data is validated on the client-side to ensure it meets the required criteria (e.g., password strength, email format, RERA registration number format).
3. If the validation fails, an error message is displayed to the user.
4. If the validation passes, the form data is sent to the server for further processing.
5. The server-side validation is performed to ensure the data is valid and secure.
6. If the server-side validation fails, an error message is returned to the client.
7. If the server-side validation passes, the agent is registered in the database and a session is created.
8. The agent is redirected to the login page.
9. The agent visits the login page and enters their credentials.
10. The form data is validated on the client-side to ensure it meets the required criteria (e.g., password strength, email format).
11. If the validation fails, an error message is displayed to the user.
12. If the validation passes, the form data is sent to the server for further processing.
13. The server-side validation is performed to ensure the data is valid and secure.
14. If the server-side validation fails, an error message is returned to the client.
15. If the server-side validation passes, the agent is logged in and a session is created.
16. The agent is redirected to the dashboard.

C. Admin/Moderator Access Process

1. The admin/moderator visits the login page and enters their credentials.
2. The form data is validated on the client-side to ensure it meets the required criteria (e.g., password strength, email format).
3. If the validation fails, an error message is displayed to the user.
4. If the validation passes, the form data is sent to the server for further processing.
5. The server-side validation is performed to ensure the data is valid and secure.
6. If the server-side validation fails, an error message is returned to the client.
7. If the server-side validation passes, the admin/moderator is logged in and a session is created.
8. The admin/moderator is redirected to the dashboard.

User Registration Flow

Phase 1: User Registration Flow
text
┌─────────────────────────────────────────────────────────────┐
│                     REGISTRATION PROCESS                     │
└─────────────────────────────────────────────────────────────┘
Step 1: Initial Signup Request

text
FRONTEND (Web/Mobile)                  BACKEND API
     │                                      │
     │───1. POST /api/auth/register ───────▶│
     │   {                                   │
     │     email: "user@example.com",        │
     │     password: "********",             │
     │     name: "John Smith",               │
     │     phone: "+971501234567",           │
     │     userType: "buyer"                 │
     │   }                                   │
     │                                      │
     │                                      ├─ Check if email exists
     │                                      ├─ Validate UAE phone format
     │                                      ├─ Calculate risk score:
     │                                      │  • IP reputation
     │                                      │  • Email domain age
     │                                      │  • Registration velocity
     │                                      │
     │◀───2. 201 Created ───────────────────┤
     │   {                                   │
     │     userId: "usr_abc123",             │
     │     status: "pending_verification",   │
     │     nextStep: "verify_email"          │
     │   }                                   │
     │                                      │
     │───3. Send verification email ────────▶│
     │                                      │
     │                                      └─ Store hashed password
     │                                         with bcrypt (12 rounds)
Step 2: Email Verification

text
     │                                      │
     │  [Email sent to user@example.com]    │
     │  Subject: "Verify your RealEstateX   │
     │           account"                   │
     │                                      │
     │  Contains:                          │
     │  • 6-digit code: 123456             │
     │  • Verification link (optional)     │
     │  • Expiry: 15 minutes               │
     │                                      │
     │───4. POST /api/auth/verify/email ───▶│
     │   {                                   │
     │     userId: "usr_abc123",             │
     │     code: "123456"                    │
     │   }                                   │
     │                                      │
     │                                      ├─ Verify code matches
     │                                      ├─ Check not expired
     │                                      ├─ Max 3 attempts allowed
     │                                      │
     │◀───5. 200 OK ────────────────────────┤
     │   {                                   │
     │     status: "email_verified",         │
     │     nextStep: "verify_phone"          │
     │   }                                   │
Step 3: Phone Verification (UAE Required)

text
     │                                      │
     │───6. POST /api/auth/verify/phone ───▶│
     │   {                                   │
     │     userId: "usr_abc123",             │
     │     phone: "+971501234567"            │
     │   }                                   │
     │                                      │
     │                                      ├─ Send SMS via UAE provider
     │                                      │  (Unifonic/Infobip)
     │                                      │  Message: "RealEstateX code: 789012"
     │                                      │
     │◀───7. 200 OK ────────────────────────┤
     │   {                                   │
     │     status: "sms_sent",               │
     │     expiresIn: 300                    │
     │   }                                   │
     │                                      │
     │───8. POST /api/auth/verify/sms ─────▶│
     │   {                                   │
     │     userId: "usr_abc123",             │
     │     code: "789012"                    │
     │   }                                   │
     │                                      │
     │                                      ├─ Verify SMS code
     │                                      ├─ Mark phone as verified
     │                                      │
     │◀───9. 200 OK ────────────────────────┤
     │   {                                   │
     │     status: "registration_complete",  │
     │     token: "eyJhbGci...",             │
     │     refreshToken: "def456...",        │
     │     user: {                           │
     │       id: "usr_abc123",               │
     │       email: "user@example.com",      │
     │       name: "John Smith",             │
     │       role: "buyer",                  │
     │       kycStatus: "basic"              │
     │     }                                 │
     │   }                                   │
     │                                      │
     └──────────────────────────────────────┘
Phase 2: Standard Login Flow
text
┌─────────────────────────────────────────────────────────────┐
│                        LOGIN PROCESS                         │
└─────────────────────────────────────────────────────────────┘
Step 1: Credential Submission

text
FRONTEND                              BACKEND
     │                                      │
     │───1. POST /api/auth/login ─────────▶│
     │   {                                   │
     │     email: "user@example.com",        │
     │     password: "********",             │
     │     deviceFingerprint: "fp_xyz789"    │
     │   }                                   │
     │                                      │
     │                                      ├─ 1.1 Validate credentials
     │                                      ├─ 1.2 Check account status
     │                                      │    (not suspended/banned)
     │                                      │
     │                                      ├─ 2. Risk Assessment:
     │                                      │   a) IP Analysis:
     │                                      │      • Country (allow UAE + common)
     │                                      │      • VPN/Tor detection
     │                                      │      • Previous successful logins
     │                                      │
     │                                      │   b) Device Analysis:
     │                                      │      • New device? (last 90 days)
     │                                      │      • Browser/OS anomalies
     │                                      │
     │                                      │   c) Behavioral Analysis:
     │                                      │      • Time of day unusual?
     │                                      │      • Multiple failed attempts?
     │                                      │
     │                                      │   Risk Score Calculation:
     │                                      │   0-30: Low → Direct login
     │                                      │   31-70: Medium → Email OTP
     │                                      │   71-100: High → SMS + CAPTCHA
     │                                      │
Step 2: Risk-Based Authentication

text
     │                                      │
     │◀───3. 200 OK (Low Risk) ────────────┤
     │   OR                                 │
     │◀───4. 202 Accepted (Medium Risk) ───┤
     │   {                                   │
     │     challengeType: "email_otp",       │
     │     userId: "usr_abc123",             │
     │     expiresIn: 300                    │
     │   }                                   │
     │                                      │
     │  [If Medium Risk]                    │
     │───5. POST /api/auth/challenge/verify▶│
     │   {                                   │
     │     userId: "usr_abc123",             │
     │     code: "654321",                   │
     │     challengeType: "email_otp"        │
     │   }                                   │
     │                                      │
     │                                      ├─ Verify OTP
     │                                      │
     │◀───6. 200 OK ────────────────────────┤
     │   {                                   │
     │     token: "eyJhbGci...",             │
     │     refreshToken: "ghi789...",        │
     │     sessionId: "sess_123",            │
     │     user: {...},                      │
     │     mfaRequired: false,               │
     │     permissions: ["listing:view",     │
     │                   "search:save"]      │
     │   }                                   │
     │                                      │
     │  [Token Storage]                     │
     │  • Access Token: Memory only         │
     │  • Refresh Token: HttpOnly cookie    │
     │    (secure, sameSite=strict)         │
     │  • Session ID: Logged for audit      │
     │                                      │
     └──────────────────────────────────────┘
Phase 3: Session Management & MFA
text
┌─────────────────────────────────────────────────────────────┐
│                   ONGOING SESSION FLOW                       │
└─────────────────────────────────────────────────────────────┘
Step 1: Token Refresh (Silent Re-authentication)

text
     │                                      │
     │───1. POST /api/auth/refresh ────────▶│
     │   (With refresh token in cookie)      │
     │                                      │
     │                                      ├─ Validate refresh token
     │                                      ├─ Check not revoked
     │                                      ├─ Issue new access token
     │                                      │   (15 min expiry)
     │                                      ├─ Rotate refresh token
     │                                      │
     │◀───2. 200 OK ────────────────────────┤
     │   {                                   │
     │     token: "eyJnew...",               │
     │     expiresIn: 900                    │
     │   }                                   │
Step 2: Step-up Authentication (for sensitive actions)

text
     │  User tries to:                      │
     │  • Contact seller                    │
     │  • Save payment method               │
     │  • Schedule viewing                  │
     │                                      │
     │───3. POST /api/chat/start ──────────▶│
     │   Headers:                           │
     │   Authorization: Bearer eyJ...        │
     │                                      │
     │◀───4. 401 Step-up Required ──────────┤
     │   {                                   │
     │     error: "step_up_required",        │
     │     action: "initiate_chat",          │
     │     requiredLevel: "verified_phone"   │
     │   }                                   │
     │                                      │
     │───5. POST /api/auth/step-up ────────▶│
     │   {                                   │
     │     method: "sms",                    │
     │     userId: "usr_abc123"              │
     │   }                                   │
     │                                      │
     │  [SMS sent to verified phone]        │
     │                                      │
     │───6. POST /api/auth/step-up/verify ─▶│
     │   {                                   │
     │     code: "112233",                   │
     │     sessionId: "sess_123"             │
     │   }                                   │
     │                                      │
     │◀───7. 200 OK ────────────────────────┤
     │   {                                   │
     │     elevatedUntil: 1630010000,        │
     │     permissions: ["chat:send"]        │
     │   }                                   │
     │                                      │
     │  [Original request retried           │
     │   automatically]                     │
     └──────────────────────────────────────┘
B. AGENT VERIFICATION PROCESS (RERA COMPLIANCE)
Phase 1: Agent Role Application
text
┌─────────────────────────────────────────────────────────────┐
│                  AGENT APPLICATION PROCESS                   │
└─────────────────────────────────────────────────────────────┘
Step 1: Initiate Agent Application

text
AGENT USER                          BACKEND API
     │                                      │
     │───1. GET /api/agent/application ────▶│
     │   Headers: {Auth Token}              │
     │                                      │
     │◀───2. 200 OK ────────────────────────┤
     │   {                                   │
     │     requirements: [                   │
     │       "rera_license_front",           │
     │       "rera_license_back",            │
     │       "emirates_id_front",            │
     │       "emirates_id_back",             │
     │       "trade_license" (optional),     │
     │       "company_letterhead" (optional) │
     │     ],                                │
     │     infoNeeded: {                     │
     │       agencyName: "",                 │
     │       reraNumber: "",                 │
     │       officeAddress: "",              │
     │       officePhone: "",                │
     │       yearsExperience: 0              │
     │     }                                 │
     │   }                                   │
     │                                      │
     │───3. POST /api/agent/apply ─────────▶│
     │   {                                   │
     │     agencyName: "Dubai Prime Props",  │
     │     reraNumber: "RERA1234567",        │
     │     officeAddress: "...",             │
     │     officePhone: "+97142234567",      │
     │     yearsExperience: 5                │
     │   }                                   │
     │                                      │
     │                                      ├─ Validate RERA format:
     │                                      │   /^RERA\d{5,10}$/i
     │                                      │
     │◀───4. 200 OK ────────────────────────┤
     │   {                                   │
     │     applicationId: "app_789",         │
     │     status: "documents_required",     │
     │     uploadUrls: {                     │
     │       rera_front: "https://s3...",    │
     │       rera_back: "https://s3...",     │
     │       emirates_id_front: "...",       │
     │       emirates_id_back: "...",        │
     │       trade_license: "..."            │
     │     }                                 │
     │   }                                   │
Step 2: Document Upload & AI Verification

text
     │                                      │
     │───5. [Upload documents to S3] ──────▶│
     │   Using presigned URLs               │
     │                                      │
     │───6. POST /api/agent/documents/ ────▶│
     │   submit                              │
     │   {                                   │
     │     applicationId: "app_789",         │
     │     documentUrls: {...}               │
     │   }                                   │
     │                                      │
     │                                      ├─ Trigger AI Verification Pipeline:
     │                                      │
     │                                      │   6.1 Document Quality Check
     │                                      │     • Is image clear?
     │                                      │     • No obstructions?
     │                                      │     • Valid file type?
     │                                      │
     │                                      │   6.2 RERA License Validation
     │                                      │     a) OCR Extraction:
     │                                      │        - License number
     │                                      │        - Expiry date
     │                                      │        - Agent name
     │                                      │        - Agency name
     │                                      │
     │                                      │     b) Format Validation:
     │                                      │        - Matches UAE RERA format
     │                                      │        - Dates valid (not expired)
     │                                      │        - Name matches user profile
     │                                      │
     │                                      │   6.3 Emirates ID Validation
     │                                      │     • Extract EID number
     │                                      │     • Verify format (784-XXXX-XXXXXX-X)
     │                                      │     • Check expiry date
     │                                      │     • Cross-check name with RERA
     │                                      │
     │                                      │   6.4 Face Match Verification
     │                                      │     • Extract face from Emirates ID
     │                                      │     • Compare with selfie (optional)
     │                                      │     • Confidence score > 0.85
     │                                      │
     │                                      │   6.5 Database Check (if available)
     │                                      │     • Query RERA public API
     │                                      │     • Verify license active
     │                                      │
     │                                      │   6.6 Risk Assessment:
     │                                      │     • Documents too new/old
     │                                      │     • Inconsistencies in data
     │                                      │     • Previous rejections
     │                                      │
     │◀───7. 202 Processing ────────────────┤
     │   {                                   │
     │     verificationId: "verif_456",      │
     │     estimatedTime: "2-5 minutes",     │
     │     statusUrl: "/api/agent/status/456"│
     │   }                                   │
     │                                      │
     │───8. Polling GET /api/agent/ ───────▶│
     │   status/456                          │
     │                                      │
     │◀───9. 200 OK ────────────────────────┤
     │   {                                   │
     │     status: "ai_verification_complete",│
     │     results: {                         │
     │       reraLicense: {                   │
     │         valid: true,                   │
     │         extractedNumber: "RERA1234567",│
     │         expiryDate: "2025-12-31",      │
     │         confidence: 0.92               │
     │       },                               │
     │       emiratesId: {                    │
     │         valid: true,                   │
     │         extractedNumber: "784-1990-...",│
     │         expiryDate: "2026-05-15",      │
     │         confidence: 0.88               │
     │       },                               │
     │       faceMatch: {                     │
     │         matched: true,                 │
     │         confidence: 0.87               │
     │       },                               │
     │       overallScore: 89,                │
     │       flags: [],                       │
     │       nextStep: "manual_review"        │
     │     }                                 │
     │   }                                   │
Step 3: Manual Review & Approval

text
     │                                      │
     │  [Admin Dashboard Notification]      │
     │  "New agent application: Score 89"   │
     │                                      │
ADMIN DASHBOARD                        BACKEND
     │                                      │
     │───10. GET /api/admin/agent/ ───────▶│
     │   pending                            │
     │                                      │
     │◀───11. 200 OK ──────────────────────┤
     │   [                                   │
     │     {                                 │
     │       applicationId: "app_789",       │
     │       userId: "usr_abc123",           │
     │       name: "John Smith",             │
     │       agencyName: "Dubai Prime Props",│
     │       reraNumber: "RERA1234567",      │
     │       aiScore: 89,                    │
     │       documents: [...],               │
     │       aiFindings: "All documents      │
     │         valid, face match 87%"        │
     │     }                                 │
     │   ]                                   │
     │                                      │
     │  [Admin reviews documents]           │
     │  • Checks RERA database (manual)     │
     │  • Verifies office address           │
     │  • May request video call            │
     │                                      │
     │───12. POST /api/admin/agent/ ───────▶│
     │   decision                            │
     │   {                                   │
     │     applicationId: "app_789",         │
     │     decision: "approved",             │
     │     notes: "Documents verified,       │
     │       RERA number active",            │
     │     tier: "verified_agent",           │
     │     restrictions: [],                 │
     │     expiryDate: "2024-12-31"          │
     │   }                                   │
     │                                      │
     │                                      ├─ Update user role
     │                                      │   "buyer" → "agent_verified"
     │                                      ├─ Create agent profile
     │                                      ├─ Generate agent badge
     │                                      ├─ Send approval notification
     │                                      │
AGENT USER                          BACKEND
     │                                      │
     │◀───13. WebSocket/Email ─────────────┤
     │   Notification:                      │
     │   "Agent application approved!"      │
     │                                      │
     │───14. GET /api/me ─────────────────▶│
     │                                      │
     │◀───15. 200 OK ──────────────────────┤
     │   {                                   │
     │     user: {                           │
     │       id: "usr_abc123",               │
     │       role: "agent_verified",         │
     │       agentProfile: {                 │
     │         reraNumber: "RERA1234567",    │
     │         agencyName: "Dubai Prime Props",│
     │         verifiedSince: "2023-10-01",  │
     │         badge: "✅ Verified Agent",   │
     │         listingLimit: 50,             │
     │         features: [                   │
     │           "priority_search",          │
     │           "analytics_dashboard",      │
     │           "bulk_upload"               │
     │         ]                             │
     │       }                               │
     │     }                                 │
     │   }                                   │
Step 4: Ongoing Agent Compliance

text
     │                                      │
     │  [Quarterly Re-verification]        │
     │                                      │
     │◀───16. Email Notification ──────────┤
     │   "Agent reverification due in 30d" │
     │                                      │
     │───17. GET /api/agent/compliance ───▶│
     │                                      │
     │◀───18. 200 OK ──────────────────────┤
     │   {                                   │
     │     status: "reverification_due",     │
     │     dueDate: "2024-03-01",            │
     │     requiredDocs: ["rera_renewal"]    │
     │   }                                   │
     │                                      │
     │  [If documents not updated]          │
     │  • Role downgraded to "agent_lapsed" │
     │  • Listings marked "unverified"      │
     │  • Cannot create new listings        │
     │                                      │
     └──────────────────────────────────────┘
C. ADMIN/MODERATOR ACCESS PROCESS
Phase 1: Admin Onboarding & Provisioning
text
┌─────────────────────────────────────────────────────────────┐
│                ADMIN ACCOUNT PROVISIONING                    │
└─────────────────────────────────────────────────────────────┘
Step 1: Secure Admin Account Creation

text
SUPER ADMIN                         BACKEND (Admin API)
     │                                      │
     │───1. POST /api/internal/admin/ ────▶│
     │   create                              │
     │   {                                   │
     │     email: "admin@realestatex.com",   │
     │     name: "Security Admin",           │
     │     role: "security_admin",           │
     │     permissions: [                   │
     │       "user:view_all",               │
     │       "user:suspend",                │
     │       "audit:view"                   │
     │     ],                                │
     │     ipWhitelist: ["192.168.1.0/24"], │
     │     requireHardwareToken: true,      │
     │     maxSessionDuration: 900,         │
     │     officeLocation: "Dubai HQ"       │
     │   }                                   │
     │   Headers: {                          │
     │     X-API-Key: "internal-key-xxx",    │
     │     X-Request-ID: "req_secure_001"    │
     │   }                                   │
     │                                      │
     │                                      ├─ Validate internal API key
     │                                      ├─ Create admin in separate DB
     │                                      │   (not users table)
     │                                      ├─ Generate secure random password
     │                                      │   (32 chars, not sent via email)
     │                                      ├─ Set initial status: "pending_activation"
     │                                      │
     │◀───2. 201 Created ───────────────────┤
     │   {                                   │
     │     adminId: "adm_sec001",            │
     │     activationToken: "act_xyz789",    │
     │     activationExpires: "2023-10-02T10:00:00Z",│
     │     nextSteps: [                      │
     │       "setup_hardware_token",         │
     │       "configure_ip_whitelist"        │
     │     ]                                 │
     │   }                                   │
     │                                      │
     │  [Secure delivery of activation      │
     │   token via separate channel]        │
     │  • In-person handover                │
     │  • Encrypted messaging app           │
     │  • Hardware security module          │
Step 2: Admin Account Activation

text
NEW ADMIN                           BACKEND
     │                                      │
     │───3. GET /admin-activation? ───────▶│
     │   token=act_xyz789                    │
     │                                      │
     │◀───4. Activation Form ───────────────┤
     │   (HTTPS, TLS 1.3)                   │
     │                                      │
     │───5. POST /api/admin/activate ─────▶│
     │   {                                   │
     │     activationToken: "act_xyz789",    │
     │     newPassword: "********",          │
     │     hardwareTokenId: "yubikey_123",   │
     │     phoneForEmergency: "+971501112233"│
     │   }                                   │
     │                                      │
     │                                      ├─ 5.1 Validate token expiry
     │                                      ├─ 5.2 Enforce password policy:
     │                                      │     • Minimum 16 characters
     │                                      │     • 3 of 4 char types
     │                                      │     • Not in breach database
     │                                      │     • Not similar to email/name
     │                                      │
     │                                      ├─ 5.3 Setup MFA:
     │                                      │     a) Register hardware token
     │                                      │        (YubiKey/FIDO2)
     │                                      │     b) Generate backup codes
     │                                      │        (encrypted storage)
     │                                      │     c) Configure TOTP fallback
     │                                      │
     │                                      ├─ 5.4 Set session policies
     │                                      │
     │◀───6. 200 OK ────────────────────────┤
     │   {                                   │
     │     status: "activated",              │
     │     backupCodes: ["ABC-DEF-GHI", ...],│
     │     securityChecklist: [              │
     │       "✓ Password set",               │
     │       "✓ Hardware token registered",  │
     │       "⚠ IP whitelist pending"        │
     │     ]                                 │
     │   }                                   │
Phase 2: Admin Login Process
text
┌─────────────────────────────────────────────────────────────┐
│                  ADMIN LOGIN PROCESS                         │
└─────────────────────────────────────────────────────────────┘
Step 1: Initial Access Attempt

text
ADMIN                               ADMIN BACKEND
     │  (Separate domain: admin.realestatex.ae) │
     │                                      │
     │───1. GET /admin/login ──────────────▶│
     │                                      │
     │◀───2. Login Page with Honeypot ─────┤
     │   • Hidden form fields              │
     │   • CAPTCHA (if multiple failures)  │
     │   • Browser fingerprint collection  │
     │                                      │
     │───3. POST /api/admin/auth/login ───▶│
     │   {                                   │
     │     email: "admin@realestatex.com",   │
     │     password: "********",             │
     │     browserFingerprint: "fp_admin123" │
     │   }                                   │
     │                                      │
     │                                      ├─ 3.1 IP Validation:
     │                                      │     • Check against whitelist
     │                                      │     • GeoIP: Must be UAE
     │                                      │     • VPN/Proxy detection
     │                                      │
     │                                      ├─ 3.2 Rate Limiting:
     │                                      │     • 3 attempts per 15 min
     │                                      │     • Lock for 1 hour after 5 fails
     │                                      │
     │                                      ├─ 3.3 Credential Check:
     │                                      │     • Separate admin credential store
     │                                      │     • Argon2id hashing
     │                                      │
     │                                      ├─ 3.4 Security Audit Log:
     │                                      │     • Timestamp
     │                                      │     • IP address
     │                                      │     • User agent
     │                                      │     • Success/failure
     │                                      │
     │◀───4. 200 OK ────────────────────────┤
     │   {                                   │
     │     challenge: "hardware_token",      │
     │     sessionId: "sess_admin_456",      │
     │     expiresIn: 120                    │
     │   }                                   │
Step 2: Multi-Factor Authentication

text
     │                                      │
     │  [Hardware Token Challenge]         │
     │  • Insert YubiKey                   │
     │  • Touch to generate OTP           │
     │                                      │
     │───5. POST /api/admin/auth/mfa ─────▶│
     │   {                                   │
     │     sessionId: "sess_admin_456",      │
     │     otp: "ccccccvvvvvvbbbbbb",        │
     │     deviceName: "Office Laptop"       │
     │   }                                   │
     │                                      │
     │                                      ├─ 5.1 Validate hardware token
     │                                      │     • Check YubiKey signature
     │                                      │     • Prevent replay attacks
     │                                      │
     │                                      ├─ 5.2 Device Registration (if new)
     │                                      │     • Store device fingerprint
     │                                      │     • Send approval email to super admin
     │                                      │
     │                                      ├─ 5.3 Emergency Access Check
     │                                      │     • Is this emergency access?
     │                                      │     • Require super admin approval
     │                                      │
     │◀───6. 200 OK ────────────────────────┤
     │   {                                   │
     │     token: "admin_jwt_xxx",           │
     │     refreshToken: "admin_refresh_yyy",│
     │     permissions: ["user:view_all", ...],│
     │     sessionInfo: {                    │
     │       id: "sess_admin_456",           │
     │       expiresAt: "2023-10-01T11:15:00Z",│
     │       device: "Office Laptop",        │
     │       ip: "192.168.1.100"             │
     │     }                                 │
     │   }                                   │
     │                                      │
     │  [Token Storage]                     │
     │  • Memory only (no persistent storage)│
     │  • Auto-logout on browser close      │
     │  • No "remember me" option           │
Phase 3: Admin Session Management
text
┌─────────────────────────────────────────────────────────────┐
│               ADMIN SESSION SECURITY                         │
└─────────────────────────────────────────────────────────────┘
Step 1: Continuous Session Validation

text
     │                                      │
     │───7. GET /api/admin/users ─────────▶│
     │   Headers:                           │
     │     Authorization: Bearer admin_jwt_xxx│
     │                                      │
     │                                      ├─ Middleware Checks:
     │                                      │   7.1 JWT Validation
     │                                      │   7.2 IP Still Whitelisted
     │                                      │   7.3 Session Not Revoked
     │                                      │   7.4 Within Business Hours
     │                                      │      (8 AM - 6 PM GST)
     │                                      │   7.5 Rate Limit per Admin
     │                                      │
     │◀───8. 200 OK ────────────────────────┤
     │   {                                   │
     │     data: [...],                      │
     │     auditId: "audit_789"              │
     │   }                                   │
     │                                      │
     │  [Audit Log Entry Created]           │
     │  Collection: admin_audit_log         │
     │  {                                   │
     │    auditId: "audit_789",             │
     │    adminId: "adm_sec001",            │
     │    action: "view_users",             │
     │    timestamp: "2023-10-01T10:05:00Z",│
     │    ip: "192.168.1.100",              │
     │    userAgent: "Chrome/117...",       │
     │    details: {filter: "active"},      │
     │    riskScore: 1                      │
     │  }                                   │
Step 2: Sensitive Action Confirmation

text
     │  Admin attempts sensitive action:    │
     │  • Suspend user account             │
     │  • Delete listing                   │
     │  • Approve large withdrawal         │
     │                                      │
     │───9. POST /api/admin/users/ ───────▶│
     │   usr_abc123/suspend                 │
     │   {                                   │
     │     reason: "Suspected fraud",       │
     │     duration: "30d"                  │
     │   }                                   │
     │                                      │
     │◀───10. 403 Confirmation Required ───┤
     │   {                                   │
     │     error: "dual_approval_required",  │
     │     action: "user_suspend",          │
     │     minApprovers: 2,                 │
     │     currentApprovers: 1,             │
     │     requiredRole: "security_admin"    │
     │   }                                   │
     │                                      │
     │  [Second admin receives notification]│
     │                                      │
SECOND ADMIN                         BACKEND
     │                                      │
     │◀───11. WebSocket Notification ──────┤
     │   "Action requires your approval"    │
     │                                      │
     │───12. POST /api/admin/approvals/ ──▶│
     │   confirm                            │
     │   {                                   │
     │     approvalId: "app_123",           │
     │     action: "confirm",               │
     │     otp: "654321" (TOTP required)    │
     │   }                                   │
     │                                      │
     │                                      ├─ Validate OTP
     │                                      ├─ Check approver permissions
     │                                      ├─ Execute original action
     │                                      │
BOTH ADMINS                         BACKEND
     │                                      │
     │◀───13. Action Executed ─────────────┤
     │   Notification                       │
     │                                      │
     │  [Audit log with both admins]       │
     │  {                                   │
     │    action: "user_suspended",        │
     │    target: "usr_abc123",            │
     │    initiatedBy: "adm_sec001",       │
     │    approvedBy: ["adm_sec002"],      │
     │    timestamp: "...",                │
     │    digitalSignatures: ["sig1", "sig2"]│
     │  }                                   │
Step 3: Session Termination & Monitoring

text
     │                                      │
     │  [Session Timeout - 15 minutes]     │
     │                                      │
     │───14. GET /api/admin/users ─────────▶│
     │                                      │
     │◀───15. 401 Session Expired ─────────┤
     │   {                                   │
     │     error: "session_timeout",        │
     │     reauthUrl: "/admin/reauth"       │
     │   }                                   │
     │                                      │
     │  [Automatic Logout Triggers]        │
     │  • 15 min inactivity                │
     │  • IP change detected               │
     │  • Device change                    │
     │  • Admin manually revokes session   │
     │  • Outside business hours           │
     │                                      │
     │  [Security Monitoring]              │
     │  • Real-time alert for:             │
     │     - Multiple concurrent sessions  │
     │     - Unusual time access           │
     │     - Bulk data export              │
     │     - Permission escalation attempt │
     │  • Weekly security report to CTO    │
     │                                      │
     └──────────────────────────────────────┘
Emergency Access Procedures
text
┌─────────────────────────────────────────────────────────────┐
│                  EMERGENCY ACCESS FLOW                       │
└─────────────────────────────────────────────────────────────┘
Scenario: System outage, primary admin unavailable

Emergency Request Initiation

text
Emergency Admin → POST /api/emergency/request
{
  reason: "Database corruption, need immediate access",
  requiredAccess: "db_admin",
  duration: "2h",
  supervisorPhone: "+971501112233"
}
Supervisor Verification

Automated call to supervisor

Voice PIN or predefined security question

One-time emergency code generated

Time-Limited Emergency Session

Maximum 2-hour session

All actions watermarked "EMERGENCY"

Requires post-incident report

Automatic session recording

Post-Emergency Review

All actions audited within 24 hours

Emergency privileges revoked

Security policy review if needed

SECURITY CONTROLS SUMMARY
For Standard Users:
Email + Phone verification (UAE number required)

Risk-based authentication

Step-up for sensitive actions

JWT with 15min expiry + refresh tokens

For Agents:
RERA license verification (AI + manual)

Emirates ID validation

Face matching (optional)

Quarterly re-verification

Tiered access levels

For Admins:
Separate admin domain/portal

Hardware token (YubiKey) mandatory

IP whitelisting

Dual approval for sensitive actions

15-minute session timeout

Comprehensive audit logging

No persistent sessions

Business hour restrictions

This comprehensive authentication framework ensures security, compliance, and user experience are balanced appropriately for each user type in your RealEstateX platform.

