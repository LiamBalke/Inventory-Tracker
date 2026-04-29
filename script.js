// Load from localStorage OR use default sample data
let inventory = JSON.parse(localStorage.getItem("inventory")) || [
    { name: "Pizza Dough", quantity: 10 },
    { name: "Cheese", quantity: 3 },
    { name: "Tomato Sauce", quantity: 8 }
];

const LOW_STOCK_THRESHOLD = 5;

// Save to localStorage
function saveInventory() {
    localStorage.setItem("inventory", JSON.stringify(inventory));
}

// Render Inventory
function renderInventory() {
    const table = document.getElementById("inventoryTable");
    table.innerHTML = "";

    inventory.forEach((item, index) => {
        const row = document.createElement("tr");

        if (item.quantity < LOW_STOCK_THRESHOLD) {
            row.classList.add("low-stock");
        }

        row.innerHTML = `
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>
                <button onclick="updateStock(${index}, 1)">+</button>
                <button onclick="updateStock(${index}, -1)">-</button>
            </td>
        `;

        table.appendChild(row);
    });

    updateDashboard();
    saveInventory(); // keep data synced
}

// Add Product
function addProduct() {
    const name = document.getElementById("name").value;
    const quantity = parseInt(document.getElementById("quantity").value);

    if (!name || isNaN(quantity)) {
        alert("Enter valid product details");
        return;
    }

    inventory.push({ name, quantity });

    document.getElementById("name").value = "";
    document.getElementById("quantity").value = "";

    saveInventory();
    renderInventory();
}

// Update Stock
function updateStock(index, change) {
    inventory[index].quantity += change;

    if (inventory[index].quantity < 0) {
        inventory[index].quantity = 0;
    }

    saveInventory();
    renderInventory();
}

// Dashboard Summary
function updateDashboard() {
    const totalProducts = inventory.length;
    const totalQuantity = inventory.reduce((sum, item) => sum + item.quantity, 0);
    const lowStock = inventory.filter(item => item.quantity < LOW_STOCK_THRESHOLD).length;

    document.getElementById("totalProducts").textContent = totalProducts;
    document.getElementById("totalQuantity").textContent = totalQuantity;
    document.getElementById("lowStock").textContent = lowStock;
}

// Initialize
renderInventory();