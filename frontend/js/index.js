// alert("Hello")

const today = document.querySelector(".today");

const options = {weekday: "long", year: "numeric", month: "long", day: "numeric"}

const todayDate = new Date().toLocaleDateString("em-AU", options)

today.innerHTML = todayDate;


const url = "http://127.0.0.1:5500/frontend/"

async function getTodos() {
    try {
        const options = {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: todo
            })
        }

        const response = await fetch(url, option)

        if (response.ok) {
            console.log("successful")
        } else {
            console.log("post response unsuccessful")
        }

        const response = await fetch(url, options);

        const todos = await response.json();
        console.log(todos);

        todos.forEach((todo) => {
            console.log(todo);
            const todoContainer = document.querySelector(".todo-items");

            const newTask = document.createElement("li");
            newTask.innerHTML = todo.text

            const buttonDiv = document.createElement("div");
            buttonDiv.classList.add("btns");

            const deleteButton = document.createElement ("button");
            deleteButton.innerHTML = "delete";
            const updateButton = document.createElement ("button");
            updateButton.innerHTML = "update";

            buttonDiv.appendChild(deleteButton);
            buttonDiv.appendChild(updateButton);

            newTask.appendChild(buttonDiv);

            todoContainer.appendChild(newTask);

            deleteButton.addEventListener("click", function(){
                console.log("delete button clicked")
                /////////////////////////////////////////////
                deleteItem(todo._id);
            })
            updateButton.addEventListener("click", function(){
                console.log("got clicked")
                updateItem(todo)
            })

        })
    } catch {error} {
        console.log(error)

    }
}

getTodos();

let isUpdating;

let todo;
const input = document.querySelector(".newTask");
input.addEventListener("change", function(event) {
    postHandler();
    event.preventDefault();
    //console.log(event.target.value)
    todo = event.target.value
})

const addButton = document.querySelector(".submit-btn")
addButton.addEventListener("click", async function () {
    //postHandler();
    if (!isUpdating){
        postHandler()
    }else {
        updateItem(newItem) // js todo 7.2 27:30
    }
})
async function postHandler(){
    try {
        const option = {
            method: "POST",
            Headers: {

            }
        }
        
    } catch {error} {

        console.log(error)
    }

}


//delete request

async function deleteItem(id){

    console.log(id);

    const url = 'http://127.0.0.1:5500/frontend/${id}'
    console.log(url)

    try {
       const option = {
        method: "DELETE"
       } 

       const ItemToBeDeleted = await fetch(url, option)

       if (ItemToBeDeleted.ok){
        console.log("item is deleted successfully")
       } else {
        console.log("delete failed")
       }
    } catch (error) {
        console.log(error);

    }
}

//update item
async function updateItem(itemToUpdate) {
    console.log(itemToUpdate)

    const {_id, text} = itemToUpdate;

    isUpdating = true;


    const updateURL = 'http://127.0.0.1:5500/frontend/${_id}';

    input.value = text;

    newItem = itemToUpdate;

    try {
        
        const option = {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: todo
            })


        }

        const response = await fetch(updateURL, option);
        if (response.ok){
            console.log("update successful")
        } else {
            console.log("update failed")
        }
    } catch (error) {
        console.log(error);
    }

}
