
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
  import { getDatabase,ref, push, } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

  const firebaseConfig = {
    apiKey: "AIzaSyBTUhflqfhRcxkdqmrgdJP1PfTTglCr4YM",
    authDomain: "realtime-database-d0bb9.firebaseapp.com",
    databaseURL: "https://realtime-database-d0bb9-default-rtdb.firebaseio.com",
    projectId: "realtime-database-d0bb9",
    storageBucket: "realtime-database-d0bb9.firebasestorage.app",
    messagingSenderId: "700108311074",
    appId: "1:700108311074:web:a1f0fb3e1dd6549b0f987b",
    measurementId: "G-S5WLX03ZPC"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const db = getDatabase(app);

  const form=document.getElementById("form");
  const showbtn=document.getElementById("showBtn");
  const output=document.getElementById("output");
  let formData={};


  form.addEventListener('submit',(e)=>{
    e.preventDefault();

    formData={
     name:document.getElementById('name').value.trim(),
    fname:document.getElementById('fname').value.trim(),
    email:document.getElementById('email').value.trim(),
     gender:
      document.querySelector('input[name="gender"]:checked')?.value ||
      "Not specified",
    date:document.getElementById('date').value,
    rating:document.getElementById('rating').value ,
    experience:document.getElementById('experience').value.trim(),
    back:document.querySelector('input[name="return"]:checked')?.value||
    "Not specified"
  };

  push(ref(db,"Feedback"),formData)
 .then(()=>{
   swal("Thanks for your feedback!");
   form.reset ()
})
.catch((error)=>{
  alert('Error submitting feedback:'  + error.message)
})
})

//  Show submitted data on screen
showbtn.addEventListener('click',()=>{
  if(!formData.name){
    swal('⚠️ Please submit feedback first!')
  }


output.classList.remove('hidden');
output.innerHTML=` <h3>🧾 Submitted Feedback</h3>
    <p><strong>Name:</strong> ${formData.name}</p>
    <p><strong>Father Name:</strong> ${formData.fname}</p>
    <p><strong>Email:</strong> ${formData.email}</p>
    <p><strong>Gender:</strong> ${formData.gender}</p>
    <p><strong>Date-Time:</strong> ${formData.date}</p>
    <p><strong>Rating:</strong> ${formData.rating}</p>
    <p><strong>Experience:</strong> ${formData.experience}</p>
    <p><strong>Will you return?:</strong> ${formData.back}</p>`
  });