"use client";

import { useEffect, useRef, useState } from "react";
import { company } from "@/data/company";

// The Google map is heavy, so it is only requested when the visitor scrolls close to it.
export function OfficeMap() {
  const box = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!box.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShow(true);
        observer.disconnect();
      }
    }, { rootMargin: "600px" });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className="h-80 overflow-hidden rounded-tile bg-navy/10 md:h-96">
      {show && (
        <iframe
          title="Map showing the Drake Passage office in Lahore"
          src={`https://www.google.com/maps?q=${company.mapPoint}&z=17&hl=en&output=embed`}
          className="h-full w-full border-0"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      )}
    </div>
  );
}
