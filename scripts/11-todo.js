let todoList = JSON.parse(localStorage.getItem('todo-list')) || [];
const inp = document.querySelector('.inputElement');
// const op = document.querySelector('.op');
const itemsList = document.querySelector('.js-ul');

function refreshList(){
  itemsList.innerHTML ='';
  for(let i = 0; i < todoList.length; i++){
  itemsList.innerHTML = itemsList.innerHTML + `<li>${todoList[i]}
    <button onclick="todoList.splice(${i}, 1); refreshList();">Delete</button>
    </li>`;
  }
}
refreshList();

function addToList(){
  if (inp.value === '') {
    return;
  }
  todoList.push(inp.value);
  itemsList.innerHTML = '';
  for(let i = 0; i < todoList.length; i++){
    itemsList.innerHTML += `<li>${todoList[i]}
    <button onclick="todoList.splice(${i}, 1); refreshList();">Delete</button>
    </li>`;
  }
  inp.value = '';
  localStorage.setItem('todo-list', JSON.stringify(todoList));
}

function clearList(){
  todoList= [];
  itemsList.innerHTML = '';
  localStorage.setItem('todo-list', JSON.stringify(todoList));
}
