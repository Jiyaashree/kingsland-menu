
// KINSGSLAND FOOD MENU

const foods = [
    {
        name: "Ramen",
        price: 149,
        description: "Japanese-style noodles served in hot broth",
        image: "https://images.pexels.com/photos/5531482/pexels-photo-5531482.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        name: "Sweet & Sour Pork",
        price: 179,
        description: "Crispy pork with sweet and sour sauce",
        image: "https://images.pexels.com/photos/5848495/pexels-photo-5848495.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        name: "Spring Rolls (Half)",
        price: 79,
        description: "Golden and crispy vegetable spring rolls",
        image: "https://images.pexels.com/photos/35407775/pexels-photo-35407775.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        name: "Spring Rolls (Full)",
        price: 155,
        description: "A full serving of crispy spring rolls",
        image: "https://images.pexels.com/photos/35407775/pexels-photo-35407775.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        name: "Personalised Hot Pot",
        price: 299,
        description: "Hot and spicy Chinese-style hot pot",
        image: "https://images.pexels.com/photos/10672908/pexels-photo-10672908.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        name: "Chicken Fried Rice",
        price: 129,
        description: "Fried rice with chicken and fresh vegetables",
        image: "https://images.pexels.com/photos/34668501/pexels-photo-34668501.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        name: "Cantonese Chicken Soup",
        price: 79,
        description: "Warm Chinese-style soup with herbs",
        image: "https://images.pexels.com/photos/8305574/pexels-photo-8305574.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        name: "Lettuce Wraps",
        price: 59,
        description: "Fresh lettuce wraps with savoury filling",
        image: "https://images.pexels.com/photos/36964140/pexels-photo-36964140.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        name: "Beijing Duck",
        price: 169,
        description: "Traditional roasted duck with pancakes",
        image: "https://images.pexels.com/photos/5848609/pexels-photo-5848609.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        name: "Dumplings",
        price: 89,
        description: "Traditional Chinese dumplings",
        image: "https://images.pexels.com/photos/7363964/pexels-photo-7363964.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
        name: "Dim Sums",
        price: 99,
        description: "Steamed Chinese snacks and dim sums",
        image: "https://images.pexels.com/photos/33679943/pexels-photo-33679943.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
];

let cart = [];

// DISPLAY FOOD ITEMS

function displayFoods() {
    const foodContainer = document.getElementById("food-container");

    foodContainer.innerHTML = "";

    foods.forEach((food, index) => {

        const card = document.createElement("div");
        card.className = "food-card";

        card.innerHTML = `
            <img src="${food.image}" alt="${food.name}"
                 onerror="this.onerror=null; this.style.display='none';">

            <h3>${food.name}</h3>

            <p>${food.description}</p>

            <div class="price">₹${food.price}</div>

            <button onclick="addToCart(${index})">
                Add to Cart
            </button>
        `;

        foodContainer.appendChild(card);
    });
}

// ADD TO CART

function addToCart(index) {
    cart.push(foods[index]);
    displayCart();
}

// REMOVE FROM CART

function removeFromCart(index) {
    cart.splice(index, 1);
    displayCart();
}

// DISPLAY CART

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty.</p>';
    }

    cart.forEach((item, index) => {

        total += item.price;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <span>${item.name} - ₹${item.price}</span>

            <button onclick="removeFromCart(${index})">
                Remove
            </button>
        `;

        cartItems.appendChild(cartItem);
    });

    totalElement.innerText = total;
}

// CLEAR CART

function clearCart() {
    cart = [];
    displayCart();
}

// START WEBSITE

displayFoods();
displayCart();

