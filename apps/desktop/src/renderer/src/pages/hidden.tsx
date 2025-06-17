import AuthContextProvider from "@renderer/lib/contexts/auth.context";

export default function Hidden() {
  return (
    <AuthContextProvider>
      <div>hidden window</div>
    </AuthContextProvider>
  );
}
