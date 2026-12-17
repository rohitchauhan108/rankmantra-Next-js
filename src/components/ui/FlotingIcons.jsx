"use client";

import React from "react";
import { FaWhatsapp } from "react-icons/fa";

function FlotingIcons() {
  const phoneNumber = "918979249912"; // Primary support number

  return (
    <div className="fixed bottom-[156px] right-5 z-10">
      {/* WhatsApp */}
      <div className="relative group flex justify-end">
        <a
          href={`https://wa.me/${phoneNumber}`}
          aria-label="Contact RankMantra on WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
          className="h-14 w-14 rounded-full bg-green-500 text-white flex items-center justify-center text-2xl shadow-lg transition-all duration-300 hover:scale-110 hover:bg-green-600"
        >
          <FaWhatsapp />
        </a>
      </div>
    </div>
  );
}

export default FlotingIcons;