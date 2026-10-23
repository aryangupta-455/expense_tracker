
import './App.css'

import Navbar from './components/navabr/Navbar'
import RoutesPath from './routes/RoutesPath'


function App() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '80px' }}>
        <RoutesPath />
      </main>
    </>
  )
}

export default App
