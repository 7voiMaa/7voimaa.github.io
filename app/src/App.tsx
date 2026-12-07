import { useCallback, useEffect, useState } from "react";
import { Cosmos, PageFade, SplashScreen } from "./components/Atmosphere";
import { useHash } from "./components/ui";
import { CollectivePage } from "./features/collective/CollectivePage";
import { ChartPage } from "./features/chart/ChartPage";
import { AnalysisPage } from "./features/analysis/AnalysisPage";
import { PowerDetailPage, PowersPage } from "./features/powers/PowersPage";
import { ArchonsPage } from "./features/archons/ArchonsPage";
import { AlchemyPage } from "./features/alchemy/AlchemyPage";
import { NumerologyPage } from "./features/numerology/NumerologyPage";
import { GeometryPage } from "./features/geometry/GeometryPage";
import { TransitsPage } from "./features/transits/TransitsPage";
import { ModernPage } from "./features/modern/ModernPage";
import { LibraryPage } from "./features/library/LibraryPage";
import { MethodologyPage } from "./features/methodology/MethodologyPage";
import { SettingsPage } from "./features/settings/SettingsPage";
import { ProfilesPage } from "./features/profiles/ProfilesPage";
import { TarotPage } from "./features/tarot/TarotPage";
import { OccultPage } from "./features/occult/OccultPage";
import { HousesPage } from "./features/houses/HousesPage";
import { SiderealPage } from "./features/sidereal/SiderealPage";

const SPLASH_KEY = "seitseman-voimaa:splash";

function route(path: string) {
  if (path === "/" || path === "" || path === "/kollektiivi" || path === "/ylosnousu") return <CollectivePage />;
  if (path === "/kartta" || path.startsWith("/kartta/")) return <ChartPage />;
  if (path === "/analyysi") return <AnalysisPage />;
  if (path.startsWith("/voimat/")) return <PowerDetailPage />;
  if (path === "/voimat") return <PowersPage />;
  if (path === "/arkonit") return <ArchonsPage />;
  if (path === "/alkemia") return <AlchemyPage />;
  if (path === "/numerologia") return <NumerologyPage />;
  if (path === "/geometria") return <GeometryPage />;
  if (path === "/kauttakulut") return <TransitsPage />;
  if (path === "/modernit") return <ModernPage />;
  if (path.startsWith("/tarot")) return <TarotPage />;
  if (path === "/huoneet" || path.startsWith("/huoneet/")) return <HousesPage />;
  if (path === "/sideerinen") return <SiderealPage />;
  if (path.startsWith("/kammio")) return <OccultPage />;
  if (path === "/kirjasto") return <LibraryPage />;
  if (path === "/menetelma") return <MethodologyPage />;
  if (path === "/asetukset") return <SettingsPage />;
  if (path === "/profiilit") return <ProfilesPage />;
  return <CollectivePage />;
}

export default function App() {
  const hash = useHash();
  const path = hash.split("?")[0] || "/";
  useEffect(() => {
    if (path === "/ylosnousu" || path.startsWith("/ylosnousu")) {
      const next = window.location.pathname + window.location.search + "#/";
      window.history.replaceState(null, "", next);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  }, [path]);
  const [splash, setSplash] = useState(() => {
    try {
      return sessionStorage.getItem(SPLASH_KEY) !== "1";
    } catch {
      return true;
    }
  });
  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {
      /* ignore */
    }
    setSplash(false);
  }, []);

  return (
    <>
      <Cosmos />
      {splash ? <SplashScreen onDone={dismiss} /> : <PageFade key={path}>{route(path)}</PageFade>}
    </>
  );
}
