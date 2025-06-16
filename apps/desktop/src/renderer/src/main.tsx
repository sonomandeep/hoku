import "@hoku/ui/dist/index.css";
import "./assets/main.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import KeyboardListener from "./components/keyboard-listener";
import { Home } from "./pages";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <KeyboardListener />

    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />

        <Route path="auth">
          <Route path="sign-in" element={<main>Sign In</main>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
