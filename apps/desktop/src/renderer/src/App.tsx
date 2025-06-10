function App(): React.JSX.Element {
  // const ipcHandle = (): void => window.electron.ipcRenderer.send("ping");

  return (
    <main className="h-screen w-full">
      <div className="h-full w-full flex items-center justify-center">
        <h1 className="text-neutral-100">Hoku</h1>
      </div>
    </main>
  );
}

export default App;
