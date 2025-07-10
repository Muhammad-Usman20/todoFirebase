// // // Import the functions you need from the SDKs you need
// // import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
// // // TODO: Add SDKs for Firebase products that you want to use
// // // https://firebase.google.com/docs/web/setup#available-libraries

// // // Your web app's Firebase configuration
// // const firebaseConfig = {
// //     apiKey: "AIzaSyBCMkDB4Wblx5Lhqblv-zDcrwWz1kPfApg",
// //     authDomain: "web-dev-course-42f1f.firebaseapp.com",
// //     projectId: "web-dev-course-42f1f",
// //     storageBucket: "web-dev-course-42f1f.firebasestorage.app",
// //     messagingSenderId: "695312263707",
// //     appId: "1:695312263707:web:9b9aacaede14c44b0066be"
// // };

// // // Initialize Firebase
// // const app = initializeApp(firebaseConfig);

// // export const auth = getAuth(app);
// // export const db = getFirestore(app);



// // firebase.js
// import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
// import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
// import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// const firebaseConfig = {
//   apiKey: "AIzaSyBCMkDB4Wblx5Lhqblv-zDcrwWz1kPfApg",
//   authDomain: "web-dev-course-42f1f.firebaseapp.com",
//   projectId: "web-dev-course-42f1f",
//   storageBucket: "web-dev-course-42f1f.firebasestorage.app",
//   messagingSenderId: "695312263707",
//   appId: "1:695312263707:web:9b9aacaede14c44b0066be"
// };

// const app = initializeApp(firebaseConfig);

// export const auth = getAuth(app);
// export const db = getFirestore(app);







// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBCMkDB4Wblx5Lhqblv-zDcrwWz1kPfApg",
  authDomain: "web-dev-course-42f1f.firebaseapp.com",
  projectId: "web-dev-course-42f1f",
  storageBucket: "web-dev-course-42f1f.firebasestorage.app",
  messagingSenderId: "695312263707",
  appId: "1:695312263707:web:9b9aacaede14c44b0066be"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
