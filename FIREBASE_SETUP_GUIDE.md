# 🔥 Firebase Firestore Setup Guide

## Step 1: Access Firebase Console
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `varun-8615b`

## Step 2: Set Up Firestore Database
1. Click **Firestore Database** in the left menu
2. Click **Create database**
3. Choose **Start in test mode** (for development)
4. Select location: **asia-south1 (Mumbai)** or closest to your location
5. Click **Enable**

## Step 3: Configure Security Rules
1. Go to **Rules** tab in Firestore
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    match /bookings/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    match /appointments/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    match /analysis/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Test collection for debugging
    match /test-collection/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. Click **Publish**

## Step 4: Test the Setup
1. Run your React Native app
2. Sign in with a test account
3. Go to Profile tab
4. Click "Test Firebase Connection"
5. If successful, you'll see "Firebase connection is working!"

## Step 5: Collections Structure
The app will automatically create these collections when you use it:

```
users/
  {uid}/
    feasibility/
      latest/ → { roofArea, location, buildingType, rainfall, createdAt }

bookings/
  {uid}/ → { structure, cost, status, createdAt }

appointments/
  {uid}/ → { appointmentDate, details: { time, notes }, createdAt }

analysis/
  {uid}/ → { systemStatus, liveRainfall, costSaved, badges, createdAt }

test-collection/
  {uid}/ → { message, timestamp, userId } (for testing)
```

## Troubleshooting
- **Permission denied errors**: Check security rules are published
- **Collection not found**: Collections are created automatically when first document is added
- **Auth errors**: Make sure user is signed in before testing

## Next Steps
1. Set up the security rules
2. Test Firebase connection in the app
3. Try the complete flow: Feasibility → Cost Estimation → Connect Hardware → Analysis
