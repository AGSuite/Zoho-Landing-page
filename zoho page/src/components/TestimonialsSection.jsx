import { useState, useEffect } from "react";
import bgImage from "../assets/bgpink.webp";
import Agrilogo from "../assets/Agrilogo.webp";
import MintLogo from "../assets/mintlogo.webp";
import AllwaveLogo from "../assets/allwave.webp";
import SimplyBizLogo from "../assets/SimplyBiz-logo.webp";
import RatioLogo from "../assets/Ratiologo.webp";

const testimonials = [
  {
    id: 1,
    name: "(Business Analyst)",
    text: "I had the privilege of collaborating with AGSuite Technologies for the Zoho One implementation, and I am sincerely grateful for the exceptional support extended by their team...",
    role: "AgriApp Technologies Pvt Ltd",
    img: Agrilogo,
  },
  {
    id: 2,
    name: "(Managing Partner - Wealth)",
    text: "Great service and customizations as needed by the team for Zoho designing and implementation.",
    role: "iCan K-Mint Wealth",
    img: MintLogo,
  },
  {
    id: 3,
    name: "(Vice President Business Development)",
    text: "Zoho has enhanced the way of mapping progress, monitoring the company's growth, and simplifying our operations...",
    role: "Allwave-AV Systems",
    img: AllwaveLogo,
  },
  {
    id: 4,
    name: "(Managing Partner)",
    text: "Excellent Support from the Team",
    role: "SimplyBiz Private Limited",
    img: SimplyBizLogo,
  },
  {
    id: 5,
    name: "(Managing Partner)",
    text: "AGSuite Team is very helpful and knowledgeable.",
    role: "Ratio Management Private Limited",
    img: RatioLogo,
  },
];

const TestimonialsCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Changed to 5s for better readability
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section
      className="py-16 bg-cover bg-center text-center relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h2 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-red-950 to-red-400">
        What Our Clients Say
      </h2>

      <div className="relative max-w-4xl mx-auto overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="w-full flex-shrink-0 px-6 py-10 bg-gradient-to-r from-pink-100 to-red-100 rounded-3xl shadow-xl flex flex-col items-center justify-center space-y-4"
            >
              <img
                src={testimonial.img}
                alt={testimonial.role}
                className="w-20 h-20 rounded-full border-2 border-pink-400 shadow-md"
              />
              <p className="text-lg italic text-gray-800 max-w-xl">{testimonial.text}</p>
              <h3 className="text-xl font-semibold text-pink-700">{testimonial.name}</h3>
              <p className="text-gray-600">{testimonial.role}</p>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-pink-500 text-white p-2 md:p-3 rounded-full shadow-lg hover:bg-pink-600 transition"
          aria-label="Previous testimonial"
        >
          &#8592;
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-pink-500 text-white p-2 md:p-3 rounded-full shadow-lg hover:bg-pink-600 transition"
          aria-label="Next testimonial"
        >
          &#8594;
        </button>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
