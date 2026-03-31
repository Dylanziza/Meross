import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, ArrowLeft, Mail, Phone, MapPin, Lock, Eye, EyeOff, Save, Copy, Check } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function DashboardProfile() {
  const { user, updateUser, loading } = useAuth()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [saved, setSaved] = useState(false)
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    adresse: '',
    password: '',
    newPassword: ''
  })

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login')
    }
  }, [user, loading, navigate])

  useEffect(() => {
    if (user) {
      setFormData({
        nom: user.nom || '',
        prenom: user.prenom || '',
        email: user.email || '',
        telephone: user.telephone || '',
        adresse: user.adresse || '',
        password: '',
        newPassword: ''
      })
    }
  }, [user])

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="animate-spin w-8 h-8 border-4 border-meross-primary border-t-transparent rounded-full"></div>
      </div>
    )
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSave = (e) => {
    e.preventDefault()
    updateUser({
      ...user,
      nom: formData.nom,
      prenom: formData.prenom,
      telephone: formData.telephone,
      adresse: formData.adresse
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const copyCode = () => {
    navigator.clipboard.writeText(user.code_parrain)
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
            Mon Profil
          </h1>
          <p className="text-gray-500">Gérez vos informations personnelles</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <form onSubmit={handleSave} className="card p-8">
              <h2 className="font-display font-bold text-xl text-meross-dark mb-6">Informations personnelles</h2>
              
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                    <input 
                      type="text" 
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
                    <input 
                      type="text" 
                      name="prenom"
                      value={formData.prenom}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input-field pl-12 bg-gray-50"
                      disabled
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">L'email ne peut pas être modifié</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="tel" 
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      placeholder="+225 00 000 0000"
                      className="input-field pl-12"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Adresse de livraison</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                    <textarea 
                      name="adresse"
                      value={formData.adresse}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Votre adresse complète"
                      className="input-field pl-12"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full btn-primary"
                >
                  <Save className="w-5 h-5 mr-2" />
                  {saved ? 'Modifications enregistrées !' : 'Enregistrer les modifications'}
                </button>
              </div>
            </form>

            {/* Password Change */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card p-8 mt-8"
            >
              <h2 className="font-display font-bold text-xl text-meross-dark mb-6">Changer le mot de passe</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mot de passe actuel</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="••••••••"
                      className="input-field pl-12 pr-12"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nouveau mot de passe</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type={showPassword ? 'text' : 'password'}
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleChange}
                      placeholder="••••••••"
                      className="input-field pl-12"
                    />
                  </div>
                </div>

                <button className="btn-outline">
                  Mettre à jour le mot de passe
                </button>
              </div>
            </motion.div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {/* Avatar */}
            <div className="card p-8 text-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-meross-primary to-emerald-400 rounded-full flex items-center justify-center text-white font-display font-bold text-4xl mx-auto mb-4">
                {user.prenom?.charAt(0)}{user.nom?.charAt(0)}
              </div>
              <h3 className="font-display font-bold text-xl text-meross-dark">{user.prenom} {user.nom}</h3>
              <p className="text-gray-500">{user.email}</p>
            </div>

            {/* Code Parrain */}
            <div className="card p-6">
              <h4 className="font-semibold text-meross-dark mb-4">Votre code parrain</h4>
              <div className="bg-meross-light rounded-xl p-4 mb-4">
                <p className="font-display font-bold text-2xl text-center text-meross-primary">{user.code_parrain}</p>
              </div>
              <button 
                onClick={copyCode}
                className="w-full btn-outline text-sm"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copier le code
              </button>
            </div>

            {/* Account Info */}
            <div className="card p-6 mt-6">
              <h4 className="font-semibold text-meross-dark mb-4">Informations du compte</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Membre depuis</span>
                  <span className="font-medium">Mars 2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Statut</span>
                  <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-medium">Vérifié</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Code parrain</span>
                  <span className="font-medium">{user.code_parrain}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
