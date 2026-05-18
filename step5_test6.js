const inputText1 = document.getElementById("input");
const button5 = document.getElementById("button5");
const tableBody1 = document.getElementById("table-body1");
const counterSpan1 =document.getElementById("counter1");

    let addCount1 =0;

    button5.addEventListener("click",() => {
        const textValue1 = inputText1.value.trim();
    if(textValue1 === ""){
        alert("テキストを入力してください。");
        return;
    }

    const newRow1 =document.createElement("tr");
    const textCell1 = document.createElement("td");
    const actionCell1 = document.createElement("td");
    const deleteBtn1 = document.createElement("button");

    textCell1.textContent = textValue1;
    deleteBtn1.textContent = "削除";
    actionCell1.appendChild(deleteBtn1);

    newRow1.appendChild(textCell1);
    newRow1.appendChild(actionCell1);

    tableBody1.appendChild(newRow1);

    deleteBtn1.addEventListener("click",() =>{
        newRow1.remove();
        addCount1--;
        counterSpan1.textContent = addCount1;
    })

    inputText1.value = "";
    addCount1++;
    counterSpan1.textContent = addCount1;
    
    if(addCount1 >= 4){
        if(tableBody1.firstElementChild){
        tableBody1.firstElementChild.remove();
        addCount1--;
        counterSpan1.textContent = addCount1;
    }
    }

});