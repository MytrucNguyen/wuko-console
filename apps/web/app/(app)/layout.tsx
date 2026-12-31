import { Header } from "./_components/header";
import { Sidebar } from "./_components/sidebar";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen flex-col bg-wuko-bg">
      {/* First Tab stop: jumps past the header and the menu. */}
      <a
        href="#content"
        className="sr-only rounded-md bg-wuko-card px-4 py-2 text-sm font-medium text-wuko-heading focus:not-sr-only focus:fixed focus:left-3 focus:top-2 focus:z-50 focus:outline-2 focus:outline-offset-2 focus:outline-wuko-accent"
      >
        Skip to content
      </a>
      <Header />
      {/* Below md the menu sits on top as a row; from md up it is the left-hand column. */}
      <div className="flex flex-1 flex-col overflow-hidden md:flex-row">
        <Sidebar />
        <main
          id="content"
          tabIndex={-1}
          className="min-w-0 flex-1 overflow-y-auto outline-none"
        >{children}</main>
      </div>
    </div>
  );
}