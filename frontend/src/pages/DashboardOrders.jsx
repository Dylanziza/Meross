import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, Package, Truck, CheckCircle, Clock, ArrowLeft, Search, Filter, MapPin } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const orders = [
  { 
    id: 'CMD-001', 
    date: '15/03/2024', 
    items: [{ name: 'Prise Connectée Meross', quantity: 10, price: 25000 }],
    total: 250000,
    status: 'Livrée',
    tracking: 'TRK-001',
    address: 'Abidjan, Marcory Zone 4'
  },
  { 
    id: 'CMD-002', 
    date: '10/03/2024', 
    items: [{ name: 'Prise Connectée Meross', quantity: 25, price: 20000 }],
    total: 500000,
    status: 'Expédiée',
    tracking: 'TRK-002',
    address: 'Abidjan, Plateau'
  },
  { 
    id: 'CMD-003', 
    date: '05/03/2024', 
    items: [{ name: 'Prise Connectée Meross', quantity: 5, price: 30000 }],
    total: 150000,
    status: 'Confirmée',
    tracking: null,
    address: 'Abidjan, Cocody'
  },
  { 
    id: 'CMD-004', 
    date: '01/03/2024', 
    items: [{ name: 'Prise Connectée Meross', quantity: 50, price: 15000 }],
    total: 750000,
    status: 'En attente',
    tracking: null,
    address: 'Abidjan, Yopougon'
  },
]

const statusSteps = [
  { status: 'En attente', icon: <Clock className="w-5 h-5" /> },
  { status: 'Confirmée', icon: <CheckCircle className="w-5 h-5" /> },
  { status: 'Expédiée', icon: <Truck className="w-5 h-5" /> },
  { status: 'Livrée', icon: <Package className="w-5 h-5" /> },
]

export default function DashboardOrders() {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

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

  const getStatusIndex = (status) => statusSteps.findIndex(s => s.status === status)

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
            Mes Commandes
          </h1>
          <p className="text-gray-500">Suivez et gérez vos commandes</p>
        </motion.div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card p-4 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Rechercher une commande..."
                className="input-field pl-12"
              />
            </div>
            <select className="input-field md:w-48">
              <option>Tous les statuts</option>
              <option>En attente</option>
              <option>Confirmée</option>
              <option>Expédiée</option>
              <option>Livrée</option>
            </select>
          </div>
        </motion.div>

        {/* Orders List */}
        <div className="space-y-6">
          {orders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1 }}
              className="card overflow-hidden"
            >
              {/* Order Header */}
              <div className="bg-gray-50 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-meross-primary/10 rounded-xl flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-meross-primary" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-lg text-meross-dark">{order.id}</p>
                    <p className="text-sm text-gray-500">{order.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-4 py-2 rounded-full font-medium ${
                    order.status === 'Livrée' ? 'bg-green-100 text-green-700' :
                    order.status === 'Expédiée' ? 'bg-blue-100 text-blue-700' :
                    order.status === 'Confirmée' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {order.status}
                  </span>
                  <span className="font-display font-bold text-xl text-meross-dark">
                    {order.total.toLocaleString('fr-FR')} FCAFs
                  </span>
                </div>
              </div>

              {/* Order Progress */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  {statusSteps.map((step, stepIndex) => {
                    const currentIndex = getStatusIndex(order.status)
                    const isCompleted = stepIndex <= currentIndex
                    const isCurrent = stepIndex === currentIndex

                    return (
                      <div key={stepIndex} className="flex items-center">
                        <div className={`flex flex-col items-center ${stepIndex < statusSteps.length - 1 ? 'w-24 md:w-32' : ''}`}>
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            isCompleted 
                              ? 'bg-meross-primary text-white' 
                              : 'bg-gray-200 text-gray-400'
                          } ${isCurrent ? 'ring-4 ring-meross-primary/20' : ''}`}>
                            {step.icon}
                          </div>
                          <span className={`text-xs mt-2 ${isCompleted ? 'text-meross-primary font-medium' : 'text-gray-400'}`}>
                            {step.status}
                          </span>
                        </div>
                        {stepIndex < statusSteps.length - 1 && (
                          <div className={`flex-1 h-1 mx-2 ${stepIndex < currentIndex ? 'bg-meross-primary' : 'bg-gray-200'}`}></div>
                        )}
                      </div>
                    )
                  })}
                </div>

                {/* Order Details */}
                <div className="border-t border-gray-100 pt-6 mt-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-meross-dark mb-3">Articles commandés</h4>
                      {order.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex justify-between text-sm mb-2">
                          <span className="text-gray-600">{item.name} x {item.quantity}</span>
                          <span className="font-medium">{(item.price * item.quantity).toLocaleString('fr-FR')} FCAFs</span>
                        </div>
                      ))}
                    </div>
                    <div>
                      <h4 className="font-semibold text-meross-dark mb-3">Livraison</h4>
                      <div className="flex items-start gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4 text-meross-primary flex-shrink-0 mt-0.5" />
                        <span>{order.address}</span>
                      </div>
                      {order.tracking && (
                        <div className="mt-2 text-sm">
                          <span className="text-gray-500">N° suivi: </span>
                          <span className="font-medium text-meross-primary">{order.tracking}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-gray-100">
                  {order.status !== 'Livrée' && order.tracking && (
                    <button className="btn-outline text-sm py-2">
                      <Truck className="w-4 h-4 mr-2" />
                      Suivre ma commande
                    </button>
                  )}
                  <button className="btn-primary text-sm py-2">
                    Détails de la commande
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
