"use client";

export interface NavbarLogoViewProps {
}

export function NavbarLogoView({}: NavbarLogoViewProps) {
  return (<a href="/" className="flex items-center space-x-2 group">
    <img src="/favicon.svg" alt="0G" className="w-8 h-8 transition-transform duration-200 group-hover:scale-110" />
    <span className="hidden sm:inline text-xl font-bold text-foreground">Compute Network</span>
    <span className="hidden md:inline ml-2 px-2.5 py-1 text-xs font-semibold text-primary bg-secondary rounded-full border border-primary/20">
      beta
    </span>
  </a>)
}
