import { useEffect } from "react";
import Header from "./components/header";

function App(): React.JSX.Element {
  useEffect(() => {
    const handleKeyDown: (event: KeyboardEvent) => void = (e) => {
      if (e.key === "Escape") {
        window.api.hideTrayWindow();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className="h-screen w-full bg-neutral-100/50 dark:bg-neutral-900/50">
      <Header />
    </main>
  );
}

export default App;
