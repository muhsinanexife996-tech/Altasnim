import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/organisms/Header";
import Footer from "./components/organisms/Footer";
import ScrollToHash from "./components/atoms/ScrollToHash";
import HomePage from "./pages/HomePage";
import ContactPage from "./pages/ContactPage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import NewsPage from "./pages/NewsPage";
import NewsDetailPage from "./pages/NewsDetailPage";
import ProjectsPage from "./pages/ProjectsPage";
import AboutPage from "./pages/AboutPage";
import PortfolioPage from "./pages/PortfolioPage";
import NotFoundPage from "./pages/NotFoundPage";
import { SHOW_SERVICES, SHOW_PROJECTS, SHOW_PORTFOLIO } from "./data/content";

/* Header and Footer are drawn ONCE here, for every page.
   Do not draw <Header /> or <Footer /> inside the pages. */
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToHash />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {SHOW_SERVICES && <Route path="/services" element={<Navigate to="/services/contract-mining-across-the-mine-life" replace />} />}
        {SHOW_SERVICES && <Route path="/services/contract-mining-across-the-mine-life" element={<ServicesPage />} />}
        {SHOW_SERVICES && <Route path="/services/:slug" element={<ServiceDetailPage />} />}
        <Route path="/about" element={<AboutPage />} />
        {SHOW_PROJECTS && <Route path="/projects" element={<ProjectsPage />} />}
        {SHOW_PORTFOLIO && <Route path="/portfolio" element={<PortfolioPage />} />}
        <Route path="/news" element={<NewsPage />} />
        <Route path="/news/:slug" element={<NewsDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
