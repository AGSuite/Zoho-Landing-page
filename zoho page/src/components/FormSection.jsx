import { useState, useRef } from "react";
import { FaStar } from "react-icons/fa";
import contactImg from "../assets/contactsideimg.webp"

const FormSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    businessEmail: "",
    industry: "",
    phone: "",
    companyEmployees: "",
    help: "",
    honeypot: "",
    captchaAnswer: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [captchaSolved, setCaptchaSolved] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [num1] = useState(Math.floor(Math.random() * 10) + 1);
  const [num2] = useState(Math.floor(Math.random() * 10) + 1);
  const correctAnswer = num1 + num2;
  const formRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validateForm = () => {
    const newErrors = {};
    let captchaIsValid = false;

    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.businessEmail) {
      newErrors.businessEmail = "Business Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.businessEmail)) {
      newErrors.businessEmail = "Invalid email format.";
    }
    if (!formData.industry.trim()) newErrors.industry = "Industry is required.";
    if (!formData.phone || !/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }
    if (!formData.companyEmployees.trim()) newErrors.companyEmployees = "Company Employees field is required.";
    if (!formData.help.trim()) newErrors.help = "Please specify how we can help you.";

    if (!formData.captchaAnswer.trim()) {
      newErrors.captchaAnswer = "CAPTCHA is required.";
    } else if (parseInt(formData.captchaAnswer) !== correctAnswer) {
      newErrors.captchaAnswer = "Incorrect answer, try again.";
    } else {
      captchaIsValid = true;
    }

    setCaptchaSolved(captchaIsValid);
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = validateForm();

    if (formData.honeypot) {
      alert("Spam detected!");
      return;
    }

    if (Object.keys(formErrors).length === 0 && captchaSolved) {
      setIsSubmitting(true);
      setIsSubmitted(true);

      setTimeout(() => {
        setIsSubmitting(false);
      }, 2000);

      setTimeout(() => {
        setIsSubmitted(false);
      }, 4000); // Hide message after 4 seconds

      setFormData({
        name: "",
        businessEmail: "",
        industry: "",
        phone: "",
        companyEmployees: "",
        help: "",
        honeypot: "",
        captchaAnswer: "",
      });
      setErrors({});
    } else {
      setErrors(formErrors);
    }
  };

  return (
    <section id="contact" className="relative py-16 bg-cover bg-center flex flex-col md:flex-row items-center justify-center min-h-screen px-6 bg-gray-100">
      <div className="w-full md:w-1/2 p-6">
        <img src={contactImg} alt="Zoho One" className="rounded-2xl shadow-lg w-full" />
      </div>

      <form ref={formRef} onSubmit={handleSubmit} className="w-full md:w-1/2 bg-white border border-gray-300 rounded-2xl p-8 shadow-lg space-y-4">
        <h1 className="text-4xl font-extrabold text-gray-800 text-center">Get in Touch with Zoho One</h1>

        <input type="text" name="honeypot" value={formData.honeypot} onChange={handleChange} style={{ display: "none" }} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Your Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" className="w-full p-2 border rounded-lg" />
            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Mobile Number</label>
            <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter your number" className="w-full p-2 border rounded-lg" />
            {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Business Email</label>
          <input type="email" name="businessEmail" value={formData.businessEmail} onChange={handleChange} placeholder="Enter your email" className="w-full p-2 border rounded-lg" />
          {errors.businessEmail && <p className="text-red-500 text-sm">{errors.businessEmail}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">How can we help you?</label>
          <textarea name="help" value={formData.help} onChange={handleChange} placeholder="Describe your needs" className="w-full p-2 border rounded-lg" rows="4"></textarea>
          {errors.help && <p className="text-red-500 text-sm">{errors.help}</p>}
        </div>

        <div className="flex items-center space-x-2">
          <label className="block text-sm font-medium">Solve: {num1} + {num2} = </label>
          <input type="text" name="captchaAnswer" value={formData.captchaAnswer} onChange={handleChange} className="p-2 border rounded-lg w-20" />
          {errors.captchaAnswer && <p className="text-red-500 text-sm">{errors.captchaAnswer}</p>}
        </div>

        <button type="submit" disabled={isSubmitting} className="w-full py-3 text-white font-bold rounded-lg transition duration-300 bg-blue-500 hover:bg-blue-600">
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>

        {/* Success Message */}
        {isSubmitted && (
          <div className="mt-4 text-green-600 text-center font-semibold bg-green-100 p-3 rounded-lg">
            ✅ Form submitted successfully!
          </div>
        )}

        <div className="flex mt-4">
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />
          <FaStar className="text-gray-300" />
        </div>
        <span className="text-sm text-gray-700">4.5/5 based on 19,000+ reviews</span>
      </form>
    </section>
  );
};

export default FormSection;
