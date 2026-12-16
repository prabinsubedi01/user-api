Security Report – Users API

 OWASP Top 10 Security Risks (2021)

 A01 – Broken Access Control
The API uses authentication and RBAC/ABAC permissions to prevent users from accessing resources they are not allowed to use.

A02 – Cryptographic Failures
The API uses scrypt to securely hash passwords, signed JWTs for authentication, and HTTPS/HSTS to protect data during transfer.

A03 – Injection
The API uses Zod validation, strict allow-listing, and parameterised queries to help prevent SQL, NoSQL, and XSS attacks.

 A04 – Insecure Design
The API uses rate limiting and refresh-token reuse detection to protect against common attacks.

 A05 – Security Misconfiguration
The API uses Helmet security headers, a CORS allow-list, and safe error responses to improve security.

 A06 – Vulnerable Components
The API uses `npm audit`, a package lock file, and Dependabot to identify vulnerable dependencies.

 A07 – Identification and Authentication Failures
The API uses password rules, secure authentication, and login rate limiting to help prevent brute-force attacks.

 A08 – Software and Data Integrity Failures
The API verifies JWT signatures and uses `npm ci` to install dependencies from the package lock file.

 A09 – Security Logging and Monitoring Failures
The API uses request IDs and request logs to track requests. Advanced security monitoring is not implemented yet.

 A10 – Server-Side Request Forgery (SSRF)
The API does not fetch URLs provided by users. GitHub callback URLs are configured, and storage keys are controlled by the server.

 Remaining Weakness

One weakness is that the API does not yet have advanced security monitoring and automatic attack alerts. An attacker may make repeated suspicious requests without immediate notification to the administrator. In the future, I would add centralized logging, monitoring tools, and alerts for suspicious activities.

 Conclusion

The Users API uses several security methods, including Zod validation, Helmet, CORS, CSRF protection, rate limiting, authentication, and authorization. These methods help protect the API against common web attacks. Security should be checked and improved regularly.



## Short Answers

### 1. Why does CORS not protect an API from curl or server-side attackers?

CORS is a browser security rule. It controls which websites can read responses from an API in a browser. Tools like curl and server-side programs do not follow browser CORS rules. Therefore, the API must use authentication, authorization, input validation, and rate limiting to protect itself.

### 2. Why does `/users` use a Bearer token while `/auth/refresh` needs CSRF protection?

The `/users` routes use a Bearer token that the client must add to the request header. Browsers do not automatically add this token to requests. The `/auth/refresh` route uses a cookie, which the browser sends automatically. Therefore, CSRF protection is needed for the refresh route to help prevent unwanted cross-site requests.

### 3. Why is allow-listing safer than block-listing?

Allow-listing accepts only characters or values that are specifically permitted. It rejects unexpected input, including harmful input that may use new methods. Block-listing checks only known harmful patterns, so attackers may bypass it by changing the format of their input. Therefore, allow-listing is safer.


