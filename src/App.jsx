import React, { useState, useEffect } from 'react'
import { supabase } from './lib/supabaseClient'
import Login from './components/Login'
import WayneDashboard from './WayneDashboardDark'

export default function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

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
        <div className="w-10 h-10 border-2 border-[#3A7FC3]/30 border-t-[#5DB3F5] rounded-full animate-spin" />
      </div>
    )
  }

  return session ? <WayneDashboard /> : <Login />
}