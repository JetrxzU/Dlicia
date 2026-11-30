'use strict';

const IVA       = 0.18;                  
const TIENDA    = "Dlicia Pastelería";   
const abierta   = true;                    
let   contador  = null;                 
let   promo;                            

const subtotalDemo = 120;
const totalConIva  = subtotalDemo * (1 + IVA);
const esCompraGrande = totalConIva > 100 && abierta === true;

console.log(typeof IVA, typeof TIENDA, typeof abierta);
console.log(`Total con IVA: S/ ${totalConIva.toFixed(2)}`);
console.log("¿Compra significativa?", esCompraGrande);

function categoria(monto) {
    if (monto >= 100) return "Premium";
    else if (monto >= 50) return "Estándar";
    else return "Básico";
}
function categoriaSwitch(monto) {
    switch (true) {
        case monto >= 100: return "Premium";
        case monto >= 50:  return "Estándar";
        default:           return "Básico";
    }
}
function sumaFor(arr) {
    let s = 0;
    for (let i = 0; i < arr.length; i++) s += arr[i];
    return s;
}
function cuentaRegresiva(desde) {
    const out = []; let i = desde;
    while (i > 0) { out.push(i); i--; }
    return out;
}
function minimoUnIntento(valor) {
    let intentos = 0;
    do { intentos++; } while (valor <= 0 && intentos < 3);
    return intentos;
}

function calcularTotal(items, tasa = IVA) {
    let base = 0;
    for (const it of items) base += it.precio * it.cantidad;
    return base * (1 + tasa);
}
const sumarTodo = (...nums) => nums.reduce((a, b) => a + b, 0);
const factorial = n => (n <= 1 ? 1 : n * factorial(n - 1));
const fibonacci = n => (n < 2 ? n : fibonacci(n - 1) + fibonacci(n - 2));
function crearContador(desde = 0) {
    let v = desde;
    return () => ++v;
}
const aplicar = (fn, valor) => fn(valor);

console.log("Factorial(5):", factorial(5), "| Fib(8):", fibonacci(8));
const contadorCarrito = crearContador();
console.log("Ítems agregados hasta ahora:", contadorCarrito());

const productos = [
    { id: 1, nombre: "Alfajores de Maicena", precio: 40, img: "./img/Alfajores.jfif", categoria: "Postres" },
    { id: 2, nombre: "Empanada de Pollo",    precio: 10, img: "./img/eempanada1.jfif", categoria: "Bocaditos" },
    { id: 3, nombre: "Empanada de Carne",    precio: 20, img: "./img/empanada2.jfif", categoria: "Bocaditos" },
    { id: 4, nombre: "Empanada de Dulce",    precio: 30, img: "./img/empanada3.jfif", categoria: "Bocaditos" },
    { id: 5, nombre: "Torta Tres Leches",    precio: 40, img: "./img/tresleches.jfif", categoria: "Tortas" },
    { id: 6, nombre: "Torta de Chocolate",   precio: 40, img: "./img/tortachocolate.jfif", categoria: "Tortas" }
];

const nombres         = productos.map(p => p.nombre);
const economicos      = productos.filter(p => p.precio <= 20);
const empanada        = productos.find(p => p.id === 2);
const totalCatalogo   = productos.reduce((acc, p) => acc + p.precio, 0);
productos.forEach(p => console.log(`- ${p.nombre}: S/ ${p.precio}`));
console.log({ nombres, economicos, empanada, totalCatalogo });

class Carrito {
    #items = [];
    #descuento = 0;

