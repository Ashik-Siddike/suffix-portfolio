"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";

interface ContactQRCodeProps {
  name: string;
  role: string;
  phone: string;
  email: string;
  size?: number;
}

export default function ContactQRCode({
  name,
  role,
  phone,
  email,
  size = 54,
}: ContactQRCodeProps) {
  const [dataUrl, setDataUrl] = useState<string>("");

  useEffect(() => {
    let active = true;
    const cleanPhone = phone.replace(/\s+/g, "");
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${name}`,
      "ORG:Suffix IT Limited",
      `TITLE:${role}`,
      `TEL;TYPE=WORK,VOICE:${cleanPhone}`,
      `EMAIL;TYPE=PREF,INTERNET:${email}`,
      "URL:https://suffixit.com",
      "END:VCARD",
    ].join("\n");

    QRCode.toDataURL(vcard, {
      width: size * 2,
      margin: 1,
      color: {
        dark: "#061c32",
        light: "#ffffff",
      },
      errorCorrectionLevel: "M",
    })
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => {
        if (active) setDataUrl("");
      });

    return () => {
      active = false;
    };
  }, [name, role, phone, email, size]);

  return (
    <div
      title={`Scan QR to save ${name}'s contact`}
      className="shrink-0 flex flex-col items-center rounded-xl border border-[#0072bc]/18 bg-white p-1 shadow-[0_4px_12px_-4px_rgba(0,114,188,0.16)]"
    >
      {dataUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={dataUrl}
          alt={`QR code for ${name}`}
          width={size}
          height={size}
          className="rounded-lg block"
          style={{ width: size, height: size }}
        />
      ) : (
        <div
          className="rounded-lg bg-slate-100 animate-pulse"
          style={{ width: size, height: size }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
