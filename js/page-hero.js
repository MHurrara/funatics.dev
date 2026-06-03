(function () {
    "use strict";

    var heroes = {
        about: {
            eyebrow: "Who we are",
            title: "About Funatics",
            lead: "A web and app development agency building digital products that businesses actually use — websites, platforms, and AI-powered tools.",
            pills: ["Islamabad, PK", "Full-stack team", "Since 2025"]
        },
        services: {
            eyebrow: "What we offer",
            title: "Our Services",
            lead: "End-to-end development for startups and enterprises — from discovery and design to deployment and support.",
            pills: ["Web &amp; apps", "AI integration", "Enterprise systems"]
        },
        contact: {
            eyebrow: "Let's talk",
            title: "Contact Us",
            lead: "Tell us about your project — we reply within 24 hours with clear next steps and a discovery call offer.",
            pills: ["Free discovery call", "24h response", "Remote worldwide"]
        }
    };

    var page = document.body.getAttribute("data-page");
    var data = heroes[page];
    if (!data) return;

    var mount = document.querySelector("[data-page-hero]");
    if (!mount) return;

    var pillsHtml = data.pills.map(function (p) {
        return '<span class="page-hero__pill">' + p + "</span>";
    }).join("");

    mount.innerHTML =
        '<div class="page-hero__bg" aria-hidden="true">' +
        '  <span class="page-hero__orb page-hero__orb--1"></span>' +
        '  <span class="page-hero__orb page-hero__orb--2"></span>' +
        '  <span class="page-hero__orb page-hero__orb--3"></span>' +
        '  <span class="page-hero__grid-pattern"></span>' +
        "</div>" +
        '<div class="container page-hero__inner reveal">' +
        '  <span class="page-hero__eyebrow">' + data.eyebrow + "</span>" +
        '  <h1 class="page-hero__title">' + data.title + "</h1>" +
        '  <p class="page-hero__lead">' + data.lead + "</p>" +
        '  <div class="page-hero__pills">' + pillsHtml + "</div>" +
        "</div>";
})();
