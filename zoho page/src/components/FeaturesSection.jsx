import { motion } from "framer-motion";
import { FaCheck } from "react-icons/fa";
import { DollarSign, Layers, BarChart4 } from "lucide-react";

const features = [
  {
    id: 1,
    title: "NetSuite ERP Benefits",
    description: "Experience streamlined operations and complete business visibility.",
    icon: <Layers className="text-blue-500 w-12 h-12" />,
    subpoints: [
      "Automate Financial Processes",
      "Gain Inventory Visibility",
      "Supply Chain Optimization",
      "Flawless Order Management",
      "Increase Warehouse Efficiency",
    ],
  },
  {
    id: 2,
    title: "Challenges NetSuite ERP Solves",
    description: "Eliminate bottlenecks and solve critical business challenges.",
    icon: <BarChart4 className="text-purple-500 w-12 h-12" />,
    subpoints: [
      "Manual Processes",
      "Data Accessibility",
      "Data Integrity",
      "Meeting Expectations",
      "Balancing Supply and Demand",
      "Inventory Insights",
    ],
  },
  {
    id: 3,
    title: "ROI Experienced by Organizations Using NetSuite",
    description: "Achieve measurable results with NetSuite ERP.",
    icon: <DollarSign className="text-green-500 w-12 h-12" />,
    subpoints: [
      "Reduced IT costs by 50% or more",
      "Accelerated financial close by 20%-50%",
      "Cut order-to-cash cycle by more than 50%",
      "Reduced audit preparation time by 50%",
      "Reduced invoicing costs by 25%-75%",
      "Reduced days sales outstanding (DSO) by 10%-20%",
    ],
  },
];

const FeaturesSection = () => {
  return (
    <section
    id="whyyou'lllovenetsuite"

      className="relative w-full flex flex-col items-center justify-center px-6 md:px-12 lg:px-20 text-black text-center py-16 bg-cover bg-center"
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-black">
        Why You’ll <span className="text-red-600">Love NetSuite</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={feature.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="feature-card flex flex-col items-center bg-gradient-to-r from-red-100 to-purple-100 p-6 rounded-xl shadow-lg hover:scale-105 transition duration-500"
            aria-labelledby={`feature-title-${feature.id}`}
            role="article"
          >
            <div className="p-4 rounded-full bg-white shadow-xl border border-gray-100">
              {feature.icon}
            </div>
            <h3
              id={`feature-title-${feature.id}`}
              className="text-lg font-semibold mt-4"
            >
              {feature.title}
            </h3>
            <p className="text-sm text-gray-600 mt-2">{feature.description}</p>
            <ul className="text-black text-left mt-2 space-y-1 list-inside">
              {feature.subpoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-center text-base font-medium"
                >
                  <FaCheck className="text-green-500 mr-2" /> {point}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
