import Content from "@renderer/components/content";
import Footer from "@renderer/components/footer";
import Header from "@renderer/components/header";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    window.electron.ipcRenderer.invoke("check-auth-session").then((session) => {
      console.log({ session });
    });

    const handleKeyDown: (event: KeyboardEvent) => void = (e) => {
      if (e.key === "Escape") {
        window.api.hideTrayWindow();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // useEffect(() => {
  //   navigate("/auth/sign-in");
  // }, [navigate]);

  return (
    <main className="h-screen w-full flex flex-col bg-neutral-100/50 dark:bg-neutral-900/50 text-neutral-900 dark:text-neutral-100">
      <Header />
      <Content />
      <Footer />
    </main>
  );
}
