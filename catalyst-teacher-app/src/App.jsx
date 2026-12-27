
import { useState } from "react";

import AppHeader from "./components/layout/AppHeader";
import FloatingNavigation from "./components/layout/FloatingNavigation";
import PageContainer from "./components/layout/PageContainer";
import PageTransition from "./components/common/PageTransition";
import GlobalSettings from "./pages/settings/GlobalSettings";

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [previousPage, setPreviousPage] = useState("dashboard");

  const pageTitles = {
    dashboard: "Dashboard",
    students: "Students",
    classes: "Classes",
    fees: "Fees"
  };

  const openSettings = () => {
    if (activePage === "settings") {
      setActivePage(previousPage);
    } else {
      setPreviousPage(activePage);
      setActivePage("settings");
    }
  };

  const navigateToPage = (page) => {
    setActivePage(page);
    setPreviousPage(page);
  };

  return (
    <div className="app-container">
      <AppHeader onOpenSettings={openSettings} />

      <FloatingNavigation
        activePage={activePage}
        onNavigate={navigateToPage}
      />

      <div key={activePage} className="page-transition">
        <PageTransition pageKey={activePage}>
          {activePage === "settings" ? (
            <GlobalSettings />
          ) : (
            <PageContainer
              title={pageTitles[activePage]}
              subtitle="Welcome to your Catalyst Chemistry teaching workspace."
            >
              <p>Your workspace is getting ready.</p>
            </PageContainer>
          )}
        </PageTransition>
      </div>

    </div>

  );
}

export default App;
