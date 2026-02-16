
  
if (typeof gsap !== "undefined") {

    // Disable GSAP null target warnings
    gsap.config({
        nullTargetWarn: false
    });

}
//HEADER MENU LINK COLOR ACCORDING TO PAGES
document.addEventListener("DOMContentLoaded", function () {
    let navLinks = document.querySelectorAll("header .nav-menu ul li a");
    let headerSVGs = document.querySelectorAll("header a svg path");
    let langSwitcherSpans = document.querySelectorAll(".custom--language-switcher a span"); 
    let currentPath = window.location.pathname; 

    // Check if the current path is NOT one of these specific pages
    if (
        currentPath !== "/" &&
        currentPath !== "/index.html" &&
        currentPath !== "/About.html" &&
        currentPath !== "/Products.html"
    ) {
        navLinks.forEach(link => link.style.color = "var(--color-purple)");
        headerSVGs.forEach(svg => svg.style.fill = "var(--color-purple)");
        langSwitcherSpans.forEach(span => span.style.color = "var(--color-purple)");
    }
});


// Mobile_Menu
document.getElementById("menu-btn").addEventListener("click", function () {
    document.getElementById("navmenu").classList.add("open");
});

document.getElementById("close-menu").addEventListener("click", function () {
    document.getElementById("navmenu").classList.remove("open");
});
// nav active click
document.addEventListener("DOMContentLoaded", function () {
    let menuItems = document.querySelectorAll(".nav-menu ul li");

    menuItems.forEach((item) => {
        item.addEventListener("click", function () {
            
            menuItems.forEach((li) => li.classList.remove("active"));

            this.classList.add("active");
        });
    });
});
// product header submenu animation
document.querySelectorAll(".pop-item").forEach((item) => {
    let svg = item.querySelector(".hover--graphik svg");

    item.addEventListener("mouseenter", function () {
        svg.style.transition = "stroke-dashoffset 1.5s ease-in-out";
        svg.style.strokeDashoffset = "0"; 
    });

    item.addEventListener("mouseleave", function () {
        svg.style.transition = "none";
        svg.style.strokeDashoffset = "1300";
        setTimeout(() => {
            svg.style.transition = "stroke-dashoffset 1.5s ease-in-out";
        }, 50);
    });
});

// Visibility oF Submenu
document.getElementById("menu-item-2").addEventListener("click", function (e) {
    e.preventDefault();
    toggleSubmenu(".submenu", ".submenu1");
});

document.getElementById("menu-item-4").addEventListener("click", function (e) {
    e.preventDefault();
    toggleSubmenu(".submenu1", ".submenu");
});

function toggleSubmenu(toggleSelector, closeSelector) {
    let toggleMenu = document.querySelector(toggleSelector);
    let closeMenu = document.querySelector(closeSelector);

    if (toggleMenu.classList.contains("active")) {
        toggleMenu.classList.remove("active"); 
    } else {
        toggleMenu.classList.add("active"); 
        closeMenu.classList.remove("active"); 
    }
}

// Close both when clicking outside
document.addEventListener("click", function (e) {
    if (!e.target.closest("#menu-item-2, #menu-item-4, .submenu, .submenu1")) {
        document.querySelector(".submenu").classList.remove("active");
        document.querySelector(".submenu1").classList.remove("active");
    }
});

