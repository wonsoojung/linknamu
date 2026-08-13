import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  avatarUrl?: string;
};

export default function Profile({ name, bio, avatarUrl }: ProfileProps) {
  return (
    <div className="flex flex-col items-center text-center gap-2 mb-8">
      <div
        className="w-36 h-36 rounded-full overflow-hidden flex items-center justify-center"
        style={{ backgroundColor: "var(--card-border)" }}
      >
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={`${name} 프로필 사진`}
            width={144}
            height={144}
            className="w-full h-full object-cover"
          />
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-20 h-20"
            style={{ color: "var(--muted)" }}
          >
            <circle cx="12" cy="8" r="4" fill="currentColor" />
            <path
              d="M4 20c0-4.4 3.6-8 8-8s8 3.6 8 8"
              fill="currentColor"
            />
          </svg>
        )}
      </div>
      <h1 className="text-xl font-bold">{name}</h1>
      <p className="text-sm" style={{ color: "var(--muted)" }}>
        {bio}
      </p>
    </div>
  );
}
