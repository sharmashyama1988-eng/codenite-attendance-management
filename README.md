# ClassTrack Pro 🎓

A modern, high-performance, single-file responsive Web Application for **Student Attendance & Fee Management** built with modern HTML5, Tailwind CSS, and Firebase Web SDK (v10+ modular).

Designed to faithfully translate the traditional physical teacher/coaching attendance register into a real-time digital experience with zero lag, instant cloud synchronization across devices, and automated fee tracking.

---

## 🌟 Key Features

### 1. Google Authentication & Multi-Tenant Privacy
- Instant one-click Google Sign-In (`signInWithPopup`).
- All data is strictly scoped per authenticated user: `/users/{uid}/...`.
- Offline/unauthenticated fallback with **Interactive Demo Mode** for testing with sample data.

### 2. Registration & Fee Management (Tab 1)
- **Student Directory**: S.No (auto-incremented), Full Name, Contact number, Date of Joining, and Active Month Fee Status.
- **Dynamic Fee Tracking**: Toggle between `Paid` (Emerald) and `Pending` (Rose) with a single click.
- **Fee Management Modal**: Configure fee amount, record payment dates, view historical payment logs, and print receipts.
- **Search & Filters**: Instant search by student name or phone; filter by status (All, Paid, Pending).
- **Summary Analytics**: Live cards tracking total students enrolled, total fees collected vs. pending for the active month, and collection rate.

### 3. Physical Register Attendance Grid (Tab 2)
- **High-Performance Grid**: Matches physical school/coaching registers with 28/30/31 days dynamically calculated per calendar month.
- **Freeze Panes (Sticky Columns)**: S.No and Student Name columns stay locked while horizontally scrolling through 31 days.
- **Zero-Jerk Interactive Day Cells**: Click any day cell to cycle:
  - `P` (Present - Emerald Green)
  - `A` (Absent - Rose Red)
  - `L` (Leave - Amber)
  - `-` (Unmarked)
- **Scroll Preservation**: Scroll position is retained on every cell click so teachers can mark attendance without the page jumping.
- **Aggregates & Metrics**:
  - Row end: Total Presents, Total Absents, Total Leaves, and Monthly Attendance %.
  - Footer row: Daily aggregate presents count.
- **Quick Action**: "Mark Today All Present" button for 1-click batch marking.

### 4. Data Export & Printing
- **CSV Exports**: One-click downloads for both student fee registers and attendance matrices.
- **Full JSON Backup**: Complete database backup exportable anytime.
- **Print Optimization**: Dedicated `@media print` stylesheet formatted for physical A4 printing.

---

## 🗄️ Firebase Realtime Database Data Model

```
users/
  └── {uid}/
        ├── students/
        │     └── {studentId}/
        │           ├── sNo: 1
        │           ├── name: "Aarav Sharma"
        │           ├── phone: "+91 98765 43210"
        │           ├── dateOfJoining: "2026-01-10"
        │           ├── feeAmount: 1800
        │           ├── feeStatus: {
        │           │     "2026-09": {
        │           │       "status": "Paid",
        │           │       "amount": 1800,
        │           │       "paidDate": "2026-09-05"
        │           │     }
        │           │   }
        │           └── createdAt: 1726330000000
        │
        └── attendance/
              └── {YYYY-MM}/
                    └── {studentId}/
                          ├── 1: "P"
                          ├── 2: "P"
                          ├── 3: "A"
                          └── ...
```

---

## 🔒 Firebase Security Rules

Paste the contents of `database.rules.json` into your Firebase Console:

```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid"
      }
    }
  }
}
```

---

## 🚀 Deployment

This application has zero build steps and deploys directly to **Vercel**, **Netlify**, or **Firebase Hosting**. Simply host `index.html` at the root.
