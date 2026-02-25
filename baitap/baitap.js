let names = ["iPhone 15", "Samsung S23", "Oppo Reno", "Xiaomi 13", "Nokia C20"];
let prices = [1200, 900, 450, 600, 80];
let stocks = [10, 5, 0, 8, 15];

let choice;

do {
    choice = +prompt(`
1. Lọc sản phẩm > 500
2. Kiểm tra dữ liệu
3. Tính tổng giá trị kho
4. Giảm giá 10%
5. Tìm sản phẩm
6. Báo cáo tồn kho
7. Thoát
Chọn:
`);

    switch (choice) {

        case 1: {
            let list = names.filter((item, i) => prices[i] > 500);
            alert("Sản phẩm > 500:" + list.join("|"));
            break;
        }

        case 2: {
            let hasZero = stocks.some(s => s === 0);
            let allAbove100 = prices.every(p => p > 100);

            alert(
                "Có sản phẩm hết hàng: " + hasZero +
                "\nTất cả giá > 100: " + allAbove100
            );
            break;
        }

        case 3: {
            let total = prices.reduce((sum, p, i) => {
                return sum + p * stocks[i];
            }, 0);

            alert("Tổng giá trị kho: " + total);
            break;
        }

        case 4: {
            prices = prices.map(p => p * 0.9);
            alert("Đã giảm 10%");
            break;
        }

        case 5: {
            let key = prompt("Nhập từ khóa:").toLowerCase();
            let result = [];

            names.forEach((item, i) => {
                if (item.toLowerCase().includes(key)) {
                    result.push(item + " - " + prices[i] + " - " + stocks[i]);
                }
            });

            if (result.length === 0) {
                alert("Không tìm thấy");
            } else {
                alert("Kết quả:" + result.join("|"));
            }

            break;
        }

        case 6: {
            let status = stocks.map(s => s > 0 ? "Còn hàng" : "Hết hàng");

            let text = "";
            names.forEach((item, i) => {
                text += item + " - " + status[i] + "|";
            });

            alert(text);
            break;
        }

        case 7:
            alert("Thoát");
            break;

        default:
            alert("Sai lựa chọn");
    }

} while (choice !== 7);