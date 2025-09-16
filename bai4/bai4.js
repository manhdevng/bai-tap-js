function tinhDiem(diemKyTu) {
            let diem = diemKyTu.toUpperCase();
                switch (diem) {
                    case "A":
                        console.log("Xuất sắc");
                        break;
                    case "B":
                    case "C":
                        console.log("Khá");
                        break;
                    case "D":
                    case "E":
                    case "F":
                        console.log("Cần cố gắng hơn");
                        break;
                    default:
                        console.log("Không hợp lệ");
                }
}
        tinhDiem("A");
        tinhDiem("b");
        tinhDiem("Z");