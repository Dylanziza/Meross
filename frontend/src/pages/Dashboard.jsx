import { useEffect } from 'react'
import { Link, useNavigate, Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  LayoutDashboard, ShoppingBag, Wallet, Users, User, 
  Zap, Package, ArrowUpRight, ArrowDownRight
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const menuItems = [
  { path: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Overview', exact: true },
  { path: '/dashboard/orders', icon: <ShoppingBag className="w-5 h-5" />, label: 'Mes Commandes' },
  { path: '/dashboard/wallet', icon: <Wallet className="w-5 h-5" />, label: 'Mon Portefeuille' },
  { path: '/dashboard/referral', icon: <Users className="w-5 h-5" />, label: 'Parrainage' },
  { path: '/dashboard/profile', icon: <User className="w-5 h-5" />, label: 'Mon Profil' },
]

export default function Dashboard() {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login')
    }
  }, [user, loading, navigate])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="animate-spin w-8 h-8 border-4 border-meross-primary border-t-transparent rounded-full"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const stats = [
    { 
      label: 'Commandes totales', 
      value: '12', 
      icon: <Package className="w-6 h-6" />,
      color: 'bg-blue-500',
      change: '+3 ce mois'
    },
    { 
      label: 'Solde portefeuille', 
      value: `${user.solde_portefeuille?.toLocaleString('fr-FR') || 0} FCAFs`, 
      icon: <Wallet className="w-6 h-6" />,
      color: 'bg-emerald-500',
      change: '+2 000 ce mois'
    },
    { 
      label: 'Filleuls actifs', 
      value: '5', 
      icon: <Users className="w-6 h-6" />,
      color: 'bg-purple-500',
      change: '+2 ce mois'
    },
    { 
      label: 'Gains parrainage', 
      value: '10 000 FCAFs', 
      icon: <Zap className="w-6 h-6" />,
      color: 'bg-orange-500',
      change: '+4 000 ce mois'
    },
  ]

  const recentOrders = [
    { id: 'CMD-001', date: '15/03/2024', items: '10 prises', total: '250 000 FCAFs', status: 'Livrée' },
    { id: 'CMD-002', date: '10/03/2024', items: '25 prises', total: '500 000 FCAFs', status: 'Expédiée' },
    { id: 'CMD-003', date: '05/03/2024', items: '5 prises', total: '150 000 FCAFs', status: 'Confirmée' },
  ]

  const recentReferrals = [
    { name: 'Jean K.', date: '12/03/2024', status: 'A acheté', gain: '2 000 FCAFs' },
    { name: 'Marie T.', date: '18/03/2024', status: 'En attente', gain: '0 FCAFs' },
  ]

  return (
    <div className="min-h-screen pt-24 pb-16 bg-meross-light">
      <div className="container-custom px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-display font-bold text-3xl text-meross-dark mb-2">
            Bonjour, {user.prenom} !
          </h1>
          <p className="text-gray-500">Bienvenue sur votre espace client</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center text-white`}>
                  {stat.icon}
                </div>
                <span className="text-xs text-gray-500">{stat.change}</span>
              </div>
              <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
              <p className="font-display font-bold text-2xl text-meross-dark">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Orders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 card p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-xl text-meross-dark">Commandes Récentes</h2>
              <Link to="/dashboard/orders" className="text-meross-primary font-medium text-sm hover:text-meross-primaryDark">
                Voir tout
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Commande</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Articles</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Total</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order, index) => (
                    <tr key={index} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4 font-medium text-meross-dark">{order.id}</td>
                      <td className="py-3 px-4 text-gray-600">{order.date}</td>
                      <td className="py-3 px-4 text-gray-600">{order.items}</td>
                      <td className="py-3 px-4 font-semibold text-meross-dark">{order.total}</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === 'Livrée' ? 'bg-green-100 text-green-700' :
                          order.status === 'Expédiée' ? 'bg-blue-100 text-blue-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Referral Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-xl text-meross-dark">Parrainage</h2>
              <Link to="/dashboard/referral" className="text-meross-primary font-medium text-sm hover:text-meross-primaryDark">
                Voir tout
              </Link>
            </div>
            <div className="space-y-4">
              {recentReferrals.map((referral, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-meross-primary to-emerald-400 rounded-full flex items-center justify-center text-white font-bold">
                      {referral.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-meross-dark">{referral.name}</p>
                      <p className="text-xs text-gray-500">{referral.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${referral.gain !== '0 FCAFs' ? 'text-meross-primary' : 'text-gray-400'}`}>
                      {referral.gain}
                    </p>
                    <p className="text-xs text-gray-500">{referral.status}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-gradient-to-br from-meross-primary to-emerald-500 rounded-xl text-white">
              <p className="text-sm mb-1">Votre code parrain</p>
              <p className="font-display font-bold text-2xl">{user.code_parrain}</p>
              <p className="text-xs text-white/80 mt-2">Parrainez et gagnez 2 000 FCAFs</p>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <h2 className="font-display font-bold text-xl text-meross-dark mb-6">Actions Rapides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/produit" className="card p-6 flex items-center gap-4 hover:shadow-lg transition-shadow group">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                <ArrowUpRight className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-meross-dark">Passer une commande</p>
                <p className="text-sm text-gray-500">Acheter des prises</p>
              </div>
            </Link>
            <Link to="/dashboard/wallet" className="card p-6 flex items-center gap-4 hover:shadow-lg transition-shadow group">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                <ArrowDownRight className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-meross-dark">Recharger le portefeuille</p>
                <p className="text-sm text-gray-500">Ajouter des fonds</p>
              </div>
            </Link>
            <Link to="/dashboard/referral" className="card p-6 flex items-center gap-4 hover:shadow-lg transition-shadow group">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-meross-dark">Inviter des amis</p>
                <p className="text-sm text-gray-500">Gagner des commissions</p>
              </div>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
