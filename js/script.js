
/* ========================================
   Irshad INTERIOR STUDIO
   Main JavaScript
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* 1. Set Current Year in Footer */
    const yearElements = document.querySelectorAll(
        "#currentYear, .current-year"
    );

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });


    /* 2. Mobile Navigation */
    const menuToggle = document.querySelector(
        "#menuToggle, .menu-toggle, .menu-btn"
    );

    const navigation = document.querySelector(
        ".nav-links, #navLinks"
    );

    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navigation.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navigation.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );
            });
        });
    }


    /* 3. Scroll Reveal Animation */
    const revealElements = document.querySelectorAll(
        ".reveal, .reveal-up"
    );

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });
    }


    /* 4. Gallery Filters */
    const filterButtons = document.querySelectorAll(
        "[data-filter], .gallery-filter"
    );

    const galleryItems = document.querySelectorAll(
        "[data-category], .gallery-item"
    );

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {

            const filterValue =
                button.dataset.filter ||
                button.dataset.category ||
                button.textContent.trim().toLowerCase();

            filterButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            galleryItems.forEach(function (item) {
                const itemCategory = (
                    item.dataset.category || ""
                ).toLowerCase();

                const showItem =
                    filterValue === "all" ||
                    filterValue === "all spaces" ||
                    itemCategory === filterValue.toLowerCase();

                item.hidden = !showItem;
            });
        });
    });


    /* 5. Gallery Lightbox */
    const lightbox = document.querySelector(
        "#lightbox, .lightbox"
    );

    const lightboxImage = lightbox
        ? lightbox.querySelector("img")
        : null;

    const galleryImages = Array.from(
        document.querySelectorAll(
            ".gallery-item img, [data-lightbox] img"
        )
    );

    let currentImageIndex = 0;

    function openLightbox(index) {
        if (!lightbox || !lightboxImage || !galleryImages.length) {
            return;
        }

        currentImageIndex = index;

        lightboxImage.src =
            galleryImages[currentImageIndex].currentSrc ||
            galleryImages[currentImageIndex].src;

        lightboxImage.alt =
            galleryImages[currentImageIndex].alt || "Interior design image";

        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        if (!lightbox) {
            return;
        }

        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    function changeLightboxImage(direction) {
        if (!galleryImages.length) {
            return;
        }

        currentImageIndex =
            (currentImageIndex + direction + galleryImages.length) %
            galleryImages.length;

        openLightbox(currentImageIndex);
    }

    galleryImages.forEach(function (image, index) {
        image.style.cursor = "pointer";

        image.addEventListener("click", function () {
            openLightbox(index);
        });
    });

    if (lightbox) {
        const closeButton = lightbox.querySelector(
            ".lightbox-close, [data-lightbox-close]"
        );

        const previousButton = lightbox.querySelector(
            ".lightbox-prev, [data-lightbox-prev]"
        );

        const nextButton = lightbox.querySelector(
            ".lightbox-next, [data-lightbox-next]"
        );

        if (closeButton) {
            closeButton.addEventListener("click", closeLightbox);
        }

        if (previousButton) {
            previousButton.addEventListener("click", function () {
                changeLightboxImage(-1);
            });
        }

        if (nextButton) {
            nextButton.addEventListener("click", function () {
                changeLightboxImage(1);
            });
        }

        lightbox.addEventListener("click", function (event) {
            if (event.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (!lightbox.classList.contains("active")) {
                return;
            }

            if (event.key === "Escape") {
                closeLightbox();
            }

            if (event.key === "ArrowRight") {
                changeLightboxImage(1);
            }

            if (event.key === "ArrowLeft") {
                changeLightboxImage(-1);
            }
        });
    }


    /* 6. Contact Form Validation */
    const contactForm = document.querySelector(
        "#contactForm, .contact-form"
    );

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {

            if (!contactForm.checkValidity()) {
                event.preventDefault();
                contactForm.reportValidity();
                return;
            }

            /*
              If the form has no action or submission handler,
              prevent an accidental page reload.
              Connect a backend or form service to receive submissions.
            */
            if (!contactForm.getAttribute("action")) {
                event.preventDefault();

                const statusMessage = contactForm.querySelector(
                    "#formStatus, .form-status"
                );

                if (statusMessage) {
                    statusMessage.textContent =
                        "Your form is valid. Connect an email service to send your enquiry.";
                }
            }
        });
    }


    /* 7. Smooth Scroll for Same-Page Links */
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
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


    /* 8. Header Scroll Effect */
    const header = document.querySelector(
        ".site-header, header"
    );

    function updateHeader() {
        if (header) {
            header.classList.toggle(
                "scrolled",
                window.scrollY > 40
            );
        }
    }

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

});
