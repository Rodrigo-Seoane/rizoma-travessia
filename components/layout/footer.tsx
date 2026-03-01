import { Separator } from "@/components/ui/separator";

export default function Footer() {
  const instagramHandle =
    process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE ?? "rizomatravessia";
  const contactEmail =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contato@rizomatravessia.com";

  // Strip leading "@" from handle for the URL, keep it for display
  const handleForUrl = instagramHandle.replace(/^@/, "");
  const handleDisplay = instagramHandle.startsWith("@")
    ? instagramHandle
    : `@${instagramHandle}`;

  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-wide mx-auto px-6 py-12">
        {/* Brand */}
        <p className="font-serif font-bold text-heading-sm">
          RIZOMA TRAVESSIA
        </p>
        <p className="text-body-sm opacity-80 mt-1">
          Flavia — Esquizoanalista | Barcelona
        </p>

        {/* Contact links */}
        <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:gap-6">
          <a
            href={`https://instagram.com/${handleForUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-body-sm opacity-80 hover:opacity-100 transition-opacity"
          >
            {handleDisplay}
          </a>
          <a
            href={`mailto:${contactEmail}`}
            className="text-body-sm opacity-80 hover:opacity-100 transition-opacity"
          >
            {contactEmail}
          </a>
        </div>

        <Separator className="my-8 bg-background/20" />

        {/* Copyright */}
        <p className="text-caption opacity-60">
          &copy; {new Date().getFullYear()} Rizoma Travessia
        </p>
      </div>
    </footer>
  );
}
