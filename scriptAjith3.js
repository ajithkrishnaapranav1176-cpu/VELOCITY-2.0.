"use strict";

/* =========================================
   VELOCITY - COMPLETE JAVASCRIPT
========================================= */

/* =========================================
   1. CAR DATABASE
========================================= */

// Demo car data for learning purposes.

const cars = [
    {
        id: 1,
        name: "Ferrari SF90",
        brand: "Ferrari",
        category: "supercar",
        power: "986 HP",
        speed: "340 km/h",
        acceleration: "2.5 seconds",
        emoji: "🏎️",
        image: "images/ferrari.jpg.jpg"

    },
    {
        id: 2,
        name: "Lamborghini Revuelto",
        brand: "Lamborghini",
        category: "supercar",
        power: "1001 HP",
        speed: "350 km/h",
        acceleration: "2.5 seconds",
        emoji: "🏎️",
        image: "images/lamborghini.jpg.jpg"
    },
    {
        id: 3,
        name: "Bugatti Chiron",
        brand: "Bugatti",
        category: "supercar",
        power: "1479 HP",
        speed: "420 km/h",
        acceleration: "2.4 seconds",
        emoji: "🏎️",
        image: "images/bugatti.jpg.jpg"
    },
    {
        id: 4,
        name: "Rolls-Royce Phantom",
        brand: "Rolls-Royce",
        category: "luxury",
        power: "563 HP",
        speed: "250 km/h",
        acceleration: "5.3 seconds",
        emoji: "🚘",
        image: "images/rolls royce.jpg.jpg"
    },
    {
        id: 5,
        name: "Mercedes-Benz S-Class",
        brand: "Mercedes-Benz",
        category: "luxury",
        power: "496 HP",
        speed: "250 km/h",
        acceleration: "4.9 seconds",
        emoji: "🚘",
        image: "images/mercedes s-class.jpg.jpg"
    },
    {
        id: 6,
        name: "BMW 7 Series",
        brand: "BMW",
        category: "luxury",
        power: "536 HP",
        speed: "250 km/h",
        acceleration: "4.2 seconds",
        emoji: "🚘",
        image: "images/BMW 7.jpg.jpg"
    },
    {
        id: 7,
        name: "Range Rover",
        brand: "Land Rover",
        category: "suv",
        power: "523 HP",
        speed: "250 km/h",
        acceleration: "4.6 seconds",
        emoji: "🚙",
        image: "images/range rover.jpg.jpg"
    },
    {
        id: 8,
        name: "Mercedes-AMG G63",
        brand: "Mercedes-Benz",
        category: "suv",
        power: "577 HP",
        speed: "220 km/h",
        acceleration: "4.5 seconds",
        emoji: "🚙",
        image:"images/mercedes AMG.jpg.jpg"
    },
    {
        id: 9,
        name: "Porsche Cayenne",
        brand: "Porsche",
        category: "suv",
        power: "468 HP",
        speed: "273 km/h",
        acceleration: "4.7 seconds",
        emoji: "🚙",
        image: "images/cayenne.jpg.jpg"
    },
    {
        id: 10,
        name: "Tesla Model S",
        brand: "Tesla",
        category: "electric",
        power: "1020 HP",
        speed: "322 km/h",
        acceleration: "2.1 seconds",
        emoji: "⚡",
        image: "images/tesla.jpg.jpg"
    },
    {
        id: 11,
        name: "Porsche Taycan",
        brand: "Porsche",
        category: "electric",
        power: "750 HP",
        speed: "260 km/h",
        acceleration: "2.8 seconds",
        emoji: "⚡",
        image: "images/taycan.jpg.jpg"
    },
    {
        id: 12,
        name: "BMW i7",
        brand: "BMW",
        category: "electric",
        power: "536 HP",
        speed: "240 km/h",
        acceleration: "4.7 seconds",
        emoji: "⚡",
        image: "images/i7.jpg.jpg"
    }
];


/* =========================================
   2. SELECT HTML ELEMENTS
========================================= */

const carGrid = document.getElementById("carGrid");

const carSearch = document.getElementById("carSearch");

const categoryFilter =
    document.getElementById("categoryFilter");

const favoritesGrid =
    document.getElementById("favoritesGrid");

const comparisonContainer =
    document.getElementById("comparisonContainer");

