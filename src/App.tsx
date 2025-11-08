import './App.css'
import Header from './Components/Header'
import Hero from './Components/Hero'
import TrendingData from './Components/Trending Data'

function App() {
  return (
    <>
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Header />
      <Hero />
      <TrendingData />
    </div>
    </>
  )
}

export default App
