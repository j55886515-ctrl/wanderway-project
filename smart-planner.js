
const plannerForm = document.getElementById("plannerForm");
const resultSection = document.getElementById("resultSection");
const tripResult = document.getElementById("tripResult");

const params = new URLSearchParams(window.location.search);
const selectedDestination = params.get("destination");
const destinationSelect = document.getElementById("destination");

if (selectedDestination && destinationSelect) {
    destinationSelect.value = selectedDestination;
}

plannerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const destination = destinationSelect.value;
    const duration = Number(document.getElementById("duration").value);
    const budget = Number(document.getElementById("budget").value);
    const travelType = document.getElementById("travelType").value;
    const travelers = document.getElementById("travelers").value;

    const travelStyles = {
        adventure: "Adventure & Exploration",
        relaxation: "Relaxation & Beaches",
        culture: "Culture & Heritage",
        nature: "Nature & Mountains",
        city: "City & Shopping"
    };

    const budgetText = {
        30000: "Under ₹30,000",
        50000: "₹30,000 – ₹50,000",
        100000: "₹50,000 – ₹1,00,000",
        200000: "Above ₹1,00,000"
    };

    const dailyBudget = Math.round(budget / duration);

    const activities = {
        adventure: [
            "Explore popular adventure attractions.",
            "Enjoy an outdoor activity and discover local places.",
            "Visit scenic viewpoints and try a new experience."
        ],
        relaxation: [
            "Enjoy a peaceful morning and explore nearby beaches.",
            "Spend time relaxing and discover local cafes.",
            "Enjoy scenic spots and a calm evening."
        ],
        culture: [
            "Visit famous historical landmarks and museums.",
            "Explore local traditions, art and cultural attractions.",
            "Discover heritage sites and enjoy local cuisine."
        ],
        nature: [
            "Explore beautiful natural landscapes.",
            "Visit gardens, mountains or scenic viewpoints.",
            "Enjoy a peaceful nature experience."
        ],
        city: [
            "Explore famous city attractions.",
            "Discover shopping streets and local markets.",
            "Visit popular landmarks and enjoy city life."
        ]
    };

    let itinerary = "";

    for (let day = 1; day <= duration; day++) {
        const activity = activities[travelType][(day - 1) % 3];

        itinerary += `
            <div class="itinerary-day">
                <span class="day-number">DAY ${day}</span>
                <h4>${destination} Exploration</h4>
                <p>${activity}</p>
            </div>
        `;
    }

    tripResult.innerHTML = `
        <div class="trip-result-card">

            <p class="result-tag">YOUR PERSONALIZED TRIP</p>

            <h3>Explore ${destination}!</h3>

            <div class="trip-details">
                <p><strong>Destination:</strong> ${destination}</p>
                <p><strong>Duration:</strong> ${duration} Days</p>
                <p><strong>Budget Range:</strong> ${budgetText[budget]}</p>
                <p><strong>Travel Style:</strong> ${travelStyles[travelType]}</p>
                <p><strong>Travelers:</strong> ${travelers}</p>
                <p><strong>Sample Daily Budget:</strong> ₹${dailyBudget.toLocaleString("en-IN")}</p>
            </div>

            <div class="itinerary-section">
                <h3>Your Day-by-Day Itinerary</h3>
                ${itinerary}
            </div>

            <div class="trip-message">
                <h4>Travel Tips</h4>
                <p>Check local weather, carry essential documents,
                plan transportation in advance and respect local customs.</p>
            </div>

            <p class="budget-note">
                This is a sample itinerary and budget estimate.
                Actual activities, availability and travel costs may vary.
            </p>

            <button type="button" class="print-btn" onclick="window.print()">
                Print / Save Trip
            </button>

        </div>
    `;

    resultSection.hidden = false;

    resultSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});
