import React, { useEffect, useState } from "react";

export const Carousel = () => {
  const slides = [
    "/images/carousel1.png",
    "/images/carousel2.png",
    "/images/carousel3.png",
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto container mt-10">
      <div className="relative w-full h-[350px] md:h-[500px] overflow-hidden rounded-2xl shadow-xl bg-black">
        <div
          className="flex w-full h-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((img, index) => (
            <div key={index} className="w-full h-full flex-shrink-0">
              <img
                src={img}
                alt={`Carousel ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        <button
          onClick={prevSlide}
          className="cursor-pointer absolute left-4 top-1/2 -translate-y-1/2 size-11 md:size-12 rounded-full bg-white/80 hover:bg-white text-black flex items-center justify-center shadow-lg"
        >
          ❮
        </button>

        <button
          onClick={nextSlide}
          className="cursor-pointer absolute right-4 top-1/2 -translate-y-1/2 size-11 md:size-12 rounded-full bg-white/80 hover:bg-white text-black flex items-center justify-center shadow-lg"
        >
          ❯
        </button>

        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`size-3 rounded-full transition-all ${
                current === index ? "bg-white w-8" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
export default Carousel;