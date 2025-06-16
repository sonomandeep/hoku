export default function SignIn() {
  return (
    <main className="h-screen w-full flex flex-col items-center justify-center bg-neutral-100/50 dark:bg-neutral-900/50 text-neutral-900 dark:text-neutral-100">
      <h2>Sign in to continue</h2>

      <button
        onClick={() => {
          window.api.openExternal("https://www.google.com");
        }}
      >
        Sign In
      </button>
    </main>
  );
}
