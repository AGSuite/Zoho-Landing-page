import { useState } from "react";
import bgimg from "../assets/redblackbg.webp";
import { useNavigate } from "react-router-dom";
import zohoadvance from "../assets/zohoadvance.png";
import agsuitelogo from "../assets/logo.webp";
import goldenKitty from "../assets/golden-kitty.svg";
import g2Logo from "../assets/G2 img.svg";

const HeroSection = () => {
  const initialFormData = {
    Name: "",
    CompanyName: "",
    Email: "",
    Phone: "",
    CountryCode: "+91",
    Role: "",
    AnnualRevenue: "",
    HeardAboutUs: "",
    HowCanWeHelp: "",
    website: "", // honeypot field

  };

  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
 
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "Phone") {
      const cleanValue = value.replace(/\D/g, "");
      if (cleanValue.length <= 15) {
        setFormData((prev) => ({ ...prev, Phone: cleanValue }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const validateForm = () => {
    const invalidDomains = /@(gmail\.com|yahoo\.com|outlook\.com|live\.com)$/i;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const phoneLength = formData.Phone.length;
    const formErrors = {};

    if (formData.website) {
      formErrors.website = "Spam bot detected.";
    }

    if (!formData.Name) formErrors.Name = "Name is mandatory.";
    if (!formData.CompanyName) formErrors.CompanyName = "Company Name is mandatory.";
    if (!formData.Email) {
      formErrors.Email = "Business Email is mandatory.";
    } else if (!emailRegex.test(formData.Email)) {
      formErrors.Email = "Please enter a valid email address.";
    } else if (invalidDomains.test(formData.Email)) {
      formErrors.Email = "Please use your business email address.";
    }

    if (!formData.Phone || phoneLength < 6 || phoneLength > 15) {
      formErrors.Phone = "Enter a valid phone number (6 to 15 digits).";
    }

    if (!formData.Role) formErrors.Role = "Role is mandatory.";
    if (!formData.AnnualRevenue) formErrors.AnnualRevenue = "Annual Revenue is mandatory.";
    if (!formData.HowCanWeHelp) formErrors.HowCanWeHelp = "This field is mandatory.";

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
  
    setIsSubmitting(true);
    const fullPhone = `${formData.CountryCode}${formData.Phone}`;
    const payload = { ...formData, Phone: fullPhone };
  
    try {
      const response = await fetch("http://localhost:5000/api/send-email-crm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
  
      const result = await response.json();
  
      if (response.ok && result.message === "Emails sent successfully") {
        // Push form data to Google Tag Manager
        if (window && window.dataLayer) {
          window.dataLayer.push({
            event: "formSubmission",
            formData: {
              name: formData.Name,
              email: formData.Email,
              phone: fullPhone,
              company: formData.CompanyName,
              role: formData.Role,
              revenue: formData.AnnualRevenue,
              source: formData.HeardAboutUs,
              helpText: formData.HowCanWeHelp,
            },
          });
        }
  
        setFormData(initialFormData);
        navigate("/thank-you");
      } else {e
        alert("Something went wrong while submitting. Please try again.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert("Server error. Please check your connection or try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <section style={{ backgroundColor: '#fffafe' }}
  id="home"
  className="relative flex flex-col lg:flex-row px-4 md:px-8 lg:px-10 py-10 bg-cover bg-center bg-gradient-to-br from-pink-100 via-orange-50 to-gray-50"
>
  {/* Corner Gradient Effects */}
  {/* <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
    <span className="absolute w-40 h-40 bg-gradient-to-br from-red-400 to-pink-400 opacity-20 rounded-full blur-2xl -top-10 -left-10"></span>
  </div> */}

      {/* Left Info Block */}
      <div className="flex flex-col justify-center w-full lg:w-1/2 text-white rounded-2xl space-y-6 p-4 mb-9 lg:mb-0 z-10">
        {/* Short Award Line */}
        <div className="flex flex-row items-center gap-2 mb-3 px-3 py-1 border border-red-200 rounded-full bg-white/80 shadow-sm w-fit">
          <img src={goldenKitty} alt="Golden Kitty" className="h-6 w-8" />
          <span className="text-sm font-semibold text-gray-700 ml-1 mr-2">Product of the Year</span>
          <img src={g2Logo} alt="G2 Logo" className="h-6 w-30 mx-1" />
          <span className="text-sm font-semibold text-gray-700 ml-2">4.6 Rating</span>
        </div>
        <h1 className="text-5xl font-bold text-gray-900 ">
        <span className="text-transparent bg-clip-text bg-gradient-to-br from-red-500  to-red-400">
ZOHO ONE</span> – <span className="text-transparent text-4xl bg-clip-text bg-gradient-to-br from-gray-900 from-20% via-gray-950 via-30% to-gray-900">Unified Cloud ERP for Smarter Business.</span>
        </h1>
        <p className="mt-3 text-lg text-gray-800">
          Zoho One offers 55+ integrated apps to manage your entire business on a single platform.
          Streamline operations, automate workflows, and centralize data across every department.<br/>
          <br/>
          Boost productivity, improve decision-making, and scale smarter with a unified business suite.
          At AGSuite Technologies, we tailor Zoho One to fit your processes—boosting efficiency, automation, and growth.
        </p>
        
        <div className="flex items-center gap-4 mt-4 my-5">
          <p><span className="text-transparent text-2xl font-bold bg-clip-text bg-gradient-to-br  from-gray-500 via-gray-800 to-gray-400">Official ZOHO Advance Partner</span></p>
        {/* <img src={agsuitelogo} alt="AGSuite Logo" className="h-15 w-45" /> */}
          <img src={zohoadvance} alt="Zoho Advance Logo" className="h-16 w-auto" />
         
        </div>
      </div>
      {/* Right Form Block */}
      <div
  id="form"
  className="w-full lg:w-2/3 bg-gradient-to-br from-gray-100  to-gray-100 border-red-200 border-1 p-6 shadow-lg rounded-xl max-w-xl mx-auto"
>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 text-center mb-6">
          Get a Free Consultation Now!
        </h2>
  
        <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { name: "Name", placeholder: "Name *" },
            { name: "CompanyName", placeholder: "Company Name *" },
            { name: "Email", placeholder: "Business Email *", type: "email" },
            { name: "Role", placeholder: "Role *" }
          ].map(({ name, placeholder, type = "text" }) => (
            <div key={name} className="flex flex-col">
              <input
                type={type}
                name={name}
                id={name}
                value={formData[name]}
                onChange={handleChange}
                placeholder={placeholder}
                className="px-4 py-2 border-gray-300 rounded-lg border-1 bg-white placeholder-black"
                required
              />
              {errors[name] && <p className="text-red-500 text-sm">{errors[name]}</p>}
            </div>
          ))}
  
          {/* Phone & Revenue */}
          <div className="md:col-span-2 flex flex-col md:flex-row gap-3">
    {/* Phone */}
    <div className="flex flex-col w-full md:w-1/2">
      <div className="flex w-full">
        <select
          name="CountryCode"
          id="CountryCode"
          value={formData.CountryCode}
          onChange={handleChange}
          className="bg-white border-gray-300 border-1 rounded-l-lg w-16 text-sm outline-none"
        >
          {/* Country options */}
          <option value="+1">US +1</option>
    <option value="+44">UK +44</option>
    <option value="+91">IN +91</option>
    <option value="+61">AU +61</option>
    <option value="+81">JP +81</option>
    <option value="+49">DE +49</option>
    <option value="+33">FR +33</option>
    <option value="+86">CN +86</option>
    <option value="+39">IT +39</option>
    <option value="+7">RU +7</option>
    <option value="+55">BR +55</option>
    <option value="+34">ES +34</option>
    <option value="+82">KR +82</option>
    <option value="+31">NL +31</option>
    <option value="+46">SE +46</option>
    <option value="+47">NO +47</option>
    <option value="+41">CH +41</option>
    <option value="+380">UA +380</option>
    <option value="+351">PT +351</option>
    <option value="+48">PL +48</option>
    <option value="+65">SG +65</option>
    <option value="+60">MY +60</option>
    <option value="+66">TH +66</option>
    <option value="+971">AE +971</option>
    <option value="+92">PK +92</option>
    <option value="+880">BD +880</option>
    <option value="+20">EG +20</option>
    <option value="+254">KE +254</option>
    <option value="+27">ZA +27</option>
    <option value="+63">PH +63</option>
    <option value="+62">ID +62</option>
    <option value="+98">IR +98</option>
    <option value="+964">IQ +964</option>
    <option value="+961">LB +961</option>
    <option value="+94">LK +94</option>
    <option value="+353">IE +353</option>
    <option value="+43">AT +43</option>
    <option value="+32">BE +32</option>
    <option value="+90">TR +90</option>
    <option value="+45">DK +45</option>
    <option value="+48">PL +48</option>
    <option value="+420">CZ +420</option>
    <option value="+421">SK +421</option>
    <option value="+36">HU +36</option>
    <option value="+40">RO +40</option>
    <option value="+386">SI +386</option>
    <option value="+385">HR +385</option>
    <option value="+381">RS +381</option>
    <option value="+382">ME +382</option>
    <option value="+357">CY +357</option>
    <option value="+371">LV +371</option>
    <option value="+370">LT +370</option>
    <option value="+372">EE +372</option>
    <option value="+994">AZ +994</option>
    <option value="+995">GE +995</option>
    <option value="+374">AM +374</option>
    <option value="+975">BT +975</option>
          {/* ... other options */}
        </select>
        <input
          type="tel"
          name="Phone"
          id="Phone"
          value={formData.Phone}
          onChange={handleChange}
          placeholder="Mobile *"
          className="flex-1 px-2 py-2 border-gray-300 border-1 w-s md:w-s rounded-r-lg bg-white placeholder-black"
          required
        />
      </div>
      {errors.Phone && (
        <p className="text-red-500 text-sm mt-1">{errors.Phone}</p>
      )}
    </div>

    {/* Revenue */}
    <div className="flex flex-col w-full md:w-1/2">
      <select
        name="AnnualRevenue"
        id="AnnualRevenue"
        value={formData.AnnualRevenue}
        onChange={handleChange}
        className="px-4 py-2 border-gray-300 border-1 rounded-lg bg-white w-full"
        required
      >
        <option value="">Annual Revenue *</option>
        <option value="5M - 10M">$5M - $10M</option>
        <option value="10M - 50M">$10M - $50M</option>
        <option value="50M - 100M">$50M - $100M</option>
        <option value="100M - 200M">$100M - $200M</option>
        <option value="200M - 300M">$200M - $300M</option>
        <option value="300M - 400M">$300M - $400M</option>
        <option value="400M - 500M">$400M - $500M</option>
      </select>
      {errors.AnnualRevenue && (
        <p className="text-red-500 text-sm mt-1">{errors.AnnualRevenue}</p>
      )}
    </div>
  </div>

    
          {/* How did you hear about us */}
          <div className="col-span-1 md:col-span-2 flex flex-col">
            <select
              name="HeardAboutUs"
              id="HeardAboutUs"
              value={formData.HeardAboutUs}
              onChange={handleChange}
              className="px-4 py-2 border-gray-300 border-1  rounded-lg bg-white"
            >
              <option value="">How did you hear about us?</option>
              <option value="Google">Google</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Referral">Referral</option>
              <option value="Other">Other</option>
            </select>
          </div>
    
          {/* Honeypot Field */}
          <input type="text" name="website" value={formData.website} onChange={handleChange} className="hidden" autoComplete="off" />
    
          {/* Textarea */}
          <div className="col-span-1 md:col-span-2 flex flex-col">
            <textarea
              name="HowCanWeHelp"
              id="HowCanWeHelp"
              value={formData.HowCanWeHelp}
              onChange={handleChange}
              placeholder="How We Can Help! *"
              className="px-4 py-2 border-gray-300 border-1 rounded-lg bg-white placeholder-black"
              rows="4"
              required
            ></textarea>
            {errors.HowCanWeHelp && <p className="text-red-500 text-sm">{errors.HowCanWeHelp}</p>}
          </div>
    
          {/* Submit Button */}
          <div className="col-span-1 md:col-span-2 flex justify-center">
            <button
              type="submit"
              className="px-6 py-3 text-lg bg-red-500  w-70 text-white font-extrabold border-1  border-gray-300 rounded-3xl hover:text-black hover:bg-white"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Book Free Consultation"}
            </button>
          </div>
        </form>
      </div>
    </section>
    
  );
};

export default HeroSection;
