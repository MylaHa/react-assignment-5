import './App.css'
import {BaseButton} from './components/base-button.component'

const nav = [
  {
    label: 'Home',
    icon: './25694.png',
    onClick: ()=>console.log('Home')
  },
  {
    label: 'About',
    icon: './25694.png',
    onClick: ()=>console.log('About')
  },
  {
    label: 'Profile',
    icon: './25694.png',
    onClick: ()=>console.log('Profile')
  },
  {
    label: 'Feed',
    icon: './25694.png',
    onClick: ()=>console.log('Feed')
  },
  {
    label: 'Discover',
    icon: './25694.png',
    onClick: ()=>console.log('Discover')
  },
  {
    label: 'Discover 2',
    icon: './25694.png',
    onClick: ()=>console.log('Discover')
  },
  {
    label: 'Discover 3',
    icon: './25694.png',
    onClick: ()=>console.log('Discover')
  },
  {
    label: 'Discover 4',
    icon: './25694.png',
    onClick: ()=>console.log('Discover')
  },
  {
    label: 'Discover 5',
    icon: './25694.png',
    onClick: ()=>console.log('Discover')
  }
]
function App() {
  return (
    <div style={{display: 'flex', flexDirection: "column", rowGap: 32}}>
    {nav.map((item)=>
      <BaseButton key={item.label} label={item.label} onClick={item.onClick} icon={item.icon} />
    )}
    </div>
  )
}

export default App
