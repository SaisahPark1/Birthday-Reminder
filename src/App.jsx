import { useState, useEffect } from 'react'
import data from './data.js'
import List from './components/List.jsx'
import { toDateString } from './birthdayUtils.js'
// import RestAPIFetch from './components/RestAPIFetch.jsx'

function loadPeople() {
  try {
    const saved = localStorage.getItem('birthdays');
    return saved !== null ? JSON.parse(saved) : data;
  } catch {
    return data;
  }
}

function App() {
  const [people, setPeople] = useState(loadPeople)
  const [error, setError] = useState("");

  const handleDelete = (id) => {
    setPeople((prev) => prev.filter((p) => p.id !== id));
    try {
      localStorage.removeItem(`alerted:${id}`);
    } catch {
      // storage blocked: nothing to clean up
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem('birthdays', JSON.stringify(people));
    } catch {
      return
    }
  }, [people]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = data.get("name").trim();
    const date = data.get("birthday");
    const time = data.get('birthtime');

    if (!name || ! date || ! time){
      setError("Please fill out all of the fields");
      return
    }
    setError("")

    setPeople((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name, date, time}
    ]);

    form.reset();
  };

  return (
    <>
      {/* <div>
        <RestAPIFetch/>
      </div> */}
      <main className="container">
        <h3>{people.length} birthdays stored</h3>
        <List people={people} onDelete={handleDelete} />
      </main>
      <form onSubmit={handleSubmit} className="add">
        <label htmlFor="name">Name:</label>
        <input type="text" id="name" name="name" />

        <label htmlFor="birthday">Date:</label>
        <input type="date" id="birthday" name="birthday" defaultValue={toDateString(new Date())} />

        <label htmlFor="birthtime">Time:</label>
        <input type="time" id="birthtime" name="birthtime" defaultValue='12:00' />

        <input type="submit" value="Send"/>

        {error && (<div className="error" role='alert'>{error}</div>)}
      </form>
    </>
  )
}

export default App;