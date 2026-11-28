import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export default function AnimatedCounter({ target, prefix = "", suffix = "", display }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || display) return;
    let start = 0;
    const increment = target / 55;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 20);
    return () => clearInterval(timer);
  }, [inView, target, display]);

  if (display) return <span ref={ref}>{display}</span>;
  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}
