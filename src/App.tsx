import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Vault from "./pages/Vault.tsx";
import Auth from "./pages/Auth.tsx";
import Scan from "./pages/Scan.tsx";
import Account from "./pages/Account.tsx";
import History from "./pages/History.tsx";
import JsonLdMedical from "./pages/JsonLdMedical.tsx";
import JsonLdRealEstate from "./pages/JsonLdRealEstate.tsx";
import JsonLdDentists from "./pages/JsonLdDentists.tsx";
import JsonLdLawyers from "./pages/JsonLdLawyers.tsx";
import JsonLdRestaurants from "./pages/JsonLdRestaurants.tsx";
import JsonLdAestheticClinics from "./pages/JsonLdAestheticClinics.tsx";
import Blog from "./pages/Blog.tsx";
import BlogPost from "./pages/BlogPost.tsx";
import Privacy from "./pages/Privacy.tsx";
import Terms from "./pages/Terms.tsx";
import NotFound from "./pages/NotFound.tsx";
import SampleReport from "./pages/SampleReport.tsx";
import SovereignProtocol from "./pages/SovereignProtocol.tsx";
import DiagnosticReport from "./pages/DiagnosticReport.tsx";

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
            <Route path="/auth" element={<Auth />} />
            <Route path="/scan" element={<Scan />} />
            <Route path="/sample-report" element={<SampleReport />} />
            <Route path="/sovereign-protocol" element={<SovereignProtocol />} />
            <Route path="/diagnostic-report" element={<DiagnosticReport />} />
            <Route path="/history" element={<History />} />
            <Route path="/account" element={<Account />} />
            <Route path="/json-ld-for-medical-practices" element={<JsonLdMedical />} />
            <Route path="/json-ld-for-real-estate" element={<JsonLdRealEstate />} />
            <Route path="/json-ld-for-dentists" element={<JsonLdDentists />} />
            <Route path="/json-ld-for-lawyers" element={<JsonLdLawyers />} />
            <Route path="/json-ld-for-restaurants" element={<JsonLdRestaurants />} />
            <Route path="/json-ld-for-aesthetic-clinics" element={<JsonLdAestheticClinics />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/vault" element={<Vault />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
