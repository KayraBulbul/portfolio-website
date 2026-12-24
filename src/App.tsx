import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Keys from "./components/Keys";

import Home from "./pages/Home";
import Devlog from "./pages/Devlog";
import DevlogPost from "./pages/DevlogPost";
import ProjectArchive from "./pages/ProjectArchive";
import ProjectDetail from "./pages/ProjectDetail";
import NotFound from "./pages/NotFound";

// Builds drop this branch, so the switcher never ships.
const Palettes = import.meta.env.DEV ? lazy(() => import("./dev/Palettes")) : null;

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <div className="shell">
      <ScrollManager />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/devlog" element={<Devlog />} />
          <Route path="/devlog/:slug" element={<DevlogPost />} />
          <Route path="/projects" element={<ProjectArchive />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Keys />
      {Palettes && (
        <Suspense>
          <Palettes />
        </Suspense>
      )}
    </div>
  );
}
