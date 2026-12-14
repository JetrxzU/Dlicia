'use strict';

const STORAGE_KEY = 'dlicia_carrito_v1';

const CATALOGO = [
    {
        id: 1,
        nombre: 'Alfajores de Maicena',
        precio: 40.00,
        img: './img/Alfajores.jfif',
        categoria: 'Postres',
        descripcion: 'Alfajores artesanales de maicena rellenos con manjarblanco, sin preservantes ni conservantes.',
        galeria: ['./img/Alfajores.jfif', './img/postres.jpg', './img/milhojas.jfif', './img/Tortas.jpg']
    },
    {
        id: 2,
        nombre: 'Empanada de Pollo',
        precio: 10.00,
        img: './img/empanada1.jfif',
        categoria: 'Bocaditos',
        descripcion: 'Empanadas horneadas con relleno casero de pollo sazonado y masa suave.',
        galeria: ['./img/empanada1.jfif', './img/empanada2.jfif', './img/empanada3.jfif', './img/enrollados1.jfif']
    },
    {
        id: 3,
        nombre: 'Empanada de Carne',
        precio: 20.00,
        img: './img/empanada2.jfif',
        categoria: 'Bocaditos',
        descripcion: 'Empanadas de carne molida seleccionadas, ideales para reuniones o loncheras.',
        galeria: ['./img/empanada2.jfif', './img/empanada1.jfif', './img/empanada3.jfif', './img/bocaditos.jpg']
    },
    {
        id: 4,
        nombre: 'Empanada de Dulce',
        precio: 30.00,
        img: './img/empanada3.jfif',
        categoria: 'Bocaditos',
        descripcion: 'Empanadas dulces horneadas al punto, elaboradas con ingredientes naturales.',
        galeria: ['./img/empanada3.jfif', './img/Alfajores.jfif', './img/postres.jpg', './img/empanada1.jfif']
    },
    {
        id: 5,
        nombre: 'Enrollado de Hot Dog',
        precio: 40.00,
        img: './img/enrollados1.jfif',
        categoria: 'Bocaditos',
        descripcion: 'Enrollados recién horneados con masa tierna y hot dog de excelente calidad.',
        galeria: ['./img/enrollados1.jfif', './img/empanada1.jfif', './img/empanada2.jfif', './img/bocaditos.jpg']
    },
    {
        id: 6,
        nombre: 'Mil Hojas',
        precio: 40.00,
        img: './img/milhojas.jfif',
        categoria: 'Postres',
        descripcion: 'Capas crujientes de hojaldre intercaladas con crema pastelera y manjar.',
        galeria: ['./img/milhojas.jfif', './img/Alfajores.jfif', './img/postres.jpg', './img/tresleches.jfif']
    },
    {
        id: 7,
        nombre: 'Torta Tres Leches',
        precio: 40.00,
        img: './img/tresleches.jfif',
        categoria: 'Tortas',
        descripcion: 'Bizcochuelo húmedo bañado en mezcla de tres leches con cubierta suave.',
        galeria: ['./img/tresleches.jfif', './img/tortachocolate.jfif', './img/Tortas.jpg', './img/postres.jpg']
    },
    {
        id: 8,
        nombre: 'Torta de Chocolate',
        precio: 40.00,
        img: './img/tortachocolate.jfif',
        categoria: 'Tortas',
        descripcion: 'Torta de chocolate intensa y esponjosa, preparada sin conservantes artificiales.',
        galeria: ['./img/tortachocolate.jfif', './img/tresleches.jfif', './img/Tortas.jpg', './img/Alfajores.jfif']
    }
];

class Carrito {
    #items = [];

    constructor(itemsIniciales = []) {
        this.#items = Array.isArray(itemsIniciales) ? itemsIniciales : [];
    }

    agregar(producto, cantidad = 1) {
        const cantValida = Math.max(1, Number(cantidad) || 1);
        const existente = this.#items.find(item => item.id === producto.id);

        if (existente) {
            existente.cantidad += cantValida;
        } else {
            this.#items.push({
                id: producto.id,
                nombre: producto.nombre,
                precio: Number(producto.precio) || 0,
                img: producto.img || './img/Alfajores.jfif',
                cantidad: cantValida
            });
        }
        this.#guardar();
        return this;
    }

    actualizarCantidad(id, cantidad) {
        const cantValida = Math.max(1, Number(cantidad) || 1);
        const item = this.#items.find(i => i.id === Number(id));
        if (item) {
            item.cantidad = cantValida;
            this.#guardar();
        }
    }

    quitar(id) {
        this.#items = this.#items.filter(item => item.id !== Number(id));
        this.#guardar();
        return this;
    }

    vaciar() {
        this.#items = [];
        this.#guardar();
    }

    get items() {
        return this.#items.map(i => ({ ...i }));
    }

    get total() {
        return this.#items.reduce((acum, item) => acum + (item.precio * item.cantidad), 0);
    }

    #guardar() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.#items));
        } catch (err) {
            console.warn('No se pudo guardar el carrito:', err);
        }
    }
}

