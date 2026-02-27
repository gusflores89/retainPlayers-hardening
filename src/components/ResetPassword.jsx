// ============================================================================
// src/components/ResetPassword.jsx
// ============================================================================
import React, { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { Lock, Eye, EyeOff, CheckCircle } from 'lucide-react'

export default function ResetPassword() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  const handleReset = async (e) => {
    e.preventDefault()
    setError(null)

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.updateUser({
      password: password,
    })

    if (error) {
      setError(error.message)
    } else {
      setSuccess(true)
      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        window.location.href = '/'
      }, 2000)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#0C1B46] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img src="/top-left-corner.png" alt="RetainPlayers" className="w-14 h-14" />
            <div className="text-left">
              <h1 className="text-3xl font-black text-white tracking-tight" style={{ fontFamily: 'Oswald, sans-serif' }}>
                RETAIN<span className="text-[#5DB3F5]">PLAYERS</span>
              </h1>
              <span className="text-[#82C3FF] font-bold uppercase tracking-widest text-xs">
                Retention Intelligence
              </span>
            </div>
          </div>
        </div>

        <div className="bg-[#111827] rounded-2xl border border-slate-700/50 p-8">
          {success ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={28} className="text-emerald-400" />
              </div>
              <h2 className="text-xl font-bold text-white mb-3">Password Updated!</h2>
              <p className="text-slate-400 text-sm">
                Redirecting to your dashboard...
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-bold text-white mb-2 text-center">Set New Password</h2>
              <p className="text-slate-400 text-sm mb-6 text-center">
                Enter your new password below.
              </p>

              {error && (
                <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 px-4 py-3 rounded-xl text-sm mb-6">
                  {error}
                </div>
              )}

              <form onSubmit={handleReset}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="••••••••"
                        className="w-full px-4 py-3 bg-[#0a1628] border border-slate-600/50 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3A7FC3]/50 focus:border-[#3A7FC3] placeholder-slate-600 transition-all pr-12"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Confirm Password
                    </label>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      placeholder="••••••••"
                      className="w-full px-4 py-3 bg-[#0a1628] border border-slate-600/50 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3A7FC3]/50 focus:border-[#3A7FC3] placeholder-slate-600 transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-6 px-4 py-3.5 bg-[#3A7FC3] hover:bg-[#2F6DB3] text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Lock size={18} />
                      Update Password
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>

        <p className="text-center text-slate-600 text-xs mt-6">
          RetainPlayers • Player Retention Intelligence
        </p>
      </div>
    </div>
  )
}