import { Mail, Plus, MailOpen, FileText, Link } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="h-screen flex flex-col items-center justify-between w-16 py-6 bg-white border-r border-gray-200 shadow-sm fixed left-0 top-0">
      <div className="flex flex-col items-center gap-4">
        {/* Bot Icon with gradient stroke and white fill */}
        <div className="rounded-full flex items-center justify-center" style={{ marginBottom: '1cm' }}>
          <span className="p-2">
            <svg width={32} height={32} viewBox="0 0 24 24" fill="none">
              <defs>
                <linearGradient id="bot-stroke" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="100%" stopColor="#f59e42" />
                </linearGradient>
              </defs>
              {/* The SVG path below is the same as Lucide's Bot icon */}
              <path
                d="M12 2V6M15 2.5L12 6.5L9 2.5"
                stroke="url(#bot-stroke)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <rect
                x="4"
                y="9"
                width="16"
                height="11"
                rx="5"
                stroke="url(#bot-stroke)"
                strokeWidth="1.5"
                fill="white"
              />
              <circle
                cx="9"
                cy="14"
                r="1"
                fill="url(#bot-stroke)"
              />
              <circle
                cx="15"
                cy="14"
                r="1"
                fill="url(#bot-stroke)"
              />
              <path
                d="M8 19.5v1.5a2 2 0 0 0 4 0v-1.5"
                stroke="url(#bot-stroke)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </span>
        </div>
        {/* Plus Icon (white, black border) */}
        <div className="bg-black border border-black rounded-full p-2 mb-2">
          <Plus size={24} className="text-white" />
        </div>
        {/* Letter Icon (MailOpen, white, black border) */}
        <div className="bg-white p-2">
          <MailOpen size={24} className="text-black" />
        </div>
        {/* DOC File Icon (FileText, white background, black border) */}
        <div className="bg-white p-2 mt-2">
          <FileText size={24} className="text-black" />
        </div>
        {/* Integration Icon (Link, white background, black border) */}
        <div className="bg-white p-2 mt-2">
          <Link size={24} className="text-black" />
        </div>
      </div>
      {/* User image at bottom */}
      <div className="mb-2">
        <img
          src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&w=80&h=80"
          alt="User"
          width={36}
          height={36}
          className="rounded-full border border-gray-300 object-cover"
        />
      </div>
    </aside>
  );
}