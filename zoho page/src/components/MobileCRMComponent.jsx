import zohoimg from "../assets/zohoimg.webp";
import zohoappbg from "../assets/zohoappbg.webp";
import agsuitebgg from "../assets/agsuitebgg.webp";

const MobileCRMComponent = () => {
  return (
    <>
      {/* Section 1: Mobile CRM */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 p-6 bg-pink-50">
        <div className="w-full md:w-1/2">
          <img
            src={zohoimg}
            alt="Mobile CRM"
            className="w-full h-fit transition-transform duration-500 ease-in-out transform hover:scale-105 animate-fade-up"
          />
        </div>
        <div className="w-full md:w-2/3 animate-fade-right">
          <h1 className="text-3xl font-bold mb-10 text-blue-600">Explore on All Devices On-the-Go 🚀</h1>
          <p className="text-gray-700 mb-4">
            Stay connected, responsive, and efficient with Zoho’s mobile CRM solutions—accessible anytime, anywhere, on any device.
          </p>
          <ul className="list-disc pl-5 text-gray-700 mb-4">
            <li><strong>Industry-Specific CRMs:</strong> Real Estate, Healthcare, Education, Hospitality, Insurance, Immigration, and Dealerships.</li>
            <li><strong>Real-Time Access:</strong> Manage leads, track KPIs, and make data-driven decisions on the move.</li>
            <li><strong>Boost Sales Efficiency:</strong> Quick responses mean no missed opportunities or unhappy clients.</li>
          </ul>
          <p className="font-semibold text-gray-800">Your Business, Your Rules—No Boundaries. 🌍</p>
        </div>
      </div>

      {/* Section 2: Empower Your Business */}
      <div className="flex items-center gap-6 p-6 bg-pink-50">
        <div className="w-1/2">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Empower Your Business with Zoho One 🚀</h1>
          <p className="text-lg text-gray-600 mb-4">
            Discover the all-in-one suite that streamlines your operations, boosts productivity,
            and scales your business efficiently. Get a free demo today!
          </p>
          <ul className="list-disc pl-5 text-gray-700">
            <li><strong>Unified Platform:</strong> Integrate sales, marketing, finance, and more seamlessly.</li>
            <li><strong>Business Automation:</strong> Save time with smart workflows and process automation.</li>
            <li><strong>Scalable Solutions:</strong> Grow your business effortlessly with flexible tools.</li>
          </ul>
        </div>

        <div className="w-1/2">
          <img
            src={zohoappbg}
            alt="Zoho App"
            className="rounded-4xl w-full h-auto transition-transform duration-500 ease-in-out transform hover:scale-105"
          />
        </div>
      </div>

      {/* Section 3: AGSuite Expertise */}
      <div className="flex items-center gap-6 p-6 bg-pink-50">
        <div className="w-1/2">
          <img
            src={agsuitebgg}
            alt="Zoho Analytics"
            className="rounded-4xl w-full h-auto transition-transform duration-500 ease-in-out transform hover:scale-105"
          />
        </div>

        <div className="w-1/2">
          <h1 className="text-4xl font-bold text-purple-700 mb-4">Unleash Growth with AGSuite Expertise 🚀</h1>
          <p className="text-lg text-gray-700 mb-4">
            Partner with AGSuite, a Zoho Advanced Partner, to maximize your Zoho One investment. Our tailored solutions and strategic insights help you achieve business excellence.
          </p>
          <ul className="list-disc pl-5 text-gray-700">
            <li><strong>Custom Solutions:</strong> Tailored Zoho implementations to fit your unique needs.</li>
            <li><strong>Expert Consultation:</strong> Leverage our expertise for strategic growth.</li>
            <li><strong>End-to-End Support:</strong> From setup to optimization, we’ve got you covered.</li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default MobileCRMComponent;
