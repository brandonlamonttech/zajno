import React from "react";
import styles from "./App.module.css";
import HomePage from "./pages/Home/Home.jsx";
import WorkPage from "./pages/Work/WorkPage.jsx";
import StudioPage from "./pages/Studio/StudioPage.jsx";
import ServicesPage from "./pages/Services/ServicesPage.jsx";
import CaseStudyPage from "./pages/CaseStudy/CaseStudyPage.jsx";
import ContactPage from "./pages/Contact/ContactPage.jsx";

function normalizePath(pathname) {
  if (!pathname || pathname === "/index.html") return "/";
  return pathname.replace(/\/$/, "") || "/";
}

function useRoutePath() {
  const [path, setPath] = React.useState(() => normalizePath(window.location.pathname));

  React.useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname));
    const onClick = (event) => {
      const link = event.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      const url = new URL(link.href);
      if (url.origin !== window.location.origin || link.target) return;
      event.preventDefault();
      const nextPath = normalizePath(url.pathname);
      window.history.pushState({}, "", nextPath);
      setPath(nextPath);
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    window.addEventListener("popstate", onPop);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return path;
}

function CurrentPage({ path }) {
  if (path === "/") return <HomePage />;
  if (path === "/work") return <WorkPage />;
  if (path === "/studio") return <StudioPage />;
  if (path === "/services" || path.startsWith("/services/") || path.startsWith("/industry")) {
    return <ServicesPage path={path} />;
  }
  if (path === "/contact") return <ContactPage />;
  if (path.startsWith("/work/")) return <CaseStudyPage path={path} />;
  return <WorkPage />;
}

export default function App() {
  const path = useRoutePath();

  if (!path.startsWith("/react-rebuild")) {
    return (
      <iframe
        className={styles.exactFrame}
        src="/zajno_exact/index.html"
        title="Zajno exact reference clone"
      />
    );
  }

  return (
    <>
      <div className={styles.loader} aria-hidden="true">
        <span>0</span>
      </div>
      <div className={styles.cursor} aria-hidden="true" />
      <div className={styles.pageShell}>
        <CurrentPage path={path} />
      </div>
    </>
  );
}
