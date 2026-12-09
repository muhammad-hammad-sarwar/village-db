import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" aria-label="Village DB Food Mart home">
      <Image
        src="/Village DB Food Mart Logo 1.svg"
        alt="Village DB Food Mart"
        width={170}
        height={56}
        preload
      />
    </Link>
  );
}
