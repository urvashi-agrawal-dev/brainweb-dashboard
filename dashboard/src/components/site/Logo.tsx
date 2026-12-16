import Image from "next/image";
import Link from "next/link";

export function Logo({ size = 28 }: { size?: number }) {
  return (
    <Link href="/" className="site-logo" aria-label="BrainWeb home">
      <Image src="/brainweb-logo.png" alt="" width={size} height={size} priority />
      <span>BrainWeb</span>
    </Link>
  );
}
