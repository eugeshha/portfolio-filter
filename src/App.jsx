import './App.css'
import Portfolio from './components/Portfolio'

const projects = [
  { id: 1, img: '/images/project1.png', category: 'Websites', size: 'medium' },
  { id: 2, img: '/images/project2.png', category: 'Websites', size: 'medium' },
  { id: 3, img: '/images/project3.png', category: 'Flayers', size: 'small' },
  { id: 4, img: '/images/project4.png', category: 'Business Cards', size: 'medium' },
  { id: 5, img: '/images/project5.png', category: 'Business Cards', size: 'medium' },
  { id: 6, img: '/images/project6.png', category: 'Websites', size: 'large' },
  { id: 7, img: '/images/project7.png', category: 'Flayers', size: 'small' },
  { id: 8, img: '/images/project8.png', category: 'Websites', size: 'medium' },
  { id: 9, img: '/images/project9.png', category: 'Websites', size: 'medium' },
  { id: 10, img: '/images/project10.png', category: 'Websites', size: 'large' },
  { id: 11, img: '/images/project11.png', category: 'Flayers', size: 'small' },
  { id: 12, img: '/images/project12.png', category: 'Flayers', size: 'medium' },
  { id: 13, img: '/images/project13.png', category: 'Flayers', size: 'extra-large' },
]

function App() {
  return (
    <div className="app">
      <Portfolio projects={projects} />
    </div>
  )
}

export default App
