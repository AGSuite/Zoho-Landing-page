import { useEffect } from "react";

const ZohoChatbot = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.innerHTML = `window.$zoho=window.$zoho || {};
      $zoho.salesiq=$zoho.salesiq||{ready:function(){}}`;
    document.body.appendChild(script);

    const scriptSrc = document.createElement("script");
    scriptSrc.src = "https://salesiq.zohopublic.in/widget?wc=siq35ed179fbb63b96bebd9bc669caab3cc7ab9252873ae18a7fd3bac7692c8ff19";
    scriptSrc.id = "zsiqscript";
    scriptSrc.defer = true;
    document.body.appendChild(scriptSrc);
  }, []);

  return null; // No UI needed, just loads the chatbot script
};

export default ZohoChatbot;
