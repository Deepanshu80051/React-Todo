import React, { useState } from 'react';
import { nanoid } from 'nanoid';

const Create = ({ todos, settodos }) => {

  const [title, settitle] = useState("");
  const [Completed, setCompleted] = useState(false);
  const [city, setcity] = useState("Mumbai");
  const [gender, setgender] = useState("Male");

  const submitHandle = (e) => {
    e.preventDefault();
    const newTodo = {
      id: nanoid(),
      title: title,
      isCompleted: Completed
    };
    settitle("");
    settodos([...todos, newTodo]);
  };

  return (
    <div>
      <h1>Create Task</h1>
      <form onSubmit={submitHandle}>
        <input
          onChange={(e) => { settitle(e.target.value) }}
          value={title}
          type="text"
          placeholder="Enter your title"
        />
        <br /><br />

        <input
          checked={Completed}
          onChange={(e) => { setCompleted(e.target.checked) }}
          type='checkbox'
        />
        Completed
        <br /><br />

        <input
          value="male"
          onChange={(e) => { setgender(e.target.value) }}
          type="radio"
          name='gender'
          checked={gender === "male"}
        /> Male
        <br />

        <input
          value="female"
          onChange={(e) => { setgender(e.target.value) }}
          type="radio"
          name='gender'
          checked={gender === "female"}
        /> Female
        <br /><br />

        <select
          value={city}
          onChange={(e) => { setcity(e.target.value) }}
        >
          <option value="Mumbai">Mumbai</option>
          <option value="Delhi">Delhi</option>
          <option value="Up">Up</option>
        </select>

        <br /><br />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default Create;
