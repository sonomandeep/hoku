import Content from "@renderer/components/content";
import Footer from "@renderer/components/footer";
import Header from "@renderer/components/header";

export default function Home() {
  return (
    <main className="h-screen w-full flex flex-col bg-neutral-100/50 dark:bg-neutral-900/50 text-neutral-900 dark:text-neutral-100">
      <Header />
      <Content />
      <Footer />
    </main>
  );
}
