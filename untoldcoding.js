const text =
  "Nhân ngày Phụ nữ Việt Nam 20/10, tập thể lớp xin gửi những lời chúc tốt đẹp nhất đến bốn bông hoa xinh đẹp của lớp: Hồ Khánh Đan, Hoàng Ngọc Tuệ Linh, Đỗ Lê Diệu Châu và Nguyễn Ngọc Bảo Linh!  Trước hết, xin gửi lời chúc đến bạn Hồ Khánh Đan – cô thủ khoa xuất sắc và cũng là niềm tự hào của lớp. Chúc bạn luôn giữ vững tinh thần học tập đáng ngưỡng mộ, lúc nào cũng tỏa sáng bằng nụ cười rạng rỡ và sự tự tin vốn có. Mong rằng Khánh Đan sẽ tiếp tục đạt được thật nhiều thành tích “đỉnh của đỉnh” trong thời gian tới! Tiếp theo là Hoàng Ngọc Tuệ Linh, cô á khoa dịu dàng mà thông minh, luôn hòa đồng và hết lòng với mọi người. Chúc Linh mãi giữ được nét đáng yêu, tinh tế và phong thái tự tin của mình. Hy vọng bạn sẽ luôn thành công trên con đường mình chọn, ngày càng xinh đẹp và hạnh phúc hơn nữa. Đến lượt Đỗ Lê Diệu Châu, cô bạn năng động, dễ thương và luôn mang tiếng cười đến cho cả lớp. Chúc Châu luôn vui vẻ, học giỏi và gặp nhiều may mắn trong cuộc sống. Cảm ơn bạn vì lúc nào cũng khiến không khí lớp trở nên ấm áp và thoải mái hơn! Cuối cùng là Nguyễn Ngọc Bảo Linh, cô gái nhẹ nhàng, hiền lành nhưng rất đáng mến. Chúc Bảo Linh luôn tự tin, tỏa sáng và đạt được mọi mục tiêu mà mình mong muốn. Hy vọng bạn sẽ luôn giữ được nét trong sáng và đáng yêu mà cả lớp đều quý mến. Chúc cả bốn bạn có một ngày 20/10 thật vui vẻ, ngập tràn hoa, quà và tiếng cười, để lớp mình thêm rực rỡ và đáng nhớ hơn bao giờ hết!"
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
