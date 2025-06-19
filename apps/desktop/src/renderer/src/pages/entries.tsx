import Content from "@renderer/components/content";
import EntriesHandler from "@renderer/components/entries-handler";
import Footer from "@renderer/components/footer";
import Header from "@renderer/components/header";
import { Main } from "@renderer/components/layout";
import { useEffect } from "react";

export default function Entries() {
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
    <Main className="items-start gap-0 overflow-hidden">
      <Header />
      <Content />
      <Footer />

      <EntriesHandler />
    </Main>
  );
}
