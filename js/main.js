const burger = document.querySelector(".burger");
const nav = document.querySelector(".header__nav");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  nav.classList.toggle("active");
});
const counters = document.querySelectorAll(".social__title-name");
let triggered = false;

function startCounter() {
    if (triggered) return;
    triggered = true;

    counters.forEach(counter => {
        let target = +counter.getAttribute("data-target");
        let count = 0;
        let speed = target / 120;

        let update = setInterval(() => {
            count += speed;
            if (count >= target) {
                counter.innerText = target;
                clearInterval(update);
            } else {
                counter.innerText = Math.floor(count);
            }
        }, 15);
    });
}

window.addEventListener("scroll", () => {
    const section = document.querySelector(".social").offsetTop - window.innerHeight + 50;
    if (window.scrollY > section) startCounter();
});
