# Security Specification — EEE LAB

## 1. Data Invariants
1. A `StudentProfile` at `/users/{userId}` can only be created or modified by the authenticated verified user matching `userId` (or an admin), with `uid == userId` and immutable `createdAt`.
2. Student PII (`email`) is isolated in `/users/{userId}/private/{docId}`, strictly readable and writable only by the owning user or an admin.
3. A `QuizAttempt` at `/users/{userId}/quizAttempts/{attemptId}` cannot exist without a valid parent `userId` matching `request.auth.uid`, valid bounded score (`0 <= score <= totalQuestions`), and server-assigned `createdAt == request.time`.
4. Regular students cannot create, update, or delete `/admins/{userId}` or any catalog collections (`customSubjects`, `customExperiments`, `customProjects`, `customQuizzes`, `customResources`).
5. Public reads on catalog collections only expose documents where `published == true` (or admin).
6. Every `allow list` rule evaluates `resource.data` or `isAdmin()` directly on the server without trusting client queries.

## 2. The "Dirty Dozen" Payloads (All Must Return PERMISSION_DENIED)
1. **Identity Spoofing on Profile Create**: User A tries to create `/users/userB` with `uid: "userB"`.
2. **Shadow Field Injection on Profile**: User A creates `/users/userA` with extra field `role: "admin"` or `isAdmin: true`.
3. **PII Leak (Get Another User Private Info)**: Authenticated User A reads `/users/userB/private/account`.
4. **Blanket User List Scraping**: Authenticated non-admin User A queries `collection(db, 'users')` without matching `uid == request.auth.uid`.
5. **Unverified Email Write**: User with `email_verified: false` tries to create `/users/userA`.
6. **Timestamp Forgery**: User A creates a `QuizAttempt` with client-supplied past timestamp instead of `request.time`.
7. **Immutable Field Mutation**: User A updates `/users/userA` attempting to change `createdAt` or `uid`.
8. **Score Inflation**: User A creates a `QuizAttempt` with `score: 50, totalQuestions: 10`.
9. **Resource Exhaustion (1MB ID / String)**: User A creates a document with an ID > 128 chars or `displayName` > 80 chars.
10. **Admin Self-Escalation**: Non-admin User A creates `/admins/userA`.
11. **Unauthorized Catalog Tampering**: Non-admin User A creates or updates `/customExperiments/exp1`.
12. **Unbounded Array Injection**: User A updates `/users/userA` with `completedExperiments` array of size 101.
