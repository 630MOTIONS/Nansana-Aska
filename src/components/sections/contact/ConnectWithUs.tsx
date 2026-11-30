import SectionHeading from "@/components/ui/SectionHeading";
import SocialCard from "@/components/ui/SocialCard";
import { clubAccounts, womenAccounts } from "@/lib/social";

export default function ConnectWithUs() {
  return (
    <section aria-label="Connect with us" className="bg-surface py-16">
      <div className="mx-auto w-full max-w-site px-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Digital community"
            eyebrowTone="gold"
            title="Connect with us"
          />
          <p className="max-w-sm text-sm text-ink-muted">
            Follow the club across social networks for match updates,
            behind-the-scenes access, and community news.
          </p>
        </div>

        <h3 className="mt-8 text-label font-bold uppercase tracking-widest text-ink-muted">
          Club accounts
        </h3>
        <ul className="mt-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {clubAccounts.map((account) => (
            <li key={account.id}>
              <SocialCard account={account} />
            </li>
          ))}
        </ul>

        <h3 className="mt-10 text-label font-bold uppercase tracking-widest text-ink-muted">
          Women’s team accounts
        </h3>
        <ul className="mt-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {womenAccounts.map((account) => (
            <li key={account.id}>
              <SocialCard account={account} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
