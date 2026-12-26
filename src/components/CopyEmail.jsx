"use client";

import { useState } from "react";
import { FaCheck, FaRegCopy } from "react-icons/fa6";
import { profile } from "@/data/profile";

export default function CopyEmail() {
  const [status, setStatus] = useState("Copy");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("Copied!");
    } catch {
      setStatus("Not copied"); // Clipboard access can be blocked; the address is still visible.
    }
    setTimeout(() => setStatus("Copy"), 2000);
  };

  return (
    <button type="button" className="copy-email" onClick={copy}>
      {status === "Copied!" ? <FaCheck aria-hidden="true" /> : <FaRegCopy aria-hidden="true" />}
      <span role="status">{status}</span>
      <span className="visually-hidden"> email address</span>
    </button>
  );
}