// home page hero section
function page1Animation(){

    var tl = gsap.timeline()
    tl.to(".flower--svg.stroke svg", {
        scale: 1,
        duration: 1,
        ease: "power2.out"
    })
    .fromTo(".flower--svg.stroke svg path", {
        strokeDasharray: (i, path) => `${path.getTotalLength()} ${path.getTotalLength()}`,
        strokeDashoffset: (i, path) => path.getTotalLength()
    }, {
        strokeDashoffset: 0,
        duration: 1.2,
        ease: "power2.out"
    }, "-=0.5")  
    .to(".flower--svg.stroke svg", {
        fill: "transparent",
        duration: 1.2,
        ease: "power2.out"
    }, "-=1")  

    // Petal Stroke Animation
   tl.fromTo(".petal--svg.fill svg path", {
        strokeDasharray: (i, path) => `${path.getTotalLength()} ${path.getTotalLength()}`,
        strokeDashoffset: (i, path) => path.getTotalLength()
    }, {
        strokeDashoffset: 0,
        duration: 0.2,
        ease: "power2.out"
    }, "-=1")  
    .to(".petal--svg.fill", {
        scale: 1,
        duration: 0.8,
        ease: "power2.out"
    }, "-=1.2")  
    .to(".petal--svg.fill svg", {
        fill: "rgba(210, 241, 121, 1)", 
        duration: 0.8,
        ease: "power2.out"
    }, "-=0.2") 

    // Hero Banner Image Reveal
    tl.fromTo(".hero-section .clipped--image img",  
        { clipPath: "inset(0 0 0 100%)", opacity: 0 },  
        { clipPath: "inset(0 0 0 0%)", opacity: 1, duration: 0.5, ease: "linear" },  
        "-=0.5"
    )

    // Curved Element Animation (Together with Image)
    .fromTo(".curved--element",  
        { y: 100, opacity: 0 },  
        { y: 0, opacity: 1, duration: 1.5, ease: "power2.out" }, "-=0.5"
    )

    // Hero Content SVG Fill and Stroke
    gsap.timeline()
    .to(".hero-content svg .st0, .hero-content svg .st1", {
        strokeDashoffset: 0, 
        duration: 2, 
        ease: "power2.out"
    })
    .to(".hero-content svg .st0", {
        fill: "rgb(255, 255, 255)", 
        fillOpacity: 1,
        duration: 1, 
        ease: "power2.inOut"
    }, "-=0.5")
   
    }
    
    page1Animation()

    var tl2 = gsap.timeline({
        scrollTrigger:{
            scroller: "body",
            trigger:".home-sec-text",
            start:"top 80%",
            end:"top 0%",
            markers:true,
            scrub:1
        }
    })
    
    tl2.from(".section-wrapper h2, .section-wrapper p, .icon-block .icon-purple", {
        y:30,
        opacity:0,
        stagger: 0.6,
        delay:1,
        duration:1.5
    })
    // SVG stroke animation for <strong>
tl2.from(".home-sec-text .section-wrapper p strong svg", {
    strokeDasharray: 100,
    strokeDashoffset: 100,
    duration: 1.5,
    ease: "power2.out"
}, "-=1"); // Start slightly earlier

// SVG width animation for <em>
tl2.to(".home-sec-text .section-wrapper p em svg", {
    width: "110%",
    duration: 1.5,
    ease: "power2.out"
}, "-=1");
    tl2.fromTo(".home-sec-text .clipped--image img, .home-sec-text .floating-img1 .smile",  
        { clipPath: "inset(0 0 0 100%)", opacity: 0 },  
        { clipPath: "inset(0 0 0 0%)", opacity: 1, duration: 1, ease: "linear" },  
        "-=0.5"
    );
   
    

// Block orange
    document.addEventListener("DOMContentLoaded", function () {
        gsap.registerPlugin(ScrollTrigger);
  
        function animateBlockOrange() {
            const path = document.querySelector(".block-orange .rounded-svg svg path");
            const pathLength = path.getTotalLength(); // Dynamically get path length
    
            // Set initial stroke properties in JS to avoid conflicts
            gsap.set(path, {
                stroke: "#FF7B3A",  // Ensure stroke color is applied
                strokeDasharray: pathLength,  
                strokeDashoffset: pathLength,
                fill: "none", // Ensures the path is only a stroke initially
                strokeWidth: 2,
                strokeOpacity: 1
            });
    
            const blockTl = gsap.timeline({
                scrollTrigger: {
                    trigger: ".block-orange.full--block",
                    start: "top 80%",
                    end: "top 40%",
                    scrub: false,
                    toggleActions: "play none none none"
                }
            });
    
            // SVG Stroke Animation (Draws from top-left)
            blockTl.to(path, { 
                strokeDashoffset: 0, 
                duration: 1.5, 
                ease: "power2.out" 
            });
    
            // Background Fill AFTER Stroke Completes
            blockTl.to(path, {
                fill: "rgba(255, 123, 58, 1)", // Full orange fill
                duration: 0.8,
                ease: "power2.out"
            }, "+=0.2");
    
            // 🖼️ Step 3: Image Reveal AFTER Background Fill
            blockTl.fromTo(".image--block img", 
                { opacity: 0, scale: 0.9 }, 
                { opacity: 1, scale: 1, duration: 1, ease: "power2.out" }, "+=0.2"
            );
    
            // 📝 Step 4: Text Appears AFTER Image
            blockTl.fromTo(".text--block .text-inner > *",
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power2.out" }, "-=0.5"
            );
        }
    
        // Call function when section is reached
        animateBlockOrange();
    });
    
