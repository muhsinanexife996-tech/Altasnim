import { useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import "../styles/services.css";
import ServicesHero from "../components/organisms/ServicesHero";
import ServicesOverview from "../components/organisms/ServicesOverview";
import ServiceCards from "../components/organisms/ServiceCards";
import ProcessSection from "../components/organisms/ProcessSection";
import { serviceDetails } from "../data/serviceDetails";

/* Same page format as /services, filled from data/serviceDetails.js */
export default function ServiceDetailPage() {
  const { slug } = useParams();
  const d = serviceDetails[slug];
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  if (!d) return <Navigate to="/services/contract-mining-across-the-mine-life" replace />;
  return (
    <main className="svp" key={slug}>
      <ServicesHero data={d.hero} />
      <ServicesOverview data={d.overview} />
      <ServiceCards />
      <ProcessSection intro={d.intro} steps={d.steps} stats={d.stats} />
    </main>
  );
}
