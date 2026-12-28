import { useEffect, useRef, useState } from "react";

type CountUpProps = {
    end: number
};

function CountUp({ end }: CountUpProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let timer: number;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return; // 화면에 보일 때만
      observer.disconnect();             // 한 번만 실행
      let current = 0;
      timer = window.setInterval(() => {
        current += 1;
        setCount(current);
        if (current >= end) clearInterval(timer);
      }, 1000 / end);
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [end]);

  return <strong ref={ref}>{count}</strong>;
}

export default CountUp;