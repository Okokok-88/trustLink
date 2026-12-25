
// TRUSTLINK APPLICATION INTERACTIONS

document.addEventListener("DOMContentLoaded", function () {

    // SUPABASE CONNECTION
    const supabaseClient = window.supabaseClient;

    // SMOOTH NAVIGATION
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                event.preventDefault();
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // WELCOME MESSAGE
    console.log("Welcome to TrustLink!");
    console.log(
        "Connecting people, services, businesses and opportunities."
    );

    // ACTIVE NAVIGATION STATE
    const sections = document.querySelectorAll("section[id]");
    const navigationLinks = document.querySelectorAll(".navbar nav a");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navigationLinks.forEach(link => {
                        link.classList.remove("active");

                        if (
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        ) {
                            link.classList.add("active");
                        }
                    });
                }
            });
        }, {
            threshold: 0.3
        });

        sections.forEach(section => observer.observe(section));
    }

    // USER ACCOUNT AND LOGIN STATUS
    const navButtons = document.querySelector(".nav-buttons");

    if (!navButtons) {
        console.error("TrustLink: Navigation buttons were not found.");
        return;
    }

    function showLoggedOutState() {
        navButtons.innerHTML = `
            <a href="login.html" class="login">Log In</a>
            <a href="signup.html" class="signup">Get Started</a>
        `;
    }

    function showLoggedInState(user) {
        navButtons.innerHTML = "";

        const welcome = document.createElement("span");
        welcome.className = "account-welcome";
        welcome.textContent = "Welcome, " +
            (user.email ? user.email.split("@")[0] : "Member");

        const accountButton = document.createElement("a");
        accountButton.href = "index.html";
        accountButton.className = "login";
        accountButton.textContent = "My Account";

        const logoutButton = document.createElement("button");
        logoutButton.type = "button";
        logoutButton.className = "signup";
        logoutButton.textContent = "Log Out";

        logoutButton.addEventListener("click", async function () {
            logoutButton.disabled = true;
            logoutButton.textContent = "Logging out...";

            try {
                const { error } = await supabaseClient.auth.signOut();

                if (error) throw error;

                showLoggedOutState();
                window.location.href = "index.html";

            } catch (error) {
                console.error("TrustLink logout error:", error);
                logoutButton.disabled = false;
                logoutButton.textContent = "Log Out";
                alert("Unable to log out. Please try again.");
            }
        });

        navButtons.appendChild(welcome);
        navButtons.appendChild(accountButton);
        navButtons.appendChild(logoutButton);
    }

    // CHECK THE CURRENT SESSION
    if (!supabaseClient) {
        console.error(
            "TrustLink: Supabase connection is missing on the homepage."
        );
        showLoggedOutState();
        return;
    }

    async function checkLoginStatus() {
        try {
            const { data, error } =
                await supabaseClient.auth.getSession();

            if (error) throw error;

            if (data.session && data.session.user) {
                showLoggedInState(data.session.user);
            } else {
                showLoggedOutState();
            }

        } catch (error) {
            console.error("TrustLink session error:", error);
            showLoggedOutState();
        }
    }

    checkLoginStatus();

    // UPDATE NAVIGATION WHEN LOGIN STATUS CHANGES
    supabaseClient.auth.onAuthStateChange((event, session) => {
        if (session && session.user) {
            showLoggedInState(session.user);
        } else {
            showLoggedOutState();
        }
    });

});
