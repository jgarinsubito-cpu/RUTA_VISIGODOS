import type { Metadata } from "next";
import { Suspense } from "react";
import { AssistantWorkspace, WorkspaceFallback } from "@/components/chat/AssistantWorkspace";
import { DEFAULT_LOCALE, isLocale } from "@/i18n/locales";
import { getT } from "@/i18n/messages";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: getT(isLocale(lang) ? lang : DEFAULT_LOCALE, "chat")("meta.title") };
}

/** useSearchParams (?site=, ?q=) in the workspace requires a Suspense boundary. */
export default function TuGuiaPage() {
  return (
    <Suspense fallback={<WorkspaceFallback />}>
      <AssistantWorkspace />
    </Suspense>
  );
}
