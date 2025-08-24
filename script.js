// ==================================================
// app40-even-odd-check / script.js
// 目的：入力した数が「偶数」か「奇数」かを判定する
// ==================================================


/*---- DOM参照 ---------------------------*/
const htmlInputEl = document.getElementById('numInput');
const btnEl = document.getElementById('btn');
const resultEl = document.getElementById('result');


/*---- 入力チェック ---------------------------*/
// 入力文字列を数値化して、有限な数値かどうか（NaN/∞でないか）を返す
const inputCheckFunc = (textInputValue) => {
  //  1) 受け取った文字列を確認（そのまま維持）
  const textCheckValue = textInputValue;

   // 2) 数値化
   const numInputValue = Number(textCheckValue);

   // 3) 有限チェック判定（NaN / Infinity ではないか）
   const validInputFlag = Number.isFinite(numInputValue);

   // 4) 戻り値
  return validInputFlag;
};


/*---- メイン処理 ---------------------------*/
const validNumFunc = () => {
  // 1) 入力取得
  const textInputValue = htmlInputEl.value;

  // 2) 入力チェック判定（不正ならメッセージ表示して return）
  const validInputFlag = inputCheckFunc(textInputValue);

  if (!validInputFlag) {
    resultEl.textContent = "⚠️数値を入力してください。";
    return;
  }

  // 3) 数値化
  const numInputValue = Number(textInputValue);

  // 4) ifで偶数 or 奇数を判定
  if (numInputValue % 2 === 0) {
    // 偶数だったら
    resultEl.textContent = `入力値は🦋偶数🦋です`;
  } else {
    // 奇数だったら
    resultEl.textContent = `入力値は🐸奇数🐸です`;
  }

  // 5) 表示（ここでは resultEl に代入した時点で完了なので何もしない）
};


/*---- クリックイベント ---------------------------*/
btnEl.addEventListener('click', () => {
  validNumFunc();
});

/*
[自分で定義した関数]
inputCheckFunc => 入力チェック
validNumFunc => メイン処理(奇数・偶数判定)を行う関数

[処理の途中でだけ使う定数]
textInputValue => 文字列に変換：入力した値
textCheckValue => 文字列化の後にチェックした値
numInputValue => 数値に変換：入力した値
inputCheckValue => 

[判定]
validInputFlag => 有効な値がはいっていないか判定

[DOM要素]HTML要素そのもの（document.getElementById で取得）
htmlInputEl => 数値入力ボックス
btnEl => 判定ボタン
resultEl => 結果
*/
