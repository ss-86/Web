const inputBox = document.querySelector('.js-input');
const dateBox = document.querySelector('.js-date');
const itemsHTML = document.querySelector('.js-itemsList');
let itemsArray =   JSON.parse(localStorage.getItem('todo-items')) || [];
dateBox.value='';
renderTodoList();

function addItem(){
  if (inputBox.value == '') return;
  if (dateBox.value == '') {alert('please choose deadline'); return;}
  const todoObj = {};
  // const name = inputBox.value;
  // const date = dateBox.value;
  todoObj.name = inputBox.value;
  todoObj.date = dateBox.value;
  itemsArray.push(todoObj);
  inputBox.value= '';
  // itemsHTML.innerHTML += `<li> ${todoObj.name} ${todoObj.date} <button>Delete</button></li>`
  renderTodoList();
}

function renderTodoList(){
  itemsHTML.innerHTML = '';
  itemsArray.forEach((object, index) => {
    const {name, date} = object;
    itemsHTML.innerHTML +=`
    <div>${index +1}.${name}</div>
    <div>${date}</div>
    <button onclick="itemsArray.splice(${index}, 1); renderTodoList();" class="delButton">Delete</button>
    `;
  });
  localStorage.setItem('todo-items', JSON.stringify(itemsArray));
}
