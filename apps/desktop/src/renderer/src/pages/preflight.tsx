import { LoaderCircleIcon } from "lucide-react";
import { useEffect } from "react";

export default function PreFlight() {
  useEffect(() => {
    // window.electron.ipcRenderer.invoke("check-auth-session").then((session) => {
    //   console.log({ session });
    // });

    window.auth.isAuthenticated().then(({ isAuthenticated }) => {
      console.log({ isAuthenticated });
    });
  }, []);

  return (
    <main className="h-screen w-full flex flex-col items-center justify-center bg-neutral-100/50 dark:bg-neutral-900/50 text-neutral-900 dark:text-neutral-100">
      <LoaderCircleIcon className="size-3.5 animate-spin" />
    </main>
  );
}
