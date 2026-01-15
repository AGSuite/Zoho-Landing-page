import crmplus1 from '../assets/crmplus5.png';
import serviceplus1 from '../assets/serviceplus1.png';
import financeplus1 from '../assets/finance2.png';
import peopleplus1 from '../assets/peopleplus2.png';
import workplace1 from '../assets/workplace3.png';
import marketingplus1 from '../assets/marketingplus1.png';
import projectplus1 from '../assets/projectplus1.png';

const SuiteAppCard = ({ title, description, icon, bgColor }) => {
    return (
      <div className={`flex flex-col lg:flex-row gap-4 lg:gap-6 p-5 xl:p-7
       hover:cursor-default rounded-lg group transition duration-300 z-20 hover:z-30
        shadow-md shadow-transparent hover:shadow-gray-100/40 border border-transparent
         hover:border-gray-200 hover:-translate-y-2 overflow-hidden relative ${bgColor}`}>
        <div className="absolute w-40 h-10 rounded-full border-8 border-sky-600/20 blur-md -z-10 -top-1 right-5 rotate-45" />
        <div className="flex min-w-max items-start">
          <div className="p-1.5 rounded-full shadow-sm relative bg-gradient-to-br from-gray-100 to-neutral-300">
            <div className="bg-white rounded-full p-3 flex">
              <img src={icon} alt={title + ' icon'} className="w-10 h-10" />
            </div>
          </div>
        </div>
        <div className="space-y-5 flex flex-col md:flex-1 relative">
          <h2 className="text-xl font-semibold text-gray-900">
            {title}
          </h2>
          <p className="text-gray-700 text-justify line-clamp-3">
            {description}
          </p>
          <a href="#home" className="text-sky-700 flex items-center gap-x-3 w-max">
            Try now
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </div>
    )
  }
  
  const suiteAppData = [
    {
      id: 1,
      title: "CRM Plus",
      description: "Unified platform to deliver top-notch customer experience.",
      icon: crmplus1,
      bgColor: "bg-blue-50"
    },
    {
      id: 2,
      title: "Service Plus",
      description: "Unified platform for customer service and support teams.",
      icon: serviceplus1,
      bgColor: "bg-green-50"
    },
    {
      id: 3,
      title: "Finance Plus",
      description: "All-in-one suite to manage your operations and finances.",
      icon: financeplus1,
      bgColor: "bg-yellow-50"
    },
    {
      id: 4,
      title: "People Plus",
      description: "Comprehensive HR platform for seamless employee experiences.",
      icon: peopleplus1,
      bgColor: "bg-pink-50"
    },
    {
      id: 5,
      title: "Workplace",
      description: "Application suite built to improve team productivity and collaboration.",
      icon: workplace1,
      bgColor: "bg-purple-50"
    },
    {
      id: 6,
      title: "Marketing Plus",
      description: "Unified marketing platform for marketing teams.",
      icon: marketingplus1,
      bgColor: "bg-orange-50"
    },
    {
      id: 7,
      title: "Projects Plus",
      description: "Unified project management platform for intelligent, data-driven work.",
      icon: projectplus1,
      bgColor: "bg-teal-50"
    }
  ]
  
  const SuiteApp = () => {
    return (
      <section className="py-10">
        <div className="max-w-7xl  px-5 sm:px-10 md:px-12 lg:px-5 flex flex-col items-center gap-10 xl:gap-14">
          <div className="flex flex-col gap-5">
            <div className="space-y-10 text-center">
              <h1 className="font-bold text-gray-800 text-4xl ">Zoho Suite: All-in-One Business Solutions to Power Every Team</h1>
            </div>
            <p className="text-gray-700 text-center">Explore our powerful solutions designed for every business need.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {
              suiteAppData.map(service => (
                <SuiteAppCard key={service.id} {...service} />
              ))
            }
          </div>
        </div>
      </section>
    )
  }
  
  export default SuiteApp;
  