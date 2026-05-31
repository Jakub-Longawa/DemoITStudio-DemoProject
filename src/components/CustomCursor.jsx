import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const move = (event) => setPosition({ x: event.clientX, y: event.clientY });
    const over = (event) => {
      setActive(Boolean(event.target.closest('a, button, .card, [role="button"], input, textarea')));
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return <div className={`custom-cursor ${active ? "cursor-active" : ""}`} style={{ left: position.x, top: position.y }} />;
}
