import { useEffect, useRef } from "react";
import "./Cursor.css";
import gsap from "gsap";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let hover = false;
    const cursor = cursorRef.current!;
    const trailLayer = trailRef.current!;
    const mousePos = { x: 0, y: 0 };
    const cursorPos = { x: 0, y: 0 };
    const lastSpark = { x: 0, y: 0 };

    // Only leave a trail on devices that actually have a moving pointer.
    const canTrail = () =>
      typeof window !== "undefined" && window.innerWidth >= 600;

    // Drop a single shiny star that fades out on its own.
    const spawnSparkle = (x: number, y: number) => {
      if (!trailLayer) return;
      const dot = document.createElement("span");
      dot.className = "cursor-trail-dot";
      const size = 5 + Math.random() * 9;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${x + (Math.random() - 0.5) * 16}px`;
      dot.style.top = `${y + (Math.random() - 0.5) * 16}px`;
      dot.style.animationDuration = `${0.7 + Math.random() * 0.5}s`;
      trailLayer.appendChild(dot);
      dot.addEventListener("animationend", () => dot.remove());
    };

    const onMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
    };
    document.addEventListener("mousemove", onMove);

    let rafId = requestAnimationFrame(function loop() {
      if (!hover) {
        const delay = 6;
        cursorPos.x += (mousePos.x - cursorPos.x) / delay;
        cursorPos.y += (mousePos.y - cursorPos.y) / delay;
        gsap.to(cursor, { x: cursorPos.x, y: cursorPos.y, duration: 0.1 });

        // Leave shines behind, spaced by how far the star has travelled.
        if (canTrail()) {
          const dx = cursorPos.x - lastSpark.x;
          const dy = cursorPos.y - lastSpark.y;
          if (Math.hypot(dx, dy) > 7) {
            spawnSparkle(cursorPos.x, cursorPos.y);
            lastSpark.x = cursorPos.x;
            lastSpark.y = cursorPos.y;
          }
        }
      }
      rafId = requestAnimationFrame(loop);
    });

    const cleanups: Array<() => void> = [];
    document.querySelectorAll("[data-cursor]").forEach((item) => {
      const element = item as HTMLElement;
      const onOver = (e: MouseEvent) => {
        const target = e.currentTarget as HTMLElement;
        const rect = target.getBoundingClientRect();

        if (element.dataset.cursor === "icons") {
          cursor.classList.add("cursor-icons");
          gsap.to(cursor, { x: rect.left, y: rect.top, duration: 0.1 });
          cursor.style.setProperty("--cursorH", `${rect.height}px`);
          hover = true;
        }
        if (element.dataset.cursor === "disable") {
          cursor.classList.add("cursor-disable");
        }
      };
      const onOut = () => {
        cursor.classList.remove("cursor-disable", "cursor-icons");
        hover = false;
      };
      element.addEventListener("mouseover", onOver);
      element.addEventListener("mouseout", onOut);
      cleanups.push(() => {
        element.removeEventListener("mouseover", onOver);
        element.removeEventListener("mouseout", onOut);
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMove);
      cleanups.forEach((fn) => fn());
      if (trailLayer) trailLayer.innerHTML = "";
    };
  }, []);

  return (
    <>
      <div className="cursor-trail-layer" ref={trailRef}></div>
      <div className="cursor-main" ref={cursorRef}></div>
    </>
  );
};

export default Cursor;