import React from 'react';
import officeImg from "../assets/office img.jpg";

const HeroSection2 = () => {
  return (
    <section  id="zohooneplatform" className="relative lg:pt-18">
      <div className="mx-auto lg:max-w-7xl w-full px-5 sm:px-10 md:px-12 lg:px-5 flex flex-col lg:flex-row gap-10 lg:gap-12 items-center">
        {/* Left: Office Image */}
        <div className="w-full lg:w-1/2 flex justify-center items-center mb-8 lg:mb-0 relative">
          {/* Blob behind the image */}
          <span className="absolute top-0 right-0 w-24 h-24 rounded-3xl bg-gradient-to-tr from-pink-500 to-orange-400 blur-2xl opacity-60 z-0" />
          <img src={officeImg} alt="Office" className="rounded-3xl shadow-xl w-full max-w-2xl lg:max-w-3xl object-cover relative z-10" />
        </div>
        {/* Right: Text + Form */}
        <div className="relative flex flex-col items-center text-center lg:text-left lg:py-7 xl:py-8 lg:items-start lg:max-w-none max-w-3xl mx-auto lg:mx-0 lg:flex-1 lg:w-1/2">
          <h1 className="text-3xl sm:text-4xl md:text-4xl xl:text-5xl font-bold text-gray-900">
            What is{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-red-500  to-red-400">
              Zoho One 
            </span> ?{' '}
          </h1>
          <p className="mt-8 text-gray-700 text-lg">
          Zoho One is a comprehensive suite of over 55+ integrated business applications
           designed to run every aspect of your business. From sales and marketing to
            finance, HR, and project management, Zoho One provides a unified platform 
            to streamline operations, improve productivity, and drive growth. As an all-in-one
             business management software, Zoho One eliminates the need for multiple, disjointed
              applications by offering a seamless and integrated solution for businesses of all sizes.
          </p>

          {/* Form */}
          <div className="mt-10 w-full flex max-w-md mx-auto lg:mx-0">
            <div className="flex sm:flex-row flex-col gap-5 w-full">
             
                <button  className="flex text-white font-bold text-lg justify-center items-center w-max min-w-max sm:w-max px-6 h-12 rounded-full relative overflow-hidden border duration-300 ease-linear after:absolute after:inset-x-0 after:aspect-square after:scale-0 after:opacity-70 after:origin-center after:duration-300 after:ease-linear after:rounded-full after:top-0 after:left-0 after:bg-[#172554] hover:after:opacity-100 hover:after:scale-[2.5] bg-red-500 border-transparent hover:border-[#172554]">
                  <span href="#" className="hidden sm:flex relative z-[5]">Get Started</span>
                  
                </button>
              
            </div>
          </div>
        </div>
      </div>
    
    </section>
  );
};

export default HeroSection2;
