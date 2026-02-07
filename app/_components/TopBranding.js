import Link from "next/link";
import MainContainer from "./MainContainer";
import Section from "./Section";

export default function TopBranding() {
  return (
    <MainContainer customStyles={"bg-black border-b border-yellow-400"}>
      <Section>
        <div className="p- md:px-0 w-full flex items-center transition-all text-lg text-yellow-400 justify-between">
          <Link href={"tel:+919979125958"}>Call us : +91 99791 25958</Link>
          <Link href={"mailto:ppatel@udaywire.com"}>
            ppatel@udaywire.com
          </Link>
          <Link href={"mailto:gautam@udaywire.com"}>
            gautam@udaywire.com
          </Link>
        </div>
      </Section>
    </MainContainer>
  );
}
