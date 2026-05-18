var button2 = document.getElementById("button2");
var currentIndex = 0;
var colors = ["lightblue","lightgreen","lightcoral"];
let timerId = null;

button2.addEventListener("click",function startAnimation(){
    if(timerId !== null) return;

    timerId = setInterval(function changeColor(){    
        currentIndex = (currentIndex + 1) % colors.length;
    document.body.style.backgroundColor = colors[currentIndex];
    },2000);
});

