import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronLeft, ChevronRight, Minus, Plus, ShoppingCart, 
  CheckCircle, Wifi, Zap, Smartphone, Shield, Star,
  Truck, ArrowRight
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import merossPlug from '../assets/meross-plug.png'

const productImages = [
  '/src/assets/product-1.jpg',
  '/src/assets/product-2.jpg',
  '/src/assets/product-3.jpg',
  '/src/assets/product-4.jpg',
]

const pricingTiers = [
  { quantity: '1 - 5', price: 36000, unit: 'unité' },
  { quantity: '6 - 20', price: 32000, unit: 'unité' },
  { quantity: '21 - 50', price: 25000, unit: 'unité' },
  { quantity: '51 - 100', price: 15000, unit: 'unité' },
  { quantity: '100+', price: 3000, unit: 'unité' },
]

const specifications = [
  { label: 'Marque', value: 'Meross' },
  { label: 'Modèle', value: 'MSS110' },
  { label: 'Type', value: 'Prise connectée WiFi' },
  { label: 'Puissance', value: '16A / 3680W' },
  { label: 'Voltage', value: '220-240V AC' },
  { label: 'Fréquence WiFi', value: '2.4GHz' },
  { label: 'Protocole', value: 'IEEE 802.11 b/g/n' },
  { label: 'Application', value: 'Meross (iOS/Android)' },
  { label: 'Compatibilité', value: 'Google Home, Amazon Alexa' },
  { label: 'Dimensions', value: '6.7 x 6.7 x 5.8 cm' },
  { label: 'Poids', value: '110g' },
  { label: 'Garantie', value: '12 mois' },
]

const reviews = [
  { name: 'Jean K.', date: '15/03/2024', rating: 5, comment: 'Excellent produit, très facile à installer. Je le recommande !' },
  { name: 'Marie T.', date: '10/03/2024', rating: 5, comment: 'Parfait pour contrôler mes appareils à distance. Le suivi de consommation est un plus.' },
  { name: 'Paul D.', date: '05/03/2024', rating: 4, comment: 'Bon rapport qualité-prix. La livraison était rapide.' },
]

