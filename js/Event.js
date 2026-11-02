let bai1 = document.getElementById("bai1");
let bai2 = document.getElementById("bai2");
let bai3 = document.getElementById("bai3");
let bai4 = document.getElementById("bai4");

let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");
let btn4 = document.getElementById("btn4");

let resultDiv = document.getElementById("result");

// Chuyển Tab
btn1.addEventListener("click", function () {
    bai2.classList.add('d-none');
    bai3.classList.add('d-none');
    bai4.classList.add('d-none');
    bai1.classList.remove('d-none');

    btn2.innerHTML = "📒 Bài 2";
    btn3.innerHTML = "📒 Bài 3";
    btn4.innerHTML = "📒 Bài 4";
    btn1.innerHTML = "📖 Bài 1";
    resultDiv.innerHTML = "👉 ";
});

btn2.addEventListener("click", function () {
    bai1.classList.add('d-none');
    bai2.classList.remove('d-none');
    bai3.classList.add('d-none');
    bai4.classList.add('d-none');

    btn1.innerHTML = "📒 Bài 1";
    btn3.innerHTML = "📒 Bài 3";
    btn4.innerHTML = "📒 Bài 4";
    btn2.innerHTML = "📖 Bài 2";
    resultDiv.innerHTML = "👉 ";
});

btn3.addEventListener("click", function () {
    bai1.classList.add('d-none');
    bai2.classList.add('d-none');
    bai3.classList.remove('d-none');
    bai4.classList.add('d-none');

    btn1.innerHTML = "📒 Bài 1";
    btn3.innerHTML = "📖 Bài 3";
    btn4.innerHTML = "📒 Bài 4";
    btn2.innerHTML = "📒 Bài 2";
    resultDiv.innerHTML = "👉 ";
});

btn4.addEventListener("click", function () {
    bai1.classList.add('d-none');
    bai2.classList.add('d-none');
    bai3.classList.add('d-none');
    bai4.classList.remove('d-none');

    btn1.innerHTML = "📒 Bài 1";
    btn3.innerHTML = "📒 Bài 3";
    btn4.innerHTML = "📖 Bài 4";
    btn2.innerHTML = "📒 Bài 2";
    resultDiv.innerHTML = "👉 ";
});

// ==========================================
// Bài 1: Quản lý tuyển sinh
// ==========================================
function checkScore(score) {
    return score > 0;
}

document.getElementById("resultbtn1").addEventListener("click", function (e) {
    e.preventDefault();

    let benchmark = Number(document.getElementById("point_chuan").value);
    let areaScore = Number(document.getElementById("selLocation").value);
    let userScore = Number(document.getElementById("selUser").value);
    let score1 = Number(document.getElementById("inputScore2").value);
    let score2 = Number(document.getElementById("inputScore3").value);
    let score3 = Number(document.getElementById("inputScore4").value);

    // Kiểm tra môn thi có điểm liệt (<= 0)
    if (!checkScore(score1) || !checkScore(score2) || !checkScore(score3)) {
        resultDiv.innerHTML = "👉 Bạn đã rớt. Do có môn nhỏ hơn hoặc bằng 0";
        return;
    }

    let totalScore = score1 + score2 + score3 + (areaScore + userScore);

    if (totalScore >= benchmark) {
        resultDiv.innerHTML = "👉 Bạn đã đậu. Tổng điểm: " + totalScore;
    } else {
        resultDiv.innerHTML = "👉 Bạn đã rớt. Tổng điểm: " + totalScore;
    }
});

// ==========================================
// Bài 2: Tính tiền điện
// ==========================================
const KW_1 = 500;
const KW_2 = 650;
const KW_3 = 850;
const KW_4 = 1100;
const KW_5 = 1300;

