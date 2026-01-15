import { useState } from "react";
import people from "../assets/zoho peopleimg.png";
import crm from "../assets/CRM SS.png";
import analytics from "../assets/Analytics.png";
import book from "../assets/bookss.png";
import projects from "../assets/projects.png";
import inventory from "../assets/inventory.png";
import salesImg from "../assets/sales-screen.webp";
import marketingImg from "../assets/marketing-screen.webp";
import serviceImg from "../assets/support-screen.webp";
import financeImg from "../assets/finance-screen.webp";
import hrImg from "../assets/hr-screen.webp";
import operationsImg from "../assets/operations-screen.webp";
import ecommerceImg from "../assets/e-commerce-screen.webp";
import biginLogo from '../assets/biginsales.png';
import salesiqLogo from '../assets/salesiq.png';
import crmLogo from '../assets/crmsales.png';
import bookingsLogo from '../assets/bookingssales.png';
import ecommerceLogo from '../assets/eCommerce.png';
import ecommerceSitesLogo from '../assets/eCommerce sites.png';
import ecommercePagesenseLogo from '../assets/eCommerce pagesence.png';
import operationsProjectsLogo from '../assets/opretionsprojects.png';
import operationsSprintsLogo from '../assets/opretionssprints.png';
import operationsInventoryLogo from '../assets/opretionsinventory.png';
import hrPeopleLogo from '../assets/hrpeople.png';
import hrRecruitLogo from '../assets/hrrecruit.png';
import marketingCampaignsLogo from '../assets/Zoho campaigns logo.png';
import marketingautomation from '../assets/markrtingautomation.png'
import marketingFormsLogo from '../assets/zohoforms.png';
import marketingSocialLogo from '../assets/zoho social.png';
import marketingThriveLogo from '../assets/zoho thrive.png';
import serviceDeskLogo from '../assets/zoho desk logo.png';
import serviceAssistLogo from '../assets/Zoho asisit.png';
import serviceLensLogo from '../assets/zoho lens.png';
import financeBooksLogo from '../assets/Bookslogo.png';
import financeInvoiceLogo from '../assets/invoice.png';
import financeExpenseLogo from '../assets/zoho expense.png';
import financeCheckoutLogo from '../assets/zoho checkout.png';
import financeBillingLogo from '../assets/zoho billing.png';
import financePayrollLogo from '../assets/zoho-payroll.png';
import pattern from "../assets/pattern.png"

import { FaChartLine, FaBullhorn, FaHeadset, FaMoneyCheckAlt, FaUserTie, FaCogs, FaShoppingCart } from "react-icons/fa";

import bgShape from "../assets/pattern6.png";


