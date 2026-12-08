import type { Metadata } from "next";
import { InboxClient } from "@/components/messages/InboxClient";
import { isInboxAuthenticated, isPassphraseConfigured } from "@/lib/inbox-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Private Inbox",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function MessagesPage() {
  const configured = isPassphraseConfigured();
  const authenticated = configured ? await isInboxAuthenticated() : false;

  return (
    <InboxClient
      initialConfigured={configured}
      initialAuthenticated={authenticated}
    />
  );
}
