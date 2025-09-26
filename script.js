const container = document.querySelector(".cart-container")
const cartCount = document.querySelector(".count");
const cartLog = document.querySelector(".added-cart");
const itemName = document.querySelector(".item-name");
const illustrationImage = document.querySelector(".illustration");
const itemQuantity = document.querySelector(".item-quantity");
const cartItemContainer = document.querySelector(".cart-details");
const addedCart = document.querySelector(".cart-items");

let date = new Date().getFullYear();
document.querySelector(".date").textContent = date;
let cartItems = [];

async function fetchData() {
    try {
        const result= await fetch("data.json");
        const data = await result.json();
        data.forEach(item=>{
            cartCardContent(item)
        })
        
    } catch (error) {
        console.log(error)
    }
    
}
fetchData()


function cartCardContent(data){
    // data.forEach(item => {
          let price = data.price;
        const product = document.createElement("div");
        product.className = "product-card";

        product.innerHTML = `
            <div class="item">
                <img class="product" src="${data.image.desktop}" alt="">
                
                <button class="item-btn"><img src="${data.image.icon}" alt=""> Add to Cart </button>
            </div>
            <div class="product-data">
                <p class="product-category"> ${data.category}</p>
                <h3> ${data.name} </h3>
                <p class="product-price">$${price.toFixed(2)}</p>
            </div>
            `
        
            container.appendChild(product)
    // });
        const addBtn = product.querySelector(".item-btn")
        addBtn.addEventListener("click", function(e){
            


            
           
            if (e.target && e.target.className === "item-btn"){

                let products = {};
                illustrationImage.style.display = "none";
                document.querySelector(".modal-content").style.display = "none"
                document.querySelector(".cart-items").style.display = "block";
                document.querySelector(".carbon-container").style.display = "block";

                let prdIndex = cartItems.findIndex((element) => element.name === data.name);
                // console.log(prdIndex)

                if (prdIndex != -1){
                    let item = cartItems[prdIndex];
                    item.quantity = item.quantity + 1;
                }else{

                    products.name = data.name;
                    products.price = data.price;
                    products.quantity = 1;
                    products.thumbnail = data.image.thumbnail;
                    cartItems.push(products);
                
                }
                    this.innerHTML = `
                        <div class="increment">
                            <button class="decrement-btn"> 
                                <img src="assets/images/icon-decrement-quantity.svg" alt="icon-decrement"> 
                            </button>
                            <p class="qty-display">1</p>
                            <button class="increment-btn"> 
                                <img src="assets/images/icon-increment-quantity.svg" alt="icon-increment"> 
                            </button>
                        </div>
                    `;
                    this.style.backgroundColor = "red";
                displayCart(cartItems);

                const decBtn = this.querySelector(".decrement-btn");
                const incBtn = this.querySelector(".increment-btn");
                const qtyDisplay = this.querySelector(".qty-display");

                decBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    let item = cartItems.find((i) => i.name === data.name);
                    if (item) {
                        item.quantity -= 1;
                        if (item.quantity <= 0) {
                            // Remove item from cart
                            cartItems = cartItems.filter((i) => i.name !== data.name);
                            this.innerHTML = `<img src="${data.image.icon}" alt=""> Add to Cart`;
                           
                        } else {
                            qtyDisplay.textContent = item.quantity;
                        }
                        displayCart(cartItems);
                    }
                });

                incBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    let item = cartItems.find((i) => i.name === data.name);
                    if (item) {
                        item.quantity += 1;
                        qtyDisplay.textContent = item.quantity;
                        displayCart(cartItems);
                    }
                });
            }
                addedCart.addEventListener("click", function(e){
                    e.preventDefault();
                    if(e.target.classList.contains ("icon-remove")){
                        const itemName = e.target.getAttribute("data-name");
                        cartItems = cartItems.filter((item) => item.name !== itemName);
                        displayCart(cartItems);

                    }
                });
        });


}

cartCount.innerHTML = cartItems.length;

function displayCart(cartItems){
    let total = 0;
    addedCart.innerHTML = "";
    const totalPrice = document.querySelector(".total-price");
    
    cartItems.forEach(item =>{
        const items = document.createElement("div");
        items.className = "added-item";

        items.innerHTML = `
            <h4 class="item-name">${item.name}</h4>
            <button class="icon-remove" data-name="${item.name}">&times</button>
            <p class="item-price"><span class="qty">${item.quantity}x </span>@${item.price.toFixed(2)} ${item.price.toFixed(2)}</p>                           
        `
        cartCount.textContent = cartItems.length;
        total += (item.price * item.quantity);
        totalPrice.textContent = total.toFixed(2);
        
        addedCart.appendChild(items);
    });
    cartCount.textContent = cartItems.length;
    totalPrice.textContent = total.toFixed(2);


}



        // Modal Page Handler
        const openModal = document.querySelector(".confirm-order");
        const myModal = document.querySelector("#myModal")
        const summary = document.querySelector(".order-items")
        const modalBtn = document.querySelector(".modal-btn");

        openModal.addEventListener("click", function(e){
            myModal.showModal();
            summary.style.display = "block"
            if (cartItems.length === 0){
                
                alert("Your cart is empty");
                myModal.close();
                cartCardContent(data);
                return;
            }else{
            document.querySelector(".modal-content").style.display = "block"
            summary.innerHTML = "";
            const cofirmOrderTotal = document.querySelector(".confirm-total");
            // console.log(cartItems);
            total = 0
            cartItems.forEach(item =>{
                const orderContainer = document.createElement("div");
                orderContainer.className = "confirm-order-container"
                orderContainer.innerHTML = `
                    <div> 
                        <img class = "thumpnail"  src="${item.thumbnail}" alt="thumpnail image">
                        
                    </div>
                    <div>
                        <h2 class = "confirm-name">${item.name}</h2>
                        <p class = "confirm-qty">${item.quantity}x  <span class="qty"> @${item.price.toFixed(2)} </span> </p>
                    
                    </div>
                    <div>
                        <p class = "confirm-totals">${(item.quantity * item.price).toFixed(2)} </p>
                        
                    </div>
                `
                total += (item.quantity * item.price);
                cofirmOrderTotal.textContent = `$${total.toFixed(2)}`; 
                summary.appendChild(orderContainer)
            });                
            }


            
            modalBtn.addEventListener("click", function(e){
                // e.stopPropagation();
                cartItems = [];
                displayCart(cartItems);
                myModal.close();
            });

    });
