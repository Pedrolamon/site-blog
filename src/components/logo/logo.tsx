import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <div>
      <Link href="/" title="Páginal inicial ">
        <Image src="/logo.svg" alt="logo do site" width={116} height={32} />
      </Link>
    </div>
  );
}
