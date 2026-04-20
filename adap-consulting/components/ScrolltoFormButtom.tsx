"use client";
type Props = {
  href: string;
  targetId?: string; // opcional ahora
  path: string;
  children: React.ReactNode;
  className?: string;
  activeClassName?: string;
};
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ScrollLink({
  href,
  targetId,
  path,
  children,
  className = "",
  activeClassName = "text-black font-semibold",
}: Props) {
  const pathname = usePathname();

  const isActive = pathname === path;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => { // si ya esta en la pagina hace un scroll suave
    if (targetId && pathname === path) {
      e.preventDefault();
      document.getElementById(targetId)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={`${className} ${
        isActive ? activeClassName : ""
      }`}
    >
      {children}
    </Link>
  );
}