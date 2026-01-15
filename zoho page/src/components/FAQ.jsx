import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react"; // Icons for expand/collapse
import patternBg from "../assets/pattern.png";

const faqData = [
  {
    question: "What is ZOHO ONE and what does it include?",
    answer:
      "ZOHO ONE is an all-in-one business operating system that includes 45+ integrated applications covering CRM, HR, finance, marketing, collaboration, and more. It's designed to run your entire organization from a single platform with unified data and seamless integration between all applications.",
  },
  {
    question: "What's the difference between ALL EMPLOYEE PRICING and FLEXIBLE USER PRICING?",
    answer:
      "ALL EMPLOYEE PRICING requires you to purchase licenses for all your employees, while FLEXIBLE USER PRICING allows you to purchase licenses for any number of users. ALL EMPLOYEE pricing is typically more cost-effective for companies where most employees need access to the platform.",
  },
  {
    question: "Can I integrate ZOHO ONE with my existing business systems?",
    answer:
      "Yes, ZOHO ONE offers extensive integration capabilities through APIs, webhooks, and pre-built connectors. It can integrate with popular third-party applications, accounting software, e-commerce platforms, and custom systems to ensure seamless data flow across your business ecosystem.",
  },
  {
    question: "How long does it take to implement ZOHO ONE?",
    answer:
      "Implementation time varies based on your business size and complexity. Simple setups can be completed in 2-4 weeks, while complex enterprise implementations may take 8-12 weeks. AGSuite Technologies provides expert implementation services to ensure smooth deployment and user adoption.",
  },
  {
    question: "Is ZOHO ONE suitable for small businesses?",
    answer:
      "Yes, ZOHO ONE is designed for businesses of all sizes. Small businesses benefit from having access to enterprise-grade applications without the complexity and cost of managing multiple software subscriptions. The unified platform helps small teams work more efficiently.",
  },
  {
    question: "What kind of support is available for ZOHO ONE?",
    answer:
      "ZOHO ONE includes 24/7 technical support from Zoho, plus AGSuite Technologies provides additional implementation support, training, customization, and ongoing consulting services to ensure you get maximum value from your investment.",
  },
  {
    question: "Can I customize ZOHO ONE to match my business processes?",
    answer:
      "Absolutely! ZOHO ONE is highly customizable. You can customize workflows, fields, reports, dashboards, and even create custom applications using Zoho Creator. AGSuite Technologies specializes in customizing ZOHO ONE to match your specific business requirements.",
  },
  {
    question: "Is my data secure in ZOHO ONE?",
    answer:
      "Yes, ZOHO ONE provides enterprise-grade security with bank-level encryption, GDPR compliance, regular security audits, role-based access control, and secure data centers. Your data is protected with the same security standards used by major financial institutions.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
      className="relative py-16 px-4"
      style={{ backgroundImage: `url(${patternBg})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-white/30"/>
      <div className="relative max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-gray-900 mb-10">
          Frequently Asked ZOHO ONE Questions
        </h2>
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div key={index} className="border-b border-gray-300 bg-white/90 rounded-lg shadow-sm">
              <button
                className="w-full flex justify-between items-center py-4 px-6 text-lg font-semibold text-left"
                onClick={() => toggleFAQ(index)}
              >
                <span>{item.question}</span>
                {openIndex === index ? (
                  <ChevronUp size={24} />
                ) : (
                  <ChevronDown size={24} />
                )}
              </button>
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden text-gray-600"
              >
                <p className="py-2 px-6">{item.answer}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
