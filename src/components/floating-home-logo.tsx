import { useEffect, useState } from "react";
import { LogoMark } from "@/components/logo-mark";

/**
 * Keeps the logo clickable on every page. Once the visitor scrolls past the
 * opening screen, a small logo stays pinned in the corner so clicking it
 * returns them to the home screen from anywhere on the site.
 */
export function FloatingHomeLogo() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => setShow(window.scrollY > 100);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!show) return null;

  return (
    <div className="pointer-events-none fixed left-3 top-3 z-40">
      <div className="pointer-events-auto">
        <LogoMark size="md" />
      </div>
    </div>
  );
}
