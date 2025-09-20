// Firebase Collections Setup Script
// Run this in Firebase Console > Firestore > Rules

const firestoreRules = `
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
`;

console.log('Copy these rules to Firebase Console > Firestore > Rules:');
console.log(firestoreRules);

// Sample data structure for testing
const sampleData = {
  users: {
    'test-user-id': {
      feasibility: {
        latest: {
          roofArea: 1000,
          location: 'Chennai',
          buildingType: 'House',
          rainfall: 120,
          createdAt: new Date().toISOString()
        }
      }
    }
  },
  bookings: {
    'test-user-id': {
      structure: 'Recharge Pit + Sand Filter',
      cost: '₹25,000',
      status: 'Booked',
      createdAt: new Date().toISOString()
    }
  },
  appointments: {
    'test-user-id': {
      appointmentDate: '15/09/2024',
      details: {
        time: '9:00 AM - 10:00 AM',
        notes: 'Initial consultation'
      },
      createdAt: new Date().toISOString()
    }
  },
  analysis: {
    'test-user-id': {
      systemStatus: 'HardwareConnected',
      liveRainfall: '120 mm this season',
      costSaved: '₹5,000',
      badges: ['Eco Saver', 'Water Warrior'],
      createdAt: new Date().toISOString()
    }
  }
};

console.log('\nSample data structure:');
console.log(JSON.stringify(sampleData, null, 2));
