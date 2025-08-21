let container = document.querySelector(".container");

async function fetchData() {
    const res = await fetch("https://68a45ed7c123272fb9b26c3d.mockapi.io/api");
    const data = await res.json();

    // console.log(data);

    //const data = await res.json();

    // console.log(res);

    data.map((item)=>{
        // console.log(item);
    let div = document.createElement("div");
    div.className = "todoContainer";
    div.innerHTML = `<div>
                         <p>
                            This is my first task  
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
fetchData();
