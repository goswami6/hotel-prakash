import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = ["/img.png", "/img2.png", "/img3.png", "/img4.png"];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Auto slide logic
  useEffect(() => {
    const interval = setInterval(() => nextSlide(), 5000);
    return () => clearInterval(interval);
  }, [current]);

  const nextSlide = () => setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  // Swipe logic
  const handleTouchStart = (e) => (touchStartX.current = e.touches[0].clientX);
  const handleTouchMove = (e) => (touchEndX.current = e.touches[0].clientX);
  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) diff > 0 ? nextSlide() : prevSlide();
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  useEffect(() => {
    const promises = images.map(src => new Promise((res) => {
      const img = new Image(); img.src = src; img.onload = res; img.onerror = res;
    }));
    Promise.all(promises).finally(() => setIsLoading(false));
  }, []);

  return (
    <section 
      className="relative w-full sm:h-[0vh] md:h-[70vh] lg:h-[85vh] overflow-hidde mb-10"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {isLoading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* 1. BACKGROUND LAYER: Blurred to fill empty space so the main image isn't cut */}
         

          {/* 2. MAIN IMAGE LAYER: object-contain ensures the image is NEVER cut */}
          <div className="relative h-auto w-full flex items-center justify-center">
            <img
              src={img}
              alt={`Slide ${index + 1}`}
              className="h-auto object-contain relative z-20"
              loading={index === 0 ? "eager" : "lazy"}
            />
          </div>

          
        </div>
      ))}

      {/* Navigation UI */}
      <button onClick={prevSlide} className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 items-center justify-center bg-black/20 backdrop-blur-md rounded-full text-white">
        <ChevronLeft size={24} />
      </button>

      <button onClick={nextSlide} className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 items-center justify-center bg-black/20 backdrop-blur-md rounded-full text-white">
        <ChevronRight size={24} />
      </button>

     

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1 rounded-full transition-all duration-300 ${
              current === index ? "w-6 bg-orange-500" : "w-2 bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}