import { useEffect } from "react";
import "../styles/services.css";
import ServicesHero from "../components/organisms/ServicesHero";
import ServicesOverview from "../components/organisms/ServicesOverview";
import ServiceCards from "../components/organisms/ServiceCards";
import ContractMining from "../components/organisms/ContractMining";
import ProcessSection from "../components/organisms/ProcessSection";

export default function ServicesPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <main className="svp">
      <ServicesHero />
      <ServicesOverview />
      <ServiceCards />
      <ContractMining />
      <ProcessSection />
    </main>
  );
}