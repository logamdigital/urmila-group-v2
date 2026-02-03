import Companies from "./_components/Companies";
import ClientsScroller from "./_components/ClientsScroller";
import CoreValues from "./_components/CoreValues";
import GoogleMap from "./_components/GoogleMap";
import Journey from "./_components/Journey";
import Mission from "./_components/Mission";
import Slider from "./_components/Slider";
import CTASection from "./_components/CTASection";

export default function Page() {
  return (
    <main>
      <Slider />
      <Journey />
      <Mission />
      <CoreValues />
      <ClientsScroller />
      <Companies />
      <CTASection />
      <GoogleMap />
    </main>
  );
}
