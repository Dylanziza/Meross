import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Users, ArrowLeft, Copy, Check, Gift, UserPlus, DollarSign, TrendingUp, Share2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const referrals = [
  { id: 1, name: 'Jean K.', email: 'jean@email.com', date: '12/03/2024', status: 'validé', gain: 2000 },
  { id: 2, name: 'Marie T.', email: 'marie@email.com', date: '18/03/2024', status: 'en_attente', gain: 0 },
  { id: 3, name: 'Paul D.', email: 'paul@email.com', date: '20/03/2024', status: 'en_attente', gain: 0 },
  { id: 4, name: 'Sophie M.', email: 'sophie@email.com', date: '22/03/2024', status: 'validé', gain: 2000 },
  { id: 5, name: 'Lucas B.', email: 'lucas@email.com', date: '25/03/2024', status: 'en_attente', gain: 0 },
]

export default function DashboardReferral() {
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login')
    }
  }, [user, loading, navigate])

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="animate-spin w-8 h-8 border-4 border-meross-primary border-t-transparent rounded-full"></div>
      </div>
    )
  }

  const stats = [
    { label: 'Total filleuls', value: referrals.length, icon: <UserPlus className="w-6 h-6" />, color: 'bg-blue-500' },
    { label: 'Achats effectués', value: referrals.filter(r => r.status === 'validé').length, icon: <Gift className="w-6 h-6" />, color: 'bg-green-500' },
    { label: 'Gains totaux', value: '4 000 FCAFs', icon: <DollarSign className="w-6 h-6" />, color: 'bg-purple-500' },
    { label: 'En attente', value: referrals.filter(r => r.status === 'en_attente').length, icon: <TrendingUp className="w-6 h-6" />, color: 'bg-orange-500' },
  ]

  const copyCode = () => {
    navigator.clipboard.writeText(user.code_parrain)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareReferral = () => {
    const text = `Rejoins Meross Gros CI et achète des prises connectées au meilleur prix ! Utilise mon code: ${user.code_parrain}`
    if (navigator.share) {
      navigator.share({
        title: 'Parrainage Meross Gros CI',
        text: text,
      })
    } else {
      navigator.clipboard.writeText(text)
      alert('Lien de parrainage copié !')
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-meross-light">
      <div className="container-custom px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link to="/dashboard" className="inline-flex items-center text-gray-500 hover:text-meross-primary transition-colors mb-4">
            <ArrowLeft className="w-5 h-5 mr-1" />
            Retour au dashboard
          </Link>
          <h1 className="font-display font-bold text-3xl text-meross-dark mb-2">
            Programme de Parrainage
          </h1>
          <p className="text-gray-500">Parrainez vos amis et gagnez 2 000 FCAFs par filleul</p>
        </motion.div>

        {/* Referral Code Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card p-8 bg-gradient-to-br from-meross-primary to-emerald-500 text-white mb-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-xl">Votre Code Parrain</h2>
              <Users className="w-8 h-8" />
            </div>
            
            <div className="bg-white/20 backdrop-blur rounded-2xl p-6 mb-6">
              <p className="text-4xl font-display font-bold tracking-wider text-center">{user.code_parrain}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={copyCode}
                className="flex-1 py-3 bg-white text-meross-primary font-semibold rounded-xl flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors"
              >
                {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                {copied ? 'Copié !' : 'Copier le code'}
              </button>
              <button 
                onClick={shareReferral}
                className="flex-1 py-3 bg-white/20 text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:bg-white/30 transition-colors"
              >
                <Share2 className="w-5 h-5" />
                Partager
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {stats.map((stat, index) => (
            <div key={index} className="card p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center text-white`}>
                  {stat.icon}
                </div>
              </div>
              <p className="text-gray-500 text-sm">{stat.label}</p>
              <p className="font-display font-bold text-2xl text-meross-dark">{stat.value}</p>
            </div>
          ))}
        </motion.div>

        {/* Referral Rules */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card p-6 mb-8"
        >
          <h3 className="font-display font-bold text-lg text-meross-dark mb-4">Comment ça marche ?</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-meross-primary/10 rounded-full flex items-center justify-center text-meross-primary font-bold flex-shrink-0">1</div>
              <div>
                <p className="font-medium text-meross-dark">Partagez votre code</p>
                <p className="text-sm text-gray-500">Envoyez votre code parrain à vos amis via WhatsApp, SMS ou réseaux sociaux.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-meross-primary/10 rounded-full flex items-center justify-center text-meross-primary font-bold flex-shrink-0">2</div>
              <div>
                <p className="font-medium text-meross-dark">Vos filleuls s'inscrivent</p>
                <p className="text-sm text-gray-500">Lorsqu'un ami utilise votre code pour s'inscrire, il devient votre filleul.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-meross-primary/10 rounded-full flex items-center justify-center text-meross-primary font-bold flex-shrink-0">3</div>
              <div>
                <p className="font-medium text-meross-dark">Gagnez 2 000 FCAFs</p>
                <p className="text-sm text-gray-500"> Dès que votre filleul effectue son premier achat, 2 000 FCAFs sont automatiquement crédités sur votre portefeuille.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Referrals List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <div className="p-6 border-b border-gray-100">
            <h2 className="font-display font-bold text-xl text-meross-dark">Mes Filleuls</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-4 px-6 font-semibold text-gray-600">Filleul</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-600">Date inscription</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-600">Statut</th>
                  <th className="text-right py-4 px-6 font-semibold text-gray-600">Gain</th>
                </tr>
              </thead>
              <tbody>
                {referrals.map((referral, index) => (
                  <motion.tr 
                    key={referral.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-meross-primary to-emerald-400 rounded-full flex items-center justify-center text-white font-bold">
                          {referral.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-meross-dark">{referral.name}</p>
                          <p className="text-xs text-gray-500">{referral.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-600">{referral.date}</td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        referral.status === 'validé' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {referral.status === 'validé' ? '✓ Acheté' : '⏳ En attente'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className={`font-display font-bold ${
                        referral.gain > 0 ? 'text-green-600' : 'text-gray-400'
                      }`}>
                        {referral.gain > 0 ? `+${referral.gain.toLocaleString('fr-FR')}` : '0'} FCAFs
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
