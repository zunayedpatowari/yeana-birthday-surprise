import confetti from 'canvas-confetti';

// All-Pink cohesive palette with subtle champagne cream
const PINK_AESTHETIC_COLORS = ['#FDA4AF', '#FB7185', '#F472B6', '#FBCFE8', '#FFF1F2', '#FCE7F3', '#FDE68A'];

export function triggerBirthdayConfetti(originY = 0.55) {
  // Center gentle petal & confetti burst
  confetti({
    particleCount: 50,
    spread: 55,
    origin: { y: originY, x: 0.5 },
    colors: PINK_AESTHETIC_COLORS,
    ticks: 200,
    gravity: 0.75,
    scalar: 1.05,
    shapes: ['circle'],
  });

  // Soft floral mist from sides
  setTimeout(() => {
    confetti({
      particleCount: 30,
      angle: 60,
      spread: 45,
      origin: { x: 0.2, y: originY + 0.05 },
      colors: PINK_AESTHETIC_COLORS,
      ticks: 180,
      gravity: 0.8,
    });
    confetti({
      particleCount: 30,
      angle: 120,
      spread: 45,
      origin: { x: 0.8, y: originY + 0.05 },
      colors: PINK_AESTHETIC_COLORS,
      ticks: 180,
      gravity: 0.8,
    });
  }, 140);
}
