import type { ReactNode } from "react";

export function Page({
  children,
  wide = false,
}: {
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <main className="relative min-h-screen bg-transparent px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className={wide ? "w-full" : "mx-auto max-w-6xl"}>{children}</div>
    </main>
  );
}
export const meta = (title: string, description: string) => ({
  meta: [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
