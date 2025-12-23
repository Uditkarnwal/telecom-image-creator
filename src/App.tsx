import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import AboutPage from "./pages/AboutPage";
import BharatNetPage from "./pages/BharatNetPage";
import TTEGPlatformPage from "./pages/TTEGPlatformPage";
import TTEGDetailsPage from "./pages/TTEGDetailsPage";
import TEGExpertAnalysisPage from "./pages/TEGExpertAnalysisPage";
import CSIPPage from "./pages/CSIPPage";
import UseCasesPage from "./pages/UseCasesPage";
import ContactPage from "./pages/ContactPage";
import GalleryPage from "./pages/GalleryPage";
import AdminAuth from "./pages/AdminAuth";
import AdminDashboard from "./pages/AdminDashboard";
import TEGPage from "./pages/TEGPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about-bharatnet" element={<BharatNetPage />} />
            <Route path="/t-teg-platform" element={<TTEGPlatformPage />} />
            <Route path="/t-teg-details" element={<TTEGDetailsPage />} />
            <Route path="/teg-expert-analysis" element={<TEGExpertAnalysisPage />} />
            <Route path="/csip" element={<CSIPPage />} />
            <Route path="/use-cases" element={<UseCasesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/admin" element={<AdminAuth />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/teg-app" element={<TEGPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
