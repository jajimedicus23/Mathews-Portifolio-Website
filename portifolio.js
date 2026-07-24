/*==================================================
        PORTFOLIO JAVASCRIPT
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==============================================
                MOBILE MENU
    ==============================================*/

    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {

            navLinks.classList.toggle("active");

            const icon = menuBtn.querySelector("i");

            if (navLinks.classList.contains("active")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        });

        document.querySelectorAll(".nav-links a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");

                const icon = menuBtn.querySelector("i");
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            });

        });

    }

    /*==============================================
            STICKY NAVBAR
    ==============================================*/

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            header.style.background = "rgba(2,6,23,.96)";
            header.style.boxShadow = "0 10px 30px rgba(0,0,0,.25)";

        } else {

            header.style.background = "rgba(15,23,42,.90)";
            header.style.boxShadow = "none";

        }

    });

    /*==============================================
          ACTIVE NAVIGATION
    ==============================================*/

    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-links a");

    function activeMenu() {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;

            if (pageYOffset >= sectionTop) {
                current = section.getAttribute("id");
            }

        });

        navItems.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", activeMenu);

    /*==============================================
          REVEAL ON SCROLL
    ==============================================*/

    const reveals = document.querySelectorAll(".reveal");

    function revealElements() {

        const trigger = window.innerHeight - 120;

        reveals.forEach(item => {

            const top = item.getBoundingClientRect().top;

            if (top < trigger) {
                item.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", revealElements);
    revealElements();

    /*==============================================
          SMOOTH SCROLL
    ==============================================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function(e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                e.preventDefault();

                window.scrollTo({

                    top: target.offsetTop - 70,

                    behavior: "smooth"

                });

            }

        });

    });

    /*==============================================
            ANIMATED COUNTERS
    ==============================================*/

    const counters = document.querySelectorAll(".stat-box h2");

    let counterStarted = false;

    function startCounters() {

        const stats = document.querySelector(".stats");

        if (!stats) return;

        const top = stats.getBoundingClientRect().top;

        if (top < window.innerHeight && !counterStarted) {

            counterStarted = true;

            counters.forEach(counter => {

                const text = counter.innerText;
                const target = parseInt(text.replace(/\D/g, ""));

                let value = 0;

                const speed = target / 80;

                const update = () => {

                    value += speed;

                    if (value < target) {

                        counter.innerText = Math.floor(value) + "+";

                        requestAnimationFrame(update);

                    } else {

                        counter.innerText = target + "+";

                    }

                };

                update();

            });

        }

    }

    window.addEventListener("scroll", startCounters);

    /*==============================================
            BACK TO TOP BUTTON
    ==============================================*/

    const topButton = document.createElement("button");

    topButton.innerHTML = '<i class="fas fa-arrow-up"></i>';

    topButton.id = "topBtn";

    document.body.appendChild(topButton);

    Object.assign(topButton.style, {

        position: "fixed",
        right: "25px",
        bottom: "25px",
        width: "50px",
        height: "50px",
        border: "none",
        borderRadius: "50%",
        background: "#3b82f6",
        color: "#fff",
        fontSize: "18px",
        cursor: "pointer",
        display: "none",
        zIndex: "999",
        boxShadow: "0 10px 20px rgba(0,0,0,.3)",
        transition: ".3s"

    });

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            topButton.style.display = "block";

        } else {

            topButton.style.display = "none";

        }

    });

    topButton.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

    /*==============================================
           TYPING EFFECT
    ==============================================*/

    const subtitle = document.querySelector(".hero-text h2");

    if (subtitle) {

        const words = [

            "Web Developer",
            "Systems Support Engineer",
            "Frontend Engineer",
            "JavaScript Developer",
            "Educator"

        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function type() {

            const currentWord = words[wordIndex];

            if (!deleting) {

                subtitle.textContent = currentWord.substring(0, charIndex++);
                
                if (charIndex > currentWord.length) {

                    deleting = true;

                    setTimeout(type, 1500);

                    return;
                }

            } else {

                subtitle.textContent = currentWord.substring(0, charIndex--);

                if (charIndex < 0) {

                    deleting = false;

                    wordIndex = (wordIndex + 1) % words.length;

                }

            }

            setTimeout(type, deleting ? 60 : 120);

        }

        type();

    }

    /*==============================================
           BUTTON RIPPLE EFFECT
    ==============================================*/

    document.querySelectorAll(".btn-primary, .btn-secondary")
        .forEach(button => {

            button.addEventListener("click", function(e) {

                const ripple = document.createElement("span");

                const rect = this.getBoundingClientRect();

                ripple.style.left = `${e.clientX - rect.left}px`;
                ripple.style.top = `${e.clientY - rect.top}px`;

                ripple.className = "ripple";

                this.appendChild(ripple);

                setTimeout(() => {

                    ripple.remove();

                }, 600);

            });

        });

});

