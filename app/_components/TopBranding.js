import Link from "next/link";
import MainContainer from "./MainContainer";
import Section from "./Section";

export default function TopBranding() {
  return (
    <MainContainer customStyles={"bg-black border-b border-yellow-400"}>
      <Section>
        <div className="p- md:px-0 w-full flex items-center transition-all text-lg text-yellow-400 justify-between">
          <Link href={"tel:+919898989898"}>Call us : +919898989898</Link>
          <Link href={"mailto:enquiry@umiyagroupofcompanies.com"}>
            enquiry@umiyagroupofcompanies.com
          </Link>
          <Link href={"mailto:enquiry@umiyagroupofcompanies.com"}>
            Locate us <span className="underline">here</span>
          </Link>
        </div>
      </Section>
    </MainContainer>
  );
}
