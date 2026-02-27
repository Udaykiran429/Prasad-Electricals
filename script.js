// Mobile Menu Toggle
const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Products Data
const products = [
{ name:"LED TV", price:"₹28,000", image:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1" },
{ name:"Refrigerator", price:"₹22,000", image:"https://images.unsplash.com/photo-1581578731548-c64695cc6952" },
{ name:"Washing Machine", price:"₹18,000", image:"https://images.unsplash.com/photo-1626806819282-2c1dc01a2f97" },
{ name:"Air Conditioner", price:"₹35,000", image:"https://images.unsplash.com/photo-1581093588401-22d6f3b7c7a3" },
{ name:"Laptop", price:"₹55,000", image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8" },
{ name:"Smartphone", price:"₹15,000", image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9" },
{ name:"Ceiling Fan", price:"₹2,500", image:"https://images.unsplash.com/photo-1586201375761-83865001e17b" },
{ name:"Mixer Grinder", price:"₹3,000", image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db" },
{ name:"Microwave Oven", price:"₹7,000", image:"https://images.unsplash.com/photo-1586201375799-6f9c7f4f7a12" },
{ name:"Water Purifier", price:"₹9,000", image:"https://images.unsplash.com/photo-1581579185169-5b92f0b8c1a1" },
{ name:"Inverter", price:"₹12,000", image:"https://images.unsplash.com/photo-1593642532973-d31b6557fa68" },
{ name:"Home Theatre", price:"₹14,000", image:"https://images.unsplash.com/photo-1585386959984-a4155224a1ad" },
{ name:"Electric Kettle", price:"₹1,200", image:"https://images.unsplash.com/photo-1585515656785-5d1d9c2c1f70" },
{ name:"Iron Box", price:"₹900", image:"https://images.unsplash.com/photo-1585386959984-a4155224a1ad" },
{ name:"Tablet", price:"₹20,000", image:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04" },
{ name:"Bluetooth Speaker", price:"₹2,000", image:"https://images.unsplash.com/photo-1585386959984-a4155224a1ad" },
{ name:"Router", price:"₹1,800", image:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1" },
{ name:"Camera", price:"₹40,000", image:"https://images.unsplash.com/photo-1519183071298-a2962eadc8e6" },
{ name:"Smart Watch", price:"₹3,500", image:"https://images.unsplash.com/photo-1519741497674-611481863552" },
{ name:"Rice Cooker", price:"₹2,800", image:"https://images.unsplash.com/photo-1581579185169-5b92f0b8c1a1" }
];

// Display Products
function displayProducts() {

    const featured = document.getElementById("featuredProducts");
    const all = document.getElementById("allProducts");

    products.slice(0,6).forEach(product => {
        featured.innerHTML += createCard(product);
    });

    products.forEach(product => {
        all.innerHTML += createCard(product);
    });
}

function createCard(product){
    return `
    <div class="card">
        <img src="${product.image}" alt="${product.name}">
        <div class="card-body">
            <h4>${product.name}</h4>
            <p class="price">${product.price}</p>
        </div>
    </div>
    `;
}

displayProducts();