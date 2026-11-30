import SectionHeading from "@/components/ui/SectionHeading";
import SocialCard from "@/components/ui/SocialCard";
import { socialAccounts } from "@/lib/social";

export default function FollowAction() {
  return (
    <section aria-label="Follow the action" className="bg-surface-tint py-16">
      <div className="mx-auto w-full max-w-site px-4">
        <SectionHeading
          align="center"
          className="mx-auto max-w-2xl"
          eyebrow="Club broadcaster network"
          eyebrowTone="gold"
          title="Follow the action"
          description="Stay connected with the club’s official channels for videos, reels and updates."
        />

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {socialAccounts.map((account) => (
            <li key={account.id}>
              <SocialCard account={account} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
