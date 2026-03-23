import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./app/App.tsx";

import { StoreProvider } from "./app/providers.tsx";

createRoot(document.getElementById("root")!).render(
  <StoreProvider>
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  </StoreProvider>,
);
