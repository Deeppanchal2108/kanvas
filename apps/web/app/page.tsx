
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

import HeroSection from "@/components/landingPage/heroSection";

import VideoDialog from "@/components/landingPage/videoDialog";


export default function Home() {
  return (
    <div className="  h-screen w-full text-foreground bg-secondary">
      <HeroSection />
      <VideoDialog />
      
    </div>
  );
}
