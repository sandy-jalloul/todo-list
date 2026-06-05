const button = document.querySelector('button');
const input = document.querySelector('input');
const list = document.getElementById('todo-list');

button.addEventListener('click',function(){
    const text = input.value;
    const li = document.createElement('li');
    li.textContent = text; 
    list.appendChild(li);
    input.value = '';
}
    
); 
