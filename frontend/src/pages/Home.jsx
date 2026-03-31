import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Wifi, Gauge, Smartphone, CheckCircle, ChevronDown, ExternalLink, MessageCircle, Clock, Shield, TrendingDown, Power, Sparkles, Activity } from 'lucide-react'
import merossPlug from '../assets/meross-plug.png'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function Home() {
  const pricingTiers = [
    { quantity: '1 - 5', price: '36 000', popular: false },
    { quantity: '6 - 20', price: '32 000', popular: false },
    { quantity: '21 - 50', price: '25 000', popular: false },
    { quantity: '51 - 100', price: '15 000', popular: false },
    { quantity: '100+', price: '3 000', popular: true },
  ]

  const features = [
    {
      icon: <Wifi className="w-8 h-8" />,
      title: 'Contrôle à Distance',
      description: 'Allumez et éteignez vos appareils depuis n\'importe où via l\'application Meross.'
    },
    {
      icon: <Gauge className="w-8 h-8" />,
      title: 'Suivi de Consommation',
      description: 'Surveillez votre consommation d\'électricité en temps réel et faites des économies.'
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: 'Compatible Google & Alexa',
      description: 'Contrôlez vos prises par la voix avec Google Home et Amazon Alexa.'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Programmation',
      description: 'Planifiez l\'allumage et l\'extinction automatique de vos appareils.'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Sécurité Avancée',
      description: 'Protection contre les surcharges et surchauffes pour plus de sécurité.'
    },
    {
      icon: <TrendingDown className="w-8 h-8" />,
      title: 'Économie d\'Énergie',
      description: 'Réduisez vos factures d\'électricité en maîtrisant votre consommation.'
    },
  ]

  const faqs = [
    {
      question: 'Comment fonctionne le système de parrainage ?',
      answer: 'Parrainez vos amis et gagnez 2 000 FCAFs dès leur premier achat. Votre code parrain est disponible dans votre espace client.'
    },
    {
      question: 'Quelle est la quantité minimum de commande ?',
      answer: 'La quantité minimum est de 1 prise. Plus vous commandez, plus vous bénéficierez de tarifs préférentiels.'
    },
    {
      question: 'Comment se fait la livraison ?',
      answer: 'Nous livrons dans tout Abidjan et en Côte d\'Ivoire. Les frais de livraison varient selon votre zone géographique.'
    },
    {
      question: 'Les prises sont-elles garanties ?',
      answer: 'Oui, toutes nos prises Meross bénéficient d\'une garantie de 12 mois contre tout défaut de fabrication.'
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-meross-dark">
        {/* Background with mesh and gradients */}
        <div className="absolute inset-0 bg-mesh opacity-50"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#1a1a2e] to-[#0a0f1a]"></div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-meross-primary/20 rounded-full blur-[128px] animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-emerald-500/20 rounded-full blur-[128px] animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
          
          {/* Floating product representations */}
          <motion.div 
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-32 right-[15%] w-32 h-32 bg-gradient-to-br from-meross-primary to-emerald-400 rounded-3xl opacity-80 shadow-2xl shadow-meross-primary/50"
          />
          <motion.div 
            animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-40 left-[10%] w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-2xl opacity-60 shadow-xl shadow-emerald-500/30"
          />
        </div>
        
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjAyIi8+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        
        <div className="container-custom relative z-10 px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="initial"
              animate="animate"
              variants={staggerContainer}
              className="max-w-2xl"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 border border-white/20">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400 font-medium text-sm">Leader en Côte d'Ivoire</span>
              </motion.div>
              
              <motion.h1 variants={fadeInUp} className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
                Prises Connectées
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Meross Premium</span>
              </motion.h1>
              
              <motion.p variants={fadeInUp} className="text-lg text-gray-300 mb-8 leading-relaxed">
                Contrôlez vos appareils à distance, économisez de l'énergie et simplifiez votre quotidien. 
                <span className="text-emerald-400 font-semibold"> Prix gros : dès 3 000 FCAFs !</span>
              </motion.p>
              
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                <Link to="/produit" className="btn-primary text-lg bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700">
                  Commander Maintenant
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <a href="https://wa.me/22500000000" target="_blank" rel="noopener noreferrer" className="btn-outline border-white/30 text-white hover:bg-white/10 hover:border-white/50">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Nous Contacter
                </a>
              </motion.div>

              <motion.div variants={fadeInUp} className="mt-12 flex items-center gap-8">
                <div>
                  <p className="font-display font-bold text-3xl text-white">5000+</p>
                  <p className="text-gray-400 text-sm">Clients satisfaits</p>
                </div>
                <div className="w-px h-12 bg-white/20"></div>
                <div>
                  <p className="font-display font-bold text-3xl text-white">12 mois</p>
                  <p className="text-gray-400 text-sm">Garantie</p>
                </div>
                <div className="w-px h-12 bg-white/20"></div>
                <div>
                  <p className="font-display font-bold text-3xl text-white">24h</p>
                  <p className="text-gray-400 text-sm">Livraison</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              {/* Main product showcase */}
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 rounded-full blur-3xl transform scale-110"></div>
                
                {/* Product container */}
                <div className="relative premium-glass rounded-[2.5rem] p-4 border border-white/20 shadow-[0_0_50px_rgba(16,185,129,0.1)]">
                  {/* Product image */}
                  <div className="relative aspect-square rounded-[2rem] overflow-hidden group">
                    <motion.img 
                      src={merossPlug}
                      alt="Meross Smart Plug"
                      animate={{ 
                        y: [0, -15, 0],
                        rotate: [0, 2, 0]
                      }}
                      transition={{ 
                        duration: 6, 
                        repeat: Infinity, 
                        ease: "easeInOut" 
                      }}
                      className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Glossy overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none"></div>
                    
                    {/* Status Indicator */}
                    <div className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1.5 glass-card rounded-full border-emerald-400/30">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_#34d399]"></div>
                      <span className="text-[10px] text-emerald-400 font-bold tracking-wider uppercase">En Ligne</span>
                    </div>
                  </div>

                  {/* Feature Badges - Bottom */}
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
                    <div className="px-4 py-2 glass-card rounded-xl flex items-center gap-2 border-white/20">
                      <Zap className="w-4 h-4 text-emerald-400" />
                      <span className="text-white text-xs font-semibold">16A</span>
                    </div>
                    <div className="px-4 py-2 glass-card rounded-xl flex items-center gap-2 border-white/20">
                      <Wifi className="w-4 h-4 text-cyan-400" />
                      <span className="text-white text-xs font-semibold">Smart Control</span>
                    </div>
                  </div>
                </div>
                
                {/* Floating badges */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 }}
                  className="absolute -right-4 top-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center">
                      <Zap className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">16A / 3680W</p>
                      <p className="text-gray-400 text-xs">Puissance max</p>
                    </div>
                  </div>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 }}
                  className="absolute -left-4 bottom-20 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-cyan-500/20 rounded-full flex items-center justify-center">
                      <Wifi className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">WiFi 2.4GHz</p>
                      <p className="text-gray-400 text-xs">Connexion stable</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-gray-400" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl text-meross-dark mb-4">
              Pourquoi Choisir Meross ?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Des prises connectées intelligentes conçues pour simplifier votre vie et réduire vos factures d'électricité.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-8 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-500 group border-white/10 hover:border-emerald-500/30"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-meross-primary to-emerald-400 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="font-display font-bold text-xl text-meross-dark mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="section-padding bg-meross-light">
        <div className="container-custom">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl text-meross-dark mb-4">
              Tarifs Dégressifs
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Plus vous commandez, plus vous économisez ! Découvrez nos prix spéciaux gros.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative glass-card p-6 border-white/10 transition-all duration-300 hover:scale-105 ${tier.popular ? 'ring-2 ring-emerald-400 bg-emerald-400/5 transform md:-translate-y-2' : ''}`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-meross-primary text-white text-xs font-bold rounded-full">
                    MEILLEUR PRIX
                  </div>
                )}
                <p className="text-gray-500 font-medium mb-2">{tier.quantity} unités</p>
                <p className="font-display font-bold text-3xl text-meross-dark mb-1">
                  {tier.price}
                </p>
                <p className="text-gray-500 text-sm">FCFA / unité</p>
                {tier.popular && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-meross-primary font-medium text-sm">Économie de 92%</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/produit" className="btn-primary">
              Passer une Commande
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="premium-glass p-8 md:p-12 bg-gradient-to-br from-[#10B981]/20 to-[#0EA5E9]/20 text-white relative overflow-hidden rounded-[2.5rem] border-white/10 shadow-[0_0_50px_rgba(16,185,129,0.1)]"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="relative z-10 max-w-2xl">
              <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
                Commencez à Économiser Aujourd'hui
              </h2>
              <p className="text-white/90 text-lg mb-8 leading-relaxed">
                Rejoignez des milliers de clients qui font confiance à Meross pour leur confort et leurs économies d'énergie.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register" className="btn-secondary bg-white text-meross-primary hover:bg-gray-100">
                  Créer un Compte
                </Link>
                <a href="https://wa.me/22500000000" target="_blank" rel="noopener noreferrer" className="btn-outline border-white text-white hover:bg-white hover:text-meross-primary">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Discuter sur WhatsApp
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-meross-light">
        <div className="container-custom">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl text-meross-dark mb-4">
              Questions Fréquentes
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Vous avez des questions ? Nous avons les réponses.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
            <div className="flex items-center gap-2 text-gray-400">
              <CheckCircle className="w-6 h-6 text-meross-primary" />
              <span className="font-medium">Paiement sécurisé</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <CheckCircle className="w-6 h-6 text-meross-primary" />
              <span className="font-medium">Livraison rapide</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <CheckCircle className="w-6 h-6 text-meross-primary" />
              <span className="font-medium">Service client 24/7</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <CheckCircle className="w-6 h-6 text-meross-primary" />
              <span className="font-medium">Garantie 12 mois</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card overflow-hidden"
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left"
      >
        <span className="font-semibold text-meross-dark pr-4">{question}</span>
        <ChevronDown className={`w-5 h-5 text-meross-primary flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <motion.div 
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="px-6 pb-6 text-gray-600">{answer}</p>
      </motion.div>
    </motion.div>
  )
}
