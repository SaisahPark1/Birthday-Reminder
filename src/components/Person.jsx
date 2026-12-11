// import React from 'react'

const Person = ({ name, date, time }) => {
  const initials = name.split(' ').map((part) => part[0]).join('');
  return (
    <article className="person">
        <div className="avatar">{initials}</div>
        <div>
            <h4>{name}</h4>
            <p>On {date}</p>
            <p>At {time}</p>
        </div>
    </article>
  )
}

export default Person