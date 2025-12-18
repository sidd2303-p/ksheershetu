function farmerLogin() {
    const mobile = document.getElementById("mobile").value.trim();

    if (mobile === "") {
        alert("कृपया मोबाइल नंबर दर्ज करें");
        return;
    }

    let records = JSON.parse(localStorage.getItem("milkRecords")) || [];

    const farmerExists = records.some(r => r.mobile === mobile);

    if (farmerExists) {
        // save logged-in farmer
        localStorage.setItem("loggedFarmer", mobile);
        alert("लॉगिन सफल रहा");
        window.location.href = "farmer_dashboard.html";
    } else {
        alert("यह मोबाइल नंबर पंजीकृत नहीं है");
    }
}
// Force hide loader after fixed time
setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) {
        loader.style.opacity = "0";
        setTimeout(() => loader.style.display = "none", 400);
    }
}, 1200); // ⏱️ 1.2 seconds
