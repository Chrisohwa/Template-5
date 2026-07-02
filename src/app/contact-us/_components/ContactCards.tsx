"use client";
import React from "react";
import { FiMail, FiPhoneCall, FiMapPin } from "react-icons/fi";

const contactInfo = [
  {
    id: 1,
    label: "EMAIL",
    value: "info@alphastack-limited.com",
    type: "email",
    Icon: FiMail,
  },
  {
    id: 2,
    label: "PHONE",
    value: "08038205678",
    type: "tel",
    Icon: FiPhoneCall,
  },
  {
    id: 3,
    label: "LOCATION",
    value: "ILE ONIBENBE OKELELE",
    type: "text",
    Icon: FiMapPin,
  },
];

const ContactCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {contactInfo.map(({ id, label, value, type, Icon }) => (
        <div key={id} className="flex flex-col items-center text-center bg-[#1F2335] border border-[#2B2F40] rounded-2xl p-6 gap-4">
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#0d0e12] border border-[#2B2F40] text-[#00B8FF]">
            <Icon size={20} />
          </div>
          <div>
            <p className="text-[9px] font-black tracking-[0.3em] uppercase font-mono text-[#00B8FF] mb-2">{label}</p>
            {type === "email" ? (
              <a href={`mailto:${value}`} className="text-[12px] font-semibold text-white hover:text-[#00B8FF] transition-colors font-mono break-all">
                {value}
              </a>
            ) : type === "tel" ? (
              <a href={`tel:${value}`} className="text-[12px] font-semibold text-white hover:text-[#00B8FF] transition-colors font-mono">
                {value}
              </a>
            ) : (
              <p className="text-[12px] font-semibold text-white font-mono leading-relaxed">{value}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactCards;
