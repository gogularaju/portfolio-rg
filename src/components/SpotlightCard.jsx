import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function SpotlightCard({ children, className = "", spotlightColor = "rgba(56, 189, 248, 0.18)", delay = 0 }) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`spotlight-card ${className}`}
    >
      <div
        className="spotlight-glow"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(520px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 65%)`
        }}
      />
      <div className="spotlight-inner">{children}</div>
    </motion.div>
  );
}
