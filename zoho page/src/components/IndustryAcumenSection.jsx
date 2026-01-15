import { useState } from "react";
import { motion } from "framer-motion";
import software1 from "../assets/casestudy3.webp"
import software2 from "../assets/casestudyimg1.webp"
import software3 from "../assets/casestudyimg2.webp"

import {
  FaDownload,
  FaLaptopCode,
  FaTruck,
  FaStore,
  FaUsers,
  FaIndustry,
  FaBullhorn,
  FaNewspaper,
} from "react-icons/fa";

const industryData = [
  {
    name: "Software and Technology",
    icon: <FaLaptopCode />,
    caseStudies: [
      {
        title: "How a SaaS Company Scaled with NetSuite",
        img: software1,
        info: "Automated reporting, scaled globally, and improved investor confidence.",
        challenge: "Manual financial reporting processes.",
        solution: "Implemented automated NetSuite dashboards. Reduced manual tasks. Increased speed and accuracy. Better strategic decisions.",
        benefits: [
          "Automated reporting processes",
          "Faster and more accurate financial data",
          "Improved investor transparency",
          "Enabled global scalability"
        ]
      },
      {
        title: "Faster Product Development Cycles",
        img: software2,
        info: "Accelerated time-to-market by 30% with agile processes in NetSuite.",
        challenge: "Slow product releases.",
        solution: "Used NetSuite's project tracking to enhance collaboration. Quicker feedback loops. Efficient dev cycles.",
      },
      {
        title: "Securing Data with Role-Based Access",
        img: software3,
        info: "Reduced breaches and access errors using role permissions.",
        challenge: "Unauthorized access to sensitive data.",
        solution: "Granular role-based access in NetSuite. Secure environments. Audit-ready compliance.",
      },
      {
        title: "Managing Growth Post-Funding",
        img: software1,
        info: "Handled 10x growth after Series B funding using NetSuite ERP.",
        challenge: "Scaling without structure.",
        solution: "Centralized platform. Scalability and transparency across all departments.",
      },
    ],
  },
  {
    name: "IT and Professional Services",
    icon: <FaUsers />,
    caseStudies: [
      {
        title: "Streamlining IT Consultancy Projects",
        img: software1,
        info: "Improved time tracking and client billing with NetSuite PSA.",
        challenge: "Delayed client invoicing.",
        solution: "Time-entry integration with financials. Improved cash flow. Increased accuracy. Clients trust billing cycles more.",
      },
      {
        title: "Scaling Project Delivery",
        img: software2,
        info: "Delivered 20% more projects on time using NetSuite planning tools.",
        challenge: "Missed project deadlines.",
        solution: "Built-in task dependencies. Real-time project status updates.",
      },
      {
        title: "Automating Billing Cycles",
        img: software3,
        info: "Reduced billing overhead by 60%.",
        challenge: "Manual monthly billing process.",
        solution: "Set up recurring billing in NetSuite. Faster invoicing. Fewer errors.",
      },
      {
        title: "Global Service Team Collaboration",
        img: software1,
        info: "Improved global coordination using one NetSuite instance.",
        challenge: "Fragmented team communication.",
        solution: "Central dashboard. Better time zone coordination and resource planning.",
      },
    ],
  },
  {
    name: "Wholesale Distribution",
    icon: <FaTruck />,
    caseStudies: [
      {
        title: "Improved Warehouse Operations",
        img: software2,
        info: "Reduced shrinkage and improved delivery time with NetSuite WMS.",
        challenge: "Unreliable inventory counts.",
        solution: "Live inventory visibility with NetSuite WMS. Enhanced stock accuracy. Faster dispatch. Fewer errors in fulfillment.",
      },
      {
        title: "B2B Order Automation",
        img: software3,
        info: "Decreased manual order entry by 90%.",
        challenge: "Too much manual processing.",
        solution: "EDI and customer portal setup. Auto-ordering. Streamlined sales.",
      },
      {
        title: "Faster Procurement Cycles",
        img: software1,
        info: "Cut down PO processing time by 50%.",
        challenge: "Slow vendor management.",
        solution: "Vendor portal + automated approvals = faster restocks.",
      },
      {
        title: "Forecasting Seasonal Demand",
        img: software2,
        info: "Boosted holiday revenue by 40%.",
        challenge: "Missed stocking targets.",
        solution: "Used historical data and NetSuite demand planning to stock smart.",
      },
    ],
  },
  {
    name: "Advertising and Digital Marketing Agencies",
    icon: <FaBullhorn />,
    caseStudies: [
      {
        title: "Marketing ROI Made Visible",
        img: software1,
        info: "Aligned campaigns with budgets and client KPIs using NetSuite.",
        challenge: "No clear view of campaign ROI.",
        solution: "Integrated campaign and financial tracking. Improved transparency. Higher campaign ROI. Better client satisfaction.",
      },
      {
        title: "Content Scheduling & Budgeting",
        img: software2,
        info: "Reduced overspending on content by 25%.",
        challenge: "Overshooting campaign budgets.",
        solution: "Campaign calendar + expense caps via NetSuite.",
      },
      {
        title: "Improved Retainer Billing Accuracy",
        img: software3,
        info: "90% fewer invoice disputes.",
        challenge: "Unclear retainer usage.",
        solution: "Time logs + automated billing in NetSuite. Crystal-clear client bills.",
      },
      {
        title: "Cross-Team Collaboration",
        img: software1,
        info: "Better project alignment across departments.",
        challenge: "Teams working in silos.",
        solution: "Unified workspace. Shared timelines and KPIs.",
      },
    ],
  },
  {
    name: "Media and Publishing",
    icon: <FaNewspaper />,
    caseStudies: [
      {
        title: "Subscription Billing Optimization",
        img: software3,
        info: "Automated recurring billing, reduced churn by 20%.",
        challenge: "Inconsistent billing cycles.",
        solution: "NetSuite SuiteBilling for subscriptions. Consistent revenue. Better customer retention. Smooth billing experience.",
      },
      {
        title: "Royalty Payments Made Easy",
        img: software3,
        info: "Improved accuracy in artist royalty disbursement.",
        challenge: "Manual royalty calculations.",
        solution: "Set rules for payouts. Faster and fair payments. Happy creators.",
      },
      {
        title: "Faster Editorial Calendar Execution",
        img: software3,
        info: "Improved publishing consistency by 35%.",
        challenge: "Missed publishing deadlines.",
        solution: "Track production schedules. Assign tasks. Meet every deadline.",
      },
      {
        title: "Revenue from Archived Content",
        img: software1,
        info: "Monetized 10-year-old content.",
        challenge: "Old content not generating value.",
        solution: "Cataloged archives + licensed content reuse.",
      },
    ],
  },
  {
    name: "Retail & E-Commerce",
    icon: <FaStore />,
    caseStudies: [
      {
        title: "Omnichannel Retail Growth",
        img:software3,
        info: "Improved fulfillment speed by 40% by integrating systems.",
        challenge: "Disconnected systems.",
        solution: "Unified commerce platform with NetSuite. Synchronized orders. Faster deliveries. Happy customers.",
      },
      {
        title: "Click-and-Collect Optimization",
        img: software2,
        info: "Reduced order pickup delays by 50%.",
        challenge: "Store pickup chaos.",
        solution: "Location-based fulfillment automation. Smart routing.",
      },
      {
        title: "Better Customer Retention",
        img: software1,
        info: "Increased loyalty enrollments by 3x.",
        challenge: "Low repeat purchase rates.",
        solution: "Integrated loyalty + real-time promotions.",
      },
      {
        title: "Automated Returns Handling",
        img: software2,
        info: "Reduced refund time to under 48 hours.",
        challenge: "Slow return processing.",
        solution: "RMA + automatic refund triggers.",
      },
    ],
  },
  {
    name: "Transportation and Logistics",
    icon: <FaTruck />,
    caseStudies: [
      {
        title: "30% Fewer Delivery Errors",
        img: software1,
        info: "Streamlined tracking and route optimization with NetSuite.",
        challenge: "Poor visibility in delivery tracking.",
        solution: "NetSuite integrated logistics tracking. Reduced errors. Optimized delivery routes. Boosted customer trust.",
     
      },
      {
        title: "Fleet Cost Reduction",
        img: software3,
        info: "Saved $80k annually on fleet maintenance.",
        challenge: "No maintenance logs.",
        solution: "Fleet dashboard + predictive maintenance alerts.",
      },
      {
        title: "Efficient Last-Mile Delivery",
        img: software1,
        info: "Cut down last-mile delays by 40%.",
        challenge: "Late last-mile deliveries.",
        solution: "Geo-optimized delivery mapping.",
      },
      {
        title: "Real-Time Shipment Tracking",
        img: software2,
        info: "Customers track packages with precision.",
        challenge: "Customer frustration due to lack of updates.",
        solution: "Live tracking link via NetSuite + SMS updates.",
      },
    ],
  },
  {
    name: "Manufacturing",
    icon: <FaIndustry />,
    caseStudies: [
      {
        title: "Reduced Production Delays",
        img: software1,
        info: "Gained real-time visibility into supply chain and factory operations.",
        challenge: "Delayed raw material restocks.",
        solution: "Automated purchase and stock alerts. Timely procurement. Less downtime. Efficient operations.",
      },
      {
        title: "Lean Manufacturing Improvements",
        img:software3,
        info: "Reduced waste by 22%.",
        challenge: "Inefficient production flow.",
        solution: "NetSuite MES enabled tracking and continuous improvement.",
      },
      {
        title: "Real-Time Quality Control",
        img: software1,
        info: "Caught defects early and reduced returns.",
        challenge: "Post-production defects.",
        solution: "Built-in QA checkpoints in NetSuite.",
      },
      {
        title: "Multi-Plant Coordination",
        img:software3 ,
        info: "Better scheduling across plants.",
        challenge: "No centralized production planning.",
        solution: "Plant-wise dashboards + workload balancing.",
      },
    ],
  },
];

