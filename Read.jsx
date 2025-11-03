import React from 'react';

const Read = (props) => {
   const todos=props.todos;
   const settodos=props.settodos;
const Deletehandler =(id)=>{
   const filtertodo= todos.filter((todo)=>todo.id !==id);
   settodos(filtertodo);
}


  const rendertodo = todos.map((todo) => {
    return <li key={todo.id}>{todo.title} |  <span onClick={()=>Deletehandler(todo.id)}>Delete</span></li>;
  });
  

  return (
    <div>
      <h2>Todo List</h2>
      <ul>{rendertodo}</ul>
    </div>
  );
};

export default Read;
