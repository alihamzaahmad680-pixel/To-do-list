const inputField = document.querySelector(".input-field")
const btn = document.querySelector(".btn-submit");
const list = document.querySelector("#list");


btn.addEventListener("click" , addTodo);
list.addEventListener("click" , deleteAndCompleteTodo);

function addTodo(e){
  e.preventDefault();
  const inputValue=inputField.value.trim();
  if(!inputValue) return;
  const div=document.createElement("div");
  div.className="flex items-center justify-between bg-gray-100 p-2 rounded shadow";
  const li=document.createElement("li");
  li.innerText=inputValue;
  li.className="flex-1";
  const deleteBtn=document.createElement("button");
  deleteBtn.innerText="Delete";
  deleteBtn.className="ml-2 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition";
  const completeBtn=document.createElement("button");
  completeBtn.innerText="Complete";
  completeBtn.className="ml-2 bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 transition";
  div.appendChild(li);
  div.appendChild(deleteBtn);
  div.appendChild(completeBtn);
  list.appendChild(div);
  inputField.value="";
}
function deleteAndCompleteTodo(e){
  if(e.target.innerText==="Complete"){
    e.target.parentElement.classList.toggle("line-through");
    e.target.parentElement.classList.toggle("text-gray-400");
  }
  if(e.target.innerText==="Delete"){
    e.target.parentElement.remove();
  }
}
























