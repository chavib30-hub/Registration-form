const form = document.querySelector("#form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const passwordInput = document.querySelector("#password");

const togglePass = document.querySelector("#togglePass");
const strengthBar = document.querySelector("#strengthBar");

let submissions = JSON.parse(localStorage.getItem("submissions")) || [];



nameInput.addEventListener("input", () => {
    if (nameInput.value.length < 3) {
        document.getElementById("nameError").innerText = "Name must be 3+ letters";
    } else {
        document.getElementById("nameError").innerText = "";
    }
});



emailInput.addEventListener("input", () => {
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailInput.value)) {
        document.getElementById("emailError").innerText = "Invalid email";
    } else {
        document.getElementById("emailError").innerText = "";
    }
});



phoneInput.addEventListener("input", () => {
    let phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phoneInput.value)) {
        document.getElementById("phoneError").innerText = "Enter 10 digit phone";
    } else {
        document.getElementById("phoneError").innerText = "";
    }
});



passwordInput.addEventListener("input", () => {

    let password = passwordInput.value;
    let strength = 0;

    if (password.length >= 6) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    let width = strength * 25;
    strengthBar.style.width = width + "%";

    if (strength <= 1) strengthBar.style.background = "red";
    else if (strength == 2) strengthBar.style.background = "orange";
    else if (strength == 3) strengthBar.style.background = "yellow";
    else strengthBar.style.background = "green";

});


/* SHOW PASSWORD */
togglePass.addEventListener("click", () => {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePass.innerText = "Hide";
    } else {
        passwordInput.type = "password";
        togglePass.innerText = "Show";
    }

});


/* FORM SUBMIT */
form.addEventListener("submit", (e) => {

    e.preventDefault();

    const user = {
        name: nameInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
        password: passwordInput.value
    };

    submissions.push(user);

    localStorage.setItem("submissions", JSON.stringify(submissions));

    alert("Registration Saved");

    form.reset();
    strengthBar.style.width = "0%";

});