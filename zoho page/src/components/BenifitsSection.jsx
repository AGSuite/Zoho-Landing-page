import { useEffect, useState } from "react";
import bgimg2 from "../assets/bgimg2.webp";
import zohocrmsideimg from "../assets/zohocrmsideimg.jpg";
import zohoone from "../assets/zohoapps3.png"

const BenefitsSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("zohooneplatform");
      if (section) {
        const top = section.getBoundingClientRect().top;
        setIsVisible(top < window.innerHeight - 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="zohooneplatform"
      className="relative py-20 px-6 sm:px-10 md:px-16 bg-cover bg-center before:absolute bg-white"
     
    >
      <h4 className="text-transparent text-4xl text-center font-bold  mb-7 bg-clip-text bg-gradient-to-br from-blue-600 via-purple-500 to-red-400">
      Zoho One's 55+ integrated apps—one platform, endless possibilities.</h4>
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-12 z-10 ">
        {/* Left Image */}
        <div
          className={`w-full md:w-2/3 transition-all duration-1000 ease-out transform ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <img
            src={zohoone}
            alt="NetSuite Dashboard"
              className="rounded-xl w-full h-full object-contain shadow-lg transition-transform duration-1000 hover:scale-105"
          />
        </div>

        {/* Right Info */}
        <div
          className={`w-full md:w-1/2 transition-all duration-1000 ease-out transform ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
          }`}
        >
        

          

          <p className=" text-gray-900 font-bold text-3xl mb-2">What is Zoho One ?</p>
         

    

        
          <p className="text-base text-gray-800 mb-4">
          Zoho One is a comprehensive suite of over 55+ integrated business applications designed to run every aspect of your business. From sales and marketing to finance, HR, and project management, Zoho One provides a unified platform to streamline operations, improve productivity, and drive growth. As an all-in-one business management software, Zoho One eliminates the need for multiple, disjointed applications by offering a seamless and integrated solution for businesses of all sizes.
<br/>
<br/>
At AGSuite Technologies, we specialize in implementing and optimizing Zoho One to meet your unique business needs. Our comprehensive services ensure that you maximize the benefits of Zoho One, helping you achieve operational excellence and business success          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#form"
              className="px-6 py-3 mt-4 bg-red-600  text-white font-semibold rounded-lg shadow-md transition-transform hover:scale-105"
            >
              Book Free Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
