
import ReadBlogs from './ReadBlogs.jsx'
import './App.css'

function App() {

  const blogs = [
    { title: "Mastering JavaScript", content: "JavaScript is a powerful language for web development." },
    { title: "React in Indian Startups", content: "React is widely used in many Indian tech companies." },
    { title: "Career in Web Development", content: "Explore job roles and growth in web development." },
  ];

  return (
    <>
      <ReadBlogs blogs={blogs} />
    </>
  )
}

export default App
