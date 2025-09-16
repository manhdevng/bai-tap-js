//bai 1
let a = 5;
let b = 10;

let sum = a + b;
let difference = a - b;
let product = a * b;
let quotient = a / b;

alert("Tổng: " + sum);
alert("Hiệu: " + difference);
alert("Tích: " + product);
alert("Thương: " + quotient);

//bai 2
let input = prompt("Mời bạn nhập một số:");
// chuyển ký tự -> số
let number = parseFloat(input);

if (isNaN(number)) {
    alert("Không hợp lệ");
} else if (number >= 0) {
    alert("Số dương");
} else { 
    alert("Số âm");
}