const c1 = console.log

const todoForm = document.getElementById('todoForm')
const todoItem = document.getElementById('todoItem')
const addTodoBtn = document.getElementById('addTodoBtn')
const updateTodoBtn = document.getElementById('updateTodoBtn')
const todoList = document.getElementById('todoList')

let todoArray = [
    {
        todoItem: 'Go to Gym',
        todoId: 1
    },
    {
        todoItem: 'Go to Market',
        todoId: 2
    }
]


if (localStorage.getItem('todoArray')) {
    todoArray = JSON.parse(localStorage.getItem('todoArray'))
} else {
    localStorage.setItem('todoArray', JSON.stringify(todoArray))
}


const uuid = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, character => {

        const random = Math.random() * 16 | 0

        const value = character === 'x'
            ? random
            : (random & 0x3 | 0x8)

        return value.toString(16)
    })
}


function oncreate(arr) {

    let result = ''

    arr.forEach(todo => {

        result += `
        <li class="list-group-item d-flex justify-content-between" id="${todo.todoId}">
            
            <strong>${todo.todoItem}</strong>

            <div>
                <i class="fa-solid fa-pen-to-square fa-2x text-primary"
                   role="button"
                   onclick="onEdit(this)">
                </i>

                <i class="fa-solid fa-trash-can-arrow-up fa-2x text-danger"
                   role="button"
                   onclick="onRemove(this)">
                </i>
            </div>

        </li>
        `
    })

    todoList.innerHTML = result
}

oncreate(todoArray)



function onSubmit(eve) {

    eve.preventDefault()

    let NEW_TODO = {
        todoItem: todoItem.value,
        todoId: uuid()
    }

    todoArray.push(NEW_TODO)

    localStorage.setItem('todoArray', JSON.stringify(todoArray))

    let li = document.createElement('li')

    li.className = 'list-group-item d-flex justify-content-between'

    li.id = NEW_TODO.todoId

    li.innerHTML = `
        <strong>${NEW_TODO.todoItem}</strong>

        <div>
            <i class="fa-solid fa-pen-to-square fa-2x text-primary"
               role="button"
               onclick="onEdit(this)">
            </i>

            <i class="fa-solid fa-trash-can-arrow-up fa-2x text-danger"
               role="button"
               onclick="onRemove(this)">
            </i>
        </div>
    `

    todoList.append(li)

    todoForm.reset()

    Swal.fire({
    title:`The new Todo ${NEW_TODO.todoItem} added successfully!!! `,
    icon: 'success',
    timer:3000
})

}

todoForm.addEventListener('submit', onSubmit)



function onRemove(ele) {

    let REMOVE_ID = ele.closest('li').id

    let getConfirm = confirm(
        `Are you sure you want to delete this ${REMOVE_ID} record`
    )

    if (getConfirm) {

        let getIndex = todoArray.findIndex(todo => {
            return todo.todoId == REMOVE_ID
        })

        todoArray.splice(getIndex, 1)

        localStorage.setItem('todoArray', JSON.stringify(todoArray))

        ele.closest('li').remove()
        
    }
}



function onEdit(ele) {

    let EDIT_ID = ele.closest('li').id

    localStorage.setItem('EDIT_ID', EDIT_ID)

    let EDIT_OBJ = todoArray.find(todo => {
        return todo.todoId == EDIT_ID
    })

    todoItem.value = EDIT_OBJ.todoItem

    addTodoBtn.classList.add('d-none')
    updateTodoBtn.classList.remove('d-none')
}



function onUpdate() {

    let UPDATE_ID = localStorage.getItem('EDIT_ID')

    let UPDATED_OBJ = {
        todoItem: todoItem.value,
        todoId: UPDATE_ID
    }

    todoForm.reset()

    let getIndex = todoArray.findIndex(todo => {
        return todo.todoId == UPDATE_ID
    })

    todoArray[getIndex] = UPDATED_OBJ

    localStorage.setItem('todoArray', JSON.stringify(todoArray))

    oncreate(todoArray)

    addTodoBtn.classList.remove('d-none')
    updateTodoBtn.classList.add('d-none')
    Swal.fire({
    title:`The  Todo ${UPDATED_OBJ.todoItem} updated successfully!!! `,
    icon: 'success',
    timer:3000
})
}


updateTodoBtn.addEventListener('click', onUpdate)