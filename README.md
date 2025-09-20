# Varun AI - Rainwater Harvesting App

A React Native app built with Expo SDK 49 and Firebase backend for managing rainwater harvesting plans.

## Features

- **Firebase Authentication** - Email/password sign in and sign up
- **Conditional Navigation** - Smart routing based on user profile status
- **Plan Management** - Create and view rainwater harvesting plans
- **Firestore Lite** - Optimized for Expo Go with basic CRUD operations
- **Modern UI** - Beautiful gradient design with smooth animations

## Tech Stack

- **React Native** with Expo SDK 49
- **TypeScript** for type safety
- **Firebase** (Auth, Firestore Lite) - Modular SDK v9+ optimized for Expo
- **React Navigation** v6 for navigation
- **Expo Linear Gradient** for UI styling
- **React Query** for server state management

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use existing one
3. Enable Authentication (Email/Password)
4. Create Firestore database
5. Copy your Firebase config

### 3. Update Firebase Config

Open `src/config/firebaseConfig.ts` and replace the placeholder values:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 4. Start the App

```bash
expo start
```

### 5. Run on Device

- Install **Expo Go** app on your phone
- Scan the QR code from terminal
- The app will load on your device

## App Flow

### 1. Authentication
- **Sign In/Sign Up** with email and password
- Automatic account creation if user doesn't exist

### 2. User Check
- **New Users** → Navigate to Book Appointment
- **Existing Users** → Navigate to Plans Overview

### 3. Book Appointment Screen
- **Form Fields:**
  - Roof Area (sq ft)
  - Location
  - Building Type (Residential/Commercial/Mixed)
- **Save & Continue** → Creates plan in Firestore

### 4. Plans Overview
- **View all plans** in real-time
- **Create new plans**
- **Sign out** functionality

### 5. Dashboard
- **Welcome screen** after plan creation
- **Quick actions** to view plans or create new ones

## Firestore Collections

### Users Collection (`users`)
```json
{
  "id": "user_uid",
  "email": "user@example.com",
  "createdAt": "timestamp"
}
```

### Plans Collection (`plans`)
```json
{
  "userId": "user_uid",
  "roofAreaSqm": 1500,
  "location": "Mumbai, India",
  "buildingType": "Residential",
  "createdAt": "timestamp"
}
```

## Project Structure

```
src/
├── config/
│   └── firebaseConfig.ts    # Firebase configuration
├── screens/
│   ├── AuthScreen.tsx       # Sign in/up screen
│   ├── BookAppointmentScreen.tsx  # Plan creation form
│   ├── PlansOverviewScreen.tsx    # Plans list view
│   └── DashboardScreen.tsx        # Welcome dashboard
├── types/
│   └── index.ts            # TypeScript type definitions
└── theme/
    └── index.ts            # App theme and styling
```

## Key Features

### ✅ No Loading Screens
- UI shows immediately
- Background Firebase operations
- Non-blocking user experience

### ✅ Firestore Lite
- Optimized for Expo Go
- Basic CRUD operations
- Manual refresh functionality

### ✅ Error Handling
- Try/catch blocks for all Firebase operations
- User-friendly error messages
- Graceful fallbacks

### ✅ TypeScript Support
- Full type safety
- IntelliSense support
- Compile-time error checking

## Troubleshooting

### Metro Connection Issues
```bash
npx expo start --clear
```

### Firebase WebChannel Errors
- **Fixed**: Using Firestore Lite instead of full Firestore
- **No streaming connections** - uses basic CRUD operations
- **Compatible with Expo Go** - no WebChannel connection issues

### Firebase Errors
- Check Firebase config values
- Ensure Authentication is enabled
- Verify Firestore rules allow read/write

### Build Issues
```bash
npm install
npx expo start --clear
```

## Development

### Adding New Features
1. Create new screen in `src/screens/`
2. Add route to `App.tsx`
3. Update types in `src/types/index.ts`
4. Test on device with Expo Go

### Firebase Rules (Development)
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## License

This project is for educational purposes.

---

**Ready to start?** Run `expo start` and scan the QR code! 🚀