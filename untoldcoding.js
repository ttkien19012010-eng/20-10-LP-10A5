const text =
  "Nhân ngày 20/10, mình xin gửi đến bạn – cô gái tuyệt vời luôn mạnh mẽ và tràn đầy nhiệt huyết – những lời chúc chân thành nhất. Chúc bạn luôn xinh đẹp, hạnh phúc và giữ vững niềm tin vào những điều tốt đẹp trong cuộc sống. Dù ở bất cứ đâu hay làm bất cứ điều gì, hy vọng bạn luôn được yêu thương, trân trọng và sống đúng với những ước mơ của mình. Cảm ơn vì bạn đã luôn mang đến năng lượng tích cực cho mọi người xung quanh. Chúc bạn có một ngày 20/10 thật rực rỡ và đáng nhớ!";

const paragraph = text.split("");

let i = 0;

function dashOut(arr) {
  if (i < arr.length) {
    console.log(arr[i]);
    document.querySelector(".textCont").textContent += arr[i];

    i++;
    console.log("The i count: " + i);
    setTimeout(function () {
      dashOut(arr);
    }, interval(arr[i]));
  }
}

function interval(letter) {
  console.log(letter);
  if (letter == ";" || letter == "." || letter == ",") {
    return Math.floor(Math.random() * 500 + 500);
  } else {
    return Math.floor(Math.random() * 130 + 5);
  }
}

function startFromBegin() {
  i = 0;
  dashOut(paragraph);
}

startFromBegin();