document.getElementById("resultbtn2").addEventListener("click", function (e) {
    e.preventDefault();

    let fullName = document.getElementById("inputName").value.trim();
    let kw = Number(document.getElementById("inputKW").value);

    if (kw <= 0 || isNaN(kw)) {
        alert("Số kw không hợp lệ! Vui lòng nhập lại");
        return;
    }

    let totalMoney = 0;
    if (kw <= 50) {
        totalMoney = kw * KW_1;
    } else if (kw <= 100) {
        totalMoney = 50 * KW_1 + (kw - 50) * KW_2;
    } else if (kw <= 200) {
        totalMoney = 50 * KW_1 + 50 * KW_2 + (kw - 100) * KW_3;
    } else if (kw <= 350) {
        totalMoney = 50 * KW_1 + 50 * KW_2 + 100 * KW_3 + (kw - 200) * KW_4;
    } else {
        totalMoney = 50 * KW_1 + 50 * KW_2 + 100 * KW_3 + 150 * KW_4 + (kw - 350) * KW_5;
    }

    let formattedMoney = new Intl.NumberFormat("vn-VN").format(totalMoney);
    resultDiv.innerHTML = "👉 Họ tên: " + fullName + "; Tiền điện: " + formattedMoney;
});

// ==========================================
// Bài 3: Tính thuế thu nhập cá nhân
// ==========================================
document.getElementById("resultbtn3").addEventListener("click", function (e) {
    e.preventDefault();

    let fullName = document.getElementById("inputName2").value.trim();
    let salary = Number(document.getElementById("inputSalary").value);
    let dependents = Number(document.getElementById("inputUser").value);

    let taxableIncome = salary - 4e6 - dependents * 1.6e6;

    if (taxableIncome <= 0 || isNaN(taxableIncome)) {
        alert("Số tiền thu nhập không hợp lệ");
        return;
    }

    let taxRate = 0;
    if (taxableIncome <= 60e6) {
        taxRate = 0.05;
    } else if (taxableIncome <= 120e6) {
        taxRate = 0.10;
    } else if (taxableIncome <= 210e6) {
        taxRate = 0.15;
    } else if (taxableIncome <= 384e6) {
        taxRate = 0.20;
    } else if (taxableIncome <= 624e6) {
        taxRate = 0.25;
    } else if (taxableIncome <= 960e6) {
        taxRate = 0.30;
    } else {
        taxRate = 0.35;
    }

    let totalTax = taxableIncome * taxRate;
    let formattedTax = new Intl.NumberFormat("vn-VN").format(totalTax);
    resultDiv.innerHTML = "👉 Họ tên: " + fullName + "; Tiền thuế thu nhập cá nhân: " + formattedTax + " VND";
});

// ==========================================
// Bài 4: Tính tiền cáp
// ==========================================
function disableInput() {
    let customerType = document.getElementById("selCustomer").value;
    let connectWrapper = document.getElementById("connectWrapper");
    if (customerType === "company") {
        connectWrapper.style.display = "block";
    } else {
        connectWrapper.style.display = "none";
    }
}

function calcTotalCable(billFee, basicServiceFee, premiumChannelFee, channels, connections, extraConnectionFee) {
    let total = billFee + basicServiceFee + premiumChannelFee * channels;
    if (connections > 10) {
        total += (connections - 10) * extraConnectionFee;
    }
    return total;
}

document.getElementById("resultbtn4").addEventListener("click", function (e) {
    e.preventDefault();

    let customerType = document.getElementById("selCustomer").value;
    let customerId = document.getElementById("inputID").value.trim();
    let channels = Number(document.getElementById("inputChanel").value);
    let connections = Number(document.getElementById("inputConnect").value);

    let total = 0;

    if (customerType === "company") {
        total = calcTotalCable(15, 75, 50, channels, connections, 5);
    } else if (customerType === "user") {
        total = calcTotalCable(4.5, 20.5, 7.5, channels, 0, 0);
    } else {
        alert("Hãy chọn loại khách hàng");
        return;
    }

    let formattedTotal = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(total);

    resultDiv.innerHTML = "👉 Mã khách hàng: " + customerId + "; Tiền cáp: " + formattedTotal;
});
