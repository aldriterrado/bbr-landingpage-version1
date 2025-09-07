import { useState } from 'react'
import { Navbar } from './section/Navbar'
import { Section1 } from './section/Section1'

const App = () => {
  const [activeSection, setActiveSection] = useState(0)

  return (
    <div className="min-h-screen bg-black">
      <Navbar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
      />
      <Section1 />
    </div>
  )
}

export default App