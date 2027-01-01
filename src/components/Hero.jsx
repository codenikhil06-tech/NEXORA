import PageHero from "./PageHero";

export default function Hero() {
  return (
    <PageHero
      id="home"
      title="Stop Managing Paperwork."
      accent="Start Managing Your Business."
      lead="We replace registers, Excel sheets and repeated data entry with one custom system, so your whole business is on one dashboard."
      secondary={{ href: "/services", label: "Explore Services" }}
    />
  );
}
