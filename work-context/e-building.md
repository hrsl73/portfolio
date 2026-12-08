# E Building — Work Highlights & Commit Summary

**Author:** Harshil Mayani (`Harshil` / `Harshil Mayani` / `hrsl73`)  
**Repositories Analyzed:**
- `society-management-backend` (114 commits)
- `society-management-frontend` (120 commits)
- `ebuilding-admin` (25 commits)
- `e-building-flutter-app` (85 commits)
- `hrms-menubar-app` (25 commits)

---

## 🌟 Key Highlights (Worth Featuring on Portfolio)

### 1. Real-Time Vendor Service Booking, Live Tracking & iOS Live Activities
- **Backend (`society-management-backend`):** Engineered status transition APIs, APNs Live Activity remote push notifications, `vendor_name` in FCM payloads, and Google Directions ETA integration (`c31d816b`, `f93d3dd8`, `b9b4e3cb`, `5fa3c851`).
- **Frontend (`society-management-frontend`):** Built responsive live-tracking interfaces with real-time socket updates, chat, invoicing summaries, and multi-language translations (`184430be0`, `7a01f529b`, `5948faef0`, `e81ed6f2e`).
- **Mobile (`e-building-flutter-app`):** Implemented iOS Live Activities, Dynamic Island support, and an in-app sticky banner for live vendor tracking (`7323dec`).

### 2. Society Agreement & Legal Onboarding Flow (N2–N9)
- **Frontend (`society-management-frontend`):** Built the multi-step society agreement workflow (N2–N9 home card, 2-step OTP flow, legal details collection in N3, PDF preview, blob download, and typed society documents) (`b32c739b9`, `31e6dc05c`, `1fb4185d8`).

### 3. Finance, Billing & Performance Optimization
- **My Bills Performance (`society-management-backend` & `society-management-frontend`):** Replaced multiple requests with a single paginated, server-sorted endpoint for My Bills (`845e3c2e`, `7dfd3058f`).
- **Automated Monthly Maintenance Collection (`society-management-backend`, `society-management-frontend`, `ebuilding-admin`):** Auto-credited monthly maintenance collections into the finance module with global and society-level feature toggles (`4209550a`, `f0a20c26e`, `0b3b55e`).
- **Advance Payment & Audit Trail (`ebuilding-admin`):** Added admin advance payment marking, waived due charges in activity logs, and water meter logs (`6508c3c`, `1a0a149`, `170db4a`, `4ddbfc8`).

### 4. WhatsApp OTP Delivery & SMS Fallback Reliability
- **Backend (`society-management-backend`):** Built a 15-second automatic delivery timeout and sweeper for SMS OTP fallback when WhatsApp delivery fails, with normalized recipient phone lookups (`e2277614`, `0df4fb9c`).

### 5. Multi-Flavor Mobile Releases & Store-Driven Update Gate
- **Mobile (`e-building-flutter-app`) & Backend/Admin:** Configured `dev` and `prod` flavors for Android & iOS (`2936b56`), implemented a dynamic mobile app version policy in admin with env fallback (`06241269`, `a5c9c74`), and built a store-driven optional update and zero-logout splash gate (`66c74da`).

### 6. Authentication, Cookie Isolation & Security
- **Backend & Frontend:** Isolated `dev` cookies from `prod` cookies, dual-cleared host-only cookies, prevented dev logout from clearing prod cookies (`154033b0`, `616b6bf3`), and prevented destructive server logout calls on 401 errors (`880a72118`).
- **Admin:** Added V1/V2 auth login flow switch (`39238b9`) and creator transfer flow (`3b3eda1`).

### 7. Staff Onboarding, SaaS Subscriptions & Activity Audit Trail
- **Staffing (`society-management-backend`, `ebuilding-admin`):** Built multi-step staff onboarding, document verification schemas, DAO layer refactoring, and admin management (`beb36b42`, `541f5c87`, `5f67fbe4`, `18253d1`).
- **SaaS Subscriptions:** Engineered global subscription activation toggles and permission middleware (`e32b5e9f`, `a1cd3d57`, `9b09a5a24`, `78f1473`).
- **Activity Logging:** Built end-to-end activity logging and chronological audit trail drawers (`0b339c44`, `4ddbfc8`, `58ad830`).

### 8. HRMS Menu Bar App (macOS Native Utility)
- **macOS App (`hrms-menubar-app`):** Built a native macOS menu bar app with CoreLocation 40m geofence coordinate tracking (`c98c832`), 15-minute refresh token flow (`2711693`), live green status ticker (`b2bf11b`), self-updating engine (`9f9616e`, `ff5d0f8`), and automated GitHub Actions + Vercel release pipeline (`0e1dd51`, `3554b74`).
