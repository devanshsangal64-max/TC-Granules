// TC Polymers - script.js
document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile menu open and close
    const menuToggle = document.querySelector("#menu-toggle");
    const navLinks = document.querySelector("#nav-links");
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });

    // 2. Back to top button appears after scrolling down
    const toTop = document.querySelector("#to-top");
    toTop.addEventListener("click", function () {
        window.scrollTo(0, 0);
    });

    // 3. Sections fade in when they come into view
    const blocks = document.querySelectorAll(".section .container, .band .container, .cta-band .container");
    for (const block of blocks) {
        block.classList.add("reveal");
    }
    function showBlocks() {
        for (const block of blocks) {
            if (block.getBoundingClientRect().top < window.innerHeight - 60) {
                block.classList.add("visible");
            }
        }
    }
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            toTop.classList.add("show");
        } else {
            toTop.classList.remove("show");
        }
        showBlocks();
    });
    showBlocks();

    // 4. Colour picker on the home page
    const pickerImg = document.querySelector("#picker-img");
    if (pickerImg) {
        const pickerName = document.querySelector("#picker-name");
        const pickerBtn = document.querySelector("#picker-btn");
        const chips = document.querySelectorAll(".chip");
        for (const chip of chips) {
            chip.addEventListener("click", function () {
                const name = chip.getAttribute("data-name");
                for (const other of chips) {
                    other.classList.remove("active");
                }
                chip.classList.add("active");
                pickerImg.setAttribute("src", `images/${chip.getAttribute("data-img")}.jpg`);
                pickerImg.setAttribute("alt", `${name} granules`);
                pickerName.textContent = name;
                const message = `Hello T. C. Textiles, I would like a sample of the ${name.toLowerCase()} rPP raffia granules.`;
                pickerBtn.setAttribute("href", `https://wa.me/917017065227?text=${encodeURIComponent(message)}`);
            });
        }
    }
});
