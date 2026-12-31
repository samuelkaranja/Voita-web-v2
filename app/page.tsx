import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RoadMap from "@/components/map/RoadMap";
import Reports from "@/components/sections/Reports";
import Washrooms from "@/components/sections/Washrooms";
import Groups from "@/components/sections/Groups";
import More from "@/components/sections/More";
import Work from "@/components/sections/Work";
import Cta from "@/components/sections/Cta";
import Toaster from "@/components/ui/Toaster";
import GetStarted from "@/components/sections/GetStarted";
import Faqs from "@/components/sections/Faqs";

export default function Home() {
  return (
    <>
      <Header />
      <RoadMap />
      <Reports />
      <Washrooms />
      <Groups />
      <More />
      <GetStarted />
      <Work />
      <Faqs />
      <Cta />
      <Footer />
      <Toaster />
    </>
  );
}
