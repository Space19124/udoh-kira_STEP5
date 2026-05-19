let button3 = document.getElementById("button3");
let output1 = document.getElementById("output1");

let running = false;

button3.addEventListener("click",function changeStyle(){
    if(running){
        output1.textContent = "";
        output1.style.color = "black";
        output1.style.backgroundColor = "white";
        running = false;
    } else {
        output1.textContent = "Warning";
        let color = "red";
        output1.style.color = color;
        let background = "yellow";
        output1.style.backgroundColor = background;
        running = true;
    }
})