function leerCarritoGuardado() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

const carrito = new Carrito(leerCarritoGuardado());

function configurarMenu() {
    const menu = document.getElementById('MenuItems');
    const toggleBtn = document.querySelector('.menu-icon');
    if (!menu) return;

    const esMovil = () => window.innerWidth <= 610;

    const sincronizarMenu = () => {
        if (esMovil()) {
            menu.style.maxHeight = '0px';
            if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
        } else {
            menu.style.maxHeight = '';
            if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
        }
    };

    sincronizarMenu();

    window.menutoggle = function () {
        if (!esMovil()) return;
        const estaAbierto = menu.style.maxHeight && menu.style.maxHeight !== '0px';
        menu.style.maxHeight = estaAbierto ? '0px' : `${menu.scrollHeight}px`;
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(!estaAbierto));
    };

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && esMovil()) {
            menu.style.maxHeight = '0px';
            if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
        }
    });

    window.addEventListener('resize', sincronizarMenu);
}

function configurarHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        header.style.boxShadow = window.scrollY > 50 ? '0 2px 8px rgba(0, 0, 0, 0.15)' : 'none';
    }, { passive: true });
}

function configurarBannerPromo() {
    const banners = [
        '¡Envío gratis por compras mayores a S/ 80 en Huancayo!',
        '¡Nuevo: Torta de Chocolate sin preservantes!',
        'Pedidos y consultas al WhatsApp: 966 530 010'
    ];
    let indice = 0;

    const banner = document.createElement('div');
    banner.id = 'banner-promo';
    banner.setAttribute('role', 'status');
    banner.setAttribute('aria-live', 'polite');
    banner.style.cssText = 'background:#ff523b;color:#fff;text-align:center;padding:8px 12px;font-size:0.875rem;';
    banner.textContent = banners[0];

    document.body.insertBefore(banner, document.body.firstChild);

    setInterval(() => {
        indice = (indice + 1) % banners.length;
        banner.textContent = banners[indice];
    }, 5000);
}

function configurarGaleriaProducto() {
    const mainImg = document.getElementById('ProductImg');
    const thumbs = document.querySelectorAll('.small-img');
    if (!mainImg || !thumbs.length) return;

    thumbs.forEach(thumb => {
        thumb.setAttribute('tabindex', '0');
        thumb.setAttribute('role', 'button');

        const cambiarImagen = () => {
            mainImg.src = thumb.src;
            mainImg.alt = thumb.alt || mainImg.alt;
        };

        thumb.addEventListener('click', cambiarImagen);
        thumb.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                cambiarImagen();
            }
        });
    });
}

function configurarCuenta() {
    const loginForm = document.getElementById('LoginForm');
    const regForm = document.getElementById('RegForm');
    const indicator = document.getElementById('Indicator');
    const btnLogin = document.getElementById('btn-tab-login');
    const btnRegister = document.getElementById('btn-tab-register');

    if (!loginForm || !regForm || !indicator || !btnLogin || !btnRegister) return;

    const mostrarLogin = () => {
        regForm.style.transform = 'translateX(300px)';
        loginForm.style.transform = 'translateX(300px)';
        indicator.style.transform = 'translateX(0px)';
        btnLogin.setAttribute('aria-selected', 'true');
        btnRegister.setAttribute('aria-selected', 'false');
    };

    const mostrarRegistro = () => {
        regForm.style.transform = 'translateX(0px)';
        loginForm.style.transform = 'translateX(0px)';
        indicator.style.transform = 'translateX(100px)';
        btnLogin.setAttribute('aria-selected', 'false');
        btnRegister.setAttribute('aria-selected', 'true');
    };

    btnLogin.addEventListener('click', mostrarLogin);
    btnRegister.addEventListener('click', mostrarRegistro);

    [btnLogin, btnRegister].forEach((btn, idx) => {
        btn.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (idx === 0) mostrarLogin();
                else mostrarRegistro();
            }
        });
    });

    loginForm.addEventListener('submit', e => {
        e.preventDefault();
        const user = document.getElementById('login-user')?.value.trim();
        const pass = document.getElementById('login-pass')?.value.trim();
        if (!user || !pass) {
            alert('Por favor, completa tu usuario y contraseña.');
            return;
        }
        alert(`Bienvenido de nuevo, ${user}.`);
        loginForm.reset();
    });

    regForm.addEventListener('submit', e => {
        e.preventDefault();
        const user = document.getElementById('reg-user')?.value.trim();
        const email = document.getElementById('reg-email')?.value.trim();
        const pass = document.getElementById('reg-pass')?.value.trim();
        if (!user || !email || !pass) {
            alert('Por favor, completa todos los campos de registro.');
            return;
        }
        alert(`Cuenta registrada para ${user}.`);
        regForm.reset();
        mostrarLogin();
    });
}

