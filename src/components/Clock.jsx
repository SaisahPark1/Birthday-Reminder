import {useState, useEffect} from 'react'
import { getBirthdayStatus, formatCountdown, toDateString } from '../birthdayUtils'

function useToday(){
  const [today, setToday] = useState(() => toDateString(new Date))

  useEffect(() => {
    let id;
    const getDay = (() => {
      const now = new Date()
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      id = setTimeout(() => {
        setToday(toDateString(new Date()))
        getDay()
      }, midnight - now)
    })
    getDay()
    return () => clearTimeout(id);
  }, [])

  return today;
}

const Clock = ({birthday, birthtime, name}) => {
  const [now, setNow] = useState(() => Date.now())
  // gets the current time

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [])

  const { msLeft } = getBirthdayStatus(birthday, birthtime, new Date(now));
  const today = useToday();
  const isToday = birthday.slice(5) === today.slice(5);

  useEffect(() => {
    if (isToday) {
      alert(`Looks like it's ${name}'s birthday today!`);
    }
  }, [isToday, name]);

  return (
    <>
      {isToday && <h1>HAPPY BIRTHDAY!</h1>}
      {!isToday && <h1>{formatCountdown(msLeft)}</h1>}
    </>
  )
}

export default Clock