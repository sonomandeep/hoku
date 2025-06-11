const entries = [
  {
    id: "1",
    content: "Copied text from email",
    date: "4 mins ago",
    device: "Mandeep's MacBook Pro",
  },
  {
    id: "2",
    content: "https://github.com/hokuapp",
    date: "9 mins ago",
    device: "Mandeep's Linux Desktop",
  },
  {
    id: "3",
    content: "npm run dev",
    date: "16 mins ago",
    device: "Mandeep's Windows PC",
  },
  {
    id: "4",
    content: "Design feedback: remove shadow",
    date: "23 mins ago",
    device: "Mandeep's iPad",
  },
  {
    id: "5",
    content: "Final invoice.pdf",
    date: "48 mins ago",
    device: "Mandeep's MacBook Pro",
  },
  {
    id: "6",
    content: "cd ~/projects/hoku",
    date: "1 hour ago",
    device: "Mandeep's Linux Desktop",
  },
  {
    id: "7",
    content: "Stripe integration complete",
    date: "2 hours ago",
    device: "Mandeep's Windows PC",
  },
  {
    id: "8",
    content: "Meeting notes copied",
    date: "5 hours ago",
    device: "Mandeep's iPhone",
  },
  {
    id: "9",
    content: "figma.com/file/xyz...",
    date: "1 day ago",
    device: "Mandeep's MacBook Pro",
  },
  {
    id: "10",
    content: "Let's sync again tomorrow",
    date: "2 days ago",
    device: "Mandeep's Linux Desktop",
  },
];

export default function Content() {
  return (
    <div className="flex-1 overflow-y-auto p-2 flex flex-col gap-2 scroll-hidden outline-none">
      {entries.map((entry) => (
        <ClipboardEntry key={entry.id} entry={entry} />
      ))}
    </div>
  );
}

function ClipboardEntry({
  entry,
}: {
  entry: { id: string; content: string; date: string; device: string };
}) {
  return (
    <div className="flex flex-col gap-2 w-full p-2 hover:bg-neutral-100/5 rounded-lg">
      <p>{entry.content}</p>

      <div className="w-full text-neutral-400 inline-flex text-sm items-center justify-between">
        <span>{entry.date}</span>
        <span>{entry.device}</span>
      </div>
    </div>
  );
}