    agregar(producto, cantidad = 1) {
        const existente = this.#items.find(i => i.id === producto.id);
        if (existente) existente.cantidad += cantidad;
        else this.#items.push({ ...producto, cantidad });
        return this;
    }
    quitar(id) {
        this.#items = this.#items.filter(i => i.id !== id);
        return this;
    }
    setDescuento(pct) { this.#descuento = Math.max(0, Math.min(100, pct)); }
    get items() { return [...this.#items]; } 
    get total() {
        const base = this.#items.reduce((s, i) => s + i.precio * i.cantidad, 0);
        return base * (1 - this.#descuento / 100);
    }
}

function ProductoBase(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
}
ProductoBase.prototype.resumen = function () {
    return `${this.nombre} - S/ ${this.precio.toFixed(2)}`;
};
console.log("Prototipo:", new ProductoBase("Alfajores", 40).resumen());

class Producto {
    constructor(nombre, precio, categoria = "General") {
        this.nombre = nombre; this.precio = precio; this.categoria = categoria;
    }
    resumen() { return `${this.nombre} (${this.categoria}) - S/ ${this.precio.toFixed(2)}`; }
}

const preciosPorCategoria = new Map([["Postres", 0], ["Tortas", 0], ["Bocaditos", 0]]);
productos.forEach(p => preciosPorCategoria.set(
    p.categoria, (preciosPorCategoria.get(p.categoria) || 0) + p.precio
));
console.log("Mapa:", [...preciosPorCategoria]);

class ProductoDigital extends Producto {
    resumen() { return `[Digital] ${this.nombre} - S/ ${this.precio.toFixed(2)}`; }
}
class ProductoFisico extends Producto {
    constructor(nombre, precio, categoria, envio) {
        super(nombre, precio, categoria);
        this.envio = envio;
    }
    resumen() {
        return `[Físico] ${this.nombre} - S/ ${this.precio.toFixed(2)} + envío S/ ${this.envio}`;
    }
}
[
    new ProductoFisico("Alfajores", 40, "Postres", 5),
    new ProductoDigital("Recetario PDF", 15, "Digital"),
    new Producto("Empanada", 10, "Bocaditos")
].forEach(p => console.log(p.resumen()));

const $ = sel => document.querySelector(sel);

window.addEventListener("load", () => console.log("Cargado:", TIENDA));

const banners = [
    "¡Envío gratis por compras > S/ 80!",
    "¡Nuevo: Torta de Chocolate!",
    "Pide por WhatsApp al 966 530 010"
];
let idxBanner = 0;
const bannerEl = document.createElement("div");
bannerEl.id = "banner-promo";
bannerEl.style.cssText = "background:#ff523b;color:#fff;text-align:center;padding:8px;font-size:.9rem;";
document.body.insertBefore(bannerEl, document.body.firstChild);
setInterval(() => { bannerEl.textContent = banners[idxBanner++ % banners.length]; }, 4000);

document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        const menu = document.getElementById("MenuItems");
        if (menu) menu.style.maxHeight = "0px";
    }
});

const userInput = document.getElementById("login-user");
if (userInput) {
    userInput.addEventListener("focus", () => userInput.style.borderColor = "#ff523b");
    userInput.addEventListener("blur",  () => userInput.style.borderColor = "#ccc");
}

window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");
    if (header) header.style.boxShadow = window.scrollY > 50
        ? "0 2px 8px rgba(0,0,0,.15)" : "none";
}, { passive: true });

const tarjetaDemo = document.querySelector(".single-product .col-2");
if (tarjetaDemo) {
    tarjetaDemo.addEventListener("click", () => console.log("[captura] tarjeta"), true);
    const btnAdd = tarjetaDemo.querySelector(".add-cart");
    if (btnAdd) btnAdd.addEventListener("click", e => {
        e.stopPropagation();
        console.log("[burbujeo] botón — no se propaga a la tarjeta");
    });
}

const carrito = new Carrito();

function renderCarrito() {
    const cont = document.querySelector(".cart-content");
    if (!cont) return;
    cont.innerHTML = "";

    carrito.items.forEach(item => {
        const div = document.createElement("div");
        div.className = "cart-box";
        div.innerHTML = `
            <img src="${item.img}" class="cart-img" alt="${item.nombre}">
            <div class="detail-box">
                <div class="cart-product-title">${item.nombre}</div>
                <div class="cart-price">S/${item.precio.toFixed(2)}</div>
                <input type="number" value="${item.cantidad}" min="1" class="cart-quantity" data-id="${item.id}">
            </div>
            <i class="fa-solid fa-trash cart-remove" data-id="${item.id}" role="button" aria-label="Quitar ${item.nombre}"></i>
        `;
        cont.appendChild(div);
    });

    cont.querySelectorAll(".cart-remove").forEach(btn => {
        btn.addEventListener("click", e => {
            e.stopPropagation();
            carrito.quitar(Number(btn.dataset.id));
            renderCarrito();
        });
    });
    cont.querySelectorAll(".cart-quantity").forEach(input => {
        input.addEventListener("change", () => {
            if (isNaN(input.value) || input.value <= 0) input.value = 1;
            const it = carrito.items.find(i => i.id === Number(input.dataset.id));
            if (it) it.cantidad = Number(input.value);
            renderCarrito();
        });
    });

    const totalEl = document.querySelector(".total-price");
    if (totalEl) totalEl.textContent = "S/" + carrito.total.toFixed(2);
}

document.querySelectorAll(".add-cart").forEach(btn => {
    btn.addEventListener("click", e => {
        e.stopPropagation();
        const caja   = btn.closest(".col-2") || btn.closest(".single-product");
        const nombre = caja.querySelector("h1")?.textContent.trim() || "Producto";
        const precio = parseFloat((caja.querySelector(".price")?.textContent || "0")
                        .replace(/[^\d.]/g, "")) || 0;
        const img    = caja.querySelector(".product-img")?.src || "";
        const qty    = Number(caja.querySelector("#qty")?.value || 1);

        carrito.agregar({ id: Date.now(), nombre, precio, img }, qty);
        contadorCarrito();
        renderCarrito();
    });
});

document.addEventListener("DOMContentLoaded", () => {
    if (document.querySelector(".cart-content")) renderCarrito();
});