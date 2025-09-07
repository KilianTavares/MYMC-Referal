# 🧪 Referral Credits UI - Full Stack Application

## 🎯 What This Application Does

A **referral program dashboard** that allows users to:

- View their referral statistics (earnings, progress, codes)
- Send referral codes to friends
- Track referral performance with visual progress bars
- See credit balances and redemption history

**Tech Stack:** Next.js frontend + NestJS GraphQL backend with responsive Tailwind UI

---

## 🚀 Quick Start

```bash
# Install dependencies
cd backend && npm install
cd ../frontend/mymc-test && npm install

# Run both apps
cd ../../backend && npm run start:dev  # Port 4000
cd ../frontend/mymc-test && npm run dev # Port 3000
```

**URLs:**

- Frontend: `http://localhost:3000`
- GraphQL Playground: `http://localhost:4000/graphql`

---

## 🔍 GraphQL Operations

**Query - Fetch All UI Data:**

```graphql
query {
  referralData {
    referralCode
    creditsEarned
    readyToUse
    referralsMade
    referralCap
    rewardPerReferral
    # ... all fields
  }
}
```

**Mutation - Send Referral Code:**

```graphql
mutation {
  sendReferralCode(code: "0180YNUP") {
    success
    message
  }
}
```

---

## 🏗️ Architecture

**Backend (NestJS):**

- GraphQL resolver + service with mock data
- In-memory storage (no database)
- Console logging for mutations

**Frontend (Next.js):**

- Apollo Client for GraphQL
- Responsive Tailwind components
- Real-time UI updates via caching

**Data Flow:** UI → GraphQL → NestJS Service → Mock Data → UI Update

---

## ✅ Features Implemented

- ✅ Single GraphQL query returns all UI data
- ✅ Responsive mobile/desktop layout
- ✅ "Send code" button triggers mutation
- ✅ Loading states and error handling
- ✅ Progress bars and statistics display
- ✅ Basic Jest tests for backend service

---

## 🧠 Implementation Notes

- **No authentication** - simplified for demo
- **Mock data** - hardcoded in service layer
- **Browser alerts** - instead of toast notifications
- **Partial SSR** - main component is client-side for GraphQL

---
