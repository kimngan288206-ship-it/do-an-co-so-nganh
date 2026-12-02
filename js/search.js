
// Danh sách món ăn có sẵn
const defaultFoods = [
    { id: "pho", name: "Phở Hà Nội", region: "Miền Bắc", image: "images/pho-bo.jpg" },
    { id: "bun-cha", name: "Bún chả", region: "Miền Bắc", image: "images/bun-cha.jpg" },
    { id: "banh-da-cua", name: "Bánh đa cua", region: "Miền Bắc", image: "images/banh-da-cua.jpg" },

    { id: "bun-bo-hue", name: "Bún bò Huế", region: "Miền Trung", image: "images/bun-bo-hue.jpg" },
    { id: "mi-quang", name: "Mì Quảng", region: "Miền Trung", image: "images/mi-quang.jpg" },
    { id: "banh-beo", name: "Bánh bèo", region: "Miền Trung", image: "images/banh-beo.jpg" },

    { id: "com-tam", name: "Cơm tấm", region: "Miền Nam", image: "images/com-tam.jpg" },
    { id: "ca-loc-nuong", name: "Cá lóc nướng", region: "Miền Nam", image: "images/ca-loc-nuong.jpg" },
    { id: "banh-xeo", name: "Bánh xèo", region: "Miền Nam", image: "images/banh-xeo.jpg" }
];

// Lấy danh sách món ăn đã thêm từ trang quản lý
function getAllFoods() {
    let savedFoods = [];

    try {
        savedFoods = JSON.parse(localStorage.getItem("foodList")) || [];
    } catch (error) {
        savedFoods = [];
    }

    return [
        ...defaultFoods,
        ...savedFoods.map(food => ({
            ...food,
            id: food.id || food.name
        }))
    ];
}

// Tìm kiếm món ăn
function searchFood() {
    const keyword = document
        .getElementById("search-input")
        .value.trim().toLowerCase();

    const selectedRegion = document
        .getElementById("region-filter")
        .value;

    const results = getAllFoods().filter(food => {
        const matchName = food.name.toLowerCase().includes(keyword);
        const matchRegion = selectedRegion === "" ||
                            food.region === selectedRegion;

        return matchName && matchRegion;
    });

    displaySearchResults(results);
}

// Hiển thị kết quả
function displaySearchResults(foods) {
    const resultBox = document.getElementById("search-results");

    resultBox.innerHTML = "";

    if (foods.length === 0) {
        resultBox.innerHTML = "<p>Không tìm thấy món ăn phù hợp.</p>";
        return;
    }

    foods.forEach(food => {
        const card = document.createElement("div");
        card.className = "search-card";

        const image = document.createElement("img");
        image.src = food.image || "";
        image.alt = food.name;

        const name = document.createElement("h3");
        name.textContent = food.name;

        const region = document.createElement("p");
        region.textContent = food.region;

        card.append(image, name, region);

        // Món có sẵn sẽ liên kết đến trang chi tiết
        if (defaultFoods.some(item => item.id === food.id)) {
            const link = document.createElement("a");
            link.href = "chi-tiet.html?mon=" + encodeURIComponent(food.id);
            link.textContent = "Xem chi tiết";
            card.appendChild(link);
        } else {
            const description = document.createElement("p");
            description.textContent = food.description || "";
            card.appendChild(description);
        }

        resultBox.appendChild(card);
    });
}

// Hiển thị toàn bộ món ăn khi mở trang
document.addEventListener("DOMContentLoaded", function () {
    const resultBox = document.getElementById("search-results");

    if (resultBox) {
        displaySearchResults(getAllFoods());
    }
});
