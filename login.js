const email = document.getElementById("email");
const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", () => {

    if(email.value.trim()===""){
        alert("Please enter your email.");
        return;
    }

    if(password.value.trim()===""){
        alert("Please enter your password.");
        return;
    }

    alert("Login Successful!");

});
const email = document.getElementById("email");
const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", () => {

    if(email.value.trim() === ""){
        alert("Please enter your email.");
        return;
    }

    if(password.value.trim() === ""){
        alert("Please enter your password.");
        return;
    }

    window.location.href = "browse.html";

});