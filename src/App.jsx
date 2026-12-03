import './App.css'
import { LoadingScreen } from './components/LoadingScreen'
import "./index.css"
import { useCallback, useState } from 'react'
import { Navbar } from './components/Navbar'
import { MobileMenu } from './components/MobileMenu'
import { Home } from './components/sections/Home'
import { About } from './components/sections/About'
import { Contacts } from './components/sections/Contacts'
import { Projects } from './components/sections/Projects'

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const handleLoadingComplete = useCallback(() => setIsLoaded(true), []);

  return (
    <>
      {!isLoaded && <LoadingScreen onCompleted={handleLoadingComplete} />}
      <div
        className={`relative isolate min-h-screen transition-opacity duration-700 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } bg-black text-grey-100`}
      >
        <div aria-hidden="true" className="page-edge-glow fixed inset-0 z-0 pointer-events-none" />
        <div className="relative z-10">
          <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
          <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
          <Home />
          <About />
          <Projects />
          <Contacts />
        </div>
       
      </div>
    </>
  );
}

export default App
