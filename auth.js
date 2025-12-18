function agentLogin() {
    const id = document.getElementById("agentId").value;
    const password = document.getElementById("agentPassword").value;

    if (id === "agent1" && password === "age123") {
        alert("Login Successful!");
        window.location.href = "farmer_form.html";
    } else {
        alert("Invalid Agent ID or Password");
    }
}