const services = [
  {
    name: "Sales",
    icon: <FaChartLine className="text-xl" />,
    title: "Sales",
    description: (
      <div>
        <h3 className="text-xl font-bold mb-2">Define and automate your sales process</h3>
        <p className="mb-4">Give your sales team the means to sell efficiently across channels with a structured and repeatable sales process. Capture, engage, convert, and grow at a consistent pace.</p>
        <a href="#" className="inline-block mb-4 text-red-600 font-semibold underline">Learn more</a>
        <div className="flex items-center gap-6 mt-2">
          <div className="flex flex-col items-center">
            <img src={crmLogo} alt="CRM" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">CRM</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={biginLogo} alt="Bigin" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Bigin</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={bookingsLogo} alt="Bookings" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Bookings</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={salesiqLogo} alt="SalesIQ" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">SalesIQ</span>
          </div>
        </div>
      </div>
    ),
    image: salesImg,
  },
  {
    name: "Marketing",
    icon: <FaBullhorn className="text-xl" />,
    title: "Marketing",
    description: (
      <div>
        <h3 className="text-xl font-bold mb-2">Engage prospects across channels</h3>
        <p className="mb-4">Build a business presence, send prospects the right messages, and get great returns on your marketing budget. Set up marketing automation through email workflows, autoresponders, and more.</p>
        <a href="#" className="inline-block mb-4 text-red-600 font-semibold underline">Learn more</a>
        <div className="flex items-center gap-6 mt-2">
          <div className="flex flex-col items-center">
            <img src={marketingautomation} alt="Marketing Automation" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Marketing<br></br> Automation</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={marketingCampaignsLogo} alt="Campaigns" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Campaigns</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={marketingFormsLogo} alt="Forms" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Forms</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={marketingSocialLogo} alt="Social" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Social</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={marketingThriveLogo} alt="Thrive" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Thrive</span>
          </div>
        </div>
      </div>
    ),
    image: marketingImg,
  },
  {
    name: "Service",
    icon: <FaHeadset className="text-xl" />,
    title: "Service",
    description: (
      <div>
        <h3 className="text-xl font-bold mb-2">Respond to inquiries and improve customer experience</h3>
        <p className="mb-4">Enable your teams to field customer support requests across channels, resolve problems quickly, and improve customer satisfaction. Offer remote support when an issue can't be solved over phone calls or live chats.</p>
        <a href="#" className="inline-block mb-4 text-red-600 font-semibold underline">Learn more</a>
        <div className="flex items-center gap-6 mt-2">
          <div className="flex flex-col items-center">
            <img src={serviceDeskLogo} alt="Desk" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Desk</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={serviceAssistLogo} alt="Assist" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Assist</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={serviceLensLogo} alt="Lens" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Lens</span>
          </div>
        </div>
      </div>
    ),
    image: serviceImg,
  },
  {
    name: "Finance",
    icon: <FaMoneyCheckAlt className="text-xl" />,
    title: "Finance",
    description: (
      <div>
        <h3 className="text-xl font-bold mb-2">Get your finances in order</h3>
        <p className="mb-4">Gain access to accounting tools that help organize your finances, track payables, and manage bills and expenses. Streamline billing processes and customer lifecycles.</p>
        <a href="#" className="inline-block mb-4 text-red-600 font-semibold underline">Learn more</a>
        <div className="flex items-center gap-6 mt-2">
          <div className="flex flex-col items-center">
            <img src={financeBooksLogo} alt="Books" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Books</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={financeInvoiceLogo} alt="Invoice" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Invoice</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={financeExpenseLogo} alt="Expense" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Expense</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={financeCheckoutLogo} alt="Checkout" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Checkout</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={financeBillingLogo} alt="Billing" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Billing</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={financePayrollLogo} alt="Payroll" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Payroll</span>
          </div>
        </div>
      </div>
    ),
    image: financeImg,
  },
  {
    name: "HR",
    icon: <FaUserTie className="text-xl" />,
    title: "HR",
    description: (
      <div>
        <h3 className="text-xl font-bold mb-2">Onboard and empower employees</h3>
        <p className="mb-4">Carry out key HR functions like finding new talent, managing employees, and building a strong organizational culture. Create policies, track time and attendance, and archive performance reviews.</p>
        <a href="#" className="inline-block mb-4 text-red-600 font-semibold underline">Learn more</a>
        <div className="flex items-center gap-6 mt-2">
          <div className="flex flex-col items-center">
            <img src={hrPeopleLogo} alt="People" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">People</span>
          </div>
          <div className="flex flex-col items-center">
            <img src={hrRecruitLogo} alt="Recruit" className="h-10 w-10 object-contain bg-white rounded" />
            <span className="text-xs mt-1">Recruit</span>
          </div>
        </div>
      </div>
    ),
    image: hrImg,
  },
  {
    name: "Operations",
    icon: <FaCogs className="text-xl" />,
    title: "Operations",
    description: (
      <div>
        <h3 className="text-xl font-bold mb-2">Manage projects and orders</h3>
        <p className="mb-4">Fulfill orders quickly, manage internal and customer-facing projects, expand your business model, and create custom apps for your unique processes. Manage orders and stock levels across multiple warehouses and channels.</p>
        <a href="#" className="inline-block mb-4 text-red-600 font-semibold underline">Learn more</a>
        <div className="flex items-center gap-6 mt-2">
          <div className="flex flex-col items-center"><img src={operationsProjectsLogo} alt="Projects" className="h-10 w-10 object-contain bg-white rounded" /><span className="text-xs mt-1">Projects</span></div>
          <div className="flex flex-col items-center"><img src={operationsSprintsLogo} alt="Sprints" className="h-10 w-10 object-contain bg-white rounded" /><span className="text-xs mt-1">Sprints</span></div>
          <div className="flex flex-col items-center"><img src={operationsInventoryLogo} alt="Inventory" className="h-10 w-10 object-contain bg-white rounded" /><span className="text-xs mt-1">Inventory</span></div>
        </div>
      </div>
    ),
    image: operationsImg,
  },
  {
    name: "eCommerce",
    icon: <FaShoppingCart className="text-xl" />,
    title: "eCommerce",
    description: (
      <div>
        <h3 className="text-xl font-bold mb-2">Build a website and sell online</h3>
        <p className="mb-4">Make your website the face of your business, and sell in combination with other tools like CRM, Desk, and Campaigns. Measure your visitors' online behavior using heatmaps and show them relevant content.</p>
        <div className="flex items-center gap-6 mt-2">
          <div className="flex flex-col items-center"><img src={ecommerceSitesLogo} alt="Sites" className="h-10 w-10 object-contain bg-white rounded" /><span className="text-xs mt-1">Sites</span></div>
          <div className="flex flex-col items-center"><img src={ecommerceLogo} alt="Commerce" className="h-10 w-10 object-contain bg-white rounded" /><span className="text-xs mt-1">Commerce</span></div>
          <div className="flex flex-col items-center"><img src={ecommercePagesenseLogo} alt="PageSense" className="h-10 w-10 object-contain bg-white rounded" /><span className="text-xs mt-1">PageSense</span></div>
        </div>
      </div>
    ),
    image: ecommerceImg,
  },
];

