import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X, ShoppingCart, User, Zap, ChevronDown } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/5 backdrop-blur-xl border-b border-white/10 shadow-lg">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20 px-4 md:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-meross-primary to-emerald-400 rounded-xl flex items-center justify-center shadow-lg shadow-meross-primary/20">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-display font-bold text-xl text-meross-dark">Meross Gros</span>
              <span className="block text-xs text-meross-primary font-medium">CÔTE D'IVOIRE</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-600 hover:text-meross-primary font-medium transition-colors">Accueil</Link>
            <Link to="/produit" className="text-gray-600 hover:text-meross-primary font-medium transition-colors">Produits</Link>
            
            <div className="relative">
              <button 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-1 text-gray-600 hover:text-meross-primary font-medium transition-colors"
              >
                Mon Compte <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {dropdownOpen && (
                <div className="absolute top-full mt-2 right-0 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-fade-in">
                  {user ? (
                    <>
                      <Link to="/dashboard" className="block px-4 py-2 text-gray-600 hover:bg-meross-light hover:text-meross-primary transition-colors">
                        Dashboard
                      </Link>
                      <Link to="/dashboard/orders" className="block px-4 py-2 text-gray-600 hover:bg-meross-light hover:text-meross-primary transition-colors">
                        Mes Commandes
                      </Link>
                      <Link to="/dashboard/wallet" className="block px-4 py-2 text-gray-600 hover:bg-meross-light hover:text-meross-primary transition-colors">
                        Portefeuille
                      </Link>
                      <Link to="/dashboard/referral" className="block px-4 py-2 text-gray-600 hover:bg-meross-light hover:text-meross-primary transition-colors">
                        Parrainage
                      </Link>
                      <hr className="my-2 border-gray-100" />
                      <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-red-500 hover:bg-red-50 transition-colors">
                        Déconnexion
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/login" className="block px-4 py-2 text-gray-600 hover:bg-meross-light hover:text-meross-primary transition-colors">
                        Connexion
                      </Link>
                      <Link to="/register" className="block px-4 py-2 text-gray-600 hover:bg-meross-light hover:text-meross-primary transition-colors">
                        Inscription
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {user && (
              <div className="flex items-center gap-2 px-4 py-2 bg-meross-light rounded-full">
                <User className="w-4 h-4 text-meross-primary" />
                <span className="text-sm font-medium text-meross-dark">{user.prenom}</span>
              </div>
            )}
            <button className="relative p-3 bg-meross-light rounded-full hover:bg-meross-primary hover:text-white transition-all duration-300 group">
              <ShoppingCart className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-meross-primary text-white text-xs font-bold rounded-full flex items-center justify-center">0</span>
            </button>
          </div>

          <button 
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-6 animate-slide-up">
            <div className="flex flex-col gap-4">
              <Link to="/" className="text-gray-600 hover:text-meross-primary font-medium py-2" onClick={() => setIsOpen(false)}>
                Accueil
              </Link>
              <Link to="/produit" className="text-gray-600 hover:text-meross-primary font-medium py-2" onClick={() => setIsOpen(false)}>
                Produits
              </Link>
              <hr className="border-gray-100" />
              {user ? (
                <>
                  <Link to="/dashboard" className="text-gray-600 hover:text-meross-primary font-medium py-2" onClick={() => setIsOpen(false)}>
                    Dashboard
                  </Link>
                  <button onClick={() => { handleLogout(); setIsOpen(false); }} className="text-red-500 font-medium py-2 text-left">
                    Déconnexion
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-600 hover:text-meross-primary font-medium py-2" onClick={() => setIsOpen(false)}>
                    Connexion
                  </Link>
                  <Link to="/register" className="btn-primary text-center" onClick={() => setIsOpen(false)}>
                    Créer un compte
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
