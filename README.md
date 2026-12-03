# Growth Hub (silentboom) - Next.js & MongoDB

A production-grade, pixel-perfect web application built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **MongoDB (Mongoose)** matching 100% of the UI design requirements across all desktop and mobile views.

---

## 🌟 Key Features & Replicated Screens

### 1. **Home / Dashboard (`/`)**
- **Welcome Header**: *"Welcome back, Growth Hub"* with date range selector (*"Last 30 days"*).
- **4 Metric Cards**:
  - **Total Leads**: `48` (`↑ +33%` green badge with user icon)
  - **Average Rating**: `4.6` (`↑ +0.3` green badge with star icon)
  - **Total Reviews**: `124` (`↑ +28%` green badge with chat icon)
  - **Response within 15 min**: `72%` (`↑ +12%` green badge with lightning icon)
- **Leads Trend Chart**: Smooth curved spline chart with gradient area fill and interactive data points.
- **Reviews Overview**: 4.6 average rating, total count of 124, and horizontal percentage bars for 5★ (68%), 4★ (20%), 3★ (7%), 2★ (3%), 1★ (2%).
- **Recent Leads & Recent Reviews**: Live cards with status badges (*"New"*, *"In Progress"*, *"Resolved"*) and *"View all →"* navigation.

---

### 2. **Leads Management (`/leads`)**
- **Header Badges**:
  - `DB Table / Connected` with live pulsating green indicator
  - `Google Sheets / Connected` with spreadsheet icon
  - `Client ID (Google ID)` box with one-click copy button
- **5 Status Metric Cards**:
  - `Total Leads`: 48 (`+33%`)
  - `Open Leads`: 18
  - `Contacted`: 16
  - `Closed`: 12
  - `Lost`: 2
- **Search & Filter Bar**:
  - Live search by Name, Email, Phone, Location
  - Source dropdown (*Website Form*, *Manual Entry*, *Google Profile*, *WhatsApp*)
  - Status dropdown (*Open*, *Contacted*, *Closed*, *Lost*)
  - Date range filter
- **Action Buttons**:
  - `Bulk Import (CSV)`: Upload or paste CSV to bulk import leads into MongoDB
  - `+ Add New Lead`: Opens desktop 2-column modal / mobile drawer
- **Data Table**:
  - Multi-select checkbox, Avatar with colored initials
  - Columns: Name, Location, Details, Contact No, Email, Source badge, Lead (Price) in INR (`₹`), Status pill, Actions (Edit, Email, Delete)
  - Full pagination (*Showing 1-5 of 48 leads*)
- **Mobile Card View**: Responsive lead cards with 3-dot action menu matching mobile screens.

---

### 3. **Reviews & Feedback Management (`/reviews`)**
- **4 Stat Cards**: Average Rating (4.6★), Total Reviews (124), Public Reviews (98, with Google logo), Private Feedback (26, with lock icon).
- **Shield Alert Banner**: *"2 Negative Reviews Saved / Negative feedback identified and handled before it went public."*
- **Customer Feedback Form Card**:
  - Interactive QR Code preview
  - `Download QR Code`, `Copy Form Link`, `Preview Form` (opens `/feedback`), and `Edit Form` (opens `/settings`).
- **Tab Navigation**:
  - *All Reviews (124)*
  - *Public (98)*
  - *Private (26)*
  - *Feedback Form Leads (45)*
- **Data Table & Detail/Reply Modal**:
  - Name, Source badge (Public/Private), 5-Star rating, customer comment, Replied badge (Yes/No), Client ID (`CL-1087`).
  - View & Reply modal with full comment reading and reply status updater.

---

### 4. **Settings (`/settings`)**
- **Top Tabs**: *Business Profile*, *Review Settings*, *Google Business Profile*.
- **Business Profile**:
  - Business Name (`Roto Energy`), User Name (`roto_admin`), Email (`admin@rotoenergy.com`), Contact Number (`+61 412 345 678`), Client/Object ID (`CL-1087`).
  - Profile picture preview with Roto Energy logo, *"Upload New"* and *"Remove"*.
- **Review Settings**:
  - Primary Color picker (`#16A34A`) with live color dropper
  - Secondary Color picker (`#DCFCE7`) with live color dropper
  - Form logo preview (`roto-energy-logo.png`, `512 × 512`)
- **Google Business Profile (GBP)**:
  - GBP ID input (`12345678901234567890`) with external link
  - Connection status badge (`✓ GBP Connected`)
- **Sticky Save Changes**: Available both on desktop and as a sticky bottom bar on mobile.

---

### 5. **Customer Feedback Form (`/feedback`)**
- **Public Standalone Page** branded with Roto Energy solar and leaf logo and organic wavy green decorations.
- **Interactive 5-Star Rating**: Tap to rate with hover states and animation.
- **Form Inputs**: Your Name (Optional), Phone Number (Optional), Your Email * (with notice for special announcements), Share your feedback * with live `0 / 500` character counter.
- **Conditional Routing on Submission**:
  - **If 5 Stars**: Shows *"Thank You! We really appreciate your kind feedback and 5-star rating!"* with a prominent green button *"Leave a Review on Google ↗"* redirecting to Google Reviews.
  - **If 1-4 Stars**: Shows *"Thank You for Your Feedback! We're sorry to hear your experience wasn't perfect. Your feedback is valuable to us and we'll work on improving our service."*
- Submissions are automatically recorded into MongoDB!

---

### 6. **Login Page (`/login`)**
- **Split Hero Layout**:
  - Left hero with `silentboom | GROWTH HUB` branding, bold headline *"Your business, growing in one place."*, and curved path graphic connecting People, Star, Mail, and Growth Arrow nodes.
  - Right sign-in card with Email, Password (with eye toggle), Remember me, Forgot password?, and Sign in button.

---

## 🗄️ Database Architecture (MongoDB & Mongoose)

The project includes full MongoDB integration with Mongoose schemas and resilient fallback:

- `src/lib/mongodb.ts`: Mongoose connection client with hot-reload caching.
- `src/lib/dbStore.ts`: Resilient database interface that queries MongoDB collections when running, with automatic local persistence fallback so the application works seamlessly right out of the box!
- **Schemas**:
  - `Lead`: Name, Location, Details, ContactNo, Email, Source, LeadPrice, Status, AvatarBg, Timestamps.
  - `Review`: Name, Source ("Public" | "Private"), Platform, Rating, Comment, Replied, ClientId, Email, Phone, AvatarBg, Timestamps.
  - `Settings`: BusinessName, UserName, Email, ContactNumber, ClientId, PrimaryColor, SecondaryColor, FormLogo, GbpId, GbpConnected.

---

## 🚀 Running the Project

### Development Server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build:
```bash
npm run build
npm start
```

### Environment Variables (`.env.local`):
```env
MONGODB_URI=mongodb://localhost:27017/growhub
NEXT_PUBLIC_APP_NAME="silentboom GROWTH HUB"
```
