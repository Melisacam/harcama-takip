import Header from './components/Header'
import HomePage from './pages/HomePage'

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Header />
      <HomePage />
      <footer className="py-6 text-center text-xs text-slate-400">
        React + Vite + TypeScript + Tailwind CSS
      </footer>
    </div>
  )
}

export default App