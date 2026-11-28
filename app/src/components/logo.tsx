import Image from "next/image";
import Link from "next/link";

/** Logo lockup is 1409×398; rendered at 28px tall. */
const LOGO_HEIGHT = 28;
const LOGO_WIDTH = Math.round((1409 / 398) * LOGO_HEIGHT); // 99

/** The square Baska mark on its own. */
export function LogoMark({ size = 28 }: { size?: number }) {
  return <Image src="/brand/icon.png" alt="" width={size} height={size} aria-hidden />;
}

export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center" aria-label="Baska home">
      <Image
        src="/brand/baska-logo-light.png"
        alt="Baska"
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        priority
        className="block dark:hidden"
      />
      <Image
        src="/brand/baska-logo-dark.png"
        alt=""
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        priority
        className="hidden dark:block"
      />
    </Link>
  );
}
