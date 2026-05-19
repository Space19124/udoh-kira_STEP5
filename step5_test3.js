let button3 = document.getElementById("button3");

let running = false;

button3.addEventListener("click",function changeStyle(){
    if(running){
        button3.style.color = "black";
        button3.style.backgroundColor = "white";
        button3.style.borderColor = "grey";
        running = false;
    } else {
        let color = "red";
        button3.style.color = color;
        let border = "red";
        button3.style.borderColor = border;
        let background = "yellow";
        button3.style.backgroundColor = background;
        running = true;
    }
})