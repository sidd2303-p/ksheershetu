// Elements
const nameInput = document.getElementById("name");
const mobileInput = document.getElementById("mobile");
const villageInput = document.getElementById("village");
const dateInput = document.getElementById("date");
const shiftInput = document.getElementById("shift");
const milkInput = document.getElementById("milk");
const fatInput = document.getElementById("fat");
const totalInput = document.getElementById("total");

// Set today's date
dateInput.value = new Date().toISOString().split("T")[0];

// Calculate price
milkInput.addEventListener("input", calculatePrice);
fatInput.addEventListener("input", calculatePrice);

function calculatePrice() {
    const milk = parseFloat(milkInput.value) || 0;
    const fat = parseFloat(fatInput.value) || 0;
    totalInput.value = (milk * fat * 5).toFixed(2);
}

// Save entry
function saveEntry() {
    if (!nameInput.value || !mobileInput.value || !milkInput.value) {
        alert("कृपया सभी जानकारी भरें");
        return;
    }

    const entry = {
        name: nameInput.value,
        mobile: mobileInput.value,
        village: villageInput.value,
        date: dateInput.value,
        shift: shiftInput.value,
        milk: milkInput.value,
        fat: fatInput.value,
        total: totalInput.value
    };

    let records = JSON.parse(localStorage.getItem("milkRecords")) || [];
    records.push(entry);
    localStorage.setItem("milkRecords", JSON.stringify(records));

    alert("रिकॉर्ड सफलतापूर्वक सेव हो गया");
}

// Print receipt
function printReceipt() {
    document.getElementById("rName").innerText = nameInput.value;
    document.getElementById("rMobile").innerText = mobileInput.value;
    document.getElementById("rVillage").innerText = villageInput.value;
    document.getElementById("rDate").innerText = dateInput.value;
    document.getElementById("rShift").innerText = shiftInput.value;
    document.getElementById("rMilk").innerText = milkInput.value;
    document.getElementById("rFat").innerText = fatInput.value;
    document.getElementById("rTotal").innerText = totalInput.value;

    window.print();
}
// Force hide loader after fixed time
setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) {
        loader.style.opacity = "0";
        setTimeout(() => loader.style.display = "none", 400);
    }
}, 1200); // ⏱️ 1.2 seconds
