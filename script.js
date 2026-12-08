
/* ==========================================
   VAISHNAVI & KEDAR
   WEDDING WEBSITE JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    
// PRELOADER
const preloader = document.getElementById("preloader");

function hidePreloader() {
    if (!preloader) return;

    setTimeout(() => {
        preloader.classList.add("hide");
    }, 1000);
}

if (document.readyState === "complete") {
    hidePreloader();
} else {
    window.addEventListener("load", hidePreloader, { once: true });
}

// Backup
setTimeout(() => {
    preloader?.classList.add("hide");
}, 5000);
    // NAVBAR SCROLL EFFECT
    const navbar = document.getElementById("navbar");

    function updateNavbar() {
        if (window.scrollY > 50) {
            navbar?.classList.add("scrolled");
        } else {
            navbar?.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });

    updateNavbar();


    // MOBILE MENU
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.querySelector(".nav-links");

    menuToggle?.addEventListener("click", () => {
        const isOpen = navLinks?.classList.toggle("active");

        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute(
            "aria-expanded",
            String(Boolean(isOpen))
        );
    });


    // CLOSE MOBILE MENU AFTER CLICK
    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {
            navLinks?.classList.remove("active");
            menuToggle?.classList.remove("open");
            menuToggle?.setAttribute("aria-expanded", "false");
        });

    });


    // SMOOTH SCROLL
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function(event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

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


    // SCROLL REVEAL READY
    const revealElements = document.querySelectorAll(
        ".reveal, .hero-content"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.15
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    // CURRENT YEAR
    document.querySelectorAll("[data-current-year]").forEach(element => {
        element.textContent = new Date().getFullYear();
    });


    console.log("Vaishnavi & Kedar Wedding Website Loaded ❤️");

});


/* ==========================================
   WEDDING COUNTDOWN TIMER
========================================== */

const weddingDate = new Date(
    "2026-12-28T00:00:00+05:30"
).getTime();

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

function updateCountdown() {

    const now = Date.now();
    const difference = weddingDate - now;

    if (difference <= 0) {

        daysElement.textContent = "000";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    daysElement.textContent = String(days).padStart(3, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");

}

updateCountdown();
setInterval(updateCountdown, 1000);


/* ==========================================
   WEDDING GALLERY LIGHTBOX
========================================== */

const galleryImages = Array.from(
    document.querySelectorAll(".gallery-item img")
);

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const closeLightbox = document.getElementById("lightboxClose");
const prevButton = document.getElementById("lightboxPrev");
const nextButton = document.getElementById("lightboxNext");

let currentImageIndex = 0;

function showGalleryImage(index) {

    if (!galleryImages.length) return;

    currentImageIndex =
        (index + galleryImages.length) % galleryImages.length;

    lightboxImage.src = galleryImages[currentImageIndex].src;
    lightboxImage.alt = galleryImages[currentImageIndex].alt;

}

function openLightbox(index) {

    showGalleryImage(index);

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

}

function closeGallery() {

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}

galleryImages.forEach((img, index) => {

    img.addEventListener("click", () => {
        openLightbox(index);
    });

});

closeLightbox?.addEventListener("click", closeGallery);

prevButton?.addEventListener("click", () => {
    showGalleryImage(currentImageIndex - 1);
});

nextButton?.addEventListener("click", () => {
    showGalleryImage(currentImageIndex + 1);
});

lightbox?.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeGallery();
    }

});

document.addEventListener("keydown", (event) => {

    if (!lightbox?.classList.contains("active")) return;

    if (event.key === "Escape") closeGallery();

    if (event.key === "ArrowRight") {
        showGalleryImage(currentImageIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        showGalleryImage(currentImageIndex - 1);
    }

});

// RSVP FORM

const rsvpForm = document.getElementById("rsvpForm");
const rsvpMessage = document.getElementById("rsvpMessage");

if (rsvpForm) {
    rsvpForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const guestName =
            document.getElementById("guestName").value.trim();

        const attendance =
            document.getElementById("attendance").value;

        if (!guestName || !attendance) {
            rsvpMessage.textContent = "Please complete the required fields.";
            return;
        }

        rsvpMessage.textContent =
            "Thank you, " + guestName +
            "! Your response has been received on this page.";

        rsvpForm.reset();
    });
}

// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});





/* =====================================
   VAISHNAVI & KEDAR MUSIC PLAYER
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const audio = document.getElementById("weddingMusic");
    const button = document.getElementById("musicToggle");
    const icon = document.getElementById("musicIcon");
    const text = document.getElementById("musicText");

    if (!audio || !button || !icon || !text) return;

    audio.volume = 0.4;

    function updateButton() {
        const playing = !audio.paused;

        button.classList.toggle("playing", playing);
        icon.textContent = "♫";
        text.textContent = playing ? "PAUSE MUSIC" : "PLAY MUSIC";
    }

    async function startMusic() {
        try {
            await audio.play();
            updateButton();
            console.log("Wedding music is playing ❤️");
        } catch (error) {
            console.log("Music needs user interaction:", error);
            updateButton();
        }
    }

    // Try autoplay on page load
    startMusic();

    // Start music on first interaction anywhere,
    // except the music button itself
    function firstInteraction(event) {

        if (event.target.closest("#musicToggle")) return;

        if (audio.paused) {
            startMusic();
        }

        document.removeEventListener("pointerdown", firstInteraction);
    }

    document.addEventListener("pointerdown", firstInteraction);

    // Music button controls
    button.addEventListener("click", async function () {

        if (audio.paused) {
            await startMusic();
        } else {
            audio.pause();
            updateButton();
        }

    });

    audio.addEventListener("play", updateButton);
    audio.addEventListener("pause", updateButton);

});






/* =========================================================
   GALLERY SCROLL SLIDE ANIMATION
========================================================= */

const galleryItems = document.querySelectorAll(
    ".gallery-grid .gallery-item"
);

if ("IntersectionObserver" in window) {
    const galleryObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("gallery-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    galleryItems.forEach(item => {
        galleryObserver.observe(item);
    });
} else {
    galleryItems.forEach(item => {
        item.classList.add("gallery-visible");
    });
}
/* MUSIC FILE TEST */

function testWeddingMusic() {

    const audioTest = document.getElementById("weddingMusic");

    if (!audioTest) {
        console.error("Wedding music audio element not found!");
        return;
    }

    audioTest.addEventListener("canplay", () => {
        console.log("Music file loaded successfully! ❤️");
    });

    audioTest.addEventListener("error", () => {
        console.error("Music file loading failed!");
        console.error(audioTest.error);
    });

    audioTest.load();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", testWeddingMusic);
} else {
    testWeddingMusic();
}
