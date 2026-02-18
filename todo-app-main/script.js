const inputValue=document.getElementById('inputText');
const outputListItems=document.getElementById('outputText');
inputValue.addEventListener('keyup',function(event){
console.log(event.key);
if(event.key === 'Enter' && inputValue.value.trim() !== ''){
console.log('Input value:', inputValue.value);

   const newTask = {
            id: Date.now(),  // Unique ID for each task
            text: inputValue.value,
            completed: false
        };

        let tasks = JSON.parse(localStorage.getItem('tasks')) || []; // Get tasks from localStorage, or empty array if none exist
        tasks.push(newTask);  
        localStorage.setItem('tasks', JSON.stringify(tasks)); 
        
const checkbox=document.createElement('input');
checkbox.className='todo-Checkbox';
checkbox.type='checkbox';
const newListItem=document.createElement('div');
newListItem.className='todoTaskText';
const todoTaskText=document.createElement('span');
todoTaskText.textContent=inputValue.value;
const closeButton=document.createElement('button');
closeButton.textContent='X';
closeButton.className='close-button';
closeButton.addEventListener('click', function(){
    
    tasks = tasks.filter(task => task.id !== newTask.id);  
            // saveTasks(tasks); 
    localStorage.setItem('tasks', JSON.stringify(tasks));
    outputListItems.removeChild(newListItem);
});
newListItem.appendChild(checkbox);
newListItem.appendChild(todoTaskText);
newListItem.appendChild(closeButton);
outputListItems.appendChild(newListItem);
console.log('New list item appended to div');
inputValue.value=''; //Clears the input field after adding the item so that we can add next input value
}         
});
        
const allButtons=document.getElementById('all');
const activeButtons=document.getElementById('active');
const completedButtons=document.getElementById('completed');

allButtons.addEventListener('click', () => {
   filterTasks('all');
});

activeButtons.addEventListener('click', () => {
    filterTasks('active');
});

completedButtons.addEventListener('click', () => {
    filterTasks('completed');
});

