const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white text-center py-4 border-2 border-red-200 text-sm">
      <p className="px-4">
        © 2025 AGSuite Technologies Pvt. Ltd. All rights reserved.{" "}
        <a
          href="https://agsuitetech.com/privacy-policy/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-yellow-300 hover:underline"
        >
          Privacy Policy
        </a>{" "}
        |{" "}
        <a
          href="https://agsuitetech.com/terms-and-conditions/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-yellow-300 hover:underline"
        >
          Terms and Conditions
        </a>
      </p>
    </footer>
  );
};

export default Footer;
