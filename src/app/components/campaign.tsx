"use client";

import { useRef, useState } from "react";
import {
  Gift,
  DollarSign,
  Users,
  Link as LinkIcon,
  UploadCloud,
  Search as SearchIcon,
  FileText,
  XCircle,
  Bot,
  RefreshCw,
  Pen,
  Trash2,
  FileSpreadsheet,
  ShoppingCart,
  Star,
  Link as ChainIcon,
  Bold,
  Italic,
  Underline,
  Hash,
} from "lucide-react";

type IconWithTextProps = {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  desc: string;
};

function IconWithText({ icon: Icon, label, desc }: IconWithTextProps) {
  return (
    <div className="flex items-start gap-3">
      <Icon size={36} className="text-black mt-1" />
      <div>
        <h3 className="font-semibold text-xl mb-1">{label}</h3>
        <p className="text-gray-500 text-sm">{desc}</p>
      </div>
    </div>
  );
}

const campaignTypes = [
  {
    id: "seeding",
    label: "Seeding / Gift",
    icon: Gift,
    desc: "Send free products to creators in exchange for organic content.",
  },
  {
    id: "paid",
    label: "Paid Promotion",
    icon: DollarSign,
    desc: "Pay creators for guaranteed content and deliverables.",
  },
  {
    id: "other",
    label: "Other",
    icon: Users,
    desc: "For all other types of creator collaboration campaigns.",
  },
];

const mockProducts = Array.from({ length: 6 }).map(() => ({
  name: "YETI COOLER",
  created: "8/25/25",
}));

const initialRules = [
  "Campaign strictly for gifting",
  "Only one per year",
  "If the influencer provides",
  "Confirm the influencer",
];

const initialTrackers = [
  { label: <><b>email</b> verify influencer</>, key: "email" },
  { label: <><b>Name</b> confirm influencer</>, key: "name" },
  { label: <><b>channelName</b> fill the creator</>, key: "channelName" },
];

