import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Sidebar from "@/components/layout/Sidebar";
import PageTransition from "@/components/layout/PageTransition";
import Index from "./pages/Index";
import P0_Portrait from "./pages/P0_Portrait";
import P1_Questions from "./pages/P1_Questions";
import P2_Themes from "./pages/P2_Themes";
import P3_Profiles from "./pages/P3_Profiles";
import P4_Crossings from "./pages/P4_Crossings";
import P5_Verbatims from "./pages/P5_Verbatims";
import P6_DNA from "./pages/P6_DNA";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const DashboardLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex min-h-screen animated-grid">
    <Sidebar />
    <main className="ml-[260px] flex-1 p-8 overflow-auto">
      <PageTransition>
        {children}
      </PageTransition>
    </main>
  </div>
);

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        {/*
          HashRouter (au lieu de BrowserRouter) : GitHub Pages est un simple
          serveur de fichiers statiques, sans règle de réécriture d'URL. Avec
          BrowserRouter, actualiser la page sur /portrait renverrait une 404.
          HashRouter encode la route après un "#" (…/#/portrait), toujours
          servi par index.html, donc la navigation et l'actualisation
          fonctionnent partout, y compris en lien partagé.
        */}
        <HashRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/portrait" element={<DashboardLayout><P0_Portrait /></DashboardLayout>} />
            <Route path="/questions" element={<DashboardLayout><P1_Questions /></DashboardLayout>} />
            <Route path="/themes" element={<DashboardLayout><P2_Themes /></DashboardLayout>} />
            <Route path="/profiles" element={<DashboardLayout><P3_Profiles /></DashboardLayout>} />
            <Route path="/crossings" element={<DashboardLayout><P4_Crossings /></DashboardLayout>} />
            <Route path="/verbatims" element={<DashboardLayout><P5_Verbatims /></DashboardLayout>} />
            <Route path="/dna" element={<DashboardLayout><P6_DNA /></DashboardLayout>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </HashRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
