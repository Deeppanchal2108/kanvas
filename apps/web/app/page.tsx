import HeroSection from "@/components/landingPage/hero-section";
import VideoDialog from "@/components/landingPage/video-dialog";
import InfoSection from "@/components/landingPage/info-section";
import Questions from "@/components/landingPage/questions";
import Footer from "@/components/landingPage/footer";
import TextUnderFooter from "@/components/landingPage/text-under-footer";
import StartBuilding from "@/components/landingPage/start-building";
import HorizontalScrollSection from "@/components/landingPage/horizontal";
export default function Home() {
  const FEATURES = [
    {
      tag: "Collaborate",
      icon: "layers",
      title: "Draw together, live",
      text:
        "Work with your team in real time on the same canvas. See changes instantly and brainstorm visually.",
      image: "/aa.png",
    },
    {
      tag: "Create",
      icon: "wand",
      title: "Freehand & structured drawing",
      text:
        "Sketch freely or use shapes, text, and connectors to turn ideas into clear visuals.",
      image: "/aa.png",
    },
    {
      tag: "AI",
      icon: "sparkles",
      title: "Design with AI help",
      text:
        "Describe what you want and let AI assist you in creating layouts, diagrams, and visuals.",
      image: "/aa.png",
    },
    {
      tag: "Learn",
      icon: "brain",
      title: "Think and learn visually",
      text:
        "Explain concepts, teach others, and understand faster using visual thinking.",
      image: "/aa.png",
    },
  ] as const;

  return (
    <div className="w-full text-foreground bg-secondary">
      <HeroSection />
      <VideoDialog />

      <div className="mx-auto my-24 h-px w-full max-w-7xl bg-foreground/20" />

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

      <div className="mx-auto my-24 h-px w-full max-w-7xl bg-foreground/20" />
      <StartBuilding />
      
      <HorizontalScrollSection/>
      <Questions />

      <div className="mx-auto my-24 h-px w-full max-w-7xl bg-foreground/20" />

      <Footer />
      <TextUnderFooter />
    </div>
  );
}
