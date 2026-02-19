import { useState } from "react";
import { useAuth } from "./hooks/useAuth";
import { Auth } from "./app/Auth";
import { Dashboard } from "./app/Dashboard";
import { Settings } from "./app/Settings";

type Page = "dashboard" | "settings";

function App() {
  const { user, isLoading } = useAuth();
  const [page, setPage] = useState<Page>("dashboard");

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ash-white">
        <div className="text-center">
          <div className="mb-2 font-outfit text-2xl tracking-tight">
            <span className="font-normal text-carbon-core">full</span>
            <span className="font-normal text-forge-red">/</span>
            <span className="font-bold tracking-[0.1em] text-carbon-core">
              REFIT
            </span>
          </div>
          <p className="text-sm text-echo">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  if (page === "settings") {
    return (
      <Settings
        user={user}
        onBack={() => setPage("dashboard")}
      />
    );
  }

  return (
    <Dashboard
      user={user}
      onOpenSettings={() => setPage("settings")}
    />
  );
}

export default App;
