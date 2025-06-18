import { create } from "zustand";
import { Tables } from "../database.types";

const useClipboardStore = create<{
  entries: Array<Tables<"clipboard_entries">>;
  saveEntry: (entry: Tables<"clipboard_entries">) => void;
  setEntries: (entries: Array<Tables<"clipboard_entries">>) => void;
}>((set) => ({
  entries: [],
  saveEntry: (entry) =>
    set((state) => ({ entries: [entry, ...state.entries] })),
  setEntries: (entries) => set(() => ({ entries })),
}));

export default useClipboardStore;
