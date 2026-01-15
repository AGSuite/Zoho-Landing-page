const NetSuiteinfo = () => {
  const scrollToHome = () => {
    const homeSection = document.getElementById("home");
    if (homeSection) {
      homeSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="bg-gray-100 py-20 px-4 md:px-20 text-gray-800">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl p-10 md:p-16">
    

        {/* Main Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
          How Much Does Oracle NetSuite ERP Cost?
        </h2>

        {/* Paragraphs */}
        <p className="text-lg md:text-xl text-left leading-relaxed mb-4">
          Companies of every size, from pre-revenue startups to fast-growing businesses,
          have made the move to NetSuite. Looking for a better way to run your business
          but wondering about the cost?
        </p>
        <p className="text-md md:text-lg text-left leading-relaxed mb-4">
          Users subscribe to NetSuite for an annual license fee. Your license is made up
          of three main components: core platform, optional modules, and the number of users.
          There is also a one-time implementation fee for initial setup.
        </p>
        <p className="text-md md:text-lg text-left leading-relaxed mb-4">
          As your business grows, you can easily activate new modules and add users —
          that’s the beauty of cloud software.
        </p>
        <p className="text-md md:text-lg text-left leading-relaxed mb-8 font-medium">
          Get started now with Industry Editions of NetSuite ERP that include accounting
          capabilities and modules to address industry-specific needs.
        </p>

        {/* Gradient Button */}
        <div className="flex justify-center">
          <button
            onClick={scrollToHome}
            className="bg-gradient-to-r from-red-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold px-8 py-3 rounded-full transition duration-300 shadow-lg hover:shadow-xl"
          >
            Get Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default NetSuiteinfo;
