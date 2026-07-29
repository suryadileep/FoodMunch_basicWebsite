/* ==========================================
   FOODMUNCH JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===========================
       LOADER
    =========================== */

    const loader = document.querySelector(".loader");

    if (loader) {
        window.addEventListener("load", () => {
            loader.style.opacity = "0";

            setTimeout(() => {
                loader.style.display = "none";
            }, 500);
        });
    }

    /* ===========================
       STICKY NAVBAR
    =========================== */

    const navbar = document.querySelector(".custom-navbar");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            navbar.style.padding = "8px 0";

            navbar.style.boxShadow =
                "0 15px 35px rgba(0,0,0,.12)";

        } else {

            navbar.style.padding = "15px 0";

            navbar.style.boxShadow = "none";

        }

    });

    /* ===========================
       SCROLL TO TOP
    =========================== */

    const scrollBtn = document.getElementById("scrollTop");

    if (scrollBtn) {

        window.addEventListener("scroll", () => {

            if (window.pageYOffset > 350) {

                scrollBtn.style.display = "block";

            } else {

                scrollBtn.style.display = "none";

            }

        });

        scrollBtn.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }

    /* ===========================
       DARK MODE
    =========================== */

    const darkMode = document.getElementById("darkMode");

    if (darkMode) {

        darkMode.addEventListener("click", (e) => {

            e.preventDefault();

            document.body.classList.toggle("dark-mode");

            const icon = darkMode.querySelector("i");

            if (document.body.classList.contains("dark-mode")) {

                icon.classList.remove("fa-moon");
                icon.classList.add("fa-sun");

            } else {

                icon.classList.remove("fa-sun");
                icon.classList.add("fa-moon");

            }

        });

    }

    /* ===========================
       COUNTER
    =========================== */

    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {

        counter.innerText = "0";

        const updateCounter = () => {

            const target = +counter.getAttribute("data-target");

            const current = +counter.innerText;

            const increment = target / 200;

            if (current < target) {

                counter.innerText =
                    `${Math.ceil(current + increment)}`;

                setTimeout(updateCounter, 15);

            } else {

                counter.innerText = target;

            }

        };

        updateCounter();

    });

    /* ===========================
       SCROLL ANIMATION
    =========================== */

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    });

    document.querySelectorAll("section").forEach(section => {

        section.classList.add("fade-up");

        observer.observe(section);

    });

    /* ===========================
       SEARCH
    =========================== */

    const search = document.getElementById("searchInput");

    if (search) {

        search.addEventListener("keyup", () => {

            const value = search.value.toLowerCase();

            const cards =
                document.querySelectorAll(".menu-card");

            cards.forEach(card => {

                const text =
                    card.innerText.toLowerCase();

                card.style.display =
                    text.includes(value)
                        ? "block"
                        : "none";

            });

        });

    }

    /* ===========================
       CART
    =========================== */

    let cartCount = 0;

    const cartCounter =
        document.querySelector(".cart-count");

    document
        .querySelectorAll(".add-cart")
        .forEach(button => {

            button.addEventListener("click", () => {

                cartCount++;

                if (cartCounter) {

                    cartCounter.innerText = cartCount;

                }

                button.innerText = "Added ✓";

                button.style.background = "#28a745";

                setTimeout(() => {

                    button.innerText = "Add to Cart";

                    button.style.background = "#ff6b35";

                }, 1500);

            });

        });

    /* ===========================
       SMOOTH SCROLL
    =========================== */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(anchor => {

            anchor.addEventListener("click", function (e) {

                e.preventDefault();

                const target =
                    document.querySelector(
                        this.getAttribute("href")
                    );

                if (target) {

                    target.scrollIntoView({

                        behavior: "smooth"

                    });

                }

            });

        });

    /* ===========================
       GALLERY ZOOM
    =========================== */

    document
        .querySelectorAll(".gallery-image")
        .forEach(img => {

            img.addEventListener("click", () => {

                img.classList.toggle("shadow-xl");

            });

        });

    /* ===========================
       BUTTON RIPPLE
    =========================== */

    document
        .querySelectorAll(".btn")
        .forEach(btn => {

            btn.addEventListener("mouseenter", () => {

                btn.style.transform = "translateY(-3px)";

            });

            btn.addEventListener("mouseleave", () => {

                btn.style.transform = "translateY(0)";

            });

        });

    /* ===========================
       ACTIVE NAV LINK
    =========================== */

    const sections =
        document.querySelectorAll("section");

    const navLinks =
        document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 120;

            const height = section.clientHeight;

            if (pageYOffset >= top &&
                pageYOffset < top + height) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });

});