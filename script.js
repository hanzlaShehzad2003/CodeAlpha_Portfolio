// Mobile Navigation

function toggleMenu() {

    const navLinks =
        document.getElementById("navLinks");

    navLinks.classList.toggle("show");
}


// Close mobile menu after clicking a link

const links =
    document.querySelectorAll("#navLinks a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        document
            .getElementById("navLinks")
            .classList.remove("show");

    });

});


// Contact Form

const contactForm =
    document.getElementById("contactForm");

contactForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value;

        const message =
            document.getElementById("formMessage");

        message.textContent =
            "Thank you, " + name +
            "! Your message has been received.";

        contactForm.reset();

    }
);