function renderCarrito() {
    const cont = document.querySelector('.cart-content');
    const totalEl = document.querySelector('.total-price');
    if (!cont) return;

    cont.innerHTML = '';
    const items = carrito.items;

    if (!items.length) {
        cont.innerHTML = '<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el catálogo.</p>';
        if (totalEl) totalEl.textContent = 'S/0.00';
        return;
    }

    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-box';
        div.innerHTML = `
            <img src="${item.img}" class="cart-img" alt="${item.nombre}">
            <div class="detail-box">
                <div class="cart-product-title">${item.nombre}</div>
                <div class="cart-price">S/${Number(item.precio).toFixed(2)}</div>
                <label class="sr-only" for="qty-${item.id}">Cantidad de ${item.nombre}</label>
                <input id="qty-${item.id}" type="number" value="${item.cantidad}" min="1" class="cart-quantity" data-id="${item.id}">
            </div>
            <button type="button" class="btn-remove-item cart-remove" data-id="${item.id}" aria-label="Quitar ${item.nombre}">
                <i class="fa-solid fa-trash" aria-hidden="true"></i>
            </button>
        `;
        cont.appendChild(div);
    });

    cont.querySelectorAll('.cart-remove').forEach(btn => {
        btn.addEventListener('click', () => {
            carrito.quitar(btn.dataset.id);
            renderCarrito();
        });
    });

    cont.querySelectorAll('.cart-quantity').forEach(input => {
        input.addEventListener('change', () => {
            const val = Number(input.value);
            if (Number.isNaN(val) || val < 1) {
                input.value = 1;
            }
            carrito.actualizarCantidad(input.dataset.id, input.value);
            renderCarrito();
        });
    });

    if (totalEl) {
        totalEl.textContent = `S/${carrito.total.toFixed(2)}`;
    }
}

function configurarBotonesAgregar() {
    document.querySelectorAll('.add-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            const caja = btn.closest('.single-product') || btn.closest('.col-2') || document;
            const nombre = caja.querySelector('.product-title, h1')?.textContent.trim() || 'Producto Dlicia';
            const textoPrecio = caja.querySelector('.price, .product-price')?.textContent || '0';
            const precio = parseFloat(textoPrecio.replace(/[^\d.]/g, '')) || 0;
            const img = caja.querySelector('#ProductImg, .product-img')?.src || './img/Alfajores.jfif';
            const qty = Number(caja.querySelector('#qty')?.value || 1);

            const matchCatalogo = CATALOGO.find(p => p.nombre.toLowerCase() === nombre.toLowerCase());
            const idProducto = matchCatalogo ? matchCatalogo.id : nombre.toLowerCase().replace(/\s+/g, '-');

            carrito.agregar({ id: idProducto, nombre, precio, img }, qty);
            renderCarrito();
            alert(`"${nombre}" agregado al carrito.`);
        });
    });

    const btnBuy = document.querySelector('.btn-buy');
    if (btnBuy) {
        btnBuy.addEventListener('click', () => {
            if (!carrito.items.length) {
                alert('Tu carrito está vacío.');
                return;
            }
            const totalTexto = `S/${carrito.total.toFixed(2)}`;
            alert(`¡Gracias por tu pedido en Dlicia Pastelería! Total: ${totalTexto}`);
            carrito.vaciar();
            renderCarrito();
        });
    }
}

function cargarDetalleProducto() {
    const tituloEl = document.querySelector('.single-product .product-title');
    if (!tituloEl) return;

    const params = new URLSearchParams(window.location.search);
    const idParam = Number(params.get('id'));
    const producto = CATALOGO.find(item => item.id === idParam) || CATALOGO[0];

    const precioEl = document.querySelector('.single-product .price');
    const descEl = document.querySelector('.single-product .texto p');
    const imgPrincipal = document.getElementById('ProductImg');
    const breadcrumbActual = document.querySelector('.breadcrumb li[aria-current="page"]');
    const thumbs = document.querySelectorAll('.small-img');

    document.title = `${producto.nombre} - Dlicia`;
    tituloEl.textContent = producto.nombre;
    if (precioEl) precioEl.textContent = `S/. ${producto.precio.toFixed(2)}`;
    if (descEl) descEl.textContent = producto.descripcion;
    if (breadcrumbActual) breadcrumbActual.textContent = producto.nombre;

    if (imgPrincipal) {
        imgPrincipal.src = producto.img;
        imgPrincipal.alt = producto.nombre;
    }

    if (thumbs.length && Array.isArray(producto.galeria)) {
        thumbs.forEach((thumb, index) => {
            const srcGaleria = producto.galeria[index] || producto.img;
            thumb.src = srcGaleria;
            thumb.alt = `${producto.nombre} - vista ${index + 1}`;
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    configurarMenu();
    configurarHeaderScroll();
    configurarBannerPromo();
    configurarGaleriaProducto();
    configurarCuenta();
    configurarBotonesAgregar();
    renderCarrito();
    cargarDetalleProducto();
});