const HeadingBarComponent = () => {
  const [active, setActive] = useState(services[0]);
  const [fade, setFade] = useState(true);

  const handleChange = (section) => {
    setFade(false);
    setTimeout(() => {
      setActive(section);
      setFade(true);
    }, 150);
  };

  return (
    <div id="whyyou'lllovezohoone" className="px-4 sm:px-6 lg:px-8 py-10 bg-white min-h-screen bg-cover bg-center bg-no-repeat relative" style={{ backgroundImage: `url(${pattern})` }}>
      <div className="absolute inset-0 bg-white/50"/>
      <div className="max-w-screen-xl mx-auto relative z-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-10 text-gray-900">
        All your teams across departments. Better together as one.
        </h1>

        <div className="flex flex-wrap justify-center gap-3 bg-gradient-to-r from-purple-200 to-red-200 p-4 rounded-2xl mb-10">
          {services.map((section) => (
            <button
              key={section.name}
              onClick={() => handleChange(section)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm md:text-base transition-all duration-300 ease-in-out ${
                active.name === section.name
                  ? "bg-black text-white font-bold scale-105"
                  : "bg-white text-gray-800 hover:bg-gray-100"
              }`}
            >
              <span>{section.icon}</span>
              {section.name}
            </button>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-start gap-8">
          {/* Text Column */}
          <div
            className={`w-full md:w-1/2 transform mx-2 my-15 transition-all duration-300 ease-in-out ${
              fade ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">{active.title}</h2>
            <p className="text-gray-700 text-base sm:text-lg mb-4">
              {active.description}
            </p>
          </div>

          {/* Image Column */}
          <div
            className={`w-full h-full md:w-2/3 transition-all duration-300 ease-in-out ${
              fade ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="w-full h-full flex items-center justify-center p-4">
              <img
                src={active.image}
                alt={active.name}
                className="w-full max-w-full h-auto md:h-full rounded-2xl shadow-2xl shadow-purple-300 object-cover transform transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeadingBarComponent;
