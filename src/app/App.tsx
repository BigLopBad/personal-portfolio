import { Outlet, ScrollRestoration } from "react-router-dom";
import SiteHeader from "../components/shell/SiteHeader";
import SiteFooter from "../components/shell/SiteFooter";
import IconSprite from "../components/shell/IconSprite";
import "../styles/shell.css";
import "../styles/inner.css";

function App() {
  return (
    <>
      <IconSprite />
      <div id="top" />
      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter />
      <ScrollRestoration />
    </>
  );
}

export default App;
