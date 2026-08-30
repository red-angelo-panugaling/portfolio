/* =========================================================
   PORTFOLIO INTERACTIONS
   ========================================================= */


/* =========================
   MOUSE GLOW
   ========================= */

const cursorGlow = document.createElement("div");

cursorGlow.style.position = "fixed";
cursorGlow.style.width = "250px";
cursorGlow.style.height = "250px";
cursorGlow.style.borderRadius = "50%";
cursorGlow.style.pointerEvents = "none";
cursorGlow.style.zIndex = "-2";
cursorGlow.style.background =
    "radial-gradient(circle, rgba(59,130,246,0.08), transparent 70%)";
cursorGlow.style.transform = "translate(-50%, -50%)";

document.body.appendChild(cursorGlow);


document.addEventListener("mousemove", (event) => {

    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";

});


/* =========================
   CARD TILT
   ========================= */

const cards = document.querySelectorAll(".glass-card");

cards.forEach(card => {

    card.addEventListener("mousemove", (event) => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -2;
        const rotateY = ((x - centerX) / centerX) * 2;

        card.style.transform =
            `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

    });


    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});


/* =========================
   PAGE LOAD
   ========================= */

document.addEventListener("DOMContentLoaded", () => {

    document.body.classList.add("loaded");

});