TodoList=JSON.parse(localStorage.getItem('todoList')) ||[
  {item:'school jao',
   dueDate:'08-04-2026'
  },
  {item:'market jao',
   dueDate:'08-04-2026'
  }
        
  ];
 displayItems()

function addTodo(){
  let inputElement=document.querySelector('#todo-input');
  let dateElement=document.querySelector('#todo-date');
  let todoText=inputElement.value;
  let todoDate=dateElement.value;
  if(todoText===''){
    alert('please give your task in the input section');
    return;
  } 
  if(todoDate===''){
    alert('please give datee in the date section');
    return;
  }

  TodoList.push({item:todoText, dueDate:todoDate});

  saveToLocalStorage(); 

  inputElement.value='';
  dateElement.value='';
  displayItems();
  
}
function displayItems(){
  let containerElement=document.querySelector('.todo-container');
  let newHtml='';
  for(let i=0;i<TodoList.length;i++){
    let {item,dueDate}=TodoList[i];
    newHtml=newHtml+
    `
    <span>${item}</span>
    <span>${dueDate}</span>
     <button onclick="deleteItem(${i})" class="btn-delete"> delete </button>
     
    `;
  }
  containerElement.innerHTML=newHtml;
}


// local storage save 
function saveToLocalStorage() {
  localStorage.setItem('todoList', JSON.stringify(TodoList));
}

function deleteItem(index) {
  TodoList.splice(index, 1);
  saveToLocalStorage();  
  displayItems();
}