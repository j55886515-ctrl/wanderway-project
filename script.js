

function searchDestination() {

    let searchValue = document.getElementById("searchInput").value.trim();

    if (searchValue === "") {
        alert("Please enter a destination!");
        return;
    }

    window.location.href = "destinations.html?search=" + encodeURIComponent(searchValue);

}


window.addEventListener("DOMContentLoaded", function() {

    let params = new URLSearchParams(window.location.search);
    let searchValue = params.get("search");

    if (searchValue) {

        let cards = document.querySelectorAll(".destinations .destination-card");
        let found = false;

        cards.forEach(function(card) {

            let country = card.querySelector("h2").textContent.toLowerCase();

            if (country === searchValue.toLowerCase()) {
                card.style.display = "block";
                found = true;
            }
            else {
                card.style.display = "none";
            }

        });

        if (!found) {
            alert("Destination not found!");
            cards.forEach(function(card) {
                card.style.display = "block";
            });
        }

    }

});

const loginNav = document.getElementById("loginNav");
const signupNav = document.getElementById("signupNav");
const welcomeUser = document.getElementById("welcomeUser");
const logoutBtn = document.getElementById("logoutBtn");
const profileNav = document.getElementById("profileNav");
function updateAuthNavigation() {
    const user = JSON.parse(localStorage.getItem("wanderWayUser"));

    if (user) {
        loginNav.hidden = true;
        signupNav.hidden = true;
        welcomeUser.hidden = false;
        logoutBtn.hidden = false;
        profileNav.hidden = false;

        welcomeUser.textContent = "Welcome, " + user.name;
    } else {
        loginNav.hidden = false;
        signupNav.hidden = false;
        welcomeUser.hidden = true;
        logoutBtn.hidden = true;
        profileNav.hidden = true;
    }
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        localStorage.removeItem("wanderWayUser");
        updateAuthNavigation();
    });
}

updateAuthNavigation();

// Feedback Form
const feedbackForm = document.getElementById("feedbackForm");
const userReviewContainer = document.getElementById("userReviewContainer");

let feedbacks = JSON.parse(localStorage.getItem("wanderWayFeedbacks")) || [];

function displayFeedbacks() {

    userReviewContainer.innerHTML = "";

    feedbacks.forEach(function(feedback) {

        const reviewCard = document.createElement("div");
        reviewCard.className = "review-card";

        const stars = document.createElement("span");
        stars.textContent = "★".repeat(feedback.rating) +
            "☆".repeat(5 - feedback.rating);

        const message = document.createElement("p");
        message.textContent = feedback.message;

        const name = document.createElement("h3");
        name.textContent = feedback.name;

        reviewCard.appendChild(stars);
        reviewCard.appendChild(message);
        reviewCard.appendChild(name);

        userReviewContainer.appendChild(reviewCard);

    });

}

if (feedbackForm) {

    feedbackForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("feedbackName").value.trim();
        const rating = Number(document.getElementById("feedbackRating").value);
        const message = document.getElementById("feedbackMessage").value.trim();

        feedbacks.push({
            name: name,
            rating: rating,
            message: message
        });

        localStorage.setItem("wanderWayFeedbacks", JSON.stringify(feedbacks));

        displayFeedbacks();

        feedbackForm.reset();

        alert("Thank you for your feedback!");

    });

}

displayFeedbacks();
