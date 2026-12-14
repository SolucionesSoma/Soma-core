import { lazy, Suspense } from "react";
import HomePage from "./pages/HomePage";

const HopiPage = lazy(() => import("./pages/hopi/HopiPage"));
const OrbitPage = lazy(() => import("./pages/orbit/OrbitPage"));
const AtlasPage = lazy(() => import("./pages/atlas/AtlasPage"));
const AtlasBiPage = lazy(() => import("./pages/atlas-bi/AtlasBiPage"));
const RelayPage = lazy(() => import("./pages/relay/RelayPage"));

export default function App() {
  const isHopi = /^\/productos\/hopi\/?$/.test(window.location.pathname);
  if (isHopi)
    return (
      <Suspense
        fallback={
          <main className="route-loading" aria-busy="true" aria-label="Hopi" />
        }
      >
        <HopiPage />
      </Suspense>
    );
  const isOrbit = /^\/productos\/orbit\/?$/.test(window.location.pathname);
  const isNexo = /^\/productos\/nexo\/?$/.test(window.location.pathname);
  const isAtlas = /^\/productos\/atlas\/?$/.test(window.location.pathname);
  const isRelay = /^\/productos\/relay\/?$/.test(window.location.pathname);
  if (isOrbit)
    return (
      <Suspense
        fallback={
          <main
            className="route-loading"
            aria-busy="true"
            aria-label="Cargando Orbit"
          />
        }
      >
        <OrbitPage />
      </Suspense>
    );
  if (isNexo)
    return (
      <Suspense
        fallback={
          <main
            className="route-loading"
            aria-busy="true"
            aria-label="Cargando Nexo"
          />
        }
      >
        <AtlasPage />
      </Suspense>
    );
  if (isAtlas)
    return (
      <Suspense
        fallback={
          <main
            className="route-loading"
            aria-busy="true"
            aria-label="Cargando Atlas"
          />
        }
      >
        <AtlasBiPage />
      </Suspense>
    );
  if (isRelay)
    return (
      <Suspense
        fallback={
          <main
            className="route-loading"
            aria-busy="true"
            aria-label="Cargando Relay"
          />
        }
      >
        <RelayPage />
      </Suspense>
    );
  return <HomePage />;
}
