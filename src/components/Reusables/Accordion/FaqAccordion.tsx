"use client";
import React, { useState } from "react";
import { HiChevronDown } from "react-icons/hi";

interface FaqItem {
  id: number;
  category: string;
  title: string;
  description: string;
}

const faqItems: FaqItem[] = [
  {
    id: 1,
    category: "PROCESS",
    title: "How does the importation process work?",
    description:
      "We operate a seamless two-phase system: First, you pay for the cost of the goods to initiate procurement in China/Overseas. Once your cargo arrives in Nigeria, a second invoice is generated for shipping and customs clearing fees.",
  },
  {
    id: 2,
    category: "SHIPPING",
    title: "How long does it take to receive my imported items?",
    description:
      "Procurement typically takes 24–48 hours. International air freight usually arrives within 7 to 14 business days, while sea freight takes 45 to 60 days. You can track every milestone via your Logistics Journey dashboard.",
  },
  {
    id: 3,
    category: "PAYMENT",
    title: "What is the required initial deposit for procurement?",
    description:
      "Our flexible payment plan requires a down payment of 20% to 40% of the goods' value. For items below ₦200,000, a 40% deposit is required. For premium items valued at ₦500,000 and above, we offer a reduced commitment of 20–30%.",
  },
  {
    id: 4,
    category: "DELIVERY",
    title: "Do you handle nationwide delivery within Nigeria?",
    description:
      "Yes, we provide secure nationwide delivery. Once your shipping and clearing fees are settled at our Lagos warehouse, we can dispatch your items to any state via our trusted local logistics partners.",
  },
  {
    id: 5,
    category: "PAYMENT",
    title: "How do I verify my manual bank transfer?",
    description:
      "After making a transfer to the Alphastack Limited corporate account, simply upload your transaction receipt and Session ID/Reference via the 'Verify Payment' button on your order page for instant admin reconciliation.",
  },
  {
    id: 6,
    category: "DELIVERY",
    title: "When exactly are my goods released for pickup or delivery?",
    description:
      "Goods are released immediately after the final balance of the goods and the total cost of shipping/clearing have been verified by our accounts department.",
  },
  {
    id: 7,
    category: "WARRANTY",
    title: "Are my imports covered by a warranty?",
    description:
      "Yes. All electronic and mechanical products procured through Alphastack Limited carry a standard manufacturer's warranty, which we help you facilitate in the event of a technical issue.",
  },
  {
    id: 8,
    category: "PAYMENT",
    title: "Is there a benefit to paying off my balance early?",
    description:
      "Yes, Alphastack Limited rewards financial discipline. Customers who complete their payments ahead of schedule may be eligible for discounts on future shipping fees or interest-free credit extensions.",
  },
  {
    id: 9,
    category: "SUPPORT",
    title: "How do I get help if my shipment is delayed?",
    description:
      "Our support team is available 24/7. You can use the 'Support Hub' link on your invoice or contact your designated account officer directly for real-time updates on customs or weather-related delays.",
  },
];

const categories = ["ALL", ...Array.from(new Set(faqItems.map((f) => f.category)))];

function FaqAccordionItem({ item, index }: { item: FaqItem; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`border border-neutral-800/60 ${open ? "bg-[#050608]" : "bg-[#0d0e12]"} transition-colors duration-200`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 px-5 py-4 text-left group"
      >
        <div className="flex items-start gap-4 flex-1 min-w-0">
          <span className="text-[9px] font-black text-neutral-700 font-mono tracking-widest pt-0.5 shrink-0 w-5">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex-1 min-w-0">
            <span className="text-[8px] font-black tracking-[0.25em] text-neutral-600 uppercase font-mono block mb-1">
              {item.category}
            </span>
            <span className="text-[11px] font-bold tracking-wide text-neutral-300 group-hover:text-white transition-colors font-mono uppercase leading-snug">
              {item.title}
            </span>
          </div>
        </div>
        <HiChevronDown
          size={14}
          className={`text-neutral-500 shrink-0 mt-1 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: open ? "200px" : "0", opacity: open ? 1 : 0 }}
      >
        <p className="px-5 pb-5 pl-14 text-[11px] text-neutral-500 font-mono leading-relaxed tracking-wide">
          {item.description}
        </p>
      </div>
    </div>
  );
}

const FaqAccordion: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const filtered = activeCategory === "ALL"
    ? faqItems
    : faqItems.filter((f) => f.category === activeCategory);

  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full text-white font-sans">

      {/* Left — category filter */}
      <div className="lg:w-[25%] lg:sticky lg:top-24 lg:self-start">
        <div className="border border-neutral-800/60 bg-[#0d0e12] p-5">
          <p className="text-[9px] font-black tracking-[0.3em] text-neutral-600 uppercase font-mono mb-4">CATEGORIES</p>
          <ul className="space-y-1.5">
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => setActiveCategory(cat)}
                  className={`text-[11px] font-black tracking-widest uppercase font-mono transition-colors w-full text-left py-1 ${
                    activeCategory === cat ? "text-white" : "text-neutral-600 hover:text-neutral-300"
                  }`}
                >
                  {activeCategory === cat && <span className="mr-2 text-neutral-500">▸</span>}
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="border border-neutral-800/60 bg-[#050608] p-5 mt-4">
          <p className="text-[9px] font-black tracking-[0.3em] text-neutral-600 uppercase font-mono mb-2">STILL NEED HELP?</p>
          <p className="text-[10px] text-neutral-500 font-mono leading-relaxed mb-4">
            Can't find what you're looking for? Our support team is available 24/7.
          </p>
          <a
            href="/contact-us"
            className="inline-block bg-white text-black text-[9px] font-black uppercase tracking-widest px-5 py-2 hover:bg-neutral-200 transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>

      {/* Right — accordion list */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-neutral-800/60">
          <span className="text-[9px] font-black tracking-[0.3em] text-neutral-600 uppercase font-mono">
            {filtered.length} {filtered.length === 1 ? "QUESTION" : "QUESTIONS"}
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {filtered.map((item, i) => (
            <FaqAccordionItem key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>

    </div>
  );
};

export default FaqAccordion;
