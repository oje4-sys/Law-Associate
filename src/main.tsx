import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import { RepositoryProvider } from "./context/RepositoryContext";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <HashRouter>
      <RepositoryProvider>
        <App />
      </RepositoryProvider>
    </HashRouter>
  </React.StrictMode>,
);
