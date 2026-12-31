"use strict";

/* =========================================
   VELOCITY 2.0 - COMPARISON PAGE
========================================= */

/* 1. CAR DATABASE */

const cars = [
    {
        id: 1,
        name: "Ferrari SF90",
        brand: "Ferrari",
        power: "986 HP",
        speed: "340 km/h",
        acceleration: "2.5 seconds",
        image: "images/ferrari.jpg.jpg"
    },
    {
        id: 2,
        name: "Lamborghini Revuelto",
        brand: "Lamborghini",
        power: "1001 HP",
        speed: "350 km/h",
        acceleration: "2.5 seconds",
        image: "images/lamborghini.jpg.jpg"
    },
    {
        id: 3,
        name: "Bugatti Chiron",
        brand: "Bugatti",
        power: "1479 HP",
        speed: "420 km/h",
        acceleration: "2.4 seconds",
        image: "images/bugatti.jpg.jpg"
    },
    {
        id: 4,
        name: "Rolls-Royce Phantom",
        brand: "Rolls-Royce",
        power: "563 HP",
        speed: "250 km/h",
        acceleration: "5.3 seconds",
        image: "images/rolls royce.jpg.jpg"
    },
    {
        id: 5,
        name: "Mercedes-Benz S-Class",
        brand: "Mercedes-Benz",
        power: "496 HP",
        speed: "250 km/h",
        acceleration: "4.9 seconds",
        image: "images/mercedes s-class.jpg.jpg"
    },
    {
        id: 6,
        name: "BMW 7 Series",
        brand: "BMW",
        power: "536 HP",
        speed: "250 km/h",
        acceleration: "4.2 seconds",
        image: "images/BMW 7.jpg.jpg"
    },
    {
        id: 7,
        name: "Range Rover",
        brand: "Land Rover",
        power: "523 HP",
        speed: "250 km/h",
        acceleration: "4.6 seconds",
        image: "images/range rover.jpg.jpg"
    },
    {
        id: 8,
        name: "Mercedes-AMG G63",
        brand: "Mercedes-Benz",
        power: "577 HP",
        speed: "220 km/h",
        acceleration: "4.5 seconds",
        image: "images/mercedes AMG.jpg.jpg"
    },
    {
        id: 9,
        name: "Porsche Cayenne",
        brand: "Porsche",
        power: "468 HP",
        speed: "273 km/h",
        acceleration: "4.7 seconds",
        image: "images/cayenne.jpg.jpg"
    },
    {
        id: 10,
        name: "Tesla Model S",
        brand: "Tesla",
        power: "1020 HP",
        speed: "322 km/h",
        acceleration: "2.1 seconds",
        image: "images/tesla.jpg.jpg"
    },
    {
        id: 11,
        name: "Porsche Taycan",
        brand: "Porsche",
        power: "750 HP",
        speed: "260 km/h",
        acceleration: "2.8 seconds",
        image: "images/taycan.jpg.jpg"
    },
    {
        id: 12,
        name: "BMW i7",
        brand: "BMW",
        power: "536 HP",
        speed: "240 km/h",
        acceleration: "4.7 seconds",
        image: "images/i7.jpg.jpg"
    }
];

/* 2. SELECT HTML ELEMENTS */

const container =
    document.getElementById("comparisonContainer");

const compareStatus =
    document.getElementById("compareStatus");

const clearButton =
    document.getElementById("clearComparison");

/* 3. LOAD SELECTED CARS */

function loadComparison() {
    try {
        const saved =
            sessionStorage.getItem("velocityComparison");

        const ids = saved ? JSON.parse(saved) : [];

        if (!Array.isArray(ids)) {
            return [];
        }

        return [...new Set(ids)]
            .filter(id =>
                Number.isInteger(id) &&
                cars.some(car => car.id === id)
            )
            .slice(0, 3);

    } catch (error) {
        console.warn("Could not load comparison:", error);
        return [];
    }
}

/* 4. DISPLAY COMPARISON */

function displayComparison() {

    const selectedIds = loadComparison();

    const selectedCars = selectedIds
        .map(id => cars.find(car => car.id === id))
        .filter(Boolean);

    compareStatus.textContent =
        `${selectedCars.length} of 3 cars selected`;

    if (selectedCars.length === 0) {

        container.innerHTML = `
            <div class="compare-empty">
                <h2>Your comparison is empty</h2>
                <p>
                    Select cars from the collection
                    to compare their specifications.
                </p>
            </div>
        `;

        return;
    }

    container.innerHTML = `
        <div class="compare-grid">

            ${selectedCars.map(car => `
                <article class="compare-card">

                    <img
                        src="${car.image}"
                        alt="${car.name}"
                    >

                    <div class="compare-info">

                        <h3>${car.name}</h3>

                        <p>
                            <strong>Brand:</strong>
                            ${car.brand}
                        </p>

                        <p>
                            <strong>Power:</strong>
                            ${car.power}
                        </p>

                        <p>
                            <strong>Top Speed:</strong>
                            ${car.speed}
                        </p>

                        <p>
                            <strong>0-100 km/h:</strong>
                            ${car.acceleration}
                        </p>

                    </div>

                </article>
            `).join("")}

        </div>
    `;
}

/* 5. CLEAR COMPARISON */

clearButton.addEventListener("click", () => {

    sessionStorage.removeItem("velocityComparison");

    displayComparison();
});

/* 6. MOBILE NAVIGATION */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.querySelector(".nav-links");

if (menuToggle && navLinks) {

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
}

/* 7. INITIALIZE */

displayComparison();

console.log("VELOCITY comparison page loaded!");