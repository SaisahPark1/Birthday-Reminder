import {useState, useEffect} from 'react'
import { getBirthdayStatus, formatCountdown } from '../birthdayUtils'

const Clock = ({birthday, birthtime}) => {
  const [msLeft, setMsLeft] = useState(
    () => getBirthdayStatus(birthday, birthtime).msLeft
  )
  // gets the current time

  useEffect(() => {
    const tick = () =>
      setMsLeft(getBirthdayStatus(birthday, birthtime).msLeft)

    tick() // sync immediately if the props changed
    const id = setInterval(tick, 1000)

    return () => clearInterval(id) // avoid stacking up intervals
  }, [birthday, birthtime])
  // repeats once after the page renders
  /* What happens in Order:
  1. React calls the component function (render)
  2. React updates the page (the DOM)
  3. The browser paints the screen, so the user sees it
  4. React runs your entire setup
  
  After that every time the component re-renders React checks the dependency array. Depending on what is inside, it will run or skip the effect*/

  return (
    <>
      {getBirthdayStatus(birthday, birthtime).isToday && <h1>HAPPY BIRTHDAY!</h1>}
      {!getBirthdayStatus(birthday, birthtime).isToday && <h1>{formatCountdown(msLeft)}</h1>}
    </>
  )
}

export default Clock