// Your IndustryAcumenSection JSX remains the same; reuse from your latest version


export default function IndustryAcumenSection() {
  const [selectedIndustry, setSelectedIndustry] = useState(industryData[0]);

  return (
    <div className="bg-white text-white py-16 px-4 sm:px-8 md:px-16">
   <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
  <h2 className="text-4xl font-bold text-red-300">
    Industry <span className="text-indigo-300">Acumen</span>
  </h2>


  <h2 className="text-4xl font-bold text-red-300  mr-75">
    Case <span className="text-indigo-300">Studies</span>
  </h2>
</div>


    <div className="grid grid-cols-1 md:grid-cols-4 gap-10 ">
      {/* Industry list */}
      <div className="col-span-1 space-y-4 ">
        {industryData.map((industry, index) => (
          <div
            key={index}
            onClick={() => setSelectedIndustry(industry)}
            className={`cursor-pointer flex items-center gap-9  p-4 rounded-xl transition-all shadow-md hover:bg-gradient-to-r from-red-100 via-purple-100 to-blue-410 ${
              selectedIndustry.name === industry.name
               ? "bg-gradient-to-r from-red-500 via-red-400 to-purple-400 text-white border-red-900"
                    : "bg-blue-50 text-black border-red-50 hover:bg-gradient-to-r hover:from-red-50 hover:to-purple-50"
            }`}
          >
            <div className=" text-3xl">{industry.icon}</div>
            <div>
              <h4 className="font-semibold text-md">{industry.name}</h4>
            </div>
          </div>
        ))}
      </div>

      {/* Case studies */}
      
      <div className="col-span-1 md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6">
  {selectedIndustry.caseStudies.map((caseStudy, index) => (
    <div key={index} className="[perspective:1000px]">
      <motion.div className="relative h-70 w-full [transform-style:preserve-3d] group hover:[transform:rotateY(180deg)] transition-transform duration-700">
        {/* Front */}
        <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl border shadow-lg bg-gradient-to-br from-blue-100 via-red-100 to-purple-100 text-gray-800 p-4">
          <img
            src={caseStudy.img}
            alt={caseStudy.title}
            className="w-full h-48 object-cover rounded-xl mb-4"
          />
          <h3 className="text-lg font-bold mb-2">{caseStudy.title}</h3>
          <p className="text-sm font-semibold"></p>
        </div>

        {/* Back */}

<div className="absolute inset-0 [backface-visibility:hidden] rotate-y-180 rounded-2xl border shadow-lg bg-white text-gray-800 p-4 flex flex-col justify-start items-start">
  <p className="text-md text-gray-700 mb-2">
    <span className="text-indigo-600 font-extrabold">Challenge:</span> {caseStudy?.challenge}
    <br />
    <span className="text-indigo-600 font-semibold ">Solution:</span> <p className="blur-xs" >{ caseStudy?.solution}</p>
    <br />
    <span className="text-indigo-600 font-semibold">Benefits:</span>
    <ul className="blur-xs">
      {caseStudy?.benefits?.map((benefit, index) => (
        <li key={index}>{benefit}</li>
      ))}
    </ul>
  </p>
</div> 


          
        
      </motion.div>

      {/* Download Button */}
      <a
        href="#home"
        className="mt-2 flex items-center ml-0 gap-2 w-max px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700"
      >
        <FaDownload className="text-sm" /> Download Case Study
      </a>

      {/* Divider Line Between Cards - except last */}
      {index < selectedIndustry.caseStudies.length && (
        <hr className="my-6 border-t border-gray-600" />
      )}
    </div>
  ))}
</div>

    </div>
  </div>
);
}