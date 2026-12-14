
const stayForm = document.querySelector(".stay-search-form");

stayForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const inputs = stayForm.querySelectorAll("input, select");

    const destination = inputs[0].value.trim();
    const checkIn = inputs[1].value;
    const checkOut = inputs[2].value;
    const guests = inputs[3].value;
    const rooms = inputs[4].value;

    if (!destination || !checkIn || !checkOut) {
        alert("Please fill in all required details.");
        return;
    }

    if (checkOut <= checkIn) {
        alert("Check-out date must be after check-in date.");
        return;
    }

    const results = document.getElementById("stayResults");

    const stayTypes = [
        {
           
    name: "Luxury Hotel",
    description: "Enjoy a comfortable stay with premium facilities.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700",
    price: "₹4,500",
    rating: "4.8"
},
        
       {
    name: "Beautiful Resort",
    description: "Relax and enjoy a peaceful holiday experience.",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=700",
    price: "₹6,000",
    rating: "4.9"
},
       {
    name: "Private Villa",
    description: "Enjoy privacy and a beautiful home-like atmosphere.",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=700",
    price: "₹8,500",
    rating: "4.7"
}
    ];

    results.innerHTML = `
        <h2>Stays in ${destination}</h2>
        <p class="search-summary">
            ${checkIn} to ${checkOut} |
            ${guests} | ${rooms}
        </p>

        <div class="dynamic-stay-grid">
            ${stayTypes.map(stay => `
                <div class="dynamic-stay-card">
                    <img src="${stay.image}" alt="${stay.name}">
                    <div class="dynamic-stay-info">
                        <h3>${stay.name}</h3>
                        <p>${stay.description}</p>
                        <span>${destination}</span>
                        <h4>${stay.price} / night</h4>
<p class="stay-rating">⭐ ${stay.rating} / 5</p>
                    </div>
                </div>
            `).join("")}
        </div>

        <p class="demo-notice">
        </p>
    `;

    results.scrollIntoView({ behavior: "smooth" });
});
