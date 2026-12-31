import type { Metadata } from "next";

// The page itself is a client component and cannot export metadata; this layout
// only exists to give the tab its own title.
export const metadata: Metadata = { title: "Fleet" };

export default function FleetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
