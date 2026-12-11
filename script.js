// Firebase imports
import { initializeApp } from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    onSnapshot
} from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";


// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCm9F14bBMBqDdvfbbRWu_N7wl1FdoU9eY",
  authDomain: "daily-planner-3c375.firebaseapp.com",
  projectId: "daily-planner-3c375",
  storageBucket: "daily-planner-3c375.firebasestorage.app",
  messagingSenderId: "757578320083",
  appId: "1:757578320083:web:31118bd3565d518e832c26"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Connect Database
const db = getFirestore(app);

console.log("Firebase Connected Successfully!");


// Add Task
const addButton = document.getElementById("addTask");

addButton.addEventListener("click", async () => {

    const title = document.getElementById("taskTitle").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("taskDate").value;
    const duration = Number(
        document.getElementById("duration").value
    );

    if (!title || !date || !duration) {
        alert("Please fill all details!");
        return;
    }

    try {
        await addDoc(collection(db, "tasks"), {
            title: title,
            category: category,
            date: date,
            duration: duration,
            completed: false
        });

        alert("Task Saved Successfully!");

    } catch (error) {
        console.error(error);
        alert("Error saving task!");
    }
});


// Display Tasks
const taskList = document.getElementById("taskList");

onSnapshot(collection(db, "tasks"), (snapshot) => {

    taskList.innerHTML = "";

    snapshot.forEach((doc) => {

        const task = doc.data();

        const item = document.createElement("p");

        item.textContent =
            `${task.title} - ${task.category} - ${task.duration} minutes`;

        taskList.appendChild(item);
    });

});