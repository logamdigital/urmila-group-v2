import Image from "next/image";

export default function Logo({ size }) {
  return (
    <Image
      src={"/logo.png"}
      width={size || 90}
      height={size || 90}
      alt="logo"
    />
  );
}
