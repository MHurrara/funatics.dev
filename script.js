(function () {
    "use strict";

    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* Page load fade */
    document.body.classList.add("loaded");

    /* Year */
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    /* Mobile nav — menu is portaled to body so sticky header does not clip links */
    function initNav() {
        var nav = document.querySelector(".nav");
        var toggle = document.querySelector(".nav__toggle");
        var links = document.querySelector(".nav__links");
        var backdrop = document.querySelector(".nav__backdrop");
        if (!toggle || !links || !nav) return;

        var mobileMq = window.matchMedia("(max-width: 768px)");

        function placeMenu() {
            if (mobileMq.matches) {
                if (links.parentElement !== document.body) {
                    document.body.appendChild(links);
                }
            } else if (links.parentElement !== nav) {
                nav.appendChild(links);
                links.classList.remove("open");
                toggle.classList.remove("open");
                toggle.setAttribute("aria-expanded", "false");
                document.body.classList.remove("nav-open");
                if (backdrop) backdrop.classList.remove("visible");
            }
        }

        placeMenu();
        if (mobileMq.addEventListener) {
            mobileMq.addEventListener("change", placeMenu);
        } else {
            mobileMq.addListener(placeMenu);
        }

        function setOpen(open) {
            links.classList.toggle("open", open);
            toggle.classList.toggle("open", open);
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
            document.body.classList.toggle("nav-open", open);
            if (backdrop) backdrop.classList.toggle("visible", open);
        }

        toggle.addEventListener("click", function () {
            setOpen(!links.classList.contains("open"));
        });

        if (backdrop) {
            backdrop.addEventListener("click", function () { setOpen(false); });
        }

        links.querySelectorAll("a").forEach(function (a) {
            a.addEventListener("click", function () { setOpen(false); });
        });
    }

    /* Header scroll shadow */
    function initHeaderScroll() {
        var header = document.querySelector(".header");
        if (!header) return;
        function onScroll() {
            header.classList.toggle("header--scrolled", window.scrollY > 12);
        }
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
    }

    /* Scroll reveal with stagger */
    function initReveal() {
        var els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");
        if (!els.length) return;

        if (reducedMotion || !("IntersectionObserver" in window)) {
            els.forEach(function (el) { el.classList.add("visible"); });
            return;
        }

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    var el = entry.target;
                    var delay = el.dataset.delay || el.style.getPropertyValue("--delay") || "0";
                    el.style.transitionDelay = delay + "ms";
                    el.classList.add("visible");
                    observer.unobserve(el);
                });
            },
            { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
        );

        els.forEach(function (el, i) {
            if (!el.dataset.delay && el.classList.contains("reveal-stagger")) {
                el.dataset.delay = String((i % 6) * 80);
            }
            observer.observe(el);
        });
    }

    /* Counter animation */
    function initCounters() {
        var counters = document.querySelectorAll("[data-count]");
        if (!counters.length || reducedMotion) return;

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    var el = entry.target;
                    var target = parseInt(el.getAttribute("data-count"), 10);
                    var suffix = el.getAttribute("data-suffix") || "+";
                    var duration = 1400;
                    var start = performance.now();

                    function tick(now) {
                        var p = Math.min((now - start) / duration, 1);
                        var eased = 1 - Math.pow(1 - p, 3);
                        el.textContent = Math.round(target * eased) + suffix;
                        if (p < 1) requestAnimationFrame(tick);
                    }
                    requestAnimationFrame(tick);
                    observer.unobserve(el);
                });
            },
            { threshold: 0.5 }
        );
        counters.forEach(function (c) { observer.observe(c); });
    }

    /* Testimonial carousel */
    function initCarousel() {
        document.querySelectorAll("[data-carousel], .carousel").forEach(function (root) {
            var track = root.querySelector(".carousel__track");
            if (!track) return;
            var slides = track.querySelectorAll(".carousel__slide");
            var dotsWrap = root.querySelector(".carousel__dots");
            var i = 0;
            var timer;

            if (dotsWrap && dotsWrap.children.length === 0) {
                slides.forEach(function (_, idx) {
                    var btn = document.createElement("button");
                    btn.className = "carousel__dot" + (idx === 0 ? " active" : "");
                    btn.type = "button";
                    btn.setAttribute("aria-label", "Slide " + (idx + 1));
                    dotsWrap.appendChild(btn);
                });
            }

            var dots = root.querySelectorAll(".carousel__dot");

            function go(n) {
                i = (n + slides.length) % slides.length;
                track.style.transform = "translateX(-" + (i * 100) + "%)";
                dots.forEach(function (d, idx) { d.classList.toggle("active", idx === i); });
            }

            dots.forEach(function (d, idx) {
                d.addEventListener("click", function () { go(idx); resetTimer(); });
            });

            function resetTimer() {
                clearInterval(timer);
                if (!reducedMotion && slides.length > 1) {
                    timer = setInterval(function () { go(i + 1); }, 5500);
                }
            }

            root.addEventListener("mouseenter", function () { clearInterval(timer); });
            root.addEventListener("mouseleave", resetTimer);

            go(0);
            resetTimer();
        });
    }

    /* Back to top */
    function initBackToTop() {
        var btn = document.querySelector(".back-to-top");
        if (!btn) return;

        function onScroll() {
            btn.hidden = window.scrollY < 400;
        }

        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        btn.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
        });
    }

    /* Portfolio filter */
    function initPortfolioFilter() {
        var tabs = document.querySelectorAll(".filter-tab");
        var cards = document.querySelectorAll(".portfolio-card");
        if (!tabs.length) return;

        tabs.forEach(function (tab) {
            tab.addEventListener("click", function () {
                var filter = tab.getAttribute("data-filter");
                tabs.forEach(function (t) { t.classList.remove("active"); });
                tab.classList.add("active");
                cards.forEach(function (card) {
                    var cat = card.getAttribute("data-category");
                    var show = filter === "all" || cat === filter;
                    card.classList.toggle("hidden", !show);
                    if (show) {
                        card.style.animation = "none";
                        card.offsetHeight;
                        card.style.animation = "";
                    }
                });
            });
        });
    }

    /* Contact form */
    function initForms() {
        var form = document.getElementById("contact-form");
        var status = document.getElementById("form-status");
        if (form && status) {
            form.addEventListener("submit", function (e) {
                e.preventDefault();
                status.textContent = "Thanks! We'll get back to you within 24 hours.";
                status.className = "form-status ok";
                form.reset();
            });
        }

        document.querySelectorAll(".footer__newsletter button").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var wrap = btn.closest(".footer__newsletter");
                var input = wrap && wrap.querySelector("input");
                if (input && input.value.trim()) {
                    input.value = "";
                    alert("Thanks for subscribing!");
                }
            });
        });
    }

    /* FAQ accordion */
    function initFaq() {
        document.querySelectorAll(".faq__question").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var item = btn.closest(".faq__item");
                var open = item.classList.contains("open");
                document.querySelectorAll(".faq__item.open").forEach(function (el) {
                    el.classList.remove("open");
                });
                if (!open) item.classList.add("open");
            });
        });
    }

    /* Magnetic hover on buttons (subtle) */
    function initMagnetic() {
        if (reducedMotion || window.innerWidth < 768) return;
        document.querySelectorAll(".btn--magnetic").forEach(function (btn) {
            btn.addEventListener("mousemove", function (e) {
                var r = btn.getBoundingClientRect();
                var x = e.clientX - r.left - r.width / 2;
                var y = e.clientY - r.top - r.height / 2;
                btn.style.transform = "translate(" + (x * 0.08) + "px," + (y * 0.08) + "px)";
            });
            btn.addEventListener("mouseleave", function () {
                btn.style.transform = "";
            });
        });
    }

    function initMilestoneLine() {
        var root = document.querySelector(".milestones");
        if (!root || !("IntersectionObserver" in window)) {
            if (root) root.classList.add("milestones--drawn");
            return;
        }

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("milestones--drawn");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );
        observer.observe(root);
    }

    initNav();
    initHeaderScroll();
    initReveal();
    initCounters();
    initCarousel();
    initPortfolioFilter();
    initForms();
    initFaq();
    initMagnetic();
    initBackToTop();
    initMilestoneLine();
})();
