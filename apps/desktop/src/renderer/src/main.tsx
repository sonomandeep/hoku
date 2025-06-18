import "@hoku/ui/dist/index.css";
import "./assets/main.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Route, Routes } from "react-router";
import { Hidden, Entries, PreFlight, SignIn } from "./pages";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        <Route index element={<PreFlight />} />

        <Route path="entries" element={<Entries />} />
        <Route path="hidden" element={<Hidden />} />

        <Route path="auth">
          <Route path="sign-in" element={<SignIn />} />
        </Route>
      </Routes>
    </HashRouter>
  </StrictMode>,
);
