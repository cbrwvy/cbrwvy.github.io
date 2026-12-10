(function () {
    "use strict";

    // Dynamic copyright year (the HTML carries a static fallback for no-JS visitors).
    var year = document.getElementById("year");
    if (year) {
        year.textContent = String(new Date().getFullYear());
    }

    // The PDF button needs JavaScript, so it is hidden in the HTML and revealed here.
    var printBtn = document.getElementById("print-btn");
    if (printBtn) {
        printBtn.hidden = false;
        printBtn.addEventListener("click", function () {
            window.print();
        });
    }

    // Language switcher: carry the section the visitor is currently reading over to the other language.
    // Without JavaScript the links simply open the other version from the top.
    var SECTIONS = ["top", "chrono", "projects", "contact"];

    function currentSection() {
        var doc = document.documentElement;
        if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2 && window.scrollY > 0) {
            return "contact";
        }
        var found = "top";
        SECTIONS.forEach(function (id) {
            var el = document.getElementById(id);
            if (el && el.getBoundingClientRect().top <= 120) {
                found = id;
            }
        });
        return found;
    }

    var links = document.querySelectorAll(".lang a[data-lang-link]");
    Array.prototype.forEach.call(links, function (link) {
        var base = link.getAttribute("href").split("#")[0];
        function sync() {
            var id = currentSection();
            link.setAttribute("href", id === "top" ? base : base + "#" + id);
        }
        link.addEventListener("click", sync);
        link.addEventListener("focus", sync);
        link.addEventListener("pointerdown", sync);
    });
})();