const noResults =
    document.getElementById("noResults");

const clearComparison =
    document.getElementById("clearComparison");


/* =========================================
   3. FAVORITES STORAGE
========================================= */

function loadFavorites() {

    try {

        const saved = localStorage.getItem(
            "velocityFavorites"
        );

        const parsed = saved ? JSON.parse(saved) : [];

        if (!Array.isArray(parsed)) {
            return [];
        }

        return parsed.filter(id =>
            Number.isInteger(id) &&
            cars.some(car => car.id === id)
        );

    } catch (error) {

        console.warn("Could not load favorites:", error);

        return [];

    }

}

let favorites = loadFavorites();

let comparison = [];


/* =========================================
   4. CREATE CAR CARDS
========================================= */

    function createCarCard(car) {
        const favorite = favorites.includes(car.id);
        const compared = comparison.includes(car.id);
    
        const categoryNames = {
            supercar: "SUPERCAR",
            luxury: "LUXURY",
            suv: "SUV",
            electric: "ELECTRIC"
        };
    
        const category = categoryNames[car.category] || "PREMIUM";
    
        return `
            <article class="car-card showroom-card">
    
                <div class="showroom-image">
                    <img
                        src="${car.image}"
                        alt="${car.name}"
                        loading="lazy"
                    >
    
                    <span class="showroom-badge">
                        ${category}
                    </span>
    
                    <div class="showroom-image-overlay"></div>
                </div>
    
                <div class="showroom-content">
    
                    <p class="showroom-brand">
                        ${car.brand}
                    </p>
    
                    <h3 class="showroom-name">
                        ${car.name}
                    </h3>
    
                    <div class="showroom-specs">
    
                        <div class="showroom-spec">
                            <span class="spec-icon">⚡</span>
                            <small>POWER</small>
                            <strong>${car.power}</strong>
                        </div>
    
                        <div class="showroom-spec">
                            <span class="spec-icon">🏁</span>
                            <small>TOP SPEED</small>
                            <strong>${car.speed}</strong>
                        </div>
    
                        <div class="showroom-spec">
                            <span class="spec-icon">⏱️</span>
                            <small>0-100 KM/H</small>
                            <strong>${car.acceleration}</strong>
                        </div>
    
                    </div>
    
                    <div class="car-actions showroom-actions">
    
                        <button
                            type="button"
                            data-action="favorite"
                            data-id="${car.id}"
                            aria-pressed="${favorite}"
                            class="showroom-favorite"
                        >
                            ${favorite ? "❤️ Saved" : "♡ Favorite"}
                        </button>
    
                        <button
                            type="button"
                            data-action="compare"
                            data-id="${car.id}"
                            aria-pressed="${compared}"
                            class="showroom-compare"
                        >
                            ${compared ? "✓ Selected" : "⚖ Compare"}
                        </button>
    
                    </div>
    
                </div>
    
            </article>
        `;
    }


/* =========================================
   5. DISPLAY CAR COLLECTION
========================================= */

function displayCars() {

    const search = carSearch.value
        .trim()
        .toLowerCase();

    const category = categoryFilter.value;

    const filteredCars = cars.filter(car => {

        const matchesSearch =
            car.name.toLowerCase().includes(search) ||
            car.brand.toLowerCase().includes(search);

        const matchesCategory =
            category === "all" ||
            car.category === category;

        return matchesSearch && matchesCategory;

    });

    carGrid.innerHTML = filteredCars
        .map(createCarCard)
        .join("");

    noResults.hidden = filteredCars.length > 0;

}


/* =========================================
   6. FAVORITES SYSTEM
========================================= */

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites = favorites.filter(
            favoriteId => favoriteId !== id
        );

    } else {

        favorites.push(id);

    }

    try {

        localStorage.setItem(
            "velocityFavorites",
            JSON.stringify(favorites)
        );

    } catch (error) {

        console.warn(
            "Could not save favorites:",
            error
        );

    }

    displayCars();

    displayFavorites();

}


function displayFavorites() {

    const favoriteCars = cars.filter(car =>
        favorites.includes(car.id)
    );

    if (favoriteCars.length === 0) {

        favoritesGrid.innerHTML = `
            <p>
                Your garage is empty.
                Start exploring cars!
            </p>
        `;

        return;

    }

    favoritesGrid.innerHTML = favoriteCars
        .map(createCarCard)
        .join("");

}


