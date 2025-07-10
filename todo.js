// todo.js
import { auth, db } from './firebase.js';
import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import {
  doc,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  getDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";



// Elements
const todoInput = document.getElementById("todoInput");
const addTodoBtn = document.getElementById("addTodo");
const todoList = document.getElementById("todoList");
const logoutBtn = document.getElementById("logout");
const welcomeUser = document.getElementById("welcomeUser");

// Listen for auth state
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    // Not logged in → go to login
    window.location.href = "index.html";
    return;
  }

  const uid = user.uid;
  const todosRef = collection(db, "users", uid, "todos");

  // 🔹 Optional: show user's name
  const userDoc = await getDoc(doc(db, "users", uid));
  if (userDoc.exists()) {
    const { firstName, lastName } = userDoc.data();
    welcomeUser.textContent = `Hello, ${firstName} ${lastName}!`;
  }

  // 🔹 Add Todo
  addTodoBtn.addEventListener("click", async () => {
    const text = todoInput.value.trim();
    if (text !== "") {
      await addDoc(todosRef, { text });
      todoInput.value = "";
    }
  });

  // 🔹 Show Todos (Realtime)
  onSnapshot(todosRef, (snapshot) => {
    todoList.innerHTML = "";
    snapshot.forEach((todoDoc) => {
      const li = document.createElement("li");
      li.textContent = todoDoc.data().text;

      // Edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.onclick = async () => {
        const newText = prompt("Update todo:", todoDoc.data().text);
        if (newText) {
          await updateDoc(doc(todosRef, todoDoc.id), { text: newText });
        }
      };

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.onclick = async () => {
        await deleteDoc(doc(todosRef, todoDoc.id));
      };

      li.appendChild(editBtn);
      li.appendChild(deleteBtn);
      todoList.appendChild(li);
    });
  });

  // 🔹 Logout
  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "index.html";
  });
});
