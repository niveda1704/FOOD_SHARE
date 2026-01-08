# FoodShare+ – Smart Excess Food Donation & Redistribution Platform

## 🌍 Problem Statement
Large quantities of freshly prepared food from homes, restaurants, and events go to waste daily due to the absence of fast, local, and time-sensitive coordination with NGOs or people in need. Existing systems often lack urgency awareness, trust signals, and ease of use.

**FoodShare+** addresses this by enabling real-time food sharing with clear urgency, feedback, and transparency.

## 🚀 Features (Updated)
- **Instant Food Posting:** Share food availability in under 1 minute.
- **Smart Ownership:** Posts you create are saved to your device, allowing you to manage them.
- **Real-time Listings:** Live feed of available food sorted by urgency and time.
- **Auto-Expiry:** Posts older than 24 hours are automatically hidden to keep listings fresh.
- **Urgency Levels:** Color-coded priority (Normal, Urgent, Very Urgent).
- **Direct Contact:** One-click calling for quick coordination.
- **Status Updates:** Mark food as 'Collected' (Owner Only) to keep listings fresh.
- **Live Impact Stats:** Track the number of meals shared.
- **Mobile-First Design:** Fully responsive interface for on-the-go usage.

## 📱 Posting Flow
1. **Entry:** Click "Share Food" from the Home or Navbar.
2. **Details:** Fill in Food Type, Quantity, Location, Time, and Urgency.
3. **Safety:** Confirm food is safe for consumption (Mandatory).
4. **Submit:** Instant validation and upload to the live feed.
5. **Feedback:** Success confirmation and redirect to listings.

## 🛠 Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, Framer Motion
- **Icons:** Lucide React
- **Backend:** Firebase Firestore (Real-time NoSQL Database)
- **Deployment:** Vercel (Frontend), Firebase (Backend/Storage)

## ⚙️ Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd foodshare-plus
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment:**
   Create a `.env.local` file in the root directory and add your Firebase credentials (see `.env.example`):
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_PROJECT_ID=your_project_id
   ...
   ```

4. **Run Locally:**
   ```bash
   npm run dev
   ```

## 🔮 Future Enhancements
- **Authentication:** User profiles for NGOs and Donors.
- **Push Notifications:** Alerts for nearby urgent food.
- **Map View:** Visualizing food spots on a map.
- **Gamification:** Badges and leaderboards for top donors.

---
*"Don’t waste food. Share it."*
