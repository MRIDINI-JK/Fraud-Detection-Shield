import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Threats from "./components/Threats";
import Alerts from "./components/Alerts";
import Tips from "./components/Tips";
import BottomNav from "./components/BottomNav";

export default function App() {
  return (
    <div className="bg-[#0A0E1A] text-white min-h-screen">
      <Hero />
      <Stats />
      <Threats />
      <Alerts />
      <Tips />
      <BottomNav />
    </div>
  );
}

