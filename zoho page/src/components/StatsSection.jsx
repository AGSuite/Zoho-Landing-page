import { useRef, useEffect } from 'react';
import {FaUserCheck,FaSmile,FaShieldAlt,FaChartBar,FaComments,FaHandshake} from 'react-icons/fa';
import { HiCheckCircle } from 'react-icons/hi';
// import gradientLightBg from "../assets/gradient light bg.jpg";

const StatsSection = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-up');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
          } else {
            entry.target.classList.remove('animate-fade-up');
            entry.target.classList.add('opacity-0', 'translate-y-8');
          }
        });
      },
      { threshold: 0.3 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      cardsRef.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  const cardClass = "bg-white p-6 rounded-2xl shadow-md border border-gray-200 hover:shadow-xl transition-transform transform hover:scale-105 opacity-0 translate-y-8 duration-700 ";

  const featureCards = [
    {
      icon: <FaUserCheck className="text-4xl text-blue-600 mx-auto mb-4" />,
      title: "Unified Platform",
      points: [
        "55+ integrated applications",
        "Single sign-on access",
        "Seamless data flow",
        "Centralized management"
      ],
    },
    {
      icon: <FaSmile className="text-4xl text-red-500 mx-auto mb-4" />,
      title: "Cost Efficiency",
      points: [
        "One subscription for all apps",
        "No integration costs",
        "Reduced IT overhead",
        "Predictable pricing"
      ],
    },
    {
      icon: <FaShieldAlt className="text-4xl text-red-500 mx-auto mb-4" />,
      title: "Enterprise Security",
      points: [
        "Bank-level encryption",
        "GDPR compliance",
        "Role-based access control",
        "Regular security audits"
      ],
    },
    {
      icon: <FaChartBar className="text-4xl text-purple-600 mx-auto mb-4" />,
      title: "Business Intelligence",
      points: [
        "Cross-app analytics",
        "Real-time dashboards",
        "Predictive insights",
        "Custom reporting"
      ],
    },
    {
      icon: <FaComments className="text-4xl text-orange-500 mx-auto mb-4" />,
      title: "Scalable Growth",
      points: [
        "Grows with your business",
        "Flexible user licensing",
        "Multi-location support",
        "Global deployment"
      ],
    },
    {
      icon: <FaHandshake className="text-4xl text-pink-500 mx-auto mb-4" />,
      title: "AGSuite Partnership",
      points: [
        "Certified Zoho experts",
        "Custom implementation",
        "24/7 support",
        "Training & consulting"
      ],
    },
  ];

  return (
    <section id="zohooneadvantages" className="py-20 px-4 sm:px-6 lg:px-8 xl:px-12 bg-cover bg-center bg-no-repeat relative" >
      <div className="absolute inset-0 bg-white/30"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-900">
            ZOHO ONE Advantages
          </h2>
          <p className="text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Discover why thousands of businesses choose ZOHO ONE as their complete business operating system
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 xl:gap-12">
          {featureCards.map((feature, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-700 transform hover:scale-105 opacity-0 translate-y-8"
            >
              <div className="text-center mb-6">
                {feature.icon}
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
                  {feature.title}
                </h3>
              </div>
              <ul className="space-y-4">
                {feature.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <HiCheckCircle className="text-green-500 size-5 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-4xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-gray-600 mb-6 text-lg">
              Join thousands of businesses that have streamlined their operations with ZOHO ONE
            </p>
            <a
              href="#form"
              className="inline-block px-8 py-4 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Get Started Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
