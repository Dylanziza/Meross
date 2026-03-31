import { Link } from 'react-router-dom'
import { Zap, Mail, Phone, MapPin, Facebook, Instagram, Youtube, Send } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-meross-darker text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-meross-primary to-emerald-400 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-display font-bold text-xl">Meross Gros</span>
                <span className="block text-xs text-meross-primary font-medium">CÔTE D'IVOIRE</span>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Votre fournisseur de confiance en prises connectées Meross. Qualité professionnelle au meilleur prix pour le marché ivoirien.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-meross-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-meross-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-meross-primary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Liens Rapides</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-400 hover:text-meross-primary transition-colors">Accueil</Link></li>
              <li><Link to="/produit" className="text-gray-400 hover:text-meross-primary transition-colors">Nos Produits</Link></li>
              <li><Link to="/register" className="text-gray-400 hover:text-meross-primary transition-colors">Devenir Revendeur</Link></li>
              <li><Link to="/dashboard/referral" className="text-gray-400 hover:text-meross-primary transition-colors">Programme Parrainage</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-meross-primary flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">Abidjan, Côte d'Ivoire<br />Marcory Zone 4</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-meross-primary flex-shrink-0" />
                <a href="tel:+22500000000" className="text-gray-400 hover:text-meross-primary transition-colors">+225 00 000 0000</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-meross-primary flex-shrink-0" />
                <a href="mailto:contact@merossgros.ci" className="text-gray-400 hover:text-meross-primary transition-colors">contact@merossgros.ci</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-gray-400 mb-4">Inscrivez-vous pour recevoir nos offres spéciales et nouveautés.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-full focus:outline-none focus:border-meross-primary text-white placeholder-gray-500"
              />
              <button type="submit" className="w-12 h-12 bg-meross-primary rounded-full flex items-center justify-center hover:bg-meross-primaryDark transition-colors">
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2024 Meross Gros CI. Tous droits réservés.</p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-meross-primary transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-meross-primary transition-colors">CGV</a>
            <a href="#" className="hover:text-meross-primary transition-colors">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
