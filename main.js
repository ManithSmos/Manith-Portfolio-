
/* ============================================
   DEVELOPER PORTFOLIO 2.0
   Professional Interactive Experience
============================================ */

document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // 1. ELEMENT SELECTORS
    // =========================================

    const html = document.documentElement;

    const themeToggle = document.querySelector("#themeToggle");
    const menuToggle = document.querySelector("#menuToggle");
    const mobileDrawer = document.querySelector("#mobileDrawer");

    const searchInput = document.querySelector(".search-box input");
    const projectCards = document.querySelectorAll(".project-card");
    const filterButtons = document.querySelectorAll(".filter-btn");

    const resumeModal = document.querySelector("#resumeModal");
    const closeResume = document.querySelector("#closeResume");
    const printResume = document.querySelector("#printResume");

    const contactForm = document.querySelector(".contact-form");

    // =========================================
    // 2. DARK / LIGHT THEME
    // =========================================

    function setTheme(theme) {
        html.classList.toggle("dark", theme === "dark");

        if (themeToggle) {
            themeToggle.setAttribute(
                "aria-label",
                theme === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
            );

            themeToggle.innerHTML =
                theme === "dark" ? "☀" : "☾";
        }

        try {
            localStorage.setItem("portfolio-theme", theme);
        } catch (error) {
            console.warn("Theme preference could not be saved.");
        }
    }

    let savedTheme = "light";

    try {
        savedTheme = localStorage.getItem("portfolio-theme") || "light";
    } catch (error) {
        console.warn("Theme storage unavailable.");
    }

    setTheme(savedTheme);

    themeToggle?.addEventListener("click", () => {
        const nextTheme = html.classList.contains("dark")
            ? "light"
            : "dark";

        setTheme(nextTheme);
    });

    // =========================================
    // 3. MOBILE NAVIGATION
    // =========================================

    function closeMobileMenu() {
        mobileDrawer?.classList.add("hidden");

        menuToggle?.setAttribute("aria-expanded", "false");

        if (menuToggle) {
            menuToggle.innerHTML = "☰";
        }
    }

    menuToggle?.addEventListener("click", () => {
        const isOpen = !mobileDrawer?.classList.contains("hidden");

        mobileDrawer?.classList.toggle("hidden");

        menuToggle.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

        menuToggle.innerHTML = isOpen ? "☰" : "✕";
    });

    mobileDrawer?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });

    // =========================================
    // 4. ACTIVE NAVIGATION ON SCROLL
    // =========================================

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(
        ".nav-links a, .mobile-drawer-links a"
    );

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                navLinks.forEach(link => {
                    const active =
                        link.getAttribute("href") ===
                        `#${entry.target.id}`;

                    link.classList.toggle("active", active);
                });
            });
        }, {
            rootMargin: "-25% 0px -65% 0px"
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }

    // =========================================
    // 5. PROJECT SEARCH AND FILTER
    // =========================================

    let activeFilter = "all";

    function filterProjects() {
        const keyword = searchInput?.value
            .trim()
            .toLowerCase() || "";

        let visibleCount = 0;

        projectCards.forEach(card => {
            const category = (
                card.dataset.category || "all"
            ).toLowerCase();

            const content = card.textContent.toLowerCase();

            const matchesCategory =
                activeFilter === "all" ||
                category === activeFilter;

            const matchesSearch =
                content.includes(keyword);

            const visible =
                matchesCategory && matchesSearch;

            card.classList.toggle("hidden", !visible);

            if (visible) visibleCount++;
        });

        const projectsGrid =
            document.querySelector(".projects-grid");

        let emptyState =
            document.querySelector(".empty-state");

        if (visibleCount === 0 && projectsGrid) {
            if (!emptyState) {
                emptyState = document.createElement("div");
                emptyState.className = "empty-state";
                emptyState.textContent =
                    "No projects found. Try another search.";
                projectsGrid.appendChild(emptyState);
            }

            emptyState.classList.remove("hidden");
        } else {
            emptyState?.classList.add("hidden");
        }
    }

    searchInput?.addEventListener("input", filterProjects);

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            activeFilter = (
                button.dataset.filter || "all"
            ).toLowerCase();

            filterButtons.forEach(item => {
                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            filterProjects();
        });
    });

    // =========================================
    // 6. INTERACTIVE ARCHITECTURE
    // =========================================

    const architectureNodes =
        document.querySelectorAll(".arch-node");

    const architectureTitle =
        document.querySelector("#archDetailTitle");

    const architectureDescription =
        document.querySelector("#archDetailDescription");

    architectureNodes.forEach(node => {
        node.addEventListener("click", () => {

            architectureNodes.forEach(item => {
                item.classList.remove("active");
            });

            node.classList.add("active");

            if (architectureTitle) {
                architectureTitle.textContent =
                    node.dataset.title || "Architecture Detail";
            }

            if (architectureDescription) {
                architectureDescription.textContent =
                    node.dataset.description || "";
            }
        });
    });

    // =========================================
    // 7. RESUME MODAL
    // =========================================

    function openResume() {
        if (!resumeModal) return;

        resumeModal.classList.remove("hidden");
        document.body.style.overflow = "hidden";

        closeResume?.focus();
    }

    function hideResume() {
        if (!resumeModal) return;

        resumeModal.classList.add("hidden");
        document.body.style.overflow = "";
    }

    document.querySelectorAll("[data-open-resume]")
        .forEach(button => {
            button.addEventListener("click", openResume);
        });

    closeResume?.addEventListener("click", hideResume);

    resumeModal?.querySelector(".modal-backdrop")
        ?.addEventListener("click", hideResume);

    printResume?.addEventListener("click", () => {
        window.print();
    });

    // =========================================
    // 8. SCROLL REVEAL ANIMATIONS
    // =========================================

    const revealElements = document.querySelectorAll(
        ".hero-card, .pillar-card, .project-card, " +
        ".timeline-item, .contact-box, .contact-form"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reducedMotion) {

        revealElements.forEach(element => {
            element.style.opacity = "0";
            element.style.transform = "translateY(22px)";
            element.style.transition =
                "opacity 0.65s ease, transform 0.65s ease";
        });

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = "1";
                        entry.target.style.transform =
                            "translateY(0)";

                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    }

    // =========================================
    // 9. CONTACT FORM
    // =========================================

    contactForm?.addEventListener("submit", event => {
        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        const name =
            contactForm.querySelector('[name="name"]')?.value.trim();

        const email =
            contactForm.querySelector('[name="email"]')?.value.trim();

        const message =
            contactForm.querySelector('[name="message"]')?.value.trim();

        const recipient = contactForm.dataset.email;

        if (!name || !email || !message) return;

        if (!recipient) {
            alert("Please configure your portfolio contact email first.");
            return;
        }

        const subject = encodeURIComponent(
            `Portfolio message from ${name}`
        );

        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\n${message}`
        );

        window.location.href =
            `mailto:${recipient}?subject=${subject}&body=${body}`;
    });

    // =========================================
    // 10. CURRENT YEAR
    // =========================================

    document.querySelectorAll("[data-current-year]")
        .forEach(element => {
            element.textContent = new Date().getFullYear();
        });

    // =========================================
    // 11. BACK TO TOP
    // =========================================

    document.querySelector("#backToTop")
        ?.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: reducedMotion ? "auto" : "smooth"
            });
        });

    // =========================================
    // 12. CONSOLE BRANDING
    // =========================================

    console.log(
        "%c PORTFOLIO 2.0 ",
        "background:#2563eb;color:white;" +
        "padding:10px 16px;border-radius:8px;" +
        "font-weight:bold;font-size:14px;"
    );

    console.log(
        "%c Designed with creativity and passion.",
        "color:#38bdf8;font-size:12px;"
    );

});
