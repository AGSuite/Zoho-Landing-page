// import { useState, useEffect } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Logo Imports


// import tech1 from "../assets/affle tech.webp";
// import tech2 from "../assets/tyfone tech.webp";
// import tech3 from "../assets/airling tech.webp";
// // import tech4 from "../assets/highradius tech.webp";
// import tech5 from "../assets/video verse tech.webp";
// import tech6 from "../assets/quickheal tech.webp"
// // import tech7 from "../assets/parallel tech.webp"

// // import service1 from "../assets/Sequence service (2).webp";
// // import service2 from "../assets/Askbio service.webp"
// import service3 from "../assets/control service.webp"
// import service4 from "../assets/uniAcco service.webp"
// // import service5 from "../assets/simplybiz service.webp"
// import service6 from "../assets/dlz service.webp"
// // import service7 from "../assets/foodchain service.webp"
// import service8 from "../assets/indovance service.webp"
// import service9 from "../assets/pace services.webp"

// import media1 from "../assets/finn media.webp"
// import media2 from "../assets/logic media.webp"
// // import media3 from "../assets/okeefe media.webp"
// import media4 from "../assets/escalent media.webp"
// import media5 from "../assets/entravision media.webp"

// // import manu1 from "../assets/bull manu.webp"
// import manu2 from "../assets/traxon manu.webp"
// // import manu3 from "../assets/zkteco manufacturing.webp"
// import manu4 from "../assets/trimble manu.webp"
// import manu5 from "../assets/green mill manu.webp"
// import manu6 from "../assets/venta manu.webp"
// import manu7 from "../assets/VKC manu.webp"

// import whole8 from "../assets/thread whole.webp"
// // import whole9 from "../assets/highlanf whole.webp"
// // import whole1 from "../assets/pg whole.webp"
// import whole2 from "../assets/nine whole.webp"
// // import whole3 from "../assets/opera whole.webp"
// import whole4 from "../assets/costal whole.webp"
// import whole5 from "../assets/keycraft whole.webp"
// // import whole6 from "../assets/berwick whole.webp"
// import whole7 from "../assets/uclswift whole.webp"

// // import retail1 from "../assets/buynow retail.webp"
// import retail2 from "../assets/commerce retail.webp"
// import retail3 from "../assets/priority retail.webp"
// import retail4 from "../assets/telquest retail.webp"
// import retail5 from "../assets/essentail retail.webp"
// import retail6 from "../assets/signal retail.webp"



// import zohologo1 from "../assets/ZOHOAgriApp-logo-1.png";
// import zohologo2 from "../assets/ZOHOCELEBAL-Technologies-logo.png";
// import zohologo3 from "../assets/ZOHOchem-tech-laboratories.png";
// import zohologo4 from "../assets/ZOHOICHARS-logo.png";
// import zohologo5 from "../assets/ZOHOINDOVANCE-logo.png";
// import zohologo6 from "../assets/ZOHOinitium-learnings-1.png";
// import zohologo7 from "../assets/ZOHOintium-digital.png";
// import zohologo8 from "../assets/ZOHOKRISHGEN-BioSystems-logo.png";
// import zohologo9 from "../assets/ZOHOOkeefe-Media-Group-logo.png";
// import zohologo10 from "../assets/ZOHOraj-musicals.png";
// import zohologo11 from "../assets/ZOHORatio-management-logo.png";
// import zohologo12 from "../assets/ZOHOSalice.png";
// import zohologo13 from "../assets/ZOHOshaurrya-teleservices.png";
// import zohologo14 from "../assets/ZOHOShri-Mahalaxmi-Trading-logo.png";
// import zohologo15 from "../assets/ZOHOSimplyBiz-logo.png";
// import zohologo16 from "../assets/ZOHOZKTECO-logo.png";

// const industries = [
//   {
//     name: "All Industries",
//     clients: [
//       zohologo1, zohologo2, zohologo3, zohologo4, zohologo5, zohologo6,
//       zohologo7, zohologo8, zohologo9, zohologo10, zohologo11, zohologo12,
//       zohologo13, zohologo14, zohologo15, zohologo16
//     ],
//   },
// ];

// const ClientsLogoCarousel = () => {
//   const [currentIndustry, setCurrentIndustry] = useState(0);
//   const [isHovered, setIsHovered] = useState(false);

//   const nextIndustry = () => {
//     setCurrentIndustry((prev) => (prev + 1) % industries.length);
//   };

//   const prevIndustry = () => {
//     setCurrentIndustry((prev) =>
//       prev === 0 ? industries.length - 1 : prev - 1
//     );
//   };

