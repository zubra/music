// Import the functions you need from the SDKs you need
import firebase from 'firebase/app'
import 'firebase/auth'
import 'firebase/firestore'
import 'firebase/storage'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyC0xe6B2LkdKLyUCNjTV90zbN0Q2iArBL8',
  authDomain: 'music-aef08.firebaseapp.com',
  projectId: 'music-aef08',
  storageBucket: 'music-aef08.firebasestorage.app',
  messagingSenderId: '53047185153',
  appId: '1:53047185153:web:7f6af7e9bc81c99db7d500',
}

// Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig)
}

const auth = firebase.auth()
const db = firebase.firestore()

const usersCollection = db.collection('users')

export { auth, db, usersCollection }
