import Loader from "../components/atoms/Loader";
import MainLayout from "../components/templates/MainLayout";
import HeroSlider from "../components/organisms/HeroSlider";
import Intro from "../components/organisms/Intro";
import Footprint from "../components/organisms/Footprint";
import Services from "../components/organisms/Services";
import SaudiFocus from "../components/organisms/SaudiFocus";
import GroupStats from "../components/organisms/GroupStats";
import LatestNews from "../components/organisms/LatestNews";

export default function HomePage() {
  return (
    <MainLayout header={<Loader />}>
      <HeroSlider />
      <Intro />
      <Footprint />
      <Services />
      <SaudiFocus />
      <GroupStats />
      <LatestNews />
    </MainLayout>
  );
}