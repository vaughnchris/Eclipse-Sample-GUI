import './App.css'
import Header from './components/Header.tsx'
import Main from './components/Main.tsx'

function App() {
  return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw' }}>
          <Header />
          <Main />
      </div>
  )
}

export default App