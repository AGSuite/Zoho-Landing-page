import { MdDashboard, MdSecurity, MdInsights } from "react-icons/md";
import { FaMoneyBillWave, FaChartLine, FaHandsHelping, FaCheckCircle } from "react-icons/fa";
import officeimg2 from "../assets/officeimg2.png";

const iconRender = (val) => {
    switch (val) {
      case "default-ico":
        return (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
            <path
              fillRule="evenodd"
              d="M2 3a1 1 0 00-1 1v1a1 1 0 001 1h16a1 1 0 001-1V4a1 1 0 00-1-1H2zm0 4.5h16l-.811 7.71a2 2 0 01-1.99 1.79H4.802a2 2 0 01-1.99-1.79L2 7.5zM10 9a.75.75 0 01.75.75v2.546l.943-1.048a.75.75 0 111.114 1.004l-2.25 2.5a.75.75 0 01-1.114 0l-2.25-2.5a.75.75 0 111.114-1.004l.943 1.048V9.75A.75.75 0 0110 9z"
              clipRule="evenodd"
            />
          </svg>
        );
      default:
        return <>No Icon</>;
    }
  };
  
  const FeatureItem = ({ title, description, icon, iconColor }) => {
    const IconComponent = icon;
    return (
      <div className="p-4 bg-white border-1 border-gray-100 rounded-2xl h-56 flex flex-col justify-between items-center shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:scale-105" >
        <IconComponent size={32} className={iconColor} />
        <h1 className="text-lg font-semibold capitalize text-gray-900">
          {title}
        </h1>
        <ul className="text-md text-gray-700 mt-2 text-center ml-29 space-y-1 w-full">
          {description.map((point, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <FaCheckCircle className="text-green-500" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  };
  
  const features = [
    {
      id: 1,
      title: "Unified Platform",
      description: [
        "55+ integrated applications",
        "Single sign-on access",
        "Seamless data flow",
        "Centralized management"
      ],
      icon: MdDashboard,
      iconColor: "text-sky-600",
      color: "bg-sky-600"
    },
    {
      id: 2,
      title: "Cost Efficiency",
      description: [
        "One subscription for all apps",
        "No integration costs",
        "Reduced IT overhead",
        "Predictable pricing"
      ],
      icon: FaMoneyBillWave,
      iconColor: "text-indigo-600",
      color: "bg-indigo-600"
    },
    {
      id: 3,
      title: "Enterprise Security",
      description: [
        "Bank-level encryption",
        "GDPR compliance",
        "Role-based access control",
        "Regular security audits"
      ],
      icon: MdSecurity,
      iconColor: "text-orange-600",
      color: "bg-orange-600"
    },
    {
      id: 4,
      title: "Business Intelligence",
      description: [
        "Cross-app analytics",
        "Real-time dashboards",
        "Predictive insights",
        "Custom reporting"
      ],
      icon: MdInsights,
      iconColor: "text-rose-600",
      color: "bg-rose-600"
    },
    {
      id: 5,
      title: "Scalable Growth",
      description: [
        "Grows with your business",
        "Flexible user licensing",
        "Multi-location support",
        "Global deployment"
      ],
      icon: FaChartLine,
      iconColor: "text-emerald-600",
      color: "bg-emerald-600"
    },
    {
      id: 6,
      title: "AGSuite Partnership",
      description: [
        "Certified Zoho experts",
        "Custom implementation",
        "24/7 support",
        "Training & consulting"
      ],
      icon: FaHandsHelping,
      iconColor: "text-pink-600",
      color: "bg-pink-600"
    }
  ];
  
  const Features = () => {
    return (
      <section id="zohooneadvantages" className="py-8 bg-cover ">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 md:px-12 lg:px-5">
          <h2 className="text-4xl font-bold mb-10 text-center bg-gradient-to-r from-yellow-600 via-red-500 to-pink-400 bg-clip-text text-transparent">
            Zoho One Advantages
          </h2>
          <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10 xl:gap-14">
            {/* Feature grid */}
            <div className="lg:w-[55%] xl:w-3/5 lg:items-center grid sm:grid-cols-2 gap-8">
              {features.map((feature) => (
                <FeatureItem key={feature.id} {...feature} />
              ))}
            </div>
  
            {/* Text content */}
            <div className="flex-1 py-10 lg:py-8 space-y-8 max-w-2xl">
              <div className="relative flex justify-center items-center mb-6">
                <span className="absolute top-0 right-0 translate-x-1/3 -translate-y-1/3 w-40 h-24 rounded-full bg-gradient-to-tr from-orange-300 via-red-200 to-red-400 blur-2xl opacity-70 z-0" />
                <img src={officeimg2} alt="Zoho One Logo" className="mb-15 rounded-2xl mx-auto relative z-10" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900">
                Ready to Transform Your Business?              </h2>
              <p className="text-gray-700  text-lg">
              Join thousands of businesses that have streamlined their operations with ZOHO ONE


              </p>
              <div className="flex">
                <a href="#" className="bg-red-500 text-white text-xl rounded-full px-6 font-bold h-12 flex w-max items-center">
                  Try it now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  };
  
  export default Features;
  