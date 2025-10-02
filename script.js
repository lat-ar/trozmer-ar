document.addEventListener("DOMContentLoaded", function () {
  const startBtn = document.getElementById("start-experience");
  const emailFormContainer = document.getElementById("email-form-container");
  const emailForm = document.getElementById("email-form");
  const emailFormBackdrop = document.getElementById("email-form-backdrop");

  if (startBtn) {
    startBtn.addEventListener("click", function () {
      emailFormContainer.classList.remove("hidden");
    });
  }

  if (emailFormBackdrop) {
    emailFormBackdrop.addEventListener("click", function () {
      emailFormContainer.classList.add("hidden");
    });
  }

  if (emailForm) {
    emailForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const formData = new FormData(emailForm);
      const formProps = Object.fromEntries(formData);

      emailForm.innerHTML = `
        <div class="particle-loader"></div>
        <p>Creando la magia...</p>
      `;
      
      startSpiralAnimation();

      fetch("https://formspree.io/f/YOUR_FORM_ID", { 
        method: "POST",
        body: JSON.stringify(formProps),
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        }
      }).then(response => {
        if (response.ok) {
          console.log("¡Formulario enviado con éxito!");
        } else {
          response.json().then(data => {
            console.error("Error de Formspree:", data.errors ? JSON.stringify(data.errors) : 'Error desconocido');
          });
        }
      }).catch(error => {
        console.error("Error de red al enviar el formulario:", error);
      });

      setTimeout(() => {
        window.location.href = "https://lens.snap.com/experience/c6c9e24c-5828-437a-b9a8-8ca6fe518550";
      }, 1700); // Aumentado a 2.5 segundos para apreciar la animación
    });
  }

  // Enhanced spatial interaction effects
  const landingOverlay = document.getElementById("landing-overlay");
  const landingImage = document.querySelector(".landing-image");
  const landingTitle = document.querySelector(".landing-title");
  const landingCta = document.querySelector(".landing-cta");

  // Mouse parallax effect for spatial depth
  if (landingOverlay) {
    landingOverlay.addEventListener("mousemove", function(e) {
      const rect = landingOverlay.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const deltaX = (x - centerX) / centerX;
      const deltaY = (y - centerY) / centerY;
      
      if (landingImage) {
        landingImage.style.transform = `translateZ(50px) translate(${deltaX * 10}px, ${deltaY * 5}px) rotateY(${deltaX * 2}deg)`;
      }
      
      if (landingTitle) {
        landingTitle.style.transform = `translateZ(80px) translate(${deltaX * -5}px, ${deltaY * -3}px)`;
      }
      
      if (landingCta) {
        landingCta.style.transform = `translateZ(100px) translate(${deltaX * -8}px, ${deltaY * -4}px)`;
      }
    });

    landingOverlay.addEventListener("mouseleave", function() {
      if (landingImage) landingImage.style.transform = "";
      if (landingTitle) landingTitle.style.transform = "";
      if (landingCta) landingCta.style.transform = "";
    });
  }

  // Enhanced button interaction with spatial feedback
  if (landingCta) {
    landingCta.addEventListener("mouseenter", function() {
      const ripple = document.createElement("div");
      ripple.style.cssText = `
        position: absolute; border-radius: 50%; background: rgba(255, 255, 255, 0.3);
        transform: scale(0); animation: ripple 0.6s linear; pointer-events: none;
        top: 50%; left: 50%; width: 20px; height: 20px; margin-left: -10px; margin-top: -10px;
      `;
      const style = document.createElement("style");
      style.textContent = `@keyframes ripple { to { transform: scale(4); opacity: 0; } }`;
      document.head.appendChild(style);
      this.appendChild(ripple);
      setTimeout(() => { ripple.remove(); style.remove(); }, 600);
    });
  }

  // Subtle page load animation
  const elements = document.querySelectorAll('.landing-title, .landing-hashtag, .landing-image, .landing-cta');
  elements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = `translateY(30px) translateZ(${100 - index * 20}px)`;
    setTimeout(() => {
      element.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      element.style.opacity = '1';
      element.style.transform = '';
    }, index * 200 + 300);
  });

  createParticles();
});

function startSpiralAnimation() {
  const container = document.querySelector(".particle-loader");
  if (!container) return;

  const particleCount = 15;
  const particles = [];
  let angle = 0;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "loader-particle";
    container.appendChild(particle);
    particles.push(particle);
  }

  let animationFrameId;
  function animate() {
    angle += 0.05;
    particles.forEach((p, i) => {
      const radius = 2 * i;
      const currentAngle = angle + (i * 0.5);
      const x = 45 + Math.cos(currentAngle) * radius;
      const y = 45 + Math.sin(currentAngle) * radius;
      const scale = 0.5 + (Math.sin(currentAngle) + 1) / 2;
      const opacity = (Math.sin(angle + i * 0.2) + 1) / 2;

      p.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
      p.style.opacity = opacity;
    });
    animationFrameId = requestAnimationFrame(animate);
  }

  animate();
}

