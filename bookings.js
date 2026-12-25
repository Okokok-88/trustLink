
document.addEventListener("DOMContentLoaded", function () {
    const bookingForm = document.getElementById("bookingForm");
    const bookingList = document.getElementById("customerBookingList");
    const bookingMessage = document.getElementById("bookingMessage");
    const bookingDate = document.getElementById("bookingDate");

    const STORAGE_KEY = "trustlinkBookings";

    // Prevent selecting a date in the past.
    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    bookingDate.min = localToday;

    // Load saved bookings.
    function getBookings() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (error) {
            return [];
        }
    }

    // Save bookings.
    function saveBookings(bookings) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    }

    // Display bookings.
    function displayBookings() {
        const bookings = getBookings();

        if (bookings.length === 0) {
            bookingList.innerHTML = `
                <div class="empty-bookings">
                    <h3>No booking requests yet</h3>
                    <p>Your submitted demo requests will appear here.</p>
                </div>
            `;
            return;
        }

        bookingList.innerHTML = bookings.map(function (booking) {
            return `
                <article class="booking-card">
                    <div class="booking-card-details">
                        <h3>${escapeHTML(booking.service)}</h3>
                        <p><strong>Provider:</strong> ${escapeHTML(booking.provider || "No preference")}</p>
                        <p><strong>Date:</strong> ${escapeHTML(booking.date)}</p>
                        <p><strong>Time:</strong> ${escapeHTML(booking.time)}</p>
                        <p><strong>Location:</strong> ${escapeHTML(booking.location)}</p>
                        <p><strong>Category:</strong> ${escapeHTML(booking.category)}</p>
                    </div>

                    <div class="booking-card-actions">
                        <span class="status pending">Pending</span>
                    </div>
                </article>
            `;
        }).join("");
    }

    // Prevent user-entered text from being interpreted as HTML.
    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[character];
        });
    }

    // Submit booking request.
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const booking = {
            id: Date.now(),
            customer: document.getElementById("customerName").value.trim(),
            email: document.getElementById("customerEmail").value.trim(),
            phone: document.getElementById("customerPhone").value.trim(),
            category: document.getElementById("bookingCategory").value,
            service: document.getElementById("serviceName").value.trim(),
            provider: document.getElementById("providerName").value.trim(),
            date: bookingDate.value,
            time: document.getElementById("bookingTime").value,
            location: document.getElementById("serviceLocation").value.trim(),
            details: document.getElementById("bookingDetails").value.trim(),
            status: "Pending"
        };

        if (booking.date < localToday) {
            bookingMessage.textContent = "Please choose a future date.";
            bookingMessage.style.color = "#b42318";
            return;
        }

        const bookings = getBookings();
        bookings.unshift(booking);

        try {
            saveBookings(bookings);
        } catch (error) {
            bookingMessage.textContent = "Unable to save your request in this browser. Please try again.";
            bookingMessage.style.color = "#b42318";
            return;
        }

        displayBookings();

        bookingMessage.textContent =
            "Your demo booking request has been saved successfully!";
        bookingMessage.style.color = "#237342";

        bookingForm.reset();
        bookingDate.min = localToday;

        document.getElementById("customerBookingList").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

    // Initial display.
    displayBookings();
});
