import {useState, useEffect} from 'react'

const Clock = () => {
  const [time, setTime] = useState(new Date())
  // gets the current time

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date())
    }, 1000);
    // updates only every second
    return () => {
      clearInterval(id)
      // clear the interval so there are not multiple instances of setInterval running in the browser
    }
  }, [])
  // repeats once after the page renders
  /* What happens in Order:
  1. React calls the component function (render)
  2. React updates the page (the DOM)
  3. The browser paints the screen, so the user sees it
  4. React runs your entire setup
  
  After that every time the component re-renders React checks the dependency array. Depending on what is inside, it will run or skip the effect*/

  return (
    <>
      <h1>{time.toLocaleDateString()}</h1>
      <h1>{time.toLocaleTimeString()}</h1>
    </>
  )
}

export default Clock