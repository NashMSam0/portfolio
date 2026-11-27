"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/site";

export default function ProfilePhoto() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[280px] lg:mx-0">
      <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-brand-cyan/30 via-brand-blue/20 to-brand-purple/30 blur-xl" />
      <div className="relative flex aspect-square w-full overflow-hidden rounded-2xl border border-white bg-gradient-to-br from-brand-cyan/20 to-brand-purple/15 shadow-xl shadow-brand-blue/10">
        {failed ? (
          <div className="m-auto text-5xl font-extrabold text-brand-blue">
            {siteConfig.firstName.slice(0, 1)}
            {siteConfig.name.split(" ").pop()!.slice(0, 1)}
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={siteConfig.profileImage}
            alt={siteConfig.name}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        )}
      </div>
    </div>
  );
}
