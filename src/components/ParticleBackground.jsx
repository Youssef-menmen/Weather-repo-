import { useEffect, useRef } from "react";

// Génère un fond animé avec des particules flottantes selon le thème météo
function ParticleBackground({ themeKey }) {
  const canvasRef = useRef(null);
  const animRef   = useRef(null);
  const particles = useRef([]);

  // Couleurs et formes selon la météo
  const themeConfig = {
    sunny:   { colors: ["#ffd200", "#f7971e", "#fff7aa"], shape: "circle",   count: 40 },
    cloudy:  { colors: ["#aaa", "#ccc", "#888"],          shape: "cloud",    count: 25 },
    rainy:   { colors: ["#4fc3f7", "#81d4fa", "#b3e5fc"], shape: "line",     count: 60 },
    stormy:  { colors: ["#7986cb", "#5c6bc0", "#fff"],    shape: "line",     count: 80 },
    snowy:   { colors: ["#fff", "#e3f2fd", "#bbdefb"],    shape: "circle",   count: 50 },
    foggy:   { colors: ["#ccc", "#ddd", "#eee"],          shape: "circle",   count: 20 },
    default: { colors: ["#4fc3f7", "#81d4fa", "#fff"],    shape: "circle",   count: 35 },
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const config = themeConfig[themeKey] || themeConfig.default;

    // Adapte la taille du canvas à la fenêtre
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Crée les particules
    particles.current = Array.from({ length: config.count }, () => ({
      x:      Math.random() * canvas.width,
      y:      Math.random() * canvas.height,
      size:   Math.random() * 4 + 1,
      speedX: (Math.random() - 0.5) * (themeKey === "stormy" ? 3 : 0.8),
      speedY: themeKey === "rainy" || themeKey === "stormy"
                ? Math.random() * 4 + 2           // Pluie : chute rapide
                : (Math.random() - 0.5) * 0.5,    // Autres : flottement
      opacity: Math.random() * 0.6 + 0.2,
      color: config.colors[Math.floor(Math.random() * config.colors.length)],
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.current.forEach((p) => {
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle   = p.color;
        ctx.strokeStyle = p.color;

        if (config.shape === "line") {
          // Gouttes de pluie
          ctx.beginPath();
          ctx.lineWidth = p.size * 0.5;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.speedX * 2, p.y + 12);
          ctx.stroke();
        } else {
          // Particules rondes (flocons, poussière, etc.)
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        // Déplace la particule
        p.x += p.speedX;
        p.y += p.speedY;

        // Recycle la particule quand elle sort de l'écran
        if (p.y > canvas.height + 20) p.y = -20;
        if (p.y < -20)               p.y = canvas.height + 20;
        if (p.x > canvas.width + 20) p.x = -20;
        if (p.x < -20)               p.x = canvas.width + 20;
      });

      ctx.globalAlpha = 1;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [themeKey]);

  return <canvas ref={canvasRef} className="particle-canvas" />;
}

export default ParticleBackground;
