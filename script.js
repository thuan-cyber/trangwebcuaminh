function chaoBan() {
    let tag = document.getElementById("ketQua");
    tag.innerText = "Chào bạn! Chúc bạn một ngày vui vẻ ❤️";
    tag.className = "rainbow";  
}

function doiMauNen() {
    document.body.style.backgroundColor = "lightblue";
}
function capNhatDongHo() {
    let ngayGio = new Date();
    let gio = ngayGio.getHours().toString().padStart(2, '0');
    let phut = ngayGio.getMinutes().toString().padStart(2, '0');
    let giay = ngayGio.getSeconds().toString().padStart(2, '0');

    document.getElementById("dongHo").innerText = 
        gio + ":" + phut + ":" + giay;
}

// Cập nhật mỗi giây
setInterval(capNhatDongHo, 1000);

// Gọi ngay khi mở trang
capNhatDongHo();
