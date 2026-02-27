import React, { useState } from 'react'
import { supabase } from './lib/supabaseClient'
import { LogIn, Eye, EyeOff, ArrowLeft, Mail } from 'lucide-react'

export default function LoginScreen() {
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
    <div className="min-h-screen bg-[#0a1628] flex items-center justify-center p-4">
      {/* Background gradient effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <img src="/front-logo.png" alt="RetainPlayers" className="h-32" />
          </div>
          <p className="text-slate-400 mt-2 text-sm">
            Retention Analytics for Soccer Clubs
          </p>
        </div>

        {/* LOGIN FORM */}
        {mode === 'login' && (
          <div className="bg-[#111827] border border-slate-700/50 rounded-3xl p-8 shadow-2xl shadow-black/20">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-white mb-1">Welcome Back</h2>
              <p className="text-slate-400 text-sm">Sign in to access your dashboard</p>
            </div>

            {error && (
              <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 px-4 py-3 rounded-xl text-sm mb-6">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="coach@yourclub.com"
                  className="w-full bg-[#0a1628] border border-slate-600/50 rounded-xl py-3.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full bg-[#0a1628] border border-slate-600/50 rounded-xl py-3.5 px-4 pr-12 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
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

              <button
                type="button"
                onClick={switchToForgot}
                className="text-blue-400 text-sm hover:text-blue-300 transition-colors"
              >
                Forgot password?
              </button>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-bold py-3.5 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25"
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
          </div>
        )}

        {/* FORGOT PASSWORD FORM */}
        {mode === 'forgot' && (
          <div className="bg-[#111827] border border-slate-700/50 rounded-3xl p-8 shadow-2xl shadow-black/20">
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
                  className="mt-4 text-blue-400 text-sm hover:text-blue-300 transition-colors"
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
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="coach@yourclub.com"
                      className="w-full bg-[#0a1628] border border-slate-600/50 rounded-xl py-3.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full mt-6 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-bold py-3.5 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25"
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

        <p className="text-center text-slate-500 text-xs mt-6">
          RetainPlayers • Player Retention Intelligence
        </p>
      </div>
    </div>
  )
}