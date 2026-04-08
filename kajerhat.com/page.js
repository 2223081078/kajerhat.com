// এলিমেন্টগুলো সিলেক্ট করা
const modal = document.getElementById("accountModal");
const btn = document.getElementById("accountBtn");
const closeBtn = document.querySelector(".close-btn");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

// অ্যাকাউন্ট বাটনে ক্লিক করলে মডেল ওপেন হবে
btn.onclick = function() {
    modal.style.display = "block";
}

// ক্লোজ (x) বাটনে ক্লিক করলে মডেল বন্ধ হবে
closeBtn.onclick = function() {
    modal.style.display = "none";
}

// মডেলের বাইরে ক্লিক করলে বন্ধ হবে
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// লগইন থেকে সাইনআপে যাওয়ার লজিক
document.getElementById("toSignup").onclick = function() {
    loginForm.style.display = "none";
    signupForm.style.display = "block";
}

// সাইনআপ থেকে লগইনে আসার লজিক
document.getElementById("toLogin").onclick = function() {
    signupForm.style.display = "none";
    loginForm.style.display = "block";
}