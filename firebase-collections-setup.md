# Firebase Firestore Collections Setup

## Required Collections Structure

### 1. Users Collection
```
users/
  {uid}/
    feasibility/
      latest/
        - roofArea: number
        - location: string
        - buildingType: string
        - rainfall: number
        - createdAt: string
```

### 2. Bookings Collection
```
bookings/
  {uid}/
    - structure: string
    - cost: string
    - status: string
    - createdAt: string
```

### 3. Appointments Collection
```
appointments/
  {uid}/
    - appointmentDate: string
    - details:
      - time: string
      - notes: string
    - createdAt: string
```

### 4. Analysis Collection
```
analysis/
  {uid}/
    - systemStatus: string
    - liveRainfall: string
    - costSaved: string
    - badges: array
    - createdAt: string
```

## Firebase Security Rules

Add these rules to your Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Users can read/write their own bookings
    match /bookings/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Users can read/write their own appointments
    match /appointments/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Users can read/write their own analysis data
    match /analysis/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## How to Set Up Collections

1. Go to Firebase Console
2. Navigate to Firestore Database
3. Click "Start collection"
4. Create the collections as shown above
5. Update the security rules in the Rules tab
6. Test the app - it should now work without permission errors
