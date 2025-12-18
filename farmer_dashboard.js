const mobile = localStorage.getItem("loggedFarmer");
const records = JSON.parse(localStorage.getItem("milkRecords")) || [];

if (!mobile) {
    alert("कृपया पहले लॉगिन करें");
    window.location.href = "farmer_login.html";
}

const farmerRecords = records.filter(r => r.mobile === mobile);

document.getElementById("welcomeMsg").innerText =
    `स्वागत है ${farmerRecords[0]?.name || ""} जी 🙏`;
document.getElementById("profileMobile").innerText = mobile;

const tbody = document.querySelector("#recordsTable tbody");
const totalMilkEl = document.getElementById("totalMilk");
const totalAmountEl = document.getElementById("totalAmount");

let chart;

function loadTable(data) {
    tbody.innerHTML = "";
    let totalMilk = 0;
    let totalAmount = 0;

    data.forEach(r => {
        tbody.innerHTML += `
            <tr>
                <td>${r.date}</td>
                <td>${r.shift}</td>
                <td>${r.milk}</td>
                <td>${r.fat}</td>
                <td>₹${r.total}</td>
            </tr>
        `;
        totalMilk += parseFloat(r.milk);
        totalAmount += parseFloat(r.total);
    });

    totalMilkEl.innerText = totalMilk.toFixed(2);
    totalAmountEl.innerText = totalAmount.toFixed(2);

    drawChart(data);
}

function applyFilter() {
    const date = document.getElementById("filterDate").value;
    const month = document.getElementById("filterMonth").value;

    let filtered = farmerRecords;

    if (date) filtered = filtered.filter(r => r.date === date);
    if (month) filtered = filtered.filter(r => r.date.startsWith(month));

    loadTable(filtered);
}

function resetFilter() {
    document.getElementById("filterDate").value = "";
    document.getElementById("filterMonth").value = "";
    loadTable(farmerRecords);
}

function drawChart(data) {
    const labels = data.map(r => r.date);
    const values = data.map(r => r.total);

    if (chart) chart.destroy();

    chart = new Chart(document.getElementById("incomeChart"), {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: 'आय (₹)',
                data: values,
                backgroundColor: '#66bb6a'
            }]
        }
    });
   
// Force hide loader after fixed time
setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) {
        loader.style.opacity = "0";
        setTimeout(() => loader.style.display = "none", 400);
    }
}, 1200); // ⏱️ 1.2 seconds


}

/* BANK REPORT PRINT */
function printBankReport() {
    document.getElementById("bName").innerText = farmerRecords[0]?.name || "";
    document.getElementById("bMobile").innerText = mobile;
    document.getElementById("bMilk").innerText = totalMilkEl.innerText;
    document.getElementById("bAmount").innerText = totalAmountEl.innerText;
    window.print();
}

function logout() {
    localStorage.removeItem("loggedFarmer");
    window.location.href = "farmer_login.html";
}

loadTable(farmerRecords);
