import { formatRelative } from "date-fns";
import { useEffect, useState } from "react";
import { Tables } from "../lib/database.types";
import useClipboardStore from "@renderer/lib/store/clipboard.store";
import useDevicesStore from "@renderer/lib/store/devices.store";

export default function Content() {
  const clipboardStore = useClipboardStore((state) => state);
  const devicesStore = useDevicesStore((state) => state);

  useEffect(() => {
    if (clipboardStore.entries.length === 0) {
      clipboardStore.setEntries();
      devicesStore.setDevices();
    }
  }, [clipboardStore.entries, clipboardStore.setEntries]);

  useEffect(() => {
    console.log(devicesStore.devices);
  }, [devicesStore.devices, clipboardStore.entries]);

  return (
    <div className="w-full flex-1 overflow-y-auto p-2 flex flex-col gap-1 scroll-hidden outline-none">
      {clipboardStore.entries.map((entry) => (
        <ClipboardEntry key={entry.id} entry={entry} />
      ))}
    </div>
  );
}

function ClipboardEntry({ entry }: { entry: Tables<"clipboard_entries"> }) {
  const devices = useDevicesStore((state) => state.devices);
  const [copied, setCopied] = useState(false);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 250);
    } catch (err) {
      console.error("Clipboard copy failed:", err);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (entry) {
        handleCopy(entry.content);
      }
    }
  };

  const handleClick = () => {
    handleCopy(entry.content);
  };

  return (
    <div
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className="max-w-full relative flex flex-col gap-1 w-full p-2 rounded-lg cursor-pointer hover:bg-neutral-100/5 outline-none focus-visible:bg-neutral-100/5"
    >
      <p className="text-sm text-nowrap truncate">{entry.content}</p>

      <div className="w-full text-neutral-400 inline-flex text-xs items-center justify-between">
        <span>{formatRelative(entry.created_at, new Date())}</span>
        <span>{devices[entry.device_id].system_name || "Unknown device"}</span>
      </div>

      {copied && (
        <div className="absolute inset-0 flex items-center justify-center bg-neutral-600 text-xs animate-fadeInOut">
          Copied
        </div>
      )}
    </div>
  );
}
