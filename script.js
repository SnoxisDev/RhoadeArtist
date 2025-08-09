// script.js
document.addEventListener("DOMContentLoaded", function () {
  // Background effect
  document.addEventListener("mousemove", (e) => {
    const background = document.getElementById("background-effect");
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    const newX = 50 + (x - 0.5) * 30;
    const newY = 50 + (y - 0.5) * 30;

    background.style.background = `radial-gradient(circle at ${newX}% ${newY}%, rgba(255, 77, 77, 0.15) 0%, rgba(0, 0, 0, 0) 70%)`;
  });

  // Initialize particles.js
  particlesJS("particles-js", {
    particles: {
      number: {
        value: 80,
        density: {
          enable: true,
          value_area: 800,
        },
      },
      color: {
        value: "#ffffff",
      },
      shape: {
        type: "circle",
        stroke: {
          width: 0,
          color: "#000000",
        },
      },
      opacity: {
        value: 0.3,
        random: true,
        anim: {
          enable: true,
          speed: 1,
          opacity_min: 0.1,
          sync: false,
        },
      },
      size: {
        value: 3,
        random: true,
      },
      line_linked: {
        enable: true,
        distance: 150,
        color: "#ffffff",
        opacity: 0.2,
        width: 1,
      },
      move: {
        enable: true,
        speed: 1,
        direction: "none",
        random: true,
        straight: false,
        out_mode: "out",
        bounce: false,
      },
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: {
          enable: true,
          mode: "grab",
        },
        onclick: {
          enable: true,
          mode: "push",
        },
        resize: true,
      },
      modes: {
        grab: {
          distance: 140,
          line_linked: {
            opacity: 0.5,
          },
        },
        push: {
          particles_nb: 4,
        },
      },
    },
    retina_detect: true,
  });
});