// About section animation

const cards = document.querySelectorAll(".skill-card");

window.addEventListener("scroll",()=>{

    cards.forEach(card=>{

        const position =
        card.getBoundingClientRect().top;

        if(position < window.innerHeight - 100){

            card.style.opacity="1";
            card.style.transform="translateY(0)";

        }

    });

});

/* ================= PROJECT FILTER ================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button=>{

button.addEventListener("click",()=>{

filterButtons.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

const filter = button.dataset.filter;

projectCards.forEach(card=>{

if(filter==="all"){

card.classList.remove("hide");

}

else{

if(card.dataset.category===filter){

card.classList.remove("hide");

}

else{

card.classList.add("hide");

}

}

});

});

});

/* ================= SCROLL ANIMATION ================= */

const revealProjects = ()=>{

projectCards.forEach(card=>{

const top = card.getBoundingClientRect().top;

if(top < window.innerHeight-100){

card.style.opacity="1";
card.style.transform="translateY(0)";

}

});

};

projectCards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(60px)";
card.style.transition=".6s";

});

window.addEventListener("scroll",revealProjects);

revealProjects();

/*=============================tab links======================*/

let tablinks = document.getElementsByClassName ("tab-links");
let tabcontents = document.getElementsByClassName ("tab-contents");

const openTab = (tabname) => {
    for (tablink of tablinks) {
        tablink.classList.remove ("active-link");
    }

    for (tabcontent of tabcontents) {
        tabcontent.classList.remove ("active-tab");
    }

    event.currentTarget.classList.add ("active-link");
    document.getElementById (tabname).classList.add ("active-tab");
}


/*===========================Contact Form====================*/

	const scriptURL = 'https://script.google.com/macros/s/AKfycbz5N8A0ZntK_pxvYBpYClTaAw5dyXY2PKhL1C1tL0vvNyU0vFsnqxhikKHfYGL075kT/exec'
	const form = document.forms['Contact Form']

	form.addEventListener('submit', e => {
		e.preventDefault()
		fetch(scriptURL, { method: 'POST', body: new FormData(form) })
			.then(response => response.json())
			.then(response => console.log('Success!', response))
			.catch(error => console.error('Error!', error.message))
	})


    const form = document.querySelector('#contact-form');
    const scriptURL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop page reload

    // Collect data from form inputs
    const formData = {
        name: document.querySelector('#name').value,
        email: document.querySelector('#email').value,
        message: document.querySelector('#message').value
    };

    // Send the data to your Google Sheet
    fetch(scriptURL, {
        method: 'POST',
        mode: 'cors',
        body: JSON.stringify(formData),
        headers: { 'Content-Type': 'application/json' }
    })
    .then(response => response.json())
    .then(data => {
        if(data.result === 'success') {
            alert('Message sent successfully!');
            form.reset(); // Clear the form
        }
    })
    .catch(error => console.error('Error sending message:', error));
});

