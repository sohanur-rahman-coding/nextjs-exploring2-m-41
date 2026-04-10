const Todos = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  const todo = await res.json();
  console.log(todo);
  return (
    <div>
      <h2> todos length : {todo.length} </h2>
    </div>
  );
};

export default Todos;
