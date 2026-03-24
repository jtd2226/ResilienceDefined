import { Carousel } from "@/components/Carousel";

const CarouselImages = [
  {
    src: "/img/promo/group.png",
  },
  {
    src: "/img/promo/jonn.png",
  },
];

export default function Home() {
  return (
    <main>
      <Carousel images={CarouselImages} />
      <h1 className="tagline">REDEFINE YOUR LIMITS</h1>
      <span className="section-border"></span>
      <h1 className="tagline">PERSONAL TRAINING</h1>
      <span className="section-border"></span>
      <span className="intro-section">Call or text to schedule a session</span>
    </main>
  );
}
