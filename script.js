
/* ==========================================
   RESTRO OS - RESTAURANT MANAGEMENT SYSTEM
   DATA STRUCTURE: QUEUE (FIFO)
========================================== */


// 1. QUEUE DATA

let orderQueue = [];
let completedOrders = [];
let orderNumber = 101;


// 2. FOOD MENU WITH IMAGES

const foodMenu = [

    {
        name: "Pizza",
        description: "Freshly baked cheesy pizza",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },

    {
        name: "Burger",
        description: "Classic grilled burger",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },

    {
        name: "Pasta",
        description: "Italian-style creamy pasta",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
    },

    {
        name: "Sandwich",
        description: "Fresh and crispy sandwich",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600"
    },

    {
        name: "Coffee",
        description: "Freshly brewed coffee",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600"
    },

    {
        name: "French Fries",
        description: "Golden crispy french fries",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
    }

];


// 3. GET HTML ELEMENTS

const customerName = document.getElementById("customerName");

const menuGrid = document.getElementById("menuGrid");

const queueDisplay = document.getElementById("queueDisplay");

const historyDisplay = document.getElementById("historyDisplay");

const queueCount = document.getElementById("queueCount");

const processOrderBtn = document.getElementById("processOrder");

const clearQueueBtn = document.getElementById("clearQueue");


// 4. DISPLAY FOOD MENU

function displayMenu() {

    menuGrid.innerHTML = "";

    foodMenu.forEach(function(food, index) {

        const card = document.createElement("div");

        card.className = "food-card";

        const image = document.createElement("img");

        image.className = "food-image";

        image.src = food.image;

        image.alt = food.name;

        image.loading = "lazy";

        image.onerror = function() {
            this.alt = food.name + " image unavailable";
        };

        const details = document.createElement("div");

        details.className = "food-details";

        const heading = document.createElement("h3");

        heading.textContent = food.name;

        const description = document.createElement("p");

        description.textContent = food.description;

        const button = document.createElement("button");

        button.textContent = "+ ADD TO ORDER";

        button.addEventListener("click", function() {

            addOrder(index);

        });

        details.appendChild(heading);

        details.appendChild(description);

        details.appendChild(button);

        card.appendChild(image);

        card.appendChild(details);

        menuGrid.appendChild(card);

    });

}


// 5. ADD ORDER (ENQUEUE)

function addOrder(foodIndex) {

    const name = customerName.value.trim();

    if (name === "") {

        alert("Please enter the customer name first!");

        customerName.focus();

        return;
    }

    const selectedFood = foodMenu[foodIndex];

    const newOrder = {

        id: orderNumber++,

        name: name,

        food: selectedFood.name

    };

    // Add order to the REAR of the queue.
    orderQueue.push(newOrder);

    displayQueue();

    customerName.value = "";

    customerName.focus();

}


// 6. PROCESS ORDER (DEQUEUE)

function dequeue() {

    if (orderQueue.length === 0) {

        alert("No waiting orders available!");

        return;
    }

    // Remove the first order from FRONT.
    const processedOrder = orderQueue.shift();

    // Store it in completed orders.
    completedOrders.push(processedOrder);

    displayQueue();

    displayHistory();

}


// 7. DISPLAY WAITING ORDERS

function displayQueue() {

    queueDisplay.innerHTML = "";

    queueCount.textContent = orderQueue.length;

    updateStatistics();

    if (orderQueue.length === 0) {

        queueDisplay.innerHTML =
            '<p class="empty-message">No waiting orders. Add a dish to get started.</p>';

        return;
    }

    orderQueue.forEach(function(order, index) {

        const card = document.createElement("div");

        card.className = "order-card";

        if (index === 0) {

            card.classList.add("front-card");

        }

        const details = document.createElement("div");

        const heading = document.createElement("strong");

        heading.textContent =
            "Order #" + order.id + " — " + order.food;

        const customer = document.createElement("p");

        customer.textContent =
            "Customer: " + order.name;

        details.appendChild(heading);

        details.appendChild(customer);

        const position = document.createElement("span");

        position.className = "order-position";

        position.textContent =
            index === 0
                ? "FRONT / NEXT"
                : "POSITION " + (index + 1);

        card.appendChild(details);

        card.appendChild(position);

        queueDisplay.appendChild(card);

    });

}


// 8. DISPLAY COMPLETED ORDERS

function displayHistory() {

    historyDisplay.innerHTML = "";

    updateStatistics();

    if (completedOrders.length === 0) {

        historyDisplay.innerHTML =
            '<p class="empty-message">No completed orders yet.</p>';

        return;
    }

    completedOrders.forEach(function(order) {

        const card = document.createElement("div");

        card.className = "order-card";

        const details = document.createElement("div");

        const heading = document.createElement("strong");

        heading.textContent =
            "✓ Order #" + order.id + " — " + order.food;

        const customer = document.createElement("p");

        customer.textContent =
            "Customer: " + order.name;

        details.appendChild(heading);

        details.appendChild(customer);

        const status = document.createElement("span");

        status.className = "order-position";

        status.textContent = "COMPLETED";

        card.appendChild(details);

        card.appendChild(status);

        historyDisplay.appendChild(card);

    });

}


// 9. UPDATE DASHBOARD STATISTICS

function updateStatistics() {

    document.getElementById("totalOrders").textContent =
        orderNumber - 101;

    document.getElementById("waitingOrders").textContent =
        orderQueue.length;

    document.getElementById("completedCount").textContent =
        completedOrders.length;

    document.getElementById("frontOrder").textContent =
        orderQueue.length > 0
            ? "Order #" + orderQueue[0].id
            : "Empty";

    document.getElementById("rearOrder").textContent =
        orderQueue.length > 0
            ? "Order #" + orderQueue[orderQueue.length - 1].id
            : "Empty";

}


// 10. PROCESS NEXT ORDER BUTTON

processOrderBtn.addEventListener("click", function() {

    dequeue();

});


// 11. CLEAR WAITING QUEUE BUTTON

clearQueueBtn.addEventListener("click", function() {

    if (orderQueue.length === 0) {

        alert("The queue is already empty!");

        return;
    }

    const confirmClear = confirm(
        "Do you want to remove all waiting orders?"
    );

    if (confirmClear) {

        orderQueue = [];

        displayQueue();

    }

});


// 12. INITIALIZE APPLICATION

displayMenu();

displayQueue();

displayHistory();
