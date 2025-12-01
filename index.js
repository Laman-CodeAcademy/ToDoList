const input = document.getElementById("input")
const addBtn = document.getElementById("addBtn")

let list = document.getElementById("list")

function handleDelete(e){
     e.target.closest("li").remove();
}

addBtn.addEventListener("click", (e) => {
    e.preventDefault()
    console.log(input.value)

    list.innerHTML += `
        <li id="list-item">
                <p>${input.value}</p>
               <button onclick="handleDelete(event)">
                    <img src="./deleteIcon.png" alt="" style="width: 100%;">
                </button>
        </li>
    `

    input.value=""
})