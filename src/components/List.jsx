import { useEffect } from 'react'
import Person from './Person.jsx'
import Clock from './Clock.jsx'
import { Fragment } from 'react'
import { getBirthdayStatus } from '../birthdayUtils.js'

const List = ({people, onDelete}) => {
  const sorted = people.map((p) => ({ ...p, ...getBirthdayStatus(p.date, p.time) }))
  .sort((a, b) => Number(b.isToday) - Number(a.isToday) || a.msLeft - b.msLeft);
    // So that the people with birthdays today sort first even if the time is past

  useEffect(() => {
    localStorage.setItem(people, sorted)
  })

  return (
    <section>
      {sorted.map((person) => (
        <Fragment key={person.id}>
          <Person {...person} />
          <Clock
            id={person.id}
            birthday={person.date}
            birthtime={person.time}
            name={person.name}
          />
          <button onClick={() => onDelete(person.id)}>
            Delete {person.name}
          </button>
        </Fragment>
      ))}
    </section>
  );
}

export default List