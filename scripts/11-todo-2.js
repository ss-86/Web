const inputBox = document.querySelector('.js-input');
const dateBox = document.querySelector('.js-date');
const itemsHTML = document.querySelector('.js-itemsList');
let itemsArray =  [];
dateBox.value='';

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
  // itemsHTML.innerHTML += `<li> ${todoObj.name} ${todoObj.date} <button>Delete</button></li>`
  renderTodoList();
}

function renderTodoList(){
  itemsHTML.innerHTML = '';
  for (let i = 0; i < itemsArray.length; i++){
    itemsHTML.innerHTML += `
    <div>${itemsArray[i].name}</div>
    <div>${itemsArray[i].date}</div>
    <button onclick="itemsArray.splice(${i}, 1); renderTodoList();" class="delButton">Delete</button>
    `;
  }
}
