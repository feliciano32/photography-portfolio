import { BrowserRouter as Router, Routes, Route} from 'react-router'
import Home from './pages/Home'
import Emulation from './pages/Emulation'
import Voyages from './pages/Voyages'
import WhereWeAre from './pages/WhereWeAre'
import PhotoDiaries from './pages/PhotoDiaries'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/emulation" element={<Emulation/>}/>
        <Route path="/Voyages" element={<Voyages/>}/>
        <Route path="/where_we_are" element={<WhereWeAre/>}/>
        <Route path="/photo_diaries" element={<PhotoDiaries/>}/>
      </Routes>
    </Router>
  )
}

export default App
