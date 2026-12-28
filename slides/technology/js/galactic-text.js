/**
 * Galactic Text Animation
 * Creates animated galactic fill effect for text
 */

function initGalacticAnimation() {
  const textElement = document.querySelector('.galactic-text');
  if (!textElement) return;

  // Create SVG background with galactic elements
  createGalacticSVG();
}

function createGalacticSVG() {
  const container = document.querySelector('.galactic-container');
  if (!container) return;

  // Check if SVG already exists
  if (container.querySelector('.nf-svg')) return;

  // Create SVG element
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'nf-svg');
  svg.setAttribute('viewBox', '0 0 1200 800');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');

  // Add background
  const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  bg.setAttribute('width', '100%');
  bg.setAttribute('height', '100%');
  bg.setAttribute('fill', 'white');
  svg.appendChild(bg);

  // Add concentric circles for galactic effect
  const centerX = 600;
  const centerY = 400;
  const circles = [150, 250, 350, 450];

  circles.forEach((radius, index) => {
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', centerX);
    circle.setAttribute('cy', centerY);
    circle.setAttribute('r', radius);
    circle.setAttribute('class', 'galactic-svg-circle');
    circle.setAttribute('opacity', 0.1 - index * 0.02);
    svg.appendChild(circle);
  });

  // Add random stars with twinkling effect
  for (let i = 0; i < 30; i++) {
    const star = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    const x = Math.random() * 1200;
    const y = Math.random() * 800;
    const size = Math.random() * 2 + 1;

    star.setAttribute('cx', x);
    star.setAttribute('cy', y);
    star.setAttribute('r', size);
    star.setAttribute('class', 'galactic-star galactic-star-animated');
    star.setAttribute('style', `animation-delay: ${Math.random() * 3}s`);
    svg.appendChild(star);
  }

  // Add spiral arms for galaxy effect
  const spiralPath = createSpiralPath(centerX, centerY, 400, 5);
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', spiralPath);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', '#000');
  path.setAttribute('stroke-width', '0.5');
  path.setAttribute('opacity', '0.08');
  svg.appendChild(path);

  // Insert SVG at the beginning of the container
  container.insertBefore(svg, container.firstChild);
}

function createSpiralPath(centerX, centerY, maxRadius, turns) {
  let path = `M ${centerX} ${centerY}`;
  const steps = 300;
  const anglePerStep = (Math.PI * 2 * turns) / steps;

  for (let i = 0; i < steps; i++) {
    const angle = anglePerStep * i;
    const radius = (maxRadius * i) / steps;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    path += ` L ${x} ${y}`;
  }

  return path;
}

// Initialize animation when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initGalacticAnimation);
} else {
  initGalacticAnimation();
}

// Re-initialize if slide changes (for reveal.js compatibility)
if (typeof Reveal !== 'undefined') {
  Reveal.on('slidechanged', function(event) {
    if (event.currentSlide.querySelector('.galactic-text')) {
      initGalacticAnimation();
    }
  });
}

