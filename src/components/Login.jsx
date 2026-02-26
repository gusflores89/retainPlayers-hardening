// ============================================================================
// src/components/Login.jsx
// ============================================================================
import React, { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { LogIn, Eye, EyeOff, ArrowLeft, Mail } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [mode, setMode] = useState('login') // 'login' or 'forgot'
  const [resetSent, setResetSent] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })

    if (error) {
      if (error.message.includes('Invalid login')) {
        setError('Incorrect email or password')
      } else {
        setError(error.message)
      }
    }
    setLoading(false)
  }

  const handleForgotPassword = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/reset-password`,
    })

    if (error) {
      setError(error.message)
    } else {
      setResetSent(true)
    }
    setLoading(false)
  }

  const switchToForgot = () => {
    setMode('forgot')
    setError(null)
    setResetSent(false)
  }

  const switchToLogin = () => {
    setMode('login')
    setError(null)
    setResetSent(false)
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

        {/* LOGIN FORM */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} className="bg-[#111827] rounded-2xl border border-slate-700/50 p-8">
            <h2 className="text-xl font-bold text-white mb-6 text-center">
              Sign In to Your Dashboard
            </h2>

            {error && (
              <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 px-4 py-3 rounded-xl text-sm mb-6">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="coach@yourclub.com"
                  className="w-full px-4 py-3 bg-[#0a1628] border border-slate-600/50 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3A7FC3]/50 focus:border-[#3A7FC3] placeholder-slate-600 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Password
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
            </div>

            <button
              type="button"
              onClick={switchToForgot}
              className="text-[#5DB3F5] text-sm mt-3 hover:text-[#82C3FF] transition-colors"
            >
              Forgot password?
            </button>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 px-4 py-3.5 bg-[#3A7FC3] hover:bg-[#2F6DB3] text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn size={18} />
                  Sign In
                </>
              )}
            </button>
          </form>
        )}

        {/* FORGOT PASSWORD FORM */}
        {mode === 'forgot' && (
          <div className="bg-[#111827] rounded-2xl border border-slate-700/50 p-8">
            <button
              onClick={switchToLogin}
              className="flex items-center gap-1 text-slate-400 hover:text-white text-sm mb-6 transition-colors"
            >
              <ArrowLeft size={16} /> Back to Sign In
            </button>

            {resetSent ? (
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail size={28} className="text-emerald-400" />
                </div>
                <h2 className="text-xl font-bold text-white mb-3">Check Your Email</h2>
                <p className="text-slate-400 text-sm mb-2">
                  We sent a password reset link to:
                </p>
                <p className="text-white font-medium mb-6">{email}</p>
                <p className="text-slate-500 text-xs">
                  Didn't receive it? Check your spam folder or try again.
                </p>
                <button
                  onClick={() => setResetSent(false)}
                  className="mt-4 text-[#5DB3F5] text-sm hover:text-[#82C3FF] transition-colors"
                >
                  Send again
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-white mb-2">Reset Password</h2>
                <p className="text-slate-400 text-sm mb-6">
                  Enter your email and we'll send you a link to reset your password.
                </p>

                {error && (
                  <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 px-4 py-3 rounded-xl text-sm mb-6">
                    {error}
                  </div>
                )}

                <form onSubmit={handleForgotPassword}>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="coach@yourclub.com"
                      className="w-full px-4 py-3 bg-[#0a1628] border border-slate-600/50 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#3A7FC3]/50 focus:border-[#3A7FC3] placeholder-slate-600 transition-all"
                    />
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
                        <Mail size={18} />
                        Send Reset Link
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        )}

        <p className="text-center text-slate-600 text-xs mt-6">
          RetainPlayers • Player Retention Intelligence
        </p>
      </div>
    </div>
  )
}