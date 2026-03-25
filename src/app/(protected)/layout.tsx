import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { menuItems } from "@/constants/menuItems";
import { OfflineAlert } from "@/components/shared/OfflineAlert";
import { Breadcrumb } from "@/components/nav/Breadcrumb";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <div className="min-h-screen flex">
        <Sidebar menuItems={menuItems} />

        <div className="flex-1 flex flex-col">
          <Header />
          <OfflineAlert />

          <div className="px-6 pt-4">
            <Breadcrumb />
          </div>

          <main className="flex-1">{children}</main>
        </div>
      </div>
    </ProtectedRoute>
  );
}