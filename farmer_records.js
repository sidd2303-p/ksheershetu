let records = JSON.parse(localStorage.getItem("milkRecords")) || [];

const tbody = document.querySelector("#recordsTable tbody");
const totalMilkEl = document.getElementById("totalMilk");
const totalAmountEl = document.getElementById("totalAmount");

function loadRecords(data) {
    tbody.innerHTML = "";
    let totalMilk = 0;
    let totalAmount = 0;

    if (data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9">कोई रिकॉर्ड उपलब्ध नहीं है</td></tr>`;
    }

    data.forEach((r, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${r.name}</td>
            <td>${r.mobile}</td>
            <td>${r.village}</td>
            <td>${r.date}</td>
            <td>${r.shift}</td>
            <td>${r.milk}</td>
            <td>${r.fat}</td>
            <td>₹${r.total}</td>
            <td>
                <button class="delete-btn" onclick="deleteRecord(${index})">
                    हटाएँ
                </button>
            </td>
        `;
        tbody.appendChild(row);

        totalMilk += parseFloat(r.milk);
        totalAmount += parseFloat(r.total);
    });
  // Force hide loader after fixed time
setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) {
        loader.style.opacity = "0";
        setTimeout(() => loader.style.display = "none", 400);
    }
}, 1200); // ⏱️ 1.2 seconds



    totalMilkEl.innerText = totalMilk.toFixed(2);
    totalAmountEl.innerText = totalAmount.toFixed(2);
}

function applyFilter() {
    const shift = document.getElementById("shiftFilter").value;
    const date = document.getElementById("dateFilter").value;

    let filtered = records;

    if (shift !== "all") {
        filtered = filtered.filter(r => r.shift === shift);
    }

    if (date) {
        filtered = filtered.filter(r => r.date === date);
    }

    loadRecords(filtered);
}

function resetFilter() {
    document.getElementById("shiftFilter").value = "all";
    document.getElementById("dateFilter").value = "";
    loadRecords(records);
}

function deleteRecord(index) {
    if (confirm("क्या आप इस रिकॉर्ड को हटाना चाहते हैं?")) {
        records.splice(index, 1);
        localStorage.setItem("milkRecords", JSON.stringify(records));
        applyFilter();
    }
}

// Initial load
loadRecords(records);
