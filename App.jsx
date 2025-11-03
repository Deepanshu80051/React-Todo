import { nanoid } from 'nanoid';
import React, { useState } from 'react';
import Create from './Components/Create';
import Read from './Components/Read';

const App = () => {

  const [todos, settodos] = useState([
    { id: 1, title: "new book", isCompleted: false }
  ]);

  return (
    <div>
      <Create todos={todos} settodos={settodos} />
     <Read todos={todos} settodos={settodos} />
    </div>
  );
};

export default App;
