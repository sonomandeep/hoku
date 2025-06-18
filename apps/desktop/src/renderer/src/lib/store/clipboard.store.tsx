import { create } from "zustand";
import { Tables } from "../database.types";

const useClipboardStore = create<{
  entries: Array<Tables<"clipboard_entries">>;
  setEntries: (entries: Array<Tables<"clipboard_entries">>) => void;
}>((set) => ({
  entries: [],
  setEntries: (entries) => set(() => ({ entries })),
}));

export default useClipboardStore;
