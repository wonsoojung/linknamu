import Profile from "@/components/Profile";
import LinkCard from "@/components/LinkCard";
import DarkModeToggle from "@/components/DarkModeToggle";
import { profile, links } from "@/data/profile";

export default function Home() {
  return (
    <div className="min-h-screen flex justify-center px-4 py-16 sm:py-24">
      <DarkModeToggle />
      <main className="w-full max-w-sm">
        <Profile
          name={profile.name}
          bio={profile.bio}
          avatarUrl={profile.avatarUrl}
        />
        <div className="flex flex-col gap-5">
          {links.map((link) => (
            <LinkCard key={link.id} {...link} />
          ))}
        </div>
      </main>
    </div>
  );
}
