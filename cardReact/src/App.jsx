import TitleCard from './TitleCard.jsx'
import './App.css'

function App() {
  return (
    <>
      <TitleCard title="Welcome to TitleCard Component">
        <p>This card uses children for its content body!</p>
      </TitleCard>
      
      <TitleCard title="About Our Application">
        <ul>
          <li>Reusable Components</li>
          <li>Dynamic Content</li>
          <li>Clean UI</li>
        </ul>
      </TitleCard>
      
      <TitleCard title="Contact Info">
        <strong>Email:</strong> hello@test.com <br />
        <strong>Phone:</strong> +91 9876543210
      </TitleCard>
      
    </>
  )
}

export default App
