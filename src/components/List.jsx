import Person from './Person.jsx'
import Clock from './Clock.jsx'
import { Fragment } from 'react'
import { getBirthdayStatus } from '../birthdayUtils.js'

const List = ({people}) => {
  return (
    <section>
        {people.sort((a, b) => getBirthdayStatus(b.day, b.time).msLeft - getBirthdayStatus(a.day, a.time).msLeft).map((person) => (
          <Fragment key={person.id}>
            <Person {...person} />
            <Clock birthday={person.date} birthtime={person.time}/>
          </Fragment>
        ))}
    </section>
  );
}

export default List