// Particle System Functions
function createParticles() {
  const particlesContainer = document.getElementById('particles-container');
  if (!particlesContainer) return;

  const particleColors = ['#FF8C00', '#FF9500', '#FFA500', '#FF7F00', '#FF8C00', '#FF9500'];
  const particleSizes = [8, 10, 7, 9, 11, 8];

  for (let i = 0; i < 6; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
      width: ${particleSizes[i]}px; height: ${particleSizes[i]}px;
      background: radial-gradient(circle, ${particleColors[i]} 0%, ${darkenColor(particleColors[i], 15)} 100%);
      box-shadow: 0 0 ${20 + i * 4}px ${particleColors[i]}FF, 0 0 ${30 + i * 6}px ${particleColors[i]}AA;
      position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
      border-radius: 50%; pointer-events: none; will-change: transform, opacity;
      opacity: 0.9; z-index: 30; display: block; visibility: visible;
    `;
    particlesContainer.appendChild(particle);
  }

  setTimeout(() => { startOrbitalAnimation(); addParticleInteraction(); }, 1000);
}

function darkenColor(color, percent) {
  const num = parseInt(color.replace("#", ""), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) - amt;
  const G = (num >> 8 & 0x00FF) - amt;
  const B = (num & 0x0000FF) - amt;
  return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 + (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 + (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
}

function startOrbitalAnimation() {
  const particles = document.querySelectorAll('.particle');
  if (!particles.length) return;

  const orbitalParams = [
    { radius: 180, speed: 0.02, angle: 0, zOffset: 30 },
    { radius: 220, speed: 0.015, angle: 60, zOffset: 20 },
    { radius: 150, speed: 0.025, angle: 120, zOffset: 40 },
    { radius: 200, speed: 0.018, angle: 180, zOffset: 25 },
    { radius: 250, speed: 0.012, angle: 240, zOffset: 15 },
    { radius: 160, speed: 0.022, angle: 300, zOffset: 35 }
  ];

  function animate() {
    particles.forEach((particle, index) => {
      const params = orbitalParams[index];
      params.angle += params.speed;
      let x = Math.cos(params.angle) * params.radius;
      let y = Math.sin(params.angle) * params.radius;
      if (window.particleIsHovering && window.particleIsHovering()) {
        const mouseInfluence = window.particleMouseInfluence || { x: 0, y: 0 };
        x += mouseInfluence.x * 20;
        y += mouseInfluence.y * 20;
      }
      const timeSinceStart = Date.now() - startTime;
      const opacity = timeSinceStart > 2000 ? 0.95 : Math.min(0.95, timeSinceStart / 2000);
      particle.style.transform = `translate(${x}px, ${y}px) translateZ(${params.zOffset}px)`;
      particle.style.opacity = opacity;
      const glowIntensity = 0.8 + Math.sin(params.angle * 2) * 0.2;
      particle.style.boxShadow = `0 0 ${25 + glowIntensity * 10}px rgba(255, 140, 0, ${0.9 + glowIntensity * 0.1})`;
      particle.style.display = 'block';
      particle.style.visibility = 'visible';
      const scale = 1 + Math.sin(params.angle * 1.5) * 0.1;
      particle.style.transform += ` scale(${scale})`;
    });
    requestAnimationFrame(animate);
  }

  const startTime = Date.now();
  animate();
}

function addParticleInteraction() {
  const landingVisual = document.querySelector('.landing-visual');
  if (!landingVisual) return;

  let mouseInfluence = { x: 0, y: 0 };
  window.particleMouseInfluence = mouseInfluence;
  window.particleIsHovering = () => false;

  landingVisual.addEventListener('mouseenter', () => { window.particleIsHovering = () => true; });
  landingVisual.addEventListener('mouseleave', () => { 
    window.particleIsHovering = () => false;
    mouseInfluence = { x: 0, y: 0 };
  });

  landingVisual.addEventListener('mousemove', (e) => {
    const rect = landingVisual.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;
    const targetInfluence = { x: mouseX / 100, y: mouseY / 100 };
    mouseInfluence.x += (targetInfluence.x - mouseInfluence.x) * 0.1;
    mouseInfluence.y += (targetInfluence.y - mouseInfluence.y) * 0.1;
  });
}