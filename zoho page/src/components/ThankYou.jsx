import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.webp";
import Oraclelogo from "../assets/netsuitelogo.webp";
import checkmark from "../assets/checkmark.webp";

const ThankYou = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/");
  };

  return (
    <div className="bg-white min-h-screen relative">
      {/* Back Button */}
      <div className="absolute top-4 left-4">
        <button
          onClick={handleBack}
          className="bg-red-600 text-white font-bold px-4 py-2 rounded-md flex items-center hover:bg-red-700 transition duration-300 text-sm sm:text-base"
        >
          <span className="text-lg mr-2">←</span> Back
        </button>
      </div>

      {/* Header */}
      <header className="py-4 bg-white shadow-md">
        <div className="container mx-auto px-4 flex justify-between items-center flex-wrap gap-4">
          <img src={logo} alt="AGSuite Technologies" className="w-28 sm:w-32" />
          <img
            src={Oraclelogo}
            alt="Oracle NetSuite Partner"
            className="w-32 sm:w-40"
          />
        </div>
      </header>

      {/* Thank You Section */}
      <section className="bg-blue-900 py-8 text-center text-white">
        <h2 className="text-2xl sm:text-3xl font-bold">THANK YOU FOR CONTACTING US!</h2>
      </section>

      {/* Message & Links */}
      <section className="py-10">
        <div className="container mx-auto px-4 text-center">
          <img src={checkmark} alt="Success" className="mx-auto w-16 sm:w-20" />
          <h4 className="text-xl sm:text-2xl font-bold mt-6">
            The form was submitted successfully.
          </h4>
          <p className="mt-4 text-sm sm:text-base">
            Meanwhile, you can access our website:
            <a
              href="https://agsuitetech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 underline font-bold text-blue-600"
            >
              www.agsuitetech.com
            </a>
          </p>

          {/* Service Links */}
          <div className="flex flex-col md:flex-row justify-center gap-10 mt-10">
            <div className="w-full md:w-1/2">
              <ul className="list-disc list-inside text-left ml-40 space-y-2 text-blue-600 font-bold underline">
                <li>
                  <a
                    href="https://agsuitetech.com/NetSuite-ERP-&-CRM-Implementation.php"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    NetSuite ERP & CRM Implementation
                  </a>
                </li>
                <li>
                  <a
                    href="https://agsuitetech.com/netsuite-suite-commerce-service-provider.php"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Suite Commerce Implementation
                  </a>
                </li>
                <li>
                  <a
                    href="https://agsuitetech.com/NetSuite-Integration.php"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    NetSuite Integration
                  </a>
                </li>
                <li>
                  <a
                    href="https://agsuitetech.com/NetSuite-Optimization.php"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    NetSuite Optimization
                  </a>
                </li>
                <li>
                  <a
                    href="https://agsuitetech.com/NetSuite-Customization.php"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    NetSuite Customization
                  </a>
                </li>
              </ul>
            </div>

            <div className="w-full md:w-1/2">
              <ul className="list-disc list-inside text-left ml-19 space-y-2 text-blue-600 font-bold underline">
                <li>
                  <a
                    href="https://agsuitetech.com/NetSuite-Consulting.php"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    NetSuite Consulting
                  </a>
                </li>
                <li>
                  <a
                    href="https://agsuitetech.com/NetSuite-Administration.php"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    NetSuite Administration
                  </a>
                </li>
                <li>
                  <a
                    href="https://agsuitetech.com/Netsuite-Training.php"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    NetSuite Training
                  </a>
                </li>
                <li>
                  <a
                    href="https://agsuitetech.com/netsuite-openair-management-service.php"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    NetSuite OpenAir Management Support
                  </a>
                </li>
                <li>
                  <a
                    href="https://agsuitetech.com/New-Feeds.php"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    News Feeds
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-500 py-4">
        <div className="container mx-auto px-4 text-center text-white text-sm">
          <p>
            © 2025 AGSuite Technologies Pvt. Ltd. All rights reserved.
            <a
              href="https://agsuitetech.com/privacy-policy/"
              className="text-yellow-400 mx-2 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacy Policy
            </a>
            |
            <a
              href="https://agsuitetech.com/terms-and-conditions/"
              className="text-yellow-400 mx-2 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Terms and Conditions
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ThankYou;
