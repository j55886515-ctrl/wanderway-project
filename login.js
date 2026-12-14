
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    if (email === "" || password === "") {
        message.textContent = "Please fill in all fields.";
        message.style.color = "red";
        return;
    }

    message.textContent = "Login form validated!";
    message.style.color = "green";
});

function togglePassword(inputId, button) {
    const passwordInput = document.getElementById(inputId);

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        button.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        button.textContent = "Show";
    }
}

function showForgotMessage(event) {
    event.preventDefault();

    const message = document.getElementById("forgotMessage");

    
const savedUser = JSON.parse(localStorage.getItem("wanderWayUser"));

if (savedUser && savedUser.email === email) {
    message.textContent = "Demo login successful!";
    message.style.color = "green";

    setTimeout(function () {
        window.location.href = "index.html";
    }, 1000);
} else {
    message.textContent = "Account not found. Please sign up first.";
    message.style.color = "red";
}

}

