import "@hoku/ui/dist/index.css";
import "./assets/main.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Route, Routes } from "react-router";
import { Entries, PreFlight, SignIn } from "./pages";
import AuthContextProvider from "./lib/contexts/auth.context";
import SocketHandler from "./components/socket-handler";
import EntriesHandler from "./components/entries-handler";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SocketHandler />
    <EntriesHandler />

    <HashRouter>
      <AuthContextProvider>
        <Routes>
          <Route index element={<PreFlight />} />

          <Route path="entries" element={<Entries />} />

          <Route path="auth">
            <Route path="sign-in" element={<SignIn />} />
          </Route>
        </Routes>
      </AuthContextProvider>
    </HashRouter>
  </StrictMode>,
);
