import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-primary">Speedvis</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="#fonctionnalites"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            Fonctionnalités
          </Link>
          <Link
            href="#comment-ca-marche"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            Comment ça marche
          </Link>
          <Link
            href="#tarifs"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            Tarifs
          </Link>
          <Link href="#faq" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            FAQ
          </Link>
          <Link
            href="#contact"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            Contact
          </Link>
        </nav>

        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Demander une démo</Button>
      </div>
    </header>
  )
}
