import { useEffect } from "react";

const Smartsupp = () => {
useEffect(() => {
if (document.getElementById("smartsupp-loader")) return;

window._smartsupp = window._smartsupp || {};
window._smartsupp.key =
  "2ca2cbfe4496c46e880003bfd501e8d57f52dc85";

window.smartsupp =
  window.smartsupp ||
  function () {
    window.smartsupp._.push(arguments);
  };

window.smartsupp._ = window.smartsupp._ || [];

const script = document.createElement("script");

script.id = "smartsupp-loader";
script.type = "text/javascript";
script.async = true;
script.charset = "utf-8";
script.src = "https://www.smartsuppchat.com/loader.js?";

const firstScript = document.getElementsByTagName("script")[0];

firstScript.parentNode.insertBefore(script, firstScript);

}, []);

return null;
};

export default Smartsupp;