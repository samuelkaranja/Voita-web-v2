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

export default function Home() {
  return (
    <>
      <Header />
      <RoadMap />
      <Reports />
      <Washrooms />
      <Groups />
      <More />
      <Work />
      <Cta />
      <Footer />
      <Toaster />
    </>
  );
}

// I've multiple complains about the responsive map in the roadmap component. The issue is that users are having problem with the responsive map because it interferes with them scrolling the page. I'd like to make the map static with only the speed camera, speed bump, and potholes icons displayed. The cards displaying the details for each icon should be open.
// RoadMap component:
("");
