import AppSidebar from "@/components/layout/AppSidebar";
import AppTopBar from "@/components/layout/AppTopBar";
import AppMobileNav from "@/components/layout/AppMobileNav";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <div className="flex-1 flex flex-col min-h-screen lg:ml-64">
        <AppTopBar />
        <main className="flex-1 pb-20 lg:pb-6">{children}</main>
      </div>
      <AppMobileNav />
    </div>
  );
}
