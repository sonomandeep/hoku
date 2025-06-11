import { useEffect } from "react";
import Header from "./components/header";
import Content from "./components/content";
import Footer from "./components/footer";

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
    <main className="h-screen w-full flex flex-col bg-neutral-100/50 dark:bg-neutral-900/50 text-neutral-900 dark:text-neutral-100">
      <Header />
      <Content />
      <Footer />
    </main>
  );
}

export default App;