//Block Blue
document.addEventListener("DOMContentLoaded", function () {
    gsap.registerPlugin(ScrollTrigger);

    function animateBlockBlue() {
        const path = document.querySelector(".block-blue .rounded-svg svg path");
        const pathLength = path ? path.getTotalLength() : 0; // Get path length safely

        if (!path) return; 
        // Set initial stroke properties
        gsap.set(path, {
            stroke: "rgb(50, 54, 180)",
            strokeDasharray: pathLength,  
            strokeDashoffset: pathLength,
            fill: "none",
            strokeWidth: 2,
            strokeOpacity: 1
        });

        // Ensure image starts slightly larger (zoomed in)
        gsap.set(".block-blue .right--img img", { opacity: 0, scale: 1.1 });

        const blockTl = gsap.timeline({
            scrollTrigger: {
                trigger: ".block-blue",
                start: "top 80%",
                end: "top 40%",
                scrub: false,
                toggleActions: "play none none none"
            }
        });

        // SVG Stroke Animation (Blue Stroke)
        blockTl.to(path, { 
            strokeDashoffset: 0, 
            duration: 1.5, 
            ease: "power2.out" 
        });

        // Right Image Zooms Out & Fades In DURING Stroke Animation
        blockTl.to(".block-blue .right--img img", {
            opacity: 1,
            scale: 1, 
            duration: 1.5,
            ease: "power2.out"
        }, "-=1.5"); 

        // Background Fill AFTER Stroke Completes
        blockTl.to(path, {
            fill: "rgb(50, 54, 180)", 
            duration: 0.8,
            ease: "power2.out"
        }, "+=0.2");

        // Text Appears AFTER Fill
        blockTl.fromTo(".block-blue .wrp > *",
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power2.out" }, "-=0.5"
        );
    }

    // Call function when section is reached
    animateBlockBlue();
});
// block pink
document.addEventListener("DOMContentLoaded", function () {
    gsap.registerPlugin(ScrollTrigger);

    function animateBlockPink() {
        const path = document.querySelector(".block-pink .rounded-svg svg path");
        const pathLength = path ? path.getTotalLength() : 0; // Get path length safely

        if (!path) return; // Exit if SVG path is missing

        // Set initial stroke properties
        gsap.set(path, {
            stroke: "rgb(240, 185, 233)", // Pink stroke color
            strokeDasharray: pathLength,  
            strokeDashoffset: pathLength,
            fill: "none", // Ensure no fill initially
            strokeWidth: 2,
            strokeOpacity: 1
        });

        // Ensure image starts slightly larger (zoomed in)
        gsap.set(".block-pink .right--img img", { opacity: 0, scale: 1.1 });

        const blockTl = gsap.timeline({
            scrollTrigger: {
                trigger: ".block-pink",
                start: "top 80%",
                end: "top 40%",
                scrub: false,
                toggleActions: "play none none none"
            }
        });

        // 🔹 Step 1: SVG Stroke Animation (Pink Stroke)
        blockTl.to(path, { 
            strokeDashoffset: 0, 
            duration: 1.5, 
            ease: "power2.out" 
        });

        // 🖼 Step 2: Right Image Zooms Out & Fades In DURING Stroke Animation
        blockTl.to(".block-pink .right--img img", {
            opacity: 1,
            scale: 1, // Zoom-out effect (back to normal size)
            duration: 1.5,
            ease: "power2.out"
        }, "-=1.5"); // Sync with stroke animation

        // 🔹 Step 3: Background Fill AFTER Stroke Completes
        blockTl.to(path, {
            fill: "rgb(240, 185, 233)", // Full pink fill
            duration: 0.8,
            ease: "power2.out"
        }, "+=0.2");

        // 🔹 Step 4: Text Appears AFTER Fill
        blockTl.fromTo(".block-pink .wrp > *",
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power2.out" }, "-=0.5"
        );
    }

    // Call function when section is reached
    animateBlockPink();
});


document.addEventListener("DOMContentLoaded", function () {
    setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, 10); // Small delay ensures it triggers correctly
});

    
    
if (window.innerWidth >= 1024) {
    function smoothScroll() {
      setTimeout(() => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }, 500);
    }
  
    smoothScroll();
  }


