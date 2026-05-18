const button = document.getElementById("button");
var text = document.getElementById("text");
var output= document.getElementById("output");

button.addEventListener("click",function textContent(){ 
    var text1 = text.value;
    if(text1.trim() === ""){
        alert("入力値が空です。");
    }
    else{
        output.textContent = text1;
    }});
   