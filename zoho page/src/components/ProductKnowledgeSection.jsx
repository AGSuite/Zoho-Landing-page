import  { useState } from "react";

// Sample data
  const products = [
    {
      id: 1,
      name: "NetSuite ERP",
      description: "Unified business management suite for finance, operations, and inventory.",
      details: `NetSuite ERP provides a powerful cloud solution to streamline and automate key business processes.
      
  Features:
  - General Ledger, Accounts Payable/Receivable
  - Financial Planning and Analysis
  - Procurement and Order Management
  - Inventory & Warehouse Management
  
  Benefits:
  - Real-time visibility into business performance
  - Increased efficiency with automation
  - Scalable across industries and sizes`
    },
    {
      id: 2,
      name: "NetSuite CRM",
      description: "Complete customer relationship management across the lifecycle.",
      details: `NetSuite CRM delivers a seamless flow of information across the entire customer lifecycle—from lead through opportunity, sales order, fulfillment, renewal, upsell, cross-sell, and support.
  
  Features:
  - Sales Force Automation
  - Marketing Automation
  - Customer Support & Service
  - Partner Relationship Management
  
  Benefits:
  - Improved customer engagement and satisfaction
  - Increased sales productivity
  - Unified data across departments`
    },
    {
      id: 3,
      name: "NetSuite SuiteCommerce",
      description: "Unified eCommerce platform for B2B and B2C.",
      details: `SuiteCommerce provides a cloud-based platform that seamlessly integrates eCommerce with back-end operations.
  
  Features:
  - Customizable online storefront
  - Inventory, order, and customer management
  - Mobile-optimized, responsive design
  - B2B account management
  
  Benefits:
  - Faster order processing and fulfillment
  - Personalized customer experiences
  - Lower total cost of ownership`
    },
    {
      id: 4,
      name: "NetSuite PSA (Professional Services Automation)",
      description: "Complete solution for services-based businesses.",
      details: `NetSuite PSA helps manage project delivery, resources, and profitability.
  
  Features:
  - Project Management and Scheduling
  - Time and Expense Tracking
  - Resource Management
  - Billing and Revenue Recognition
  
  Benefits:
  - Better project visibility and control
  - Improved utilization of billable resources
  - Real-time profitability analysis`
    },
    {
      id: 5,
      name: "NetSuite SuitePeople",
      description: "Cloud-based human capital management (HCM) solution.",
      details: `SuitePeople enables businesses to manage core HR functions from a single system.
  
  Features:
  - Employee Directory and Org Chart
  - Time-off and Leave Management
  - HR Analytics and Dashboards
  - Payroll Integration
  
  Benefits:
  - Streamlined HR processes
  - Centralized employee information
  - Improved employee engagement`
    },
    {
      id: 6,
      name: "NetSuite OpenAir",
      description: "Cloud-based project management and resource planning for service companies.",
      details: `OpenAir delivers powerful PSA tools tailored for service-based organizations.
  
  Features:
  - Project Accounting and Billing
  - Resource Planning and Forecasting
  - Mobile Time and Expense Capture
  - Reporting and Analytics
  
  Benefits:
  - Increase project margins
  - Optimize resource utilization
  - Speed up billing cycles`
    },
    {
      id: 7,
      name: "NetSuite SuiteAnalytics",
      description: "Real-time business intelligence and analytics engine.",
      details: `SuiteAnalytics gives users the ability to create saved searches, reports, and dashboards across all NetSuite modules.
  
  Features:
  - Saved Searches and Custom Reports
  - Key Performance Indicators (KPIs)
  - Role-Based Dashboards
  - SuiteAnalytics Workbook
  
  Benefits:
  - Enhanced decision-making with real-time data
  - Self-service analytics for all users
  - Cross-functional reporting and insights`
    },
    {
      id: 8,
      name: "NetSuite Planning and Budgeting",
      description: "Financial planning, budgeting, and forecasting solution.",
      details: `Built on Oracle’s powerful planning platform, this product allows for accurate forecasting and scenario modeling.
  
  Features:
  - Expense and Revenue Planning
  - Workforce and Headcount Planning
  - What-if Scenario Modeling
  - Rolling Forecasts
  
  Benefits:
  - Streamlined financial planning cycles
  - Increased forecasting accuracy
  - Collaboration between finance and departments`
    }
  ];
  


const ProductKnowledgeSection = () => {
  const [selectedProduct, setSelectedProduct] = useState(products[0]);

  return (
    <section className="min-h-screen bg-gray-50 p-6">
      {/* Heading Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800">NetSuite Products</h1>
      </div>

      {/* Navbar Section with Products - Light Gradient Background */}
      <div className="flex justify-center space-x-6 bg-gradient-to-r from-purple-100 to-blue-200 p-4 rounded-lg mb-10 shadow-md">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => setSelectedProduct(product)}
            className={`cursor-pointer flex flex-col items-center p-4 rounded-lg shadow-sm transition duration-300 hover:bg-red-300 ${
              selectedProduct.id === product.id ? "bg-gray-200" : "bg-white"
            }`}
          >
            <div className="text-3xl">{product.icon}</div>
            <h3 className="mt-2 text-sm font-semibold text-gray-700">{product.name}</h3>
          </div>
        ))}
      </div>

      {/* Product Information Section */}
      <div className="grid grid-cols-1 gap-6">
        <div className="border rounded-xl bg-white shadow-md p-6">
          <h3 className="text-2xl font-bold text-gray-800">{selectedProduct.name}</h3>
          <p className="text-md text-gray-700 mt-4">{selectedProduct.description}</p>
          <div className="text-gray-600 leading-relaxed mt-6">{selectedProduct.details}</div>
        </div>
      </div>
    </section>
  );
};


export default ProductKnowledgeSection;
