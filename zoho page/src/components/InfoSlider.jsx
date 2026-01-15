import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const InfoSlider = () => {
  const infoData = [
    {
      title: 'Automate Business Processes',
      content:
        'Automate your core business processes to free up resources for more critical jobs while gaining real-time visibility across accounting, inventory, operations, distribution and more. Outpace the competitors with business agility.',
    },
    {
      title: 'Global Business Management',
      content:
        'A one stop solution to manage multiple subsidiaries, business units and legal entities. With support for 200+ countries, 27+ languages and 190 currencies, NetSuite helps you handle your global business with ease.',
    },
    {
      title: 'Operational & Financial Insights',
      content:
        'Gain meaningful operational and financial insights into company performance across multiple departments and teams with built-in analytics, real-time reporting, searches, key performance indicators (KPIs) and personalized dashboards.',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % infoData.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? infoData.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    const interval = setInterval(goToNext, 3000); // Auto slide every 3 seconds
    return () => clearInterval(interval);
  },);

  return (
    <div className="w-full max-w-5xl mx-auto p-4 relative">
      <div className="relative flex items-center justify-between">
        {/* Left Arrow */}
        <button
          onClick={goToPrev}
          className="absolute left-0 z-10 h-full px-4 flex items-center justify-center text-blue-600 hover:text-blue-800"
        >
          <ChevronLeft size={36} />
        </button>

        {/* Info Card */}
        <div className="flex-1 mx-16 transition-all duration-1000 ease-in-out">
          <div className="bg-gradient-to-r from-gray-50 to-blue-100 rounded-2xl shadow-md p-8 min-h-[200px] flex items-center justify-center text-center">
            <div>
              <h2 className="text-3xl font-extrabold text-black-800 mb-4">
                {infoData[currentIndex].title}
              </h2>
              <p className="text-lg text-gray-700">
                {infoData[currentIndex].content}
              </p>
            </div>
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={goToNext}
          className="absolute right-0 z-10 h-full px-4 flex items-center justify-center text-gray-600 hover:text-blue-800"
        >
          <ChevronRight size={36} />
        </button>
      </div>
    </div>
  );
};

export default InfoSlider;
