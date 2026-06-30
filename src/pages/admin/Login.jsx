import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiArrowLeft, FiLogIn } from 'react-icons/fi'
import { useAuth } from '../../hooks/useAuth'

export default function Login() {
  const { login, loading } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })

  const handleSubmit = async (event) => {
    event.preventDefault()
    await login(form)
    navigate('/admin/dashboard')
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#0B1F3A] px-4 py-10">
      <div className="w-full max-w-md">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mb-4 flex items-center gap-2 text-sm text-[#D4AF37] hover:text-white transition-colors"
        >
          <FiArrowLeft /> Go Back to Home
        </button>
      <form onSubmit={handleSubmit} className="bg-white p-8 shadow-xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D4AF37]">Admin Portal</p>
        <h1 className="mt-3 font-serif text-4xl font-black text-[#0B1F3A]">Bharata Swathanthram</h1>
        <div className="mt-8 space-y-4">
          <label className="block">
            <span className="label">Email</span>
            <input
              type="email"
              required
              className="input"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            />
          </label>
          <label className="block">
            <span className="label">Password</span>
            <input
              type="password"
              required
              className="input"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            />
          </label>
          <button disabled={loading} className="btn-gold w-full justify-center" type="submit">
            <FiLogIn /> {loading ? 'Signing in...' : 'Login'}
          </button>
        </div>
      </form>
      </div>
    </main>
  )
}
