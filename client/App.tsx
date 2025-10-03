import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import SiteLayout from "./components/site/SiteLayout";
import Obras from "./pages/Obras";
import Lectura from "./pages/Lectura";
import Audiolibros from "./pages/Audiolibros";
import ObraDetalle from "./pages/ObraDetalle";
import AdminObras from "./pages/AdminObras";
import Proximamente from "./pages/Proximamente";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Index />} />
            <Route path="/obras" element={<Obras />} />
            <Route path="/obras/:slug" element={<ObraDetalle />} />
            <Route path="/lectura" element={<Lectura />} />
            <Route path="/audiolibros" element={<Audiolibros />} />
            <Route path="/proximamente" element={<Proximamente />} />
            <Route path="/admin/obras" element={<AdminObras />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
