import { motion } from "framer-motion";
import { useState } from "react";
import { FaUsers, FaUserTie } from "react-icons/fa";
import gradientDarkBg from "../assets/bg3.webp";

const plans = {
  yearly: [
    {
      name: "ALL EMPLOYEE PRICING",
      price: "₹1,250",
      description: [
        "Must purchase license for ALL employees*",
    
      ],
      billing: "billed annually",
    },
    {
      name: "FLEXIBLE USER PRICING",
      price: "₹3,500",
      description: [
        "Purchase license for any no. of users"
      ],
      billing: "billed annually",
    },
  ],
  monthly: [
    {
      name: "ALL EMPLOYEE PRICING",
      price: "₹2,500",
      description: [
        "Must purchase license for ALL employees*",
        
      ],
      billing: "billed monthly",
    },
    {
      name: "FLEXIBLE USER PRICING",
      price: "₹4,500",
      description: [
        "Purchase license for any no. of users",
   
      ],
      billing: "billed monthly",
    },
  ]
};

const PricingSection = () => {
  const [billingCycle, setBillingCycle] = useState("yearly");

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-no-repeat relative" style={{ backgroundImage: `url(${gradientDarkBg})` }}>
      <div className="max-w-6xl mx-auto text-center relative z-10">
        <h1 className="text-4xl sm:text-5xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-100 mb-6">
          Choose Your<span className="text-transparent bg-clip-text bg-gradient-to-br from-blue-400 from-20% via-indigo-200 via-30% to-teal-500"> Zoho One</span>.
          Plan
        </h1>
        <p className="text-xl text-gray-100 mb-12 max-w-3xl mx-auto">
          Get access to 55+ integrated business applications with flexible pricing options
        </p>
        
        {/* Toggle Button for Billing Cycle */}
        <div className="flex justify-center mb-12">
          <div className="bg-white/10 backdrop-blur-sm p-2 rounded-full shadow-lg border border-white/20">
            <button 
              className={`px-8 py-3 mx-1 rounded-full font-bold transition-all duration-300 ${
                billingCycle === "yearly" 
                  ? "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg" 
                  : "bg-transparent text-gray-200 hover:text-white"
              }`}
              onClick={() => setBillingCycle("yearly")}
            >
              Pay Yearly
            </button>
            <button 
              className={`px-8 py-3 mx-1 rounded-full font-bold transition-all duration-300 ${
                billingCycle === "monthly" 
                  ? "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg" 
                  : "bg-transparent text-gray-200 hover:text-white"
              }`}
              onClick={() => setBillingCycle("monthly")}
            >
              Pay Monthly
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {plans[billingCycle].map((plan, index) => (
            <motion.div 
              key={index} 
              className={"bg-purple-50  p-8 shadow-2xl rounded-xl text-center transform hover:scale-105 transition-all duration-300"
          
            }
              initial={{ opacity: 0, y: 50 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {plan.logo}
              <h3 className="text-2xl sm:text-3xl font-medium mb-6 text-gray-800">{plan.name}</h3>
              <div className="mb-6">
                <p className="text-4xl sm:text-3xl font-medium  text-green-600">{plan.price}</p>
                <p className="text-2xl font-medium text-gray-600 mt-2">/employee/month</p>
                <p className="text-lg text-gray-500 mt-1">{plan.billing}</p>
              </div>

              <a 
                href="#form" 
                className="inline-block mb-8 px-8 py-4 bg-gradient-to-r from-red-500
                 to-purple-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl
                  transition-all duration-300 transform hover:scale-105"
              >
                TRY NOW
              </a>
              
              <div className="text-center">
                <ul className="space-y-3 text-center">
                  {plan.description.map((point, i) => (
                    <li key={i} className="flex text-center gap-3 mx-19">
                      <span className="text-green-500 text-lg mt-0.5">✓</span>
                      <span className="text-gray-700 leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-white text-lg">
            * All pricing includes complete ZOHO ONE suite access with 45+ applications
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
