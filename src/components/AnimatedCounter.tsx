import React, { useRef, useEffect } from 'react';
import { motion, useInView, useSpring, useTransform } from 'motion/react';

interface AnimatedCounterProps {
  value: string;
  prefix?: string;
  suffix?: string;
}

export default function AnimatedCounter({ value, prefix = "", suffix = "" }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  const match = value.match(/[\d.]+/);
  const numericValue = match ? parseFloat(match[0]) : 0;
  const isDecimal = numericValue % 1 !== 0;
  const extraSuffix = match ? value.replace(match[0], '') : value;

  const springValue = useSpring(0, {
    bounce: 0,
    duration: 2000,
  });

  useEffect(() => {
    if (isInView) {
      springValue.set(numericValue);
    }
  }, [isInView, numericValue, springValue]);

  const display = useTransform(springValue, (current) => {
    if (numericValue === 0) return value;
    if (isDecimal) {
      // Keep same number of decimal places as input
      const decimalPlaces = match![0].split('.')[1]?.length || 0;
      return current.toFixed(decimalPlaces);
    }
    return Math.floor(current).toString();
  });

  return (
    <span ref={ref}>
      {prefix && <span className="text-slate-500 text-2xl md:text-3xl mr-1">{prefix}</span>}
      <motion.span>{display}</motion.span>
      {(suffix || extraSuffix) && <span className="text-slate-500 text-2xl md:text-3xl ml-1">{extraSuffix}{suffix}</span>}
    </span>
  );
}
