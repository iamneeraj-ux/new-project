function addTodo(){

  let x = document.getElementById("todo-input").value;

  // Create an "li" node:
  const node = document.createElement("li");

  // Create a text node:
  const textnode = document.createTextNode(x);

  // Append the text node to the "li" node:
  node.appendChild(textnode);

  // Append the "li" node to the list:
  document.getElementById("todo-list").appendChild(node);

  

}