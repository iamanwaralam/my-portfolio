import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Projects from "./pages/Projects"

export default function App() {
  return (
    <div className="bg-gray-50 text-gray-900">
      <Navbar />
      <Home />
      <Projects />
    </div>
  )
}
