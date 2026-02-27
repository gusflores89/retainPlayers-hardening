// ============================================================================
// src/App.jsx — NUEVO (reemplaza tu App.jsx actual)
// ============================================================================
// Maneja la sesión de Supabase: si hay login muestra Dashboard, si no Login.
// ============================================================================

import React, { useState, useEffect } from 'react'
import { supabase } from './lib/supabaseClient'
import Login from './components/Login'
import ResetPassword from './components/ResetPassword'
import WayneDashboard from './components/WayneDashboardDark'

export default function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Verificar si ya hay una sesión activa
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    // Escuchar cambios de sesión (login, logout, refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0C1B46] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-[#3A7FC3]/30 border-t-[#5DB3F5] rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-500 text-sm">Loading...</p>
        </div>
      </div>
    )
  }

  // Si estamos en /reset-password, mostrar el formulario de nueva contraseña
  if (window.location.pathname === '/reset-password') {
    return <ResetPassword />
  }

  // Sin sesión → Login, con sesión → Dashboard
  if (!session) {
    return <Login />
  }

  return <WayneDashboard />
}