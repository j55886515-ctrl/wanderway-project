const tripType = document.getElementById("tripType");
const returnDateField = document.getElementById("returnDateField");

tripType.addEventListener("change", function() {
    if (tripType.value === "Round Trip") {
        returnDateField.hidden = false;
    } else {
        returnDateField.hidden = true;
    }
});
const flightForm = document.getElementById("flightSearchForm");

flightForm.addEventListener("submit", function(event) {
    event.preventDefault();

   const from = document.getElementById("fromCity").value.trim();
const to = document.getElementById("toCity").value.trim();
const date = document.getElementById("departureDate").value;
const passengers = document.getElementById("passengerCount").value;

const selectedTrip = tripType.value;
const returnDate = document.getElementById("returnDate").value;

    if (!from || !to || !date) {
        alert("Please fill in all flight details.");
        return;
    }

    if (from.toLowerCase() === to.toLowerCase()) {
        alert("Departure and destination cities must be different.");
        return;
    }
if (selectedTrip === "Round Trip" && !returnDate) {
    alert("Please select your return date.");
    return;
}

if (selectedTrip === "Round Trip" && returnDate <= date) {
    alert("Return date must be after departure date.");
    return;
}
    const results = document.getElementById("flightResults");

    const flights = [
        {
            airline: "Air India",
            departure: "08:30 AM",
            arrival: "12:30 PM",
            duration: "4 Hours",
            price: "₹18,500"
        },
        {
            airline: "IndiGo",
            departure: "11:00 AM",
            arrival: "03:15 PM",
            duration: "4 Hours 15 Minutes",
            price: "₹15,200"
        },
        {
            airline: "Emirates",
            departure: "06:45 PM",
            arrival: "11:00 PM",
            duration: "4 Hours 15 Minutes",
            price: "₹22,000"
        }
    ];

    results.innerHTML = `
        <div class="flight-results-heading">
            <h2>Flight Options: ${from} → ${to}</h2>
            <p>${selectedTrip} | Departure: ${date} | ${passengers}</p>
${selectedTrip === "Round Trip" ? `<p>Return: ${returnDate}</p>` : ""}
<p class="demo-notice">
</p>        </div>

        <div class="flight-results-grid">
            ${flights.map(flight => `
                <div class="flight-result-card">
                    <h3>✈️ ${flight.airline}</h3>
                    <div class="flight-times">
                        <div>
                            <h4>${flight.departure}</h4>
                            <p>${from}</p>
                        </div>
                        <span>→</span>
                        <div>
                            <h4>${flight.arrival}</h4>
                            <p>${to}</p>
                        </div>
                    </div>
                    <p class="flight-duration">${flight.duration}</p>
                    <h3 class="flight-price">${flight.price}</h3>
                </div>
            `).join("")}
        </div>
    `;

    results.scrollIntoView({ behavior: "smooth" });
});