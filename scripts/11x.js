const inputBox = document.querySelector('.js-input');
const dateBox = document.querySelector('.js-date');
const itemsHTML = document.querySelector('.js-itemsList');
let itemsArray = JSON.parse(localStorage.getItem('todoList')) || [];
dateBox.value= JSON.parse(localStorage.getItem('date')) || '';
renderTodoList();

function addItem(){
  if (inputBox.value == '') return;
  if (dateBox.value == '') {alert('please choose deadline'); return;}
  const todoObj = {};
  const name = inputBox.value;
  const date = dateBox.value;
  todoObj.name = name;
  todoObj.date = date;
  itemsArray.push(todoObj);
  inputBox.value= '';
  saveToStorage();
  // itemsHTML.innerHTML += `<li> ${todoObj.name} ${todoObj.date} <button>Delete</button></li>`
  renderTodoList();
}

function renderTodoList(){
  itemsHTML.innerHTML = '';
  for (let i = 0; i < itemsArray.length; i++){
    itemsHTML.innerHTML += `
    <div>${itemsArray[i].name}</div>
    <div>${itemsArray[i].date}</div>
    <button onclick="itemsArray.splice(${i}, 1); saveToStorage(); renderTodoList();" class="delButton">Delete</button>
    `;
  }
}

function saveToStorage(){
  localStorage.setItem('todoList', JSON.stringify(itemsArray));
  localStorage.setItem('date', JSON.stringify(dateBox.value));
}
