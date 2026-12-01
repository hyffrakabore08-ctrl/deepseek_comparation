import { useCallback, useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Destinations } from "./pages/Destinations";
import { Contact } from "./pages/Contact";

const pageTitles: Record<string, string> = {
  "/": "Odyssée — Voyages sur-mesure sous le soleil",
  "/destinations": "Destinations — Odyssée, voyages sur-mesure",
  "/contact": "Contact — Odyssée, écrivons la suite",
};

function readRoute() {
  const hash = window.location.hash.replace(/^#/, "");
  if (hash === "" || hash === "/") return "/";
  return hash;
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [prefillDestination, setPrefillDestination] = useState<string | null>(null);
  const [focusDestination, setFocusDestination] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(readRoute());
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.title = pageTitles[route] ?? pageTitles["/"];
  }, [route]);

  const navigate = useCallback(
    (path: string) => {
      if (path === "/#approche") {
        if (window.location.hash !== "#/") {
          window.location.hash = "/";
        }
        window.setTimeout(() => {
          document.getElementById("approche")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 180);
        return;
      }

      const targetHash = path === "/" ? "#/" : `#${path}`;
      if (window.location.hash === targetHash) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      window.location.hash = path === "/" ? "/" : path;
    },
    []
  );

  const goCompass = useCallback(() => {
    if (window.location.hash !== "#/" && window.location.hash !== "") {
      window.location.hash = "/";
      window.setTimeout(() => {
        document.getElementById("compass")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 200);
      return;
    }
    document.getElementById("compass")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const planTrip = useCallback(
    (destination?: string) => {
      setPrefillDestination(destination ?? null);
      navigate("/contact");
    },
    [navigate]
  );

  const discoverDestination = useCallback(
    (destinationId: string) => {
      setFocusDestination(destinationId);
      navigate("/destinations");
    },
    [navigate]
  );

  const handleFocusHandled = useCallback(() => {
    setFocusDestination(null);
  }, []);

  return (
    <div className="grain flex min-h-screen flex-col bg-sand-50">
      <a
        href="#contenu"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("contenu")?.scrollIntoView({ behavior: "smooth" });
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-clay-500 focus:px-4 focus:py-2 focus:text-sm focus:text-sand-50"
      >
        Aller au contenu
      </a>

      <Header
        route={route}
        navigate={navigate}
        goCompass={goCompass}
        onPlan={planTrip}
      />

      <div id="contenu" className="flex-1">
        {route === "/destinations" ? (
          <Destinations
            onPlan={planTrip}
            onQuiz={goCompass}
            focusId={focusDestination}
            onFocusHandled={handleFocusHandled}
          />
        ) : route === "/contact" ? (
          <Contact prefill={prefillDestination} navigate={navigate} />
        ) : (
          <Home navigate={navigate} onPlan={planTrip} onDiscover={discoverDestination} />
        )}
      </div>

      <Footer navigate={navigate} goCompass={goCompass} />
    </div>
  );
}
