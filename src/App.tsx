import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState("")
  useEffect(() => {
    fetch("http://13.250.61.204/app/hello")
      .then((res) => res.json())
      .then((result) => {
        setCount(result.message);
      })
      .catch((err) => console.log(err));
  }, []);
  return (
    <>
      {count}
    </>
  )
}

export default App
