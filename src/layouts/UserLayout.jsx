import { Outlet } from 'react-router-dom'
import Footer from '../components/common/Footer'
import Header from '../components/common/Header'
import Navbar from '../components/common/Navbar'

export default function UserLayout() {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Header />
      <Navbar />
      <main className="mx-auto min-h-[70vh] w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
