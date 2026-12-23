import { createBrowserRouter } from "react-router-dom";
import App from "./App";

import Home from "../pages/Home";
import About from "../pages/About";
import Projects from "../pages/Projects";
import Expertise from "../pages/Expertise";
import Archive from "../pages/Archive";
import Contact from "../pages/Contact";
import ProjectDetail from "../pages/ProjectDetail";
import NotFound from "../pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "projects", element: <Projects /> },
      { path: "projects/:slug", element: <ProjectDetail /> },
      { path: "expertise", element: <Expertise /> },
      { path: "archive", element: <Archive /> },
      { path: "contact", element: <Contact /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
