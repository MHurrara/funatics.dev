(function () {
    "use strict";

    var page = document.body.getAttribute("data-page") || "home";

    function isActive(key) {
        return page === key ? ' class="active"' : "";
    }

    var headerHtml =
        '<header class="header" id="site-header">' +
        '  <div class="container header__inner">' +
        '    <a class="logo" href="index.html" aria-label="Funatics home">' +
        '      <img src="assets/funatics-logo.png" alt="Funatics" width="180" height="48">' +
        '    </a>' +
        '    <nav class="nav" aria-label="Main">' +
        '      <button class="nav__toggle" type="button" aria-label="Open menu" aria-expanded="false">' +
        '        <span></span><span></span><span></span>' +
        '      </button>' +
        '      <ul class="nav__links">' +
        '        <li><a href="index.html"' + isActive("home") + '>Home</a></li>' +
        '        <li><a href="about.html"' + isActive("about") + '>About</a></li>' +
        '        <li><a href="services.html"' + isActive("services") + '>Services</a></li>' +
        '        <li><a href="contact.html"' + isActive("contact") + '>Contact</a></li>' +
        '        <li><a class="btn btn--primary" href="contact.html">Get a Quote</a></li>' +
        '      </ul>' +
        '    </nav>' +
        '  </div>' +
        '</header>';

    var footerHtml =
        '<footer class="footer">' +
        '  <div class="container">' +
        '    <div class="footer__grid">' +
        '      <div class="footer__brand">' +
        '        <a href="index.html"><img src="assets/funatics-logo.png" alt="Funatics" width="160" height="42"></a>' +
        '        <p>Funatics builds websites, web apps, and AI-powered platforms for businesses from Islamabad, Pakistan.</p>' +
        '      </div>' +
        '      <div><h4>Quick Links</h4><ul>' +
        '        <li><a href="index.html">Home</a></li>' +
        '        <li><a href="about.html">About</a></li>' +
        '        <li><a href="services.html">Services</a></li>' +
        '        <li><a href="contact.html">Contact</a></li>' +
        '      </ul></div>' +
        '      <div><h4>Services</h4><ul>' +
        '        <li><a href="services.html#web">Web Development</a></li>' +
        '        <li><a href="services.html#app">App Development</a></li>' +
        '        <li><a href="services.html#ai">AI &amp; Automation</a></li>' +
        '        <li><a href="services.html#enterprise">Enterprise Solutions</a></li>' +
        '      </ul></div>' +
        '      <div><h4>Contact</h4><ul>' +
        '        <li><a href="mailto:hello@funatics.dev">hello@funatics.dev</a></li>' +
        '        <li>Islamabad, Pakistan</li>' +
        '      </ul>' +
        '      <div class="footer__newsletter">' +
        '        <input type="email" placeholder="Your email" aria-label="Newsletter email">' +
        '        <button type="button">Subscribe</button>' +
        '      </div></div>' +
        '    </div>' +
        '    <div class="footer__bottom">' +
        '      <span>© <span id="year"></span> Funatics. All rights reserved.</span>' +
        '      <div class="footer__social">' +
        '        <a href="https://www.linkedin.com/in/muhammad-hurrara-198bab248" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">LinkedIn</a>' +
        '        <a href="mailto:hello@funatics.dev" aria-label="Email">Email</a>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '</footer>';

    var headerEl = document.getElementById("site-header");
    var footerEl = document.getElementById("site-footer");
    if (headerEl) headerEl.outerHTML = headerHtml;
    if (footerEl) footerEl.outerHTML = footerHtml;

    if (!document.querySelector(".back-to-top")) {
        var topBtn = document.createElement("button");
        topBtn.className = "back-to-top";
        topBtn.type = "button";
        topBtn.setAttribute("aria-label", "Back to top");
        topBtn.hidden = true;
        topBtn.textContent = "↑";
        document.body.appendChild(topBtn);
    }

    if (!document.querySelector(".nav__backdrop")) {
        var backdrop = document.createElement("div");
        backdrop.className = "nav__backdrop";
        backdrop.setAttribute("aria-hidden", "true");
        document.body.appendChild(backdrop);
    }
})();
