import { Component, lazy, Suspense, type ReactNode } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { LangProvider } from "@/components/landing/LangContext";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { PainsGains } from "@/components/landing/PainsGains";
import { Services } from "@/components/landing/Services";
import { Authority } from "@/components/landing/Authority";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { LeadCapture } from "@/components/landing/LeadCapture";
import { Footer } from "@/components/landing/Footer";
import { FloatingWhatsApp } from "@/components/landing/FloatingWhatsApp";
import { FloatingChatbot } from "@/components/landing/FloatingChatbot";

// Admin — cargado solo cuando el usuario navega a /admin
const LoginPage = lazy(() =>
  import("@/components/admin/LoginPage").then((m) => ({ default: m.LoginPage })),
);
const AdminLayout = lazy(() =>
  import("@/components/admin/AdminLayout").then((m) => ({ default: m.AdminLayout })),
);
const ClientesPage = lazy(() =>
  import("@/components/admin/ClientesPage").then((m) => ({ default: m.ClientesPage })),
);
const TrabajadoresPage = lazy(() =>
  import("@/components/admin/TrabajadoresPage").then((m) => ({ default: m.TrabajadoresPage })),
);
const MantenimientosPage = lazy(() =>
  import("@/components/admin/MantenimientosPage").then((m) => ({ default: m.MantenimientosPage })),
);
const AscensoresPage = lazy(() =>
  import("@/components/admin/AscensoresPage").then((m) => ({ default: m.AscensoresPage })),
);
const ContratosPage = lazy(() =>
  import("@/components/admin/ContratosPage").then((m) => ({ default: m.ContratosPage })),
);
const InstalacionesPage = lazy(() =>
  import("@/components/admin/InstalacionesPage").then((m) => ({ default: m.InstalacionesPage })),
);
const DashboardPage = lazy(() =>
  import("@/components/admin/DashboardPage").then((m) => ({ default: m.DashboardPage })),
);

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error(error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4">
          <div className="max-w-md text-center">
            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              Esta página no cargó
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Algo salió mal de nuestro lado. Prueba recargando la página.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Recargar
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function Landing() {
  return (
    <LangProvider>
      <div className="font-sans antialiased text-[#333]">
        <Navbar />
        <main>
          <Hero />
          <PainsGains />
          <Services />
          <Authority />
          <FinalCTA />
          <LeadCapture />
        </main>
        <Footer />
        <FloatingWhatsApp />
        <FloatingChatbot />
      </div>
    </LangProvider>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/admin/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="clientes" element={<ClientesPage />} />
            <Route path="trabajadores" element={<TrabajadoresPage />} />
            <Route path="mantenimientos" element={<MantenimientosPage />} />
            <Route path="ascensores" element={<AscensoresPage />} />
            <Route path="contratos" element={<ContratosPage />} />
            <Route path="instalaciones" element={<InstalacionesPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
