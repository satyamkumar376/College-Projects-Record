
// College Fest Website JavaScript

console.log("Welcome to Rungta College Fest 2026!");

const navigationLinks = document.querySelectorAll("nav a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("Navigation clicked:", link.textContent);

    });

});