// Button
document.addEventListener("DOMContentLoaded", function () {
    gsap.registerPlugin(ScrollTrigger);

    let buttons = document.querySelectorAll(".svg-rounded-button");

    buttons.forEach((button, index) => {
        let path = button.querySelector(".svg-wrapper path");
        let text = button.querySelector(".button--border span");

        if (!path || !text) return;

        let timeline = gsap.timeline({ paused: true }); // Keep animation paused initially

        timeline.fromTo(
            path,
            { strokeDasharray: path.getTotalLength(), strokeDashoffset: path.getTotalLength(), fill: "transparent" },
            { strokeDashoffset: 0, duration: 0.8, ease: "power2.out" }
        );

        timeline.to(
            path,
            {
                fill: button.classList.contains("green") ? "var(--color-green)" : "var(--color-purple)",
                duration: 0.3,
                ease: "power1.out"
            },
            "-=0.3"
        );

        timeline.to(
            text,
            {
                opacity: 1,
                duration: 0.35,
                ease: "power1.out"
            },
            "-=0.1"
        );

        timeline.to(
            path,
            {
                fill: button.classList.contains("purple") ? "var(--color-purple)" : "var(--color-green)",
                duration: 0.3,
                ease: "power1.out"
            },
            "+=0.1"
        );

        // **Trigger animation when button enters the viewport**
        ScrollTrigger.create({
            trigger: button,
            start: "top 80%", // Adjust as needed
            end: "top 50%",
            once: true, // Animation plays only once
            onEnter: () => timeline.play()
        });
    });
});


//Product Section Select both shape elements
document.querySelectorAll('.product-item:not(.blocked)').forEach((item) => {
    const shape1 = item.querySelector('.bg .shape-1 svg');
    const shape2 = item.querySelector('.bg .shape-2 svg');

    if (shape1 && shape2) {
        item.addEventListener('mouseenter', () => {
            gsap.to([shape1, shape2], {
                strokeDashoffset: 0,
                opacity: 1, 
                duration: 0.6,
                ease: "power1.out" 
            });
        });

        item.addEventListener('mouseleave', () => {
            gsap.to([shape1, shape2], {
                strokeDashoffset: 500, 
                opacity: 0,
                duration: 0.6,
                ease: "power1.in" 
            });
        });
    }
});



// fourth section animation
document.addEventListener("DOMContentLoaded", function () {
    const path = document.querySelector(".sign-full svg path");

    if (!path) return; // Ensure the element exists

    const pathLength = path.getTotalLength();

    // Set initial stroke properties
    gsap.set(path, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength, 
        strokeWidth: 40,
        stroke: "var(--light-green)",
        fill: "none",
    });

    // Animate the stroke on scroll
    gsap.to(path, {
        strokeDashoffset: 0, // Reveal the stroke
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
            trigger: ".sign-full",
            start: "top 70%",
            end: "bottom 20%",
        },
    });
});

// About page Text Fill Animation
gsap.registerPlugin(ScrollTrigger);

gsap.timeline({
    scrollTrigger: {
        trigger: ".about--title-svg.animated",
        start: "top 80%",
        toggleActions: "restart pause resume reset",
        once: false,
    }
})

// Initial state: Stroke visible, fill hidden
    .set(".about--title-svg .st0, .about--title-svg .st1", { 
        strokeDasharray: 755,  
        strokeDashoffset: 755,
        fillOpacity: 0,  
        fill: "transparent"
    })
    // Stroke animation for both
    .to(".about--title-svg .st0, .about--title-svg .st1", {
        strokeDashoffset: 0,  
        duration: 1,
        ease: "power2.out"
    })
    // Fill animation for .st0 (Faster duration)
    .to(".about--title-svg .st0", {
        fill: "var(--color-purple)",  
        fillOpacity: 1,  
        duration: 0.5,
        ease: "power1.inOut"
    }, "-=0.2")
    // Fill animation for .st1 (Faster duration)
    .to(".about--title-svg .st1", {
        fill: "#CDDB00",  
        fillOpacity: 1,  
        duration: 0.5, 
        ease: "power1.inOut"
    }, "-=0.2"); 
