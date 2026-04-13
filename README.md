# 🎯 Workshop Booking UI/UX Enhancement

## 📌 Project Overview
This project is a redesigned version of the Workshop Booking system.  
The goal was to improve UI/UX while keeping the core structure intact, as per the assignment requirements.

---

## ✨ Features

### 🎨 UI/UX Improvements
- Modern and clean user interface
- Premium animated background
- Improved visual hierarchy
- Attractive workshop cards with icons

### ⚙️ Functionality
- Book workshops
- Cancel bookings
- Seat availability management
- Prevent overbooking
- Dynamic UI updates

### 💾 Data Persistence
- Data stored using **localStorage**
- Bookings remain even after page refresh

### 📱 Responsive Design
- Mobile-friendly layout
- Cards stack properly on smaller screens
- Improved readability across devices

---

## 🛠️ Tech Stack
- React.js
- CSS (Custom advanced styling)
- React Icons

---

## 🧠 Reasoning (Required)

### 🔹 Design Principles
I focused on simplicity, clarity, and modern UI design. Proper spacing, typography, and color gradients were used to create a clean and engaging interface. Visual hierarchy was improved to guide users naturally.

### 🔹 Responsiveness
The layout was built using Flexbox and media queries. The design adapts to smaller screens by stacking components vertically and adjusting font sizes for better readability.

### 🔹 Trade-offs
To maintain performance, I avoided heavy libraries and complex animations. Instead, I used lightweight CSS animations and simple React logic to balance performance and design.

### 🔹 Challenges
Managing booking state and seat updates was challenging. I solved this using React hooks like `useState` and `useEffect`, along with localStorage for persistence.

---

## 📸 Visual Showcase

### 🔹 Before (Original UI)
![Before](assets/before.jpeg)

### 🔹 After (Enhanced UI)
![After](assets/after.jpeg)
![After](assets/after1.jpeg)

---

## 🚀 How to Run

```bash
npm install
npm start