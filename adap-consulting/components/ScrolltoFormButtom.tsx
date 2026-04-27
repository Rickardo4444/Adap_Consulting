"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  href: string;
  targetId?: string;
  path: string;
  children: React.ReactNode;
  className?: string;
  activeClassName?: string;
  onClick?: () => void; // 1. Agregamos la prop opcional aquí
};

export default function ScrollLink({
  href,
  targetId,
  path,
  children,
  className = "",
  activeClassName = "text-black font-semibold",
  onClick, // 2. Desestructuramos el onClick
}: Props) {
  const pathname = usePathname();
  const isActive = pathname === path;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // 3. Si existe una función onClick (como setIsOpen(false)), la ejecutamos
    if (onClick) {
      onClick();
    }

    // Tu lógica original de scroll suave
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