const API = "http://localhost:3000/payments";
const tbody = document.getElementById("payments");
const form = document.getElementById("paymentForm");
let editId = null;

async function loadPayments() {
    const res = await fetch(API);
    const data = await res.json();

    tbody.innerHTML = "";

    data.forEach(p => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${p.amount}</td>
            <td>${p.method}</td>
            <td>${p.status || "-"}</td>
            <td>${p.paymentDate || "-"}</td>
            <td>
                <button class="edit" data-id="${p.id}">Edit</button>
                <button class="delete" data-id="${p.id}">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    document.querySelectorAll(".edit").forEach(btn => {
        btn.addEventListener("click", () => editPayment(btn.dataset.id));
    });

    document.querySelectorAll(".delete").forEach(btn => {
        btn.addEventListener("click", () => deletePayment(btn.dataset.id));
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payment = {
        amount: Number(document.getElementById("amount").value),
        method: document.getElementById("method").value,
        status: document.getElementById("status").value,
        paymentDate: new Date().toISOString().slice(0, 10)
    };

    if (editId) {
        await fetch(`${API}/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payment)
        });
        editId = null;
    } else {
        await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payment)
        });
    }

    form.reset();
    loadPayments();
});

async function editPayment(id) {
    const res = await fetch(`${API}/${id}`);
    const p = await res.json();
    document.getElementById("amount").value = p.amount;
    document.getElementById("method").value = p.method;
    document.getElementById("status").value = p.status;
    editId = id;
}

async function deletePayment(id) {
    if (confirm("Are you sure you want to delete this payment?")) {
        await fetch(`${API}/${id}`, { method: "DELETE" });
        loadPayments();
    }
}

loadPayments();