export default function Product() {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isZoomed, setIsZoomed] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  const currentTier = pricingTiers.find(tier => {
    const qty = quantity
    if (qty >= 100) return tier.quantity === '100+'
    if (qty >= 51) return tier.quantity === '51 - 100'
    if (qty >= 21) return tier.quantity === '21 - 50'
    if (qty >= 6) return tier.quantity === '6 - 20'
    return tier.quantity === '1 - 5'
  }) || pricingTiers[0]

  const totalPrice = currentTier.price * quantity

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % productImages.length)
  }

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + productImages.length) % productImages.length)
  }

  const handleAddToCart = () => {
    if (!user) {
      navigate('/register')
      return
    }
    alert(`Produit ajouté au panier: ${quantity} prise(s) - ${totalPrice.toLocaleString('fr-FR')} FCAFs`)
  }

  return (
    <div className="pt-24 pb-16">
      <div className="container-custom px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link to="/" className="inline-flex items-center text-gray-500 hover:text-meross-primary transition-colors">
            <ChevronLeft className="w-5 h-5" />
            Retour à l'accueil
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative aspect-square bg-meross-light rounded-3xl overflow-hidden mb-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 flex items-center justify-center cursor-zoom-in"
                  onClick={() => setIsZoomed(true)}
                >
                  <div className="w-full h-full p-8 flex items-center justify-center">
                    <motion.img 
                      src={merossPlug}
                      alt="Meross Smart Plug"
                      className="w-full h-full object-contain filter drop-shadow-2xl"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
              
              <button 
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-meross-primary hover:text-white transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-meross-primary hover:text-white transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {productImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-3 h-3 rounded-full transition-all ${index === selectedImage ? 'bg-meross-primary w-8' : 'bg-gray-300'}`}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {productImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square bg-meross-light rounded-xl overflow-hidden border-2 transition-all ${index === selectedImage ? 'border-meross-primary' : 'border-transparent hover:border-gray-200'}`}
                >
                  <div className="w-full h-full p-2 flex items-center justify-center bg-white/50">
                    <img src={merossPlug} className="w-full h-full object-contain" alt="" />
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="mb-6">
              <span className="inline-block px-3 py-1 bg-meross-primary/10 text-meross-primary font-medium text-sm rounded-full mb-4">
                En stock
              </span>
              <h1 className="font-display font-bold text-3xl md:text-4xl text-meross-dark mb-2">
                Prise Connectée Meross Mini
              </h1>
              <p className="text-gray-500">Réf: MSS110-WW</p>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-gray-500">(42 avis clients)</span>
            </div>

            <p className="text-gray-600 mb-8 leading-relaxed">
              La prise connectée Meross Mini vous permet de contrôler vos appareils électriques à distance 
              via l'application Meross. Compatible avec Google Home et Amazon Alexa, elle offre un suivi 
              de consommation en temps réel et une programmation intelligente pour réaliser des économies.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3 p-4 bg-meross-light rounded-xl">
                <Wifi className="w-6 h-6 text-meross-primary" />
                <span className="text-sm font-medium">WiFi 2.4GHz</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-meross-light rounded-xl">
                <Smartphone className="w-6 h-6 text-meross-primary" />
                <span className="text-sm font-medium">App Mobile</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-meross-light rounded-xl">
                <Shield className="w-6 h-6 text-meross-primary" />
                <span className="text-sm font-medium">16A / 3680W</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-meross-light rounded-xl">
                <Zap className="w-6 h-6 text-meross-primary" />
                <span className="text-sm font-medium">Économie d'énergie</span>
              </div>
            </div>

            {/* Pricing */}
            <div className="glass-card p-6 mb-8 border-white/10">
              <h3 className="font-display font-bold text-lg text-meross-dark mb-4">Tarifs selon la quantité</h3>
              <div className="space-y-2 mb-6">
                {pricingTiers.map((tier, index) => (
                  <div 
                    key={index}
                    className={`flex justify-between items-center p-3 rounded-lg transition-colors ${currentTier.quantity === tier.quantity ? 'bg-meross-primary/10 border border-meross-primary' : 'bg-gray-50'}`}
                  >
                    <span className="font-medium text-gray-600">{tier.quantity} unités</span>
                    <span className={`font-bold ${currentTier.quantity === tier.quantity ? 'text-meross-primary' : 'text-meross-dark'}`}>
                      {tier.price.toLocaleString('fr-FR')} FCAFs
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-600">Quantité:</span>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input 
                      type="number" 
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-20 text-center border border-gray-200 rounded-lg py-2 focus:outline-none focus:border-meross-primary"
                    />
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-600">Prix unitaire:</span>
                  <span className="font-bold text-xl text-meross-dark">{currentTier.price.toLocaleString('fr-FR')} FCAFs</span>
                </div>

                <div className="flex justify-between items-center mb-6 p-4 bg-meross-light rounded-xl">
                  <span className="font-semibold text-meross-dark">Total:</span>
                  <span className="font-display font-bold text-2xl text-meross-primary">
                    {totalPrice.toLocaleString('fr-FR')} FCAFs
                  </span>
                </div>

                <button 
                  onClick={handleAddToCart}
                  className="w-full btn-primary text-lg"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {user ? 'Ajouter au Panier' : 'Créer un Compte pour Commander'}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 text-gray-500">
              <Truck className="w-5 h-5" />
              <span>Livraison disponible dans tout Abidjan</span>
            </div>
          </motion.div>
        </div>

        {/* Specifications */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h2 className="font-display font-bold text-2xl text-meross-dark mb-8">Spécifications Techniques</h2>
          <div className="card overflow-hidden">
            <div className="grid md:grid-cols-2">
              {specifications.map((spec, index) => (
                <div 
                  key={index}
                  className={`flex justify-between p-4 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}
                >
                  <span className="font-medium text-gray-600">{spec.label}</span>
                  <span className="font-semibold text-meross-dark">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Reviews */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h2 className="font-display font-bold text-2xl text-meross-dark mb-8">Avis Clients</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-6"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-meross-primary to-emerald-400 rounded-full flex items-center justify-center text-white font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-meross-dark">{review.name}</p>
                    <p className="text-xs text-gray-500">{review.date}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`w-4 h-4 ${star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                  ))}
                </div>
                <p className="text-gray-600 text-sm">{review.comment}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/produit" className="btn-outline">
              Voir Tous les Avis
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </motion.section>
      </div>

      {/* Zoom Modal */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            onClick={() => setIsZoomed(false)}
          >
            <div className="relative max-w-4xl w-full aspect-square bg-white rounded-3xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
              <div className="w-full h-full p-12 flex items-center justify-center">
                <img src={merossPlug} className="w-full h-full object-contain" alt="Meross Plug Zoom" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
