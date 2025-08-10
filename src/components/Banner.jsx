// src/components/Banner.jsx
import { useEffect, useState } from "react";

const slides = [
  {
    img: "https://i.ibb.co/1fXm31ck/pexels-runffwpu-2461977.jpg",
    title: "Run with Purpose",
    desc: "Join community events across the country",
  },
  {
    img: "https://i.ibb.co/PsGQg1qd/pexels-stephen-leonardi-587681991-29840318.jpg",
    title: "Challenge Yourself",
    desc: "Different distances for every skill level",
  },
  {
    img: "https://i.ibb.co/Psk9QcVF/2151847308.jpg",
    title: "Track Your Journey",
    desc: "Manage events and track progress",
  },
];

const Banner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full rounded-lg shadow-md my-10 mt-12 overflow-hidden h-[250px] sm:h-[700px]">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img
            src={slide.img}
            alt={slide.title}
            className="w-full h-full object-cover"
          />

          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>

          {/* Text content */}
          <div className="absolute inset-0 flex flex-col justify-end sm:justify-center items-start sm:items-center text-white px-5 sm:px-10 pb-8 sm:pb-0 text-left sm:text-center">
            <h2 className="text-2xl sm:text-5xl font-bold mb-2">{slide.title}</h2>
            <p className="text-sm sm:text-lg max-w-2xl">{slide.desc}</p>
          </div>
        </div>
      ))}

      {/* Controls */}
      <div className="absolute flex justify-between items-center w-full top-1/2 transform -translate-y-1/2 px-4 z-20">
        <button
          onClick={() =>
            setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
          }
          className="btn btn-circle btn-primary btn-soft"
        >
          ❮
        </button>
        <button
          onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
          className="btn btn-circle btn-primary btn-soft"
        >
          ❯
        </button>
      </div>
    </div>
  );
};

export default Banner;
