import { create } from "zustand";
import { Tables } from "../database.types";
import { getEntries } from "../services/entries.service";

const useClipboardStore = create<{
  entries: Array<Tables<"clipboard_entries">>;
  saveEntry: (entry: Tables<"clipboard_entries">) => void;
  setEntries: () => void;
}>((set) => ({
  entries: [],
  saveEntry: (entry) =>
    set((state) => ({ entries: [entry, ...state.entries] })),
  setEntries: async () => {
    const entries = await getEntries();

    set(() => ({ entries }));
  },
}));

export default useClipboardStore;
