"use client";

import type { LinkItem } from "@/data/profile";

type LinkCardProps = LinkItem & {
  clickCount: number;
  onLinkClick: () => void;
};

export default function LinkCard({ id, title, url, clickCount, onLinkClick }: LinkCardProps) {
  const handleClick = () => {
    onLinkClick();
    fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ linkId: id }),
      keepalive: true,
    }).catch(() => {});
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="flex w-full items-center justify-between rounded-xl border px-5 py-4 font-medium transition-colors hover:opacity-80"
      style={{
        backgroundColor: "var(--card)",
        borderColor: "var(--card-border)",
      }}
    >
      <span className="flex-1 text-center">{title}</span>
      <span className="text-xs" style={{ color: "var(--muted)" }}>
        {clickCount}회
      </span>
    </a>
  );
}
