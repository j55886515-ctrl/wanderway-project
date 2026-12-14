
const user = JSON.parse(localStorage.getItem("wanderWayUser"));

if (!user) {
    window.location.href = "login.html";
} else {
    document.getElementById("profileName").textContent = user.name;
    document.getElementById("profileEmail").textContent = user.email;
}

const profileLogout = document.getElementById("profileLogout");

profileLogout.addEventListener("click", function () {
    localStorage.removeItem("wanderWayUser");
    window.location.href = "index.html";
});
