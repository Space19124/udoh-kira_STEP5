const textInput = document.getElementById("inputText");
const button4 = document.getElementById("button4");
const counterSpan = document.getElementById("counter");
const tableBody = document.getElementById("table-body");
//↑dom操作の取得

let addCount = 0;//追加回数を管理する変数

//ボタンクリック時のイベントリスナー
button4.addEventListener("click",() => {
    const textValue = textInput.value.trim();

    //入力が空の場合は処理をスキップする
    if (textValue === ""){
        alert("テキストを入力してください。");
        return;
    }
    //新しい行(tr)とセル(td)を作成
    const newRow = document.createElement("tr");
    const textCell = document.createElement("td");
    const actionCell = document.createElement("td");
    const deleteBtn = document.createElement("button");

    //セルにデータを設定
    textCell.textContent = textValue;
    deleteBtn.textContent = "削除"
    actionCell.appendChild(deleteBtn);

    //行にセルの追加
    newRow.appendChild(textCell);
    newRow.appendChild(actionCell);

    //テーブルの最下部に行を追加
    tableBody.appendChild(newRow);

    //削除ボタンの機能実装
    deleteBtn.addEventListener("click", () => {
        newRow.remove();
        addCount--;
        counterSpan.textContent = addCount;
        if (addCount < 3){
            button4.classList.remove("hidden");
        }
    })

    //テキストボックスのクリア
    textInput.value = "";

    //カウント増加と画面更新
    addCount++;
    counterSpan.textContent = addCount;

    //3回以上追加したとき、表示ボタンを非表示にする
    if (addCount >= 3) {
        button4.classList.add("hidden");
    }
});

