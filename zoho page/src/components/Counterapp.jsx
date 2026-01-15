import { FaStar, FaUsers, FaThLarge, FaNetworkWired } from 'react-icons/fa';

const Counterapp = () => {
  const count = { users: 46000, apps: 45, integrations: 1000 };

  const cardClass = "bg-white border border-gray-200 p-4 rounded-lg shadow-lg hover:shadow-xl transition-transform transform hover:scale-105";

  return (
    <section className="py-16 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-6">
        {/* <h2 className="text-4xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-red-400">
          Why Choose AgSuite as Your Zoho One Partner
        </h2> */}

        <div id="stats" className=" text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={cardClass}>
              <FaUsers className="text-4xl text-blue-500 mx-auto mb-2" />
              <h3 className="text-3xl font-bold text-gray-800">{count.users}+</h3>
              <p className="text-gray-500">Most Users in Business</p>
            </div>
            <div className={cardClass}>
              <FaThLarge className="text-4xl text-purple-500 mx-auto mb-2" />
              <h3 className="text-3xl font-bold text-gray-800">{count.apps}+</h3>
              <p className="text-gray-500">Apps Included</p>
            </div>
            <div className={cardClass}>
              <FaNetworkWired className="text-4xl text-green-500 mx-auto mb-2" />
              <h3 className="text-3xl font-bold text-gray-800">{count.integrations}+</h3>
              <p className="text-gray-500">Interoperable Integrations</p>
            </div>
          </div>

          <h3 className="text-3xl font-semibold text-gray-700 mt-6 flex justify-center items-center">
            {[...Array(4)].map((_, i) => (
              <FaStar key={i} className="text-yellow-500 mx-1" />
            ))}
            <FaStar className="text-gray-300 mx-1" />
            <span className="ml-2">4.5/5</span>
          </h3>
          <p className="text-gray-500 mt-2">
            Based on 19,000+ reviews from G2, GetApp, and Capterra
          </p>
        </div>
      </div>
    </section>
  );
};

export default Counterapp;
