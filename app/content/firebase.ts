import { initializeApp, getApps, getApp } from 'firebase/app'
import { getFirestore, terminate } from 'firebase/firestore'

// Public web config (not a secret): the Firebase project is shared with the admin app.
const firebaseConfig = {
  apiKey: 'AIzaSyC9rTEfKMQby5xgyuiBFAGQPhR4JTEto8M',
  authDomain: 'sms-gateway-b2986.firebaseapp.com',
  projectId: 'sms-gateway-b2986',
  storageBucket: 'sms-gateway-b2986.appspot.com',
  messagingSenderId: '403699637120',
  appId: '1:403699637120:web:ba2d3853a036e44e293f65',
}

export const firestore = () =>
  getFirestore(getApps().length > 0 ? getApp() : initializeApp(firebaseConfig))

/** Lets a Node build process exit: an open Firestore connection would otherwise keep it alive. */
export const closeFirestore = () => terminate(firestore())
