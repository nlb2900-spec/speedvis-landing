import Link from "next/link"

export function Footer() {
  return (
    <footer id="contact" className="bg-slate-900 border-t border-slate-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <span className="text-2xl font-bold text-white">Speedvis</span>
            </Link>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed">
              La solution complète pour créer des devis professionnels en 5 minutes. Conçue pour les artisans qui
              veulent gagner du temps.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-white">Produit</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#fonctionnalites" className="text-slate-300 hover:text-white transition-colors">
                  Fonctionnalités
                </Link>
              </li>
              <li>
                <Link href="#tarifs" className="text-slate-300 hover:text-white transition-colors">
                  Tarifs
                </Link>
              </li>
              <li>
                <Link href="#faq" className="text-slate-300 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-slate-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-white">Légal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/mentions-legales" className="text-slate-300 hover:text-white transition-colors">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link href="/confidentialite" className="text-slate-300 hover:text-white transition-colors">
                  Politique de confidentialité
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Speedvis. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
