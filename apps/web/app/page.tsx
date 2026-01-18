
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

import HeroSection from "@/components/landingPage/hero-section";
import { Sparkles, Brain, Headphones, Image, Video, Layers2, Wand2, LucideIcon } from "lucide-react"

import VideoDialog from "@/components/landingPage/video-dialog";


import InfoSection from "@/components/landingPage/info-section";
import PreFooter from "@/components/landingPage/pre-footer";
import Footer from "@/components/landingPage/footer";
import TextUnderFooter from "@/components/landingPage/text-under-footer";
import Questions from "@/components/landingPage/questions";
export default function Home() {

  const FEATURES = [
    {
      tag: "Collaborate",
      icon: Layers2,
      title: "Draw together, live",
      text:
        "Work with your team in real time on the same canvas. See changes instantly and brainstorm visually.",
      image: "/image.png",
    },
    {
      tag: "Create",
      icon: Wand2,
      title: "Freehand & structured drawing",
      text:
        "Sketch freely or use shapes, text, and connectors to turn ideas into clear visuals.",
      image: "/image.png",
    },
    {
      tag: "AI",
      icon: Sparkles,
      title: "Design with AI help",
      text:
        "Describe what you want and let AI assist you in creating layouts, diagrams, and visuals.",
      image: "/image.png",
    },
    {
      tag: "Learn",
      icon: Brain,
      title: "Think and learn visually",
      text:
        "Explain concepts, teach others, and understand faster using visual thinking.",
      image: "/image.png",
    },
  ];

  return (
    <div className="  h-screen w-full text-foreground bg-secondary">
      <HeroSection />
      <VideoDialog />
      <div className="mx-auto my-24 h-px w-full max-w-7xl bg-foreground/20 " />



      {FEATURES.map((feature, index) => (
        <InfoSection
          key={index}
          tag={feature.tag}
          icon={feature.icon}
          title={feature.title}
          text={feature.text}
          image={feature.image}
        />
      ))}

      <div className="mx-auto my-24 h-px w-full max-w-7xl bg-foreground/20 " />


      <Questions />
      <div className="mx-auto my-24 h-px w-full max-w-7xl bg-foreground/20 " />

      <Footer />
      <TextUnderFooter />
    </div>
  );
}