// About text green circle svg animation
document.addEventListener("DOMContentLoaded", function () {
    gsap.registerPlugin(ScrollTrigger);

    /*** Text Circle SVG Animation ***/
    setTimeout(() => {
        const path = document.querySelector(".abt-left-text svg path");

        if (path) {
            const pathLength = path.getTotalLength();
            console.log("Path Length:", pathLength); // Debugging

            gsap.set(path, {
                strokeDasharray: pathLength,
                strokeDashoffset: pathLength,
                stroke: "var(--color-green)",
                strokeWidth: 6,
                fill: "none"
            });

            gsap.to(path, {
                strokeDashoffset: 0,
                duration: 2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ".abt-block-left",
                    start: "top 75%",
                    end: "top 25%",
                    scrub: true,
                    markers: true // Enable for debugging
                }
            });
        } else {
            console.error("SVG path not found!");
        }
    }, 500);

    /*** Timeline for .abt-left-text Elements ***/
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".wrapper--abt .abt-left-text",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    tl.from(".wrapper--abt .abt-left-text h2, .wrapper--abt .abt-left-text p", {
        opacity: 0,
        y: 50, 
        duration: 0.8,
        scrub: 1,
        delay: 1,
        ease: "power2.out",
        stagger: 0.3 
    });

    /*** Hairstyling1 Block Animations ***/

    // Underline SVG Animation
    gsap.fromTo(
        ".hairstyling1--block .hair--block-text h2 em svg path",
        { strokeDasharray: "343", strokeDashoffset: "343" },
        {
            strokeDashoffset: "0",
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".hairstyling1--block",
                start: "top 60%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Image Scale and Fade-in Animation
    gsap.fromTo(
        ".hairstyling1--block .hair--block-left img",
        { scale: 1.1, opacity: 0 },
        {
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".hairstyling1--block",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Text Fade-in Animation
    gsap.fromTo(
        ".hairstyling1--block .hair--block-text",
        { opacity: 0, y: 30 },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".hairstyling1--block",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );

    /*** Styling Block Animations ***/

    // Fireworks SVG Animation
    gsap.fromTo(
        ".styling--block .fireworks svg path",
        { strokeDasharray: "100", strokeDashoffset: "100" },
        {
            strokeDashoffset: "0",
            duration: 1,
            ease: "power2.out",
            stagger: 0.2,
            scrollTrigger: {
                trigger: ".styling--block",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Image Scale and Fade-in Animation
    gsap.fromTo(
        ".styling--block-left img",
        { scale: 1.1, opacity: 0 },
        {
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".styling--block",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Text Fade-in Animation
    gsap.fromTo(
        ".styling--block .hair--block-text",
        { opacity: 0, y: 30 },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".styling--block",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // Refresh ScrollTrigger to ensure animations work correctly
    ScrollTrigger.refresh();
});

// Floating Shape Animation on About Page
document.addEventListener("DOMContentLoaded", function () {
    const section = document.querySelector(".abt-sec-text");
    const floatingShape = document.querySelector(".floating--shape svg path");

    if (!section || !floatingShape) return;

    function animateStroke() {
        const sectionRect = section.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        if (sectionRect.top < windowHeight && sectionRect.bottom > 0) {
            floatingShape.style.strokeDasharray = "281.489, 281.489";
            floatingShape.style.strokeDashoffset = "281.489";
            floatingShape.style.transition = "stroke-dashoffset 1.5s ease-in-out";
            requestAnimationFrame(() => {
                floatingShape.style.strokeDashoffset = "0";
            });
        } else {
            floatingShape.style.strokeDashoffset = "281.489";
        }
    }

    window.addEventListener("scroll", animateStroke);
    animateStroke(); // Run initially in case section is already in view
});




// CONTACT PAGE
document.addEventListener("DOMContentLoaded", function () {
    let inputs = document.querySelectorAll("label input, label textarea"); // Select all inputs inside labels

    inputs.forEach((input) => {
        let label = input.closest("label"); // Get the closest label

        input.addEventListener("focus", function () {
            label.classList.add("active"); // Add active class on focus
        });

        input.addEventListener("blur", function () {
            if (input.value.trim() === "") {
                label.classList.remove("active"); // Remove active class if input is empty
            }
        });
    });
});
// checkbox
document.addEventListener("DOMContentLoaded", function () {
    let radioButtons = document.querySelectorAll(".contacts--section-form .privacy label .radio");

    radioButtons.forEach((radio) => {
        radio.addEventListener("click", function () {
            radio.classList.toggle("checked");
        });
    });
});


 //product slider item icon color
 jQuery(".product-item").each(function (index) {
    let colors = ["#8c0b0b", "#b1007f", "#89b503", "#0eb900","#8c0b0b", "#00628a"]; 
    let colorIndex = index % colors.length; 
    jQuery(this).find(".product--text .product--quickshop-add").css("background-color", colors[colorIndex]);
});


document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".sustainability--block");
    if (!section) return;

    const path = section.querySelector(".floating--shape svg path");
    if (!path) return;

    // Get dynamic path length (better than hardcoding 281.489)
    const pathLength = path.getTotalLength();

    // Initial state
    path.style.strokeDasharray = pathLength;
    path.style.strokeDashoffset = pathLength;
    path.style.transition = "stroke-dashoffset 1.5s ease-in-out";

    function handleScroll() {
        const sectionRect = section.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (sectionRect.top < windowHeight && sectionRect.bottom > 0) {
            // Animate draw
            requestAnimationFrame(() => {
                path.style.strokeDashoffset = "0";
            });
        } else {
            // Reset when out of view
            path.style.strokeDashoffset = pathLength;
        }
    }

    // Run once on load
    handleScroll();

    // Run on scroll
    window.addEventListener("scroll", handleScroll);

});
