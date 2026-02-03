import Image from "next/image";
import Link from "next/link";

export default function SocialLink() {
  return (
    <div className="w-max p-5 fixed bottom-0 right-0 group">
      <Link href={"https://wa.me/+919825256835"}>
        <Image
          src={"/whatsapp.png"}
          width={50}
          height={50}
          alt={"whatsapp_icon"}
          className="md:w-auto h-auto group-hover:scale-105 transition-all"
        />
      </Link>
    </div>
  );
}
