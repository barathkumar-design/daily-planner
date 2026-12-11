import { initializeApp } from
"https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import { getFirestore } from
"https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCm9F14bBMBqDdvfbbRWu_N7wl1FdoU9eY",
    authDomain: "daily-planner-3c375.firebaseapp.com",
    projectId: "daily-planner-3c375",
    storageBucket: "daily-planner-3c375.firebasestorage.app",
    messagingSenderId: "757578320083",
    appId: "1:757578320083:web:31118bd3565d518e832c26"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);