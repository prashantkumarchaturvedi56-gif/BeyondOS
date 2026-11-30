
import { useEffect, useRef } from "react";

export default function MatrixRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const characters =
      "01ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコ";

    const fontSize = 16;
    let drops = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const columns = Math.ceil(canvas.width / fontSize);

      drops = Array.from(
        { length: columns },
        () => Math.random() * -50
      );
    }

    resize();

    function draw() {
      ctx.fillStyle = "rgba(8, 5, 15, 0.09)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#a855f7";
      ctx.font = `${fontSize}px monospace`;

      drops.forEach((drop, i) => {
        const character = characters.charAt(
          Math.floor(Math.random() * characters.length)
        );

        ctx.fillText(
          character,
          i * fontSize,
          drop * fontSize
        );

        if (
          drop * fontSize > canvas.height &&
          Math.random() > 0.975
        ) {
          drops[i] = 0;
        }

        drops[i]++;
      });
    }

    const interval = setInterval(draw, 45);

    window.addEventListener("resize", resize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="matrix-rain"
      aria-hidden="true"
    />
  );
}
