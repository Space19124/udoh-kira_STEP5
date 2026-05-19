const startBtn = document.getElementById("start-btn");
const loopCountSpan = document.getElementById("loop-count");

//状態管理用の変数
let currentNumber =1;//現在の位置（1～5）
let direction =1;//動く方向（1=　右へ進む　、　-1 = 左へ戻る）
let loopCount = 0;//往復完了した回数
let timerId1 = null;//タイマーのID
let isRunning = false;//動いているかどうかのフラグ

//画面の「アクティブな数字●」を更新する関数
function updateDisplay(){
    //一度すべてのマスの色（activeクラス）を消す
    for (let i =1;i <= 5;i++){
        document.getElementById(`step${i}`).classList.remove("active")
    }
    //現在の数字のマスだけ色を付ける
    document.getElementById(`step${currentNumber}`).classList.add("active");

    //ループ回数を画面に表示
    loopCountSpan.textContent = loopCount;
}




//1ステップで進む処理
function nextStep(){
    //5に達したら、次は下がる（左へ戻る）
    if (currentNumber === 5){
        direction = -1;
    
    }else if (currentNumber === 1  && direction === -1){
        direction =1;
        loopCount++;
        console.log(loopCount);
    }

    currentNumber += direction;

    updateDisplay();

    console.log(`現在の位置：${currentNumber}`);

}

//ボタンを押したときの動き
startBtn.addEventListener("click",()=>{
    if (isRunning){
        //動いているときは止める
        clearInterval(timerId1);
        startBtn.textContent ="スタート";
        isRunning = false;
    } else {
        timerId1 = setInterval(nextStep,300);
        startBtn.textContent = "ストップ";
        isRunning = true;
    }
});