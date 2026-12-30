
// Product Showcase JavaScript

const buttons = document.querySelectorAll(".product-card button");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const productName =
            button.parentElement.querySelector("h3").textContent;

        alert(productName + " selected successfully!");

    });

});