export default function Campaign() {
  const [selected, setSelected] = useState("");
  const [goal, setGoal] = useState("");
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);

  // Step 2 states
  const [productType, setProductType] = useState<"new" | "existing">("new");
  const [productUrl, setProductUrl] = useState("");
  const [search, setSearch] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [activity, setActivity] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedExisting, setSelectedExisting] = useState<number | null>(null);

  // Step 3: Review
  const [productName, setProductName] = useState("YETI Glacier X 55");
  const [productDescription, setProductDescription] = useState(
    "Experience unmatching cooling performance with the YETI Tundra 45 cooler. Build with military - grade construction and up to 3 inches of PermaFrost"
  );
  const [rules, setRules] = useState(initialRules);

  // Step 4: Integration
  const [integrateGoogle, setIntegrateGoogle] = useState(false);
  const [integrateShopify, setIntegrateShopify] = useState(false);
  const [googleSheetUrl, setGoogleSheetUrl] = useState("");
  const [trackers] = useState(initialTrackers);

  // Step 5: Email Setup
  const [emailProvider, setEmailProvider] = useState<"cheerful" | "external">("cheerful");
  const [searchEmail, setSearchEmail] = useState("");
  const [emails, setEmails] = useState([
    "sarahmarketing@brighwave.com",
    "john.sales@nexustech.com",
  ]);
  const [emailActivity, setEmailActivity] = useState(false);

  // Step 6: Email Draft
  const [emailFile, setEmailFile] = useState<File | null>(null);
  const emailUploadRef = useRef<HTMLInputElement | null>(null);
  const [subjectLine, setSubjectLine] = useState("Hey {name}, a gift from yeti just for you");
  const [emailBody, setEmailBody] = useState(
    "hi {name},\n\nI've been really enjoying your contecnt on {channel_name} and your honest gear reviews "
  );
  const emailBodyRef = useRef<HTMLTextAreaElement | null>(null);

  // Helpers
  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...newFiles]);
      e.target.value = "";
    }
  }
  function handleRemoveFile(idx: number) {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  }

  // Formatting helpers for email body
  function insertAroundSelection(before: string, after: string, placeholder = "text") {
    const ta = emailBodyRef.current;
    if (!ta) return;
    const start = ta.selectionStart ?? 0;
    const end = ta.selectionEnd ?? 0;
    const hasSelection = end > start;
    const selectedText = emailBody.slice(start, end) || placeholder;
    const newText = emailBody.slice(0, start) + before + selectedText + after + emailBody.slice(end);
    setEmailBody(newText);
    requestAnimationFrame(() => {
      const pos = start + before.length + selectedText.length + (hasSelection ? after.length : 0);
      ta.focus();
      ta.setSelectionRange(pos, pos);
    });
  }
  function makeBold() {
    insertAroundSelection("**", "**");
  }
  function makeItalic() {
    insertAroundSelection("_", "_");
  }
  function makeUnderline() {
    insertAroundSelection("<u>", "</u>");
  }
  function insertLink() {
    insertAroundSelection("[", "](https://example.com)", "link text");
  }
  function insertMergeTag() {
    insertAroundSelection("", "{name}");
  }

  // STEP 1: CHOOSE TYPE
  if (step === 1) {
    return (
      <section className="flex flex-col items-center w-full max-w-4xl mx-auto px-4 py-10">
        <div className="p-[2px] rounded-3xl w-full bg-gradient-to-br from-purple-500 via-red-500 to-orange-500">
          <div className="bg-white rounded-[22px] px-8 py-10 flex flex-col gap-10">
            {selected !== "other" && (
              <div className="flex flex-col items-start text-left">
                <h2 className="font-semibold text-2xl mb-1">1. Choose campaign type</h2>
                <p className="text-gray-500 text-sm">Select the best one that fits your goals</p>
              </div>
            )}

            {selected === "other" && (
              <div className="w-full flex flex-row items-start justify-start">
                <IconWithText
                  icon={Users}
                  label="Other"
                  desc="For all other types of creator collaboration campaigns."
                />
              </div>
            )}

            {selected !== "other" && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {campaignTypes.map((type) => {
                  const Icon = type.icon;
                  const isSelected = selected === type.id;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSelected(type.id)}
                      className="group relative text-left h-full"
                      type="button"
                    >
                      <div
                        className={
                          isSelected
                            ? "p-[1px] rounded-2xl bg-gradient-to-br from-purple-500 via-red-500 to-orange-500 h-full"
                            : "p-[1px] rounded-2xl border border-gray-200 h-full"
                        }
                      >
                        <div
                          className={`rounded-[16px] ${isSelected ? "bg-white" : "bg-gray-50"} 
                                      flex h-full flex-col items-center text-center justify-between shadow-sm transition-all duration-200
                                      hover:scale-[1.03] hover:shadow-md px-8 py-10 min-h-[220px]`}
                        >
                          <Icon size={42} className="text-black mb-3" />
                          <div className="flex flex-col items-center">
                            <span className="font-semibold text-lg mb-1">{type.label}</span>
                            <span className="text-sm text-gray-500">{type.desc}</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {selected === "other" && (
              <div className="flex flex-col gap-5 w-full items-center mt-2">
                <textarea
                  className="w-full rounded-xl border border-gray-300 p-4 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400 text-gray-900 bg-gray-50"
                  placeholder="Tell us what your goal is for this campaign"
                  style={{ minHeight: 300 }}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                />
              </div>
            )}

            <div className="w-full flex flex-col gap-4 mt-2">
              <hr className="border-t border-gray-200 w-full mb-2" />
              <div className={`w-full flex flex-row items-center ${selected === "other" ? "justify-between" : "justify-end"}`}>
                {selected === "other" && (
                  <button
                    className="bg-gray-100 text-gray-700 font-semibold py-3 px-8 rounded-xl border border-gray-300 hover:bg-gray-200 transition-all duration-150"
                    type="button"
                    onClick={() => {
                      setSelected("");
                      setGoal("");
                    }}
                  >
                    Back
                  </button>
                )}
                <button
                  className="bg-black text-white font-semibold py-3 px-8 rounded-xl hover:bg-gray-900 transition-all duration-150"
                  type="button"
                  disabled={!selected || (selected === "other" && goal.trim() === "")}
                  onClick={() => setStep(2)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // STEP 2: ADD CAMPAIGN INFO
  if (step === 2 && !activity) {
    return (
      <section className="flex flex-col items-center w-full max-w-4xl mx-auto px-4 py-10">
        <div className="p-[2px] rounded-3xl w-full bg-gradient-to-br from-purple-500 via-red-500 to-orange-500">
          <div className="bg-white rounded-[22px] px-8 py-10 flex flex-col gap-8">
            <div className="flex flex-col items-start text-left">
              <h2 className="font-semibold text-2xl mb-1">2. Add campaign information</h2>
              <p className="text-gray-500 text-sm">
                Upload a file or paste a link - we'll pull the product and campaign details for you
              </p>
            </div>

            <div className="flex flex-row gap-4">
              <button
                type="button"
                className={`flex-1 py-3 px-6 rounded-xl border font-semibold transition-all duration-150
                  ${productType === "new" ? "bg-white border-black text-black shadow-sm" : "bg-gray-100 border-gray-200 text-gray-500"}
                `}
                onClick={() => setProductType("new")}
              >
                New Product
              </button>
              <button
                type="button"
                className={`flex-1 py-3 px-6 rounded-xl border font-semibold transition-all duration-150
                  ${productType === "existing" ? "bg-white border-black text-black shadow-sm" : "bg-gray-100 border-gray-200 text-gray-500"}
                `}
                onClick={() => setProductType("existing")}
              >
                Existing Product
              </button>
            </div>

            {productType === "new" && (
              <div className="w-full">
                <label className="block mb-2 font-semibold text-sm text-gray-800">Product URL (optional)</label>
                <div className="relative w-full">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <LinkIcon size={20} />
                  </span>
                  <input
                    type="text"
                    className="w-full pl-10 pr-3 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-gray-50 text-gray-900 placeholder:text-gray-400"
                    placeholder="Paste link"
                    value={productUrl}
                    onChange={(e) => setProductUrl(e.target.value)}
                  />
                </div>
              </div>
            )}

            {productType === "existing" && (
              <>
                <div className="w-full mb-2">
                  <div className="relative w-full">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      <SearchIcon size={20} />
                    </span>
                    <input
                      type="text"
                      className="w-full pl-10 pr-3 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-gray-50 text-gray-900 placeholder:text-gray-400"
                      placeholder="Summer Yeti Cooler..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3 w-full">
                  {mockProducts.map((product, idx) => {
                    const isSel = selectedExisting === idx;
                    return (
                      <div
                        key={idx}
                        onClick={() => setSelectedExisting(idx)}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 cursor-pointer transition-all duration-150
                          ${isSel ? "bg-white ring-2 ring-purple-400 scale-[1.02]" : "bg-gray-100"}
                        `}
                      >
                        <span className="font-bold text-black">{product.name}</span>
                        <span className="text-black text-xs font-semibold">
                          CREATED {product.created}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {productType !== "existing" && (
              <div className="w-full">
                <label className="block mb-2 font-semibold text-sm text-gray-800">File Upload</label>
                <div className="flex flex-col items-center w-full">
                  <div
                    className={
                      files.length === 0
                        ? "flex flex-col items-center justify-center w-full py-10 px-6 border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer transition-all duration-150 hover:border-purple-400"
                        : "flex flex-row items-center justify-center w-full py-4 px-6 border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer transition-all duration-150 hover:border-purple-400 gap-2"
                    }
                    style={{ borderStyle: "dashed" }}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <UploadCloud size={32} className="text-purple-400 mr-2" />
                    {files.length === 0 ? (
                      <>
                        <span className="text-gray-600 mb-1">Drop in your product/campaign info</span>
                        <span className="font-bold text-black mb-2">Click to upload</span>
                        <span className="text-xs text-gray-400">PDF/CSV</span>
                      </>
                    ) : (
                      <span className="font-bold text-black">Click to upload</span>
                    )}
                    <input
                      ref={fileInputRef}
                      id="file-upload"
                      type="file"
                      className="hidden"
                      accept=".pdf,.csv"
                      multiple
                      onChange={handleFileChange}
                    />
                  </div>

                  {files.length > 0 && (
                    <div className="w-full flex flex-col gap-3 mt-4">
                      {files.map((file, idx) => (
                        <div key={file.name + idx} className="flex items-center gap-3 rounded-2xl border border-gray-300 bg-gray-50 py-3 px-5">
                          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-200 border border-gray-300">
                            <FileText size={22} className="text-gray-700" />
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-black">{file.name}</div>
                          </div>
                          <button
                            type="button"
                            aria-label="Remove"
                            className="ml-2 text-gray-400 hover:text-red-500"
                            onClick={() => handleRemoveFile(idx)}
                          >
                            <XCircle size={22} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="w-full flex flex-col gap-4 mt-2">
              <hr className="border-t border-gray-200 w-full mb-2" />
              <div className="w-full flex flex-row items-center justify-between">
                <button
                  className="bg-gray-100 text-gray-700 font-semibold py-3 px-8 rounded-xl border border-gray-300 hover:bg-gray-200 transition-all duration-150"
                  type="button"
                  onClick={() => setStep(1)}
                >
                  Back
                </button>
                <button
                  className="bg-black text-white font-semibold py-3 px-8 rounded-xl hover:bg-gray-900 transition-all duration-150"
                  type="button"
                  onClick={() => {
                    setActivity(true);
                    setTimeout(() => setStep(3), 1600);
                  }}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // STEP 2.5: Activity Indicator (thinner ring)
  if (step === 2 && activity) {
    return (
      <section className="flex flex-col items-center w-full max-w-4xl mx-auto px-4 py-32">
        <div className="p-[2px] rounded-3xl w-full bg-gradient-to-br from-purple-500 via-red-500 to-orange-500">
          <div className="bg-white rounded-[22px] px-8 py-24 flex flex-col items-center gap-8">
            <div className="relative flex items-center justify-center" style={{ width: 140, height: 140 }}>
              <svg width={140} height={140} viewBox="0 0 140 140" className="absolute left-0 top-0">
                <defs>
                  <linearGradient id="ring-gradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#a259ff" />
                    <stop offset="60%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#f59e42" />
                  </linearGradient>
                </defs>
                <circle
                  cx="70"
                  cy="70"
                  r="60"
                  fill="none"
                  stroke="url(#ring-gradient)"
                  strokeWidth="6"
                  strokeDasharray="165 95"
                  strokeLinecap="round"
                  className="animate-spin-gradient"
                />
              </svg>
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow">
                <Bot size={60} className="text-[#a259ff]" />
              </span>
            </div>
            <div className="text-center text-lg font-semibold mt-2">Gathering your information...</div>
          </div>
        </div>
        <style jsx global>{`
          @keyframes spin-gradient {
            100% { transform: rotate(360deg); }
          }
          .animate-spin-gradient {
            transform-origin: 70px 70px;
            animation: spin-gradient 1.1s linear infinite;
            display: inline-block;
          }
        `}</style>
      </section>
    );
  }

  // STEP 3: Review Campaign Information
  if (step === 3) {
    return (
      <section className="flex flex-col items-center w-full max-w-4xl mx-auto px-4 py-10">
        <div className="p-[2px] rounded-3xl w-full bg-gradient-to-br from-purple-500 via-red-500 to-orange-500">
          <div className="bg-white rounded-[22px] px-8 py-10 flex flex-col gap-8">
            <div className="flex flex-col items-start text-left">
              <h2 className="font-semibold text-2xl mb-1">2. Review Campaign Information</h2>
              <p className="text-gray-500 text-sm">
                We'll pulled product info and campaign rules from your files. Review and edit if needed.
              </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 w-full">
              <div className="flex-1 flex flex-col gap-5">
                <label className="font-semibold text-sm text-gray-800 mb-1">Product Name</label>
                <input
                  className="w-full mb-3 rounded-xl border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 text-gray-900 bg-gray-50 placeholder:text-gray-400 font-semibold"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                />
                <label className="font-semibold text-sm text-gray-800 mb-1">Product Description</label>
                <textarea
                  className="w-full rounded-xl border border-gray-300 p-4 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400 text-gray-900 bg-gray-50"
                  style={{ minHeight: 300 }}
                  value={productDescription}
                  onChange={(e) => setProductDescription(e.target.value)}
                />
              </div>

              <div className="flex-1 flex flex-col gap-5">
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-sm text-gray-800">Campaign Rules</label>
                  <button
                    className="flex items-center px-3 py-1 text-purple-800 gap-1 text-xs font-semibold rounded-full transition bg-purple-100 hover:bg-purple-200"
                    type="button"
                    onClick={() => setStep(4)}
                  >
                    <RefreshCw size={16} className="mr-1" />
                    Regenerate with AI
                  </button>
                </div>
                <div className="flex flex-col gap-3">
                  {rules.map((rule, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-gray-100 rounded-xl px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-black">{idx + 1}.</span>
                        <span className="text-black text-sm font-semibold">{rule}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="text-purple-600 hover:text-purple-600" type="button" title="Edit">
                          <Pen size={18} />
                        </button>
                        <button className="text-red-500 hover:text-red-600" type="button" title="Delete">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-full flex flex-col gap-4 mt-2">
              <hr className="border-t border-gray-200 w-full mb-2" />
              <div className="w-full flex flex-row items-center justify-between">
                <button
                  className="bg-gray-100 text-gray-700 font-semibold py-3 px-8 rounded-xl border border-gray-300 hover:bg-gray-200 transition-all duration-150"
                  type="button"
                  onClick={() => {
                    setStep(2);
                    setActivity(false);
                  }}
                >
                  Back
                </button>
                <button
                  className="bg-black text-white font-semibold py-3 px-8 rounded-xl hover:bg-gray-900 transition-all duration-150"
                  type="button"
                  onClick={() => setStep(4)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // STEP 4: Integrations
  if (step === 4) {
    return (
      <section className="flex flex-col items-center w-full max-w-3xl mx-auto px-4 py-10">
        <div className="p-[2px] rounded-3xl w-full bg-gradient-to-br from-purple-500 via-red-500 to-orange-500">
          <div className="bg-white rounded-[22px] px-8 py-10 flex flex-col gap-8">
            <div className="flex flex-col items-start text-left">
              <h2 className="font-semibold text-2xl mb-1">3. Add Integration</h2>
              <p className="text-gray-500 text-sm">Connect your tools to save time and reduce manual work</p>
            </div>

            <div className="flex flex-col gap-6">
              {/* Google Sheet */}
              <div
                className={`flex items-center bg-white border rounded-2xl px-5 py-4 gap-4 border-gray-200 shadow-sm ${integrateGoogle ? "ring-2 ring-purple-400" : ""}`}
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-green-100">
                  <FileSpreadsheet size={32} className="text-green-600" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-base">Google Sheet</div>
                  <div className="text-sm text-gray-500">Automatically track campaign results in your Google Sheet</div>
                </div>
                <div>
                  <button
                    type="button"
                    className={`w-12 h-7 rounded-full border transition ${integrateGoogle ? "bg-purple-500 border-purple-500" : "bg-gray-200 border-gray-300"}`}
                    aria-pressed={integrateGoogle}
                    onClick={() => {
                      setIntegrateGoogle((v) => !v);
                      if (!integrateGoogle) setIntegrateShopify(false);
                    }}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white shadow transition transform ${integrateGoogle ? "translate-x-5" : "translate-x-1"}`}
                      style={{ position: "relative", top: "1px", left: "0px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
                    />
                  </button>
                </div>
              </div>

              {/* Shopify, hide if Google enabled */}
              {!integrateGoogle && (
                <div className="flex items-center bg-white border rounded-2xl px-5 py-4 gap-4 border-gray-200 shadow-sm">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100">
                    <ShoppingCart size={32} className="text-gray-500" />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-base">Shopify</div>
                    <div className="text-sm text-gray-500">Coming Soon</div>
                  </div>
                  <button
                    type="button"
                    className={`w-12 h-7 rounded-full border transition ${integrateShopify ? "bg-purple-500 border-purple-500" : "bg-gray-200 border-gray-300"}`}
                    aria-pressed={integrateShopify}
                    onClick={() => {
                      setIntegrateShopify((v) => !v);
                      if (!integrateShopify) setIntegrateGoogle(false);
                    }}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white shadow transition transform ${integrateShopify ? "translate-x-5" : "translate-x-1"}`}
                      style={{ position: "relative", top: "1px", left: "0px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
                    />
                  </button>
                </div>
              )}
            </div>

            {integrateGoogle && (
              <div className="flex flex-col gap-7 w-full mt-6">
                <div>
                  <label className="block mb-2 font-semibold text-sm text-gray-800">Google Sheet URL</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-gray-50 text-gray-900 placeholder:text-gray-400"
                    placeholder="https://docs.google.com/spreadsheet/d/..."
                    value={googleSheetUrl}
                    onChange={(e) => setGoogleSheetUrl(e.target.value)}
                  />
                  <div className="text-xs text-gray-500 mt-2 ml-1">
                    <b>Tip:</b> set your sheet permissions to <span className="font-semibold">Anyone with the link can edit</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="font-semibold text-sm text-gray-800">What to track</label>
                    <button className="flex items-center px-3 py-1 text-purple-800 gap-1 text-xs font-semibold rounded-full transition bg-purple-100 hover:bg-purple-200" type="button">
                      <RefreshCw size={16} className="mr-1" />
                      Regenerate with AI
                    </button>
                  </div>
                  <div className="flex flex-col gap-3">
                    {trackers.map((t, idx) => (
                      <div key={t.key} className="flex items-center justify-between bg-gray-100 rounded-xl px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-black">{idx + 1}.</span>
                          <span className="text-black text-sm font-semibold">{t.label}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="text-purple-600 hover:text-purple-600" type="button" title="Edit">
                            <Pen size={18} />
                          </button>
                          <button className="text-red-500 hover:text-red-600" type="button" title="Delete">
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="w-full flex flex-col gap-4 mt-2">
              <hr className="border-t border-gray-200 w-full mb-2" />
              <div className="w-full flex flex-row items-center justify-between">
                <button
                  className="bg-gray-100 text-gray-700 font-semibold py-3 px-8 rounded-xl border border-gray-300 hover:bg-gray-200 transition-all duration-150"
                  type="button"
                  onClick={() => setStep(3)}
                >
                  Back
                </button>
                <button
                  className="bg-black text-white font-semibold py-3 px-8 rounded-xl hover:bg-gray-900 transition-all duration-150"
                  type="button"
                  onClick={() => setStep(5)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // STEP 5: Email Setup (polished radios + chips row + white star)
  if (step === 5 && !emailActivity) {
    return (
      <section className="flex flex-col items-center w-full max-w-3xl mx-auto px-4 py-10">
        <div className="p-[2px] rounded-3xl w-full bg-gradient-to-br from-purple-500 via-red-500 to-orange-500">
          <div className="bg-white rounded-[22px] px-8 py-10 flex flex-col gap-8">
            <div className="flex flex-col items-start text-left">
              <h2 className="font-semibold text-2xl mb-1">4. Email Setup</h2>
              <p className="text-gray-500 text-sm">
                Configure your email provider, accounts, and recipients to launch your campaign
              </p>
            </div>

            <div className="flex flex-row gap-6 w-full">
              {/* Cheerful */}
              <label
                className={`flex-1 flex items-start bg-white border rounded-2xl px-5 py-5 gap-4 border-gray-200 shadow-sm cursor-pointer ${emailProvider === "cheerful" ? "ring-2 ring-purple-400" : ""}`}
              >
                <input
                  type="radio"
                  name="provider"
                  checked={emailProvider === "cheerful"}
                  onChange={() => setEmailProvider("cheerful")}
                  className="mt-1 w-5 h-5 rounded-full border border-gray-300 appearance-none checked:bg-purple-600 checked:border-purple-600"
                />
                <div className="flex-1">
                  <div className="font-bold text-base">Cheerful (recommended)</div>
                  <div className="text-sm text-gray-500">Our email system with automatic automation</div>
                </div>
              </label>

              {/* External */}
              <label
                className={`flex-1 flex items-start bg-white border rounded-2xl px-5 py-5 gap-4 border-gray-200 shadow-sm cursor-pointer ${emailProvider === "external" ? "ring-2 ring-purple-400" : ""}`}
              >
                <input
                  type="radio"
                  name="provider"
                  checked={emailProvider === "external"}
                  onChange={() => setEmailProvider("external")}
                  className="mt-1 w-5 h-5 rounded-full border border-gray-300 appearance-none checked:bg-purple-600 checked:border-purple-600"
                />
                <div className="flex-1">
                  <div className="font-bold text-base">Other external provider</div>
                  <div className="text-sm text-gray-500">
                    Providers like Instantly, Mixmax, etc. Cheerful will handle replies only
                  </div>
                </div>
              </label>
            </div>

            {/* Seeding account */}
            <div className="w-full">
              <label className="block mb-2 font-semibold text-sm text-gray-800">Add Connect Seeding Account</label>
              <div className="relative w-full mb-3">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <SearchIcon size={20} />
                </span>
                <input
                  type="text"
                  className="w-full pl-10 pr-3 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-gray-50 text-gray-900 placeholder:text-gray-400"
                  placeholder="Search connected emails"
                  value={searchEmail}
                  onChange={(e) => setSearchEmail(e.target.value)}
                />
              </div>

              {/* Chips row small, in the same row */}
              <div className="flex flex-row flex-wrap gap-2">
                {emails.map((email, idx) => (
                  <span
                    key={email}
                    className="inline-flex items-center gap-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-lg px-2 py-1"
                  >
                    {email}
                    <button
                      type="button"
                      className="text-gray-400 hover:text-red-500"
                      onClick={() => setEmails((prev) => prev.filter((_, i) => i !== idx))}
                    >
                      <XCircle size={16} />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="w-full flex flex-col gap-4 mt-2">
              <hr className="border-t border-gray-200 w-full mb-2" />
              <div className="w-full flex flex-row items-center justify-between">
                <button
                  className="bg-gray-100 text-gray-700 font-semibold py-3 px-8 rounded-xl border border-gray-300 hover:bg-gray-200 transition-all duration-150"
                  type="button"
                  onClick={() => setStep(4)}
                >
                  Back
                </button>
                <button
                  className="bg-black flex items-center gap-2 justify-center text-white font-semibold py-3 px-8 rounded-xl hover:bg-gray-900 transition-all duration-150"
                  type="button"
                  onClick={() => {
                    setEmailActivity(true);
                    setTimeout(() => setStep(6), 1600);
                  }}
                >
                  <Star size={18} className="text-white" />
                  Generate Email
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // STEP 5.5: Email Activity Indicator (thinner ring)
  if (step === 5 && emailActivity) {
    return (
      <section className="flex flex-col items-center w-full max-w-4xl mx-auto px-4 py-32">
        <div className="p-[2px] rounded-3xl w-full bg-gradient-to-br from-purple-500 via-red-500 to-orange-500">
          <div className="bg-white rounded-[22px] px-8 py-24 flex flex-col items-center gap-8">
            <div className="relative flex items-center justify-center" style={{ width: 140, height: 140 }}>
              <svg width={140} height={140} viewBox="0 0 140 140" className="absolute left-0 top-0">
                <defs>
                  <linearGradient id="ring-gradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#a259ff" />
                    <stop offset="60%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#f59e42" />
                  </linearGradient>
                </defs>
                <circle
                  cx="70"
                  cy="70"
                  r="60"
                  fill="none"
                  stroke="url(#ring-gradient)"
                  strokeWidth="6"
                  strokeDasharray="165 95"
                  strokeLinecap="round"
                  className="animate-spin-gradient"
                />
              </svg>
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow">
                <Bot size={60} className="text-[#a259ff]" />
              </span>
            </div>
            <div className="text-center text-lg font-semibold mt-2">Generating your email...</div>
          </div>
        </div>
        <style jsx global>{`
          @keyframes spin-gradient {
            100% { transform: rotate(360deg); }
          }
          .animate-spin-gradient {
            transform-origin: 70px 70px;
            animation: spin-gradient 1.1s linear infinite;
            display: inline-block;
          }
        `}</style>
      </section>
    );
  }

  // STEP 6: Review Email Draft (toolbar below label, full-width menu bar, Launch gradient)
  if (step === 6) {
    return (
      <section className="flex flex-col items-center w-full max-w-4xl mx-auto px-4 py-10">
        <div className="p-[2px] rounded-3xl w-full bg-gradient-to-br from-purple-500 via-red-500 to-orange-500">
          <div className="bg-white rounded-[22px] px-8 py-10 flex flex-col gap-8">
            <div className="flex flex-col items-start text-left">
              <h2 className="font-semibold text-2xl mb-1">4. Review Email Draft</h2>
              <p className="text-gray-500 text-sm">
                Cheerful has drafted an email for you. Feel free to edit as you please.
              </p>
            </div>

            <div className="w-full">
              <label className="block mb-2 font-semibold text-sm text-gray-800">To</label>
              <div
                className="flex items-center gap-3 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 py-5 px-6 cursor-pointer"
                style={{ borderStyle: "dashed" }}
                onClick={() => emailUploadRef.current?.click()}
              >
                <UploadCloud size={26} className="text-purple-400" />
                <span className="font-semibold text-black">Click to upload CSV of receipts</span>
                <input
                  ref={emailUploadRef}
                  type="file"
                  className="hidden"
                  accept=".csv"
                  onChange={(e) => {
                    if (e.target.files?.[0]) setEmailFile(e.target.files[0]);
                  }}
                />
                {emailFile && (
                  <div className="ml-4 text-xs text-green-700 font-semibold">{emailFile.name}</div>
                )}
              </div>
            </div>

            <div className="w-full">
              <label className="block mb-2 font-semibold text-sm text-gray-800">Subject line</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-gray-50 text-gray-900 placeholder:text-gray-400"
                value={subjectLine}
                onChange={(e) => setSubjectLine(e.target.value)}
              />
            </div>

            <div className="w-full">
              <label className="block mb-2 font-semibold text-sm text-gray-800">Email Body</label>
              {/* Toolbar as a full-width nav bar above the textarea */}
              <div className="w-full rounded-lg border border-gray-200 bg-gray-50 px-2 py-1.5 flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={makeBold}
                    className="p-2 rounded-md hover:bg-white border border-transparent hover:border-gray-200"
                    title="Bold"
                  >
                    <Bold size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={makeItalic}
                    className="p-2 rounded-md hover:bg-white border border-transparent hover:border-gray-200"
                    title="Italic"
                  >
                    <Italic size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={makeUnderline}
                    className="p-2 rounded-md hover:bg-white border border-transparent hover:border-gray-200"
                    title="Underline"
                  >
                    <Underline size={16} />
                  </button>
                  <span className="mx-1 h-5 w-px bg-gray-200" />
                  <button
                    type="button"
                    onClick={insertLink}
                    className="p-2 rounded-md hover:bg-white border border-transparent hover:border-gray-200"
                    title="Insert link"
                  >
                    <ChainIcon size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={insertMergeTag}
                    className="p-2 rounded-md hover:bg-white border border-transparent hover:border-gray-200"
                    title="Insert merge tag"
                  >
                    <Hash size={16} />
                  </button>
                </div>
                <button
                  type="button"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-600 text-white text-xs font-semibold hover:bg-purple-700"
                  title="Cheerify"
                >
                  <Star size={14} className="text-white" />
                  Cheerify
                </button>
              </div>

              <textarea
                ref={emailBodyRef}
                className="w-full rounded-xl border border-gray-300 p-4 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400 text-gray-900 bg-gray-50"
                style={{ minHeight: 220 }}
                value={emailBody}
                onChange={(e) => setEmailBody(e.target.value)}
              />
            </div>

            <div className="w-full flex flex-col gap-4 mt-2">
              <hr className="border-t border-gray-200 w-full mb-2" />
              <div className="w-full flex flex-row items-center justify-between">
                <button
                  className="bg-gray-100 text-gray-700 font-semibold py-3 px-8 rounded-xl border border-gray-300 hover:bg-gray-200 transition-all duration-150"
                  type="button"
                  onClick={() => {
                    setStep(5);
                    setEmailActivity(false);
                  }}
                >
                  Back
                </button>
                <button
                  className="text-white font-semibold py-3 px-8 rounded-xl transition-all duration-150"
                  type="button"
                  style={{
                    background:
                      "linear-gradient(135deg, #a259ff 0%, #ef4444 55%, #f59e42 100%)",
                  }}
                >
                  Launch
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return null;
}