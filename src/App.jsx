import './App.css'
import Portfolio from './components/Portfolio'

const projects = [
  { id: 1, img: '/images/project1.png', category: 'Websites' },
  { id: 2, img: '/images/project2.png', category: 'Websites' },
  { id: 3, img: '/images/project3.png', category: 'Flayers' },
  { id: 4, img: '/images/project4.png', category: 'Business Cards' },
  { id: 5, img: '/images/project5.png', category: 'Business Cards' },
  { id: 6, img: '/images/project6.png', category: 'Websites' },
  { id: 7, img: '/images/project7.png', category: 'Flayers' },
  { id: 8, img: '/images/project8.png', category: 'Websites' },
  { id: 9, img: '/images/project9.png', category: 'Websites' },
  { id: 10, img: '/images/project10.png', category: 'Websites' },
]

function App() {
  return (
    <div className="app">
      <Portfolio projects={projects} />
    </div>
  )
}

export default App
