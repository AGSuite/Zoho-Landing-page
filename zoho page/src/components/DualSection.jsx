
const services = [
    { title: "Consulting & Advisory", icon: "🧠" },
    { title: "ERP/Native Modules Implementations", icon: "🧩" },
    { title: "ERP & Data Migration", icon: "🛠️" },
    { title: "NetSuite Integration", icon: "🔗" },
    { title: "Technical Services", icon: "💻" },
    { title: "Managed Services", icon: "🔧" },
    { title: "NetSuite Assessment", icon: "📊" },
    { title: "CRM Implementations", icon: "📇" },
  ];
  
  const industries = [
    { title: "Software and Technology", icon: "💾" },
    { title: "IT and Professional Services", icon: "🖥️" },
    { title: "Wholesale Distribution", icon: "📦" },
    { title: "Advertising and Digital Marketing Agencies", icon: "📣" },
    { title: "Media and Publishing", icon: "📰" },
    { title: "Retail & E-Commerce", icon: "🛍️" },
    { title: "Transportation and Logistics", icon: "🚚" },
    { title: "Manufacturing", icon: "🏭" },
  ];
  
  const DualSectionWithCards = () => {
    return (
      <section className="w-full py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Services Section */}
          <div>
            <h2 className="text-center text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-black to-red-400 mb-8">
              Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-purple-100 to-blue-100  rounded-xl shadow-md p-6 flex flex-col items-center justify-center text-center h-40 hover:shadow-lg transition-all border border-red-100"
                >
                  <span className="text-4xl mb-3">{service.icon}</span>
                  <p className="text-base font-medium text-gray-800">
                    {service.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
  
          {/* Industry Acumen Section */}
          <div>
            <h2 className="text-center text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-black to-red-400 mb-8">
              Industry Acumen
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {industries.map((industry, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-orange-100 to-red-100  rounded-xl shadow-md p-6 flex flex-col items-center justify-center text-center h-40 hover:shadow-lg transition-all border border-red-100"
                >
                  <span className="text-4xl mb-3">{industry.icon}</span>
                  <p className="text-base font-medium text-gray-800">
                    {industry.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  };
  
  export default DualSectionWithCards;