/* =========================================
   7. COMPARISON SYSTEM
========================================= */

function toggleComparison(id) {

    if (comparison.includes(id)) {

        comparison = comparison.filter(
            carId => carId !== id
        );

    } else {

        if (comparison.length >= 2) {

            alert(
                "You can compare only two cars at a time!"
            );

            return;

        }

        comparison.push(id);

    }

    displayCars();

    displayFavorites();

    displayComparison();

}


function displayComparison() {

    const selectedCars = comparison
        .map(id => cars.find(car => car.id === id))
        .filter(Boolean);

    if (selectedCars.length === 0) {

        comparisonContainer.innerHTML = `
            <p>
                Select two cars to compare
                their specifications.
            </p>
        `;

        return;

    }

    comparisonContainer.innerHTML = `
        <div class="car-grid">

            ${selectedCars.map(car => `

                <article class="car-card">

                    <div class="car-info">

                        <div style="font-size: 60px;">
                            ${car.emoji}
                        </div>

                        <h3>${car.name}</h3>

                        <p>Brand: ${car.brand}</p>

                        <p>Power: ${car.power}</p>

                        <p>Top Speed: ${car.speed}</p>

                        <p>
                            0-100 km/h:
                            ${car.acceleration}
                        </p>

                    </div>

                </article>

            `).join("")}

        </div>
    `;

}


/* =========================================
   8. HANDLE BUTTON CLICKS
========================================= */

function handleCarAction(event) {

    const button = event.target.closest(
        "button[data-action]"
    );

    if (!button) {
        return;
    }

    const id = Number(button.dataset.id);

    const carExists = cars.some(
        car => car.id === id
    );

    if (!carExists) {
        return;
    }

    const action = button.dataset.action;

    if (action === "favorite") {

        toggleFavorite(id);

    } else if (action === "compare") {

        toggleComparison(id);

    }

}

carGrid.addEventListener(
    "click",
    handleCarAction
);

favoritesGrid.addEventListener(
    "click",
    handleCarAction
);


/* =========================================
   9. SEARCH AND FILTERS
========================================= */

carSearch.addEventListener(
    "input",
    displayCars
);

categoryFilter.addEventListener(
    "change",
    displayCars
);

const categoryButtons =
    document.querySelectorAll(".category-card");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory =
            button.dataset.category;

        categoryFilter.value = selectedCategory;

        displayCars();

        document.getElementById("collection")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

});


/* =========================================
   10. CLEAR COMPARISON
========================================= */

clearComparison.addEventListener("click", () => {

    comparison = [];

    displayCars();

    displayFavorites();

    displayComparison();

});


/* =========================================
   11. MOBILE NAVIGATION
========================================= */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen =
        navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


/* =========================================
   12. CONTACT FORM
========================================= */

const contactForm =
    document.getElementById("contactForm");

const formStatus =
    document.getElementById("formStatus");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!contactForm.reportValidity()) {
        return;
    }

    formStatus.textContent =
        "Demo submitted successfully! No message was sent.";

    contactForm.reset();

});


/* =========================================
   13. INITIALIZE WEBSITE
========================================= */

displayCars();

displayFavorites();

displayComparison();

console.log("VELOCITY website loaded successfully!");

/* =========================================
   VELOCITY 3.0 - ANIMATED STATISTICS
========================================= */

const statNumbers = document.querySelectorAll(".stat-number");
const statsSection = document.getElementById("stats");

function animateStats() {
    statNumbers.forEach(stat => {
        const target = Number(stat.dataset.target);
        const duration = 1500;
        const startTime = performance.now();

        function updateNumber(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const easedProgress = 1 - Math.pow(1 - progress, 3);

            stat.textContent = Math.floor(
                easedProgress * target
            );

            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            } else {
                stat.textContent = target;
            }
        }

        stat.textContent = "0";
        requestAnimationFrame(updateNumber);
    });
}

if (statsSection && statNumbers.length > 0) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        statNumbers.forEach(stat => {
            stat.textContent = stat.dataset.target;
        });
    } else {
        const statsObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateStats();
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.4
            }
        );

        statsObserver.observe(statsSection);
    }
}