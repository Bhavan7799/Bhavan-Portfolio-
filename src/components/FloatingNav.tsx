import { motion, useScroll, useTransform } from "motion/react";
import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function FloatingNav() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setVisible(latest > 200);
    });
  }, [scrollY]);

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: visible ? 0 : -50, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.3 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
    >
      <div className="bg-black/80 backdrop-blur-md rounded-full px-6 py-2.5 border border-white/10 flex items-center gap-6 pointer-events-auto">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="text-[11px] uppercase tracking-widest text-primary/70 hover:text-primary transition-colors duration-200"
          >
            {item.label}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
