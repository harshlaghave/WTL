const input = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');

addButton.onclick = () => {
    const taskText = input.value.trim();
    if (taskText === '') return;

    const li = document.createElement('li');

    const taskSpan = document.createElement('span');
    taskSpan.textContent = taskText;
    taskSpan.className = 'taskText';

    const statusSpan = document.createElement('span');
    statusSpan.className = 'status';
    statusSpan.textContent = 'Pending';

    const actions = document.createElement('div');
    actions.className = 'actions';

    const completeButton = document.createElement('button');
    completeButton.textContent = 'Complete';
    completeButton.onclick = () => {
        li.classList.toggle('completed');
        if (li.classList.contains('completed')) {
            statusSpan.textContent = 'Completed';
            completeButton.textContent = 'Undo';
        } else {
            statusSpan.textContent = 'Pending';
            completeButton.textContent = 'Complete';
        }
    };

    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';
    editButton.className = 'edit';
    editButton.onclick = () => {
        const newText = prompt('Edit task:', taskSpan.textContent);
        if (newText !== null && newText.trim() !== '') {
            taskSpan.textContent = newText.trim();
        }
    };

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.className = 'delete';
    deleteButton.onclick = () => {
        taskList.removeChild(li);
    };

    actions.appendChild(completeButton);
    actions.appendChild(editButton);
    actions.appendChild(deleteButton);

    li.appendChild(taskSpan);
    li.appendChild(statusSpan);
    li.appendChild(actions);

    taskList.appendChild(li);
    input.value = '';
};
