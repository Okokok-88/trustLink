document.addEventListener(“DOMContentLoaded”, function () {

const departure = document.getElementById("departure");
const arrival = document.getElementById("arrival");
const departDate = document.getElementById("departDate");
const returnDate = document.getElementById("returnDate");
const passengers = document.getElementById("passengers");
const searchButton = document.getElementById("flightSearchButton");
const message = document.getElementById("flightSearchMessage");
// Prevent selecting dates in the past.
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];
departDate.min = localToday;
returnDate.min = localToday;
// Return date cannot be earlier than departure date.
departDate.addEventListener("change", function () {
    returnDate.min = departDate.value || localToday;
    if (
        returnDate.value &&
        returnDate.value < departDate.value
    ) {
        returnDate.value = "";
    }
});
searchButton.addEventListener("click", function () {
    const from = departure.value.trim();
    const to = arrival.value.trim();
    const departureDate = departDate.value;
    const returnDateValue = returnDate.value;
    const passengerCount = passengers.value;
    message.style.color = "#7654E8";
    if (!from || !to || !departureDate) {
        message.textContent =
            "Please enter your departure city, destination and departure date.";
        return;
    }
    if (from.toLowerCase() === to.toLowerCase()) {
        message.textContent =
            "Your departure and destination cannot be the same.";
        return;
    }
    if (departureDate < localToday) {
        message.textContent =
            "Please select a future departure date.";
        return;
    }
    if (
        returnDateValue &&
        returnDateValue < departureDate
    ) {
        message.textContent =
            "Your return date cannot be before your departure date.";
        return;
    }
    const searchDetails = {
        departure: from,
        arrival: to,
        departureDate: departureDate,
        returnDate: returnDateValue || null,
        passengers: Number(passengerCount)
    };
    sessionStorage.setItem(
        "trustLinkFlightSearch",
        JSON.stringify(searchDetails)
    );
    message.textContent =
        "Your search details have been saved. Live flight search and booking will be connected in a future update.";
});

});
