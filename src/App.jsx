import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/organisms/Header";
import Footer from "./components/organisms/Footer";
import ScrollToHash from "./components/atoms/ScrollToHash";
import HomePage from "./pages/HomePage";
import ContactPage from "./pages/ContactPage";
import ServicesPage from "./pages/ServicesPage";
import { SHOW_SERVICES } from "./data/content";

/* Header and Footer are drawn ONCE here, for every page.
   Do not draw <Header /> or <Footer /> inside the pages. */
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToHash />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {SHOW_SERVICES && <Route path="/services" element={<ServicesPage />} />}
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
