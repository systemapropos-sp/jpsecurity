import { useRef } from 'react';
import { useInView } from 'framer-motion';

export function useScrollAnimation(threshold = 0.15) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: threshold });

  return { ref, isInView };
}

export function useStaggerAnimation(_itemCount: number, baseDelay = 0.1) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  const getDelay = (index: number) => {
    return isInView ? baseDelay * index : 0;
  };

  return { ref, isInView, getDelay };
}
