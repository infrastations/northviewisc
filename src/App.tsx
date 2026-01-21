import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import WelcomeMessage from "./pages/WelcomeMessage";
import ApplyNow from "./pages/ApplyNow";
import Gallery from "./pages/Gallery";
import Teachers from "./pages/Teachers";
import Contact from "./pages/Contact";
import Notices from "./pages/Notices";
import Events from "./pages/Events";
import News from "./pages/News";
import FacilityPage from "./pages/FacilityPage";
import DigitalContent from "./pages/DigitalContent";
import SchoolSpeech from "./pages/about/SchoolSpeech";
import ChairmanMessage from "./pages/about/ChairmanMessage";
import ViceChairmanMessage from "./pages/about/ViceChairmanMessage";
import DirectorsMessage from "./pages/about/DirectorsMessage";
import PrincipalMessage from "./pages/about/PrincipalMessage";
import VicePrincipalMessage from "./pages/about/VicePrincipalMessage";
import Awards from "./pages/about/Awards";
import WhyStudy from "./pages/about/WhyStudy";
import AcademicResult from "./pages/results/AcademicResult";
import ResultStatistics from "./pages/results/ResultStatistics";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename="/northviewisc">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/welcome-message" element={<WelcomeMessage />} />
          <Route path="/apply" element={<ApplyNow />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/notices" element={<Notices />} />
          <Route path="/events" element={<Events />} />
          <Route path="/news" element={<News />} />
          <Route path="/facilities/:slug" element={<FacilityPage />} />
          <Route path="/digital-content/:slug" element={<DigitalContent />} />
          <Route path="/about-us/school-speech" element={<SchoolSpeech />} />
          <Route path="/about-us/chairman-message" element={<ChairmanMessage />} />
          <Route path="/about-us/vice-chairman-message" element={<ViceChairmanMessage />} />
          <Route path="/about-us/directors-message" element={<DirectorsMessage />} />
          <Route path="/about-us/principal-message" element={<PrincipalMessage />} />
          <Route path="/about-us/vice-principal-message" element={<VicePrincipalMessage />} />
          <Route path="/about-us/awards" element={<Awards />} />
          <Route path="/about-us/why-study" element={<WhyStudy />} />
          <Route path="/results/academic" element={<AcademicResult />} />
          <Route path="/results/statistics" element={<ResultStatistics />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
