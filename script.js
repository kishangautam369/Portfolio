let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

let sections = document.querySelectorAll("section");
let navlinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navlinks.forEach((links) => {
        links.classList.remove("active");
      });

      const activeLink = document.querySelector(`header nav a[href*="${id}"]`);
      if (activeLink) {
        activeLink.classList.add("active");
      }
    }
  });
};

navlinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");

    if (targetId && targetId.startsWith("#")) {
      e.preventDefault();
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    }

    if (window.innerWidth <= 895) {
      menuIcon.classList.remove("bx-x");
      navbar.classList.remove("active");
    }
  });
});

menuIcon.onclick = () => {
  menuIcon.classList.toggle("bx-x");
  navbar.classList.toggle("active");
};

const revealElements = document.querySelectorAll(
  "section, .service-box, .projects-box, .skills-box, .contact form, .footer"
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.15
  }
);

revealElements.forEach((element) => {
  observer.observe(element);
});

const words = [
  "Web Developer",
  "Web Designer",
  "Graphic Designer",
  "Frontend Developer",
  "Blogger"
];

document.addEventListener("DOMContentLoaded", () => {
  const textAnimations = document.querySelectorAll(".text-animation");

  textAnimations.forEach((animation) => {
    const textElement = animation.querySelector("span");
    if (!textElement) return;

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const currentWord = words[wordIndex];

      if (!isDeleting && charIndex < currentWord.length) {
        charIndex++;
        textElement.textContent = currentWord.slice(0, charIndex);
        setTimeout(typeEffect, 90); 
        return;
      }

      if (!isDeleting && charIndex === currentWord.length) {
        setTimeout(() => {
          isDeleting = true;
          typeEffect();
        }, 1000);
        return;
      }

      if (isDeleting && charIndex > 0) {
        charIndex--;
        textElement.textContent = currentWord.slice(0, charIndex);
        setTimeout(typeEffect, 50);
        return;
      }

      if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeEffect, 300);
      }
    }

    typeEffect();
  });
});