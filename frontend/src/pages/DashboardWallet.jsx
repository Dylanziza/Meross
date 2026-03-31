import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Wallet, ArrowLeft, Plus, Minus, ArrowUpRight, ArrowDownRight, CreditCard, Zap, Copy, Check } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const transactions = [
  { id: 1, type: 'recharge', amount: 50000, description: 'Rechargement via CinetPay', date: '15/03/2024', status: 'Complétée' },
  { id: 2, type: 'payment', amount: -250000, description: 'Paiement commande CMD-001', date: '15/03/2024', status: 'Complétée' },
  { id: 3, type: 'referral', amount: 2000, description: 'Gain parrainage - Jean K.', date: '12/03/2024', status: 'Credité' },
  { id: 4, type: 'recharge', amount: 100000, description: 'Rechargement via Wave', date: '10/03/2024', status: 'Complétée' },
  { id: 5, type: 'payment', amount: -50000, description: 'Paiement commande CMD-000', date: '05/03/2024', status: 'Complétée' },
]

export default function DashboardWallet() {
  const { user, updateUser, loading } = useAuth()
  const navigate = useNavigate()
  const [showRechargeModal, setShowRechargeModal] = useState(false)
  const [copied, setCopied] = useState(false)
  const [amount, setAmount] = useState('')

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

  const copyAddress = () => {
    navigator.clipboard.writeText('MEROSS-WALLET-001')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleRecharge = () => {
    if (amount && parseInt(amount) > 0) {
      const rechargeAmount = parseInt(amount)
      updateUser({ 
        ...user, 
        solde_portefeuille: (user.solde_portefeuille || 0) + rechargeAmount 
      })
      setShowRechargeModal(false)
      setAmount('')
      alert(`Recharge de ${rechargeAmount.toLocaleString('fr-FF')} FCAFs effectuée avec succès!`)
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
            Mon Portefeuille
          </h1>
          <p className="text-gray-500">Gérez vos fonds et vos transactions</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Wallet Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="card p-8 bg-gradient-to-br from-meross-primary to-emerald-500 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <Wallet className="w-6 h-6" />
                    <span className="font-medium">Solde disponible</span>
                  </div>
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Zap className="w-5 h-5" />
                  </div>
                </div>
                
                <p className="font-display font-bold text-4xl mb-2">
                  {(user.solde_portefeuille || 0).toLocaleString('fr-FR')} 
                  <span className="text-xl ml-1">FCAFs</span>
                </p>
                <p className="text-white/80 text-sm mb-8">@{user.email}</p>

                <button 
                  onClick={() => setShowRechargeModal(true)}
                  className="w-full py-3 bg-white text-meross-primary font-semibold rounded-xl flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                  Recharger le portefeuille
                </button>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="card p-6 mt-6">
              <h3 className="font-semibold text-meross-dark mb-4">Méthodes de paiement</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-meross-dark">CinetPay</p>
                    <p className="text-xs text-gray-500">Paiement mobile & carte</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">W</span>
                  </div>
                  <div>
                    <p className="font-medium text-meross-dark">Wave</p>
                    <p className="text-xs text-gray-500">Paiement mobile</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Transactions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="card">
              <div className="p-6 border-b border-gray-100">
                <h2 className="font-display font-bold text-xl text-meross-dark">Historique des transactions</h2>
              </div>
              <div className="divide-y divide-gray-50">
                {transactions.map((transaction, index) => (
                  <motion.div
                    key={transaction.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        transaction.type === 'recharge' ? 'bg-green-100 text-green-600' :
                        transaction.type === 'payment' ? 'bg-red-100 text-red-600' :
                        'bg-purple-100 text-purple-600'
                      }`}>
                        {transaction.type === 'recharge' ? <ArrowDownRight className="w-6 h-6" /> :
                         transaction.type === 'payment' ? <ArrowUpRight className="w-6 h-6" /> :
                         <Zap className="w-6 h-6" />}
                      </div>
                      <div>
                        <p className="font-medium text-meross-dark">{transaction.description}</p>
                        <p className="text-sm text-gray-500">{transaction.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-display font-bold text-lg ${
                        transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.amount > 0 ? '+' : ''}{transaction.amount.toLocaleString('fr-FR')} FCAFs
                      </p>
                      <p className="text-xs text-gray-500">{transaction.status}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recharge Modal */}
        {showRechargeModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowRechargeModal(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="font-display font-bold text-2xl text-meross-dark mb-6">Recharger le portefeuille</h2>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Montant (FCAFs)</label>
                  <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Entrez le montant"
                    className="input-field"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[5000, 10000, 25000, 50000, 100000].map((val) => (
                    <button
                      key={val}
                      onClick={() => setAmount(val.toString())}
                      className={`py-2 rounded-lg text-sm font-medium transition-colors ${
                        parseInt(amount) === val 
                          ? 'bg-meross-primary text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {val.toLocaleString('fr-FR')}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleRecharge}
                disabled={!amount || parseInt(amount) <= 0}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Procéder au paiement
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
