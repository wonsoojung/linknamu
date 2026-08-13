import Profile from "@/components/Profile";
import LinkList from "@/components/LinkList";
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
        <LinkList links={links} />
      </main>
    </div>
  );
}