//   useEffect(() => {
//     if (isHovered) return;
//     const interval = setInterval(() => {
//       nextIndustry();
//     }, 4000);
//     return () => clearInterval(interval);
//   }, [isHovered]);

//   return (
//     <section
//       id="clients"
//       className="py-16 bg-white text-center relative"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       <h2 className="text-4xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-black to-red-400">
//         Our Featured Clients
//       </h2>

//       <div className="relative max-w-7xl mx-auto px-4">
//         <h3 className="text-2xl font-semibold text-gray-800 mb-6">
//           {industries[currentIndustry].name}
//         </h3>

//         <div className="flex justify-center gap-6 flex-wrap transition-all duration-500">
//           {industries[currentIndustry].clients.map((logo, index) => (
//             <div
//               key={index}
//               className="w-38 h-38 md:w-52 md:h-32 bg-white shadow-lg rounded-xl p-4 flex items-center justify-center hover:scale-105 transition-transform"
//             >
//               <img
//                 src={logo}
//                 alt={`Client Logo ${index + 1}`}
//                 className="w-full h-full object-contain"
//               />
//             </div>
//           ))}
//         </div>

//         {/* Arrows */}
//         <button
//           onClick={prevIndustry}
//           className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-600 text-3xl hover:text-purple-800"
//         >
//           <FaChevronLeft />
//         </button>
//         <button
//           onClick={nextIndustry}
//           className="absolute right-4 top-1/2 transform -translate-y-1/2 text-purple-600 text-3xl hover:text-purple-800"
//         >
//           <FaChevronRight />
//         </button>
//       </div>

//       {/* Dots */}
//       <div className="mt-6 flex justify-center gap-2">
//         {industries.map((_, idx) => (
//           <button
//             key={idx}
//             onClick={() => setCurrentIndustry(idx)}
//             className={`w-3 h-3 rounded-full transition-all duration-300 ${
//               currentIndustry === idx ? "bg-purple-500 scale-110" : "bg-gray-300"
//             }`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default ClientsLogoCarousel;
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import zohologo1 from "../assets/ZOHOAgriApp-logo-1.png";
import zohologo2 from "../assets/ZOHOCELEBAL-Technologies-logo.png";
import zohologo3 from "../assets/ZOHOchem-tech-laboratories.png";
import zohologo4 from "../assets/ZOHOICHARS-logo.png";
import zohologo5 from "../assets/ZOHOINDOVANCE-logo.png";
import zohologo6 from "../assets/ZOHOinitium-learnings-1.png";
import zohologo7 from "../assets/ZOHOintium-digital.png";
import zohologo8 from "../assets/ZOHOKRISHGEN-BioSystems-logo.png";
import zohologo9 from "../assets/ZOHOOkeefe-Media-Group-logo.png";
import zohologo10 from "../assets/ZOHOraj-musicals.png";
import zohologo11 from "../assets/ZOHORatio-management-logo.png";
import zohologo12 from "../assets/ZOHOSalice.png";
import zohologo13 from "../assets/ZOHOshaurrya-teleservices.png";
import zohologo14 from "../assets/ZOHOShri-Mahalaxmi-Trading-logo.png";
import zohologo15 from "../assets/ZOHOSimplyBiz-logo.png";
import zohologo16 from "../assets/ZOHOZKTECO-logo.png";

const logos = [
  zohologo1, zohologo2, zohologo3, zohologo4,
  zohologo5, zohologo6, zohologo7, zohologo8,
  zohologo9, zohologo10, zohologo11, zohologo12,
  zohologo13, zohologo14, zohologo15, zohologo16,
];

const ClientsLogoCarousel = () => {
  return (
    <section className="py-20 bg-white text-center">
      <h2 className="text-xl font-semibold mb-8 bg-gradient-to-r from-gray-900 via-gray-900 to-gray-600 bg-clip-text text-transparent">
        Trusted by 300+ businesses across the world
      </h2>

      <div className="max-w-7xl mx-auto px-4 overflow-hidden">
        <Swiper
          modules={[Autoplay]}
          loop={true}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          speed={10000}
          freeMode={true}
          freeModeMomentum={false}
          grabCursor={false}
          slidesPerView="auto"
        >
          {logos.map((logo, index) => (
            <SwiperSlide
              key={index}
              className="!w-48 flex items-center justify-center"
            >
              <div className="bg-white rounded-lg p-2 h-20 flex items-center justify-center hover:scale-105 transition-transform duration-300">
                <img
                  src={logo}
                  alt={`Client Logo ${index + 1}`}
                  className="max-h-full object-contain"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ClientsLogoCarousel;
