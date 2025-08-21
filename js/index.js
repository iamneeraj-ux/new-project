let heading = document.querySelector('.heading');
let randomBtn = document.querySelector('.randomBtn');
let inputcolorvalue = document.querySelector('#inputcolorvalue');
let applyBtn = document.querySelector('.applyBtn');
let colorText = document.querySelector('.colorText');

function getRandomColor(){
    return "#" + Math.floor(Math.random() * 16777215).toString(16);
}

randomBtn.addEventListener("click", ()=>{
    let color= getRandomColor();
    document.body.style.backgroundColor = color;
    colorText.textContent = color;

})


