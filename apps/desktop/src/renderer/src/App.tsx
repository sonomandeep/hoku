import { Button } from "@hoku/ui";
import { useEffect } from "react";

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
    <main className="h-screen w-full">
      <div className="h-full w-full flex items-center justify-center">
        <h1 className="text-neutral-100">Hoku</h1>
        <Button>Click me!</Button>
      </div>
    </main>
  );
}

export default App;
