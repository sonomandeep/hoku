import Content from "@renderer/components/content";
import Footer from "@renderer/components/footer";
import Header from "@renderer/components/header";
import { useAuthContext } from "@renderer/lib/contexts/auth.context";
import { useEffect } from "react";
import { useNavigate } from "react-router";

export default function Home() {
  const navigate = useNavigate();
  const { user, loading } = useAuthContext();

  useEffect(() => {
    const handleKeyDown: (event: KeyboardEvent) => void = (e) => {
      if (e.key === "Escape") {
        window.api.hideTrayWindow();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!user) {
      navigate("/auth/sign-in");
    }
  }, [navigate, user]);

  if (loading) {
    return null;
  }

  return (
    <main className="h-screen w-full flex flex-col bg-neutral-100/50 dark:bg-neutral-900/50 text-neutral-900 dark:text-neutral-100">
      <Header />
      <Content />
      <Footer />
    </main>
  );
}
