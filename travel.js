document.addEventListener(“DOMContentLoaded”, () => {
const departure = document.getElementById(“departure”);
const arrival = document.getElementById(“arrival”);
const departDate = document.getElementById(“departDate”);
const returnDate = document.getElementById(“returnDate”);
const returnDateField = document.getElementById(“returnDateField”);
const passengers = document.getElementById(“passengers”);
const cabinClass = document.getElementById(“cabinClass”);
const searchButton = document.getElementById(“flightSearchButton”);
const message = document.getElementById(“flightSearchMessage”);
const swapButton = document.getElementById(“swapLocations”);
const tripOptions = document.querySelectorAll(‘input[name=“tripType”]’);

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];
departDate.min = localToday;
returnDate.min = localToday;
departDate.addEventListener("change", () => {
    returnDate.min = departDate.value || localToday;
    if (returnDate.value && returnDate.value < departDate.value) {
        returnDate.value = "";
    }
});
function getTripType() {
    return document.querySelector('input[name="tripType"]:checked').value;
}
tripOptions.forEach(option => {
    option.addEventListener("change", () => {
        const isRoundTrip = getTripType() === "round-trip";
        returnDateField.style.display = isRoundTrip ? "" : "none";
        returnDate.required = isRoundTrip;
        if (!isRoundTrip) {
            returnDate.value = "";
        }
    });
});
swapButton.addEventListener("click", () => {
    const previousDeparture = departure.value;
    departure.value = arrival.value;
    arrival.value = previousDeparture;
});
searchButton.addEventListener("click", () => {
    const from = departure.value.trim();
    const to = arrival.value.trim();
    const tripType = getTripType();
    message.style.color = "#d64545";
    if (!from || !to) {
        message.textContent = "Please enter your departure and destination.";
        return;
    }
    if (from.toLowerCase() === to.toLowerCase()) {
        message.textContent = "Your departure and destination cannot be the same.";
        return;
    }
    if (!departDate.value) {
        message.textContent = "Please select your departure date.";
        return;
    }
    if (departDate.value < localToday) {
        message.textContent = "Departure date cannot be in the past.";
        return;
    }
    if (tripType === "round-trip" && !returnDate.value) {
        message.textContent = "Please select your return date.";
        return;
    }
    if (
        tripType === "round-trip" &&
        returnDate.value < departDate.value
    ) {
        message.textContent = "Your return date cannot be before your departure date.";
        return;
    }
    const searchDetails = {
        tripType,
        departure: from,
        arrival: to,
        departureDate: departDate.value,
        returnDate: tripType === "round-trip" ? returnDate.value : null,
        passengers: Number(passengers.value),
        cabinClass: cabinClass.value
    };
    sessionStorage.setItem(
        "trustlinkFlightSearch",
        JSON.stringify(searchDetails)
    );
    message.style.color = "#218653";
    message.textContent =
        "Your flight search details have been saved. Live flight availability and booking will be connected once our travel API partnership is approved.";
});

});
