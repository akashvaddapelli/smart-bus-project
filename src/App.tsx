
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { AuthProvider } from "@/context/AuthContext";
import AuthGuard from "@/components/AuthGuard";

// Layout
import Navbar from "@/components/layout/Navbar";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
const Buses = lazy(() => import("./pages/Buses"));
const Booking = lazy(() => import("./pages/Booking"));
const LiveTracking = lazy(() => import("./pages/LiveTracking"));
const History = lazy(() => import("./pages/History"));

// Loading fallback
import PageLoader from "./components/PageLoader";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-background text-foreground">
            <Navbar />
            <main className="flex-1">
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/auth" element={
                    <AuthGuard requireAuth={false}>
                      <Auth />
                    </AuthGuard>
                  } />
                  <Route path="/buses" element={
                    <AuthGuard>
                      <Buses />
                    </AuthGuard>
                  } />
                  <Route path="/booking/:id" element={
                    <AuthGuard>
                      <Booking />
                    </AuthGuard>
                  } />
                  <Route path="/tracking/:id" element={
                    <AuthGuard>
                      <LiveTracking />
                    </AuthGuard>
                  } />
                  <Route path="/history" element={
                    <AuthGuard>
                      <History />
                    </AuthGuard>
                  } />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
          </div>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
