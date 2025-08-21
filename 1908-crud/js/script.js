let container = document.querySelector(".container");
let inputValue = document.querySelector("#inputValue");
let addBtn = document.querySelector(".addBtn");
// console.log(inputValue, addBtn);

const API = "https://68a45ed7c123272fb9b26c3d.mockapi.io/api";

addBtn.addEventListener("click", createTodo);

async function fetchData() {
    // const res = await fetch("https://68a45ed7c123272fb9b26c3d.mockapi.io/api");
    const res = await fetch(API);
    const data = await res.json();

    // console.log(data);

    //const data = await res.json();

    // console.log(res);

    data.map((item)=>{
        // console.log(item);
        const { name } = item;
    let div = document.createElement("div");
    div.className = "todoContainer";
    div.innerHTML = `<div>
                         <p>
                            ${name} 
                         </p>
                         <ul>
                            <li>
                                <button >Edit</button>
                            </li>
                            <li>
                                <button >Save</button>
                            </li>
                            <li>
                                <button >Delete</button>
                            </li>
                         </ul>
                    </div>`;
                container.append(div);
        //console.log(div);
    });

}

async function createTodo(){
    let value = inputValue.value;
    const res = await fetch(API, { 
        method: "POST",
        headers: {
            "Content-Type" : "application/json",
        },
        body:JSON.stringify({name: value}),
    }); 
     console.log(res);


}
createTodo();
// inputValue.addEventListener("input", createTodo);
fetchData();
