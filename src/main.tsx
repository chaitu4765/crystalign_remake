import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { accessoriesUrl } from "./lib/accessories";

function followLegacyAccessoriesLink() {
  if (window.location.pathname !== "/" || window.location.hash !== "#products") return false;
  window.location.replace(accessoriesUrl + window.location.search);
  return true;
}

if (!followLegacyAccessoriesLink()) {
  window.addEventListener("hashchange", followLegacyAccessoriesLink);
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}
