import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState("");

  interface HealthResponse {
  success: boolean;
  message: string;
}

  useEffect(() => {
    const callApi = async () => {
    try{
      const response = await fetch("/api/health");

      if (!response.ok) {
        throw new Error("Unable to connect to the backend")
      }

      const data: HealthResponse = await response.json();
      setMessage(data.message);
    } catch (error) {
      console.log(error);
      setMessage("Unable to connect to the backend")
    }
  }

  callApi()
  }, [])

  return (
    <>
    <h1>BookWise</h1>
      {message}
    </>
  )
}

export default App
