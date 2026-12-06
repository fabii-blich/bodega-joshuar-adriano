// ==========================================
// DATOS DE DEMOSTRACIÓN PRECARGADOS PARA EL ADMINISTRADOR
// ==========================================
const pedidosDemoIniciales = [
    {
        numero: "B001-000101",
        fecha: "03/12/2026 09:45",
        cliente: "Carlos Alberto Mendoza",
        telefono: "987 654 321",
        correo: "carlos.mendoza@gmail.com",
        direccion: "Av. Los Próceres 450, Dpto. 202 (San Juan de Lurigancho)",
        pago: "Yape / Plin",
        items: [
            { productId: 1, cantidad: 2, nombre: "Quinua blanca (1 kg)", importe: 24.00 },
            { productId: 10, cantidad: 3, nombre: "Arroz extra (1 kg)", importe: 14.40 },
            { productId: 44, cantidad: 2, nombre: "Aceite vegetal (botella 900ml)", importe: 17.00 }
        ],
        subtotal: 55.40,
        delivery: 0.00,
        total: 55.40,
        gananciaEstimada: 15.51,
        estado: "Entregado"
    },
    {
        numero: "B001-000102",
        fecha: "03/12/2026 14:20",
        cliente: "María Fernanda Rojas",
        telefono: "945 112 890",
        correo: "mrojas.peru@hotmail.com",
        direccion: "Jr. Las Magnolias 218 (Los Olivos)",
        pago: "Línea de Crédito Bodega (Fiado)",
        items: [
            { productId: 101, cantidad: 2, nombre: "Detergente en polvo (Bolívar / Opal 750g)", importe: 21.00 },
            { productId: 105, cantidad: 2, nombre: "Lejía (Clorox / Sapolio 1L)", importe: 9.00 },
            { productId: 115, cantidad: 2, nombre: "Papel higiénico (Suave / Elite 4 rollos)", importe: 17.80 }
        ],
        subtotal: 47.80,
        delivery: 5.00,
        total: 52.80,
        gananciaEstimada: 13.38,
        estado: "Entregado"
    },
    {
        numero: "B001-000103",
        fecha: "04/12/2026 11:10",
        cliente: "Jorge Luis Quispe",
        telefono: "912 334 556",
        correo: "jquispe88@gmail.com",
        direccion: "Calle Los Cedros 104 (Surco)",
        pago: "Tarjeta de Crédito / Débito",
        items: [
            { productId: 80, cantidad: 6, nombre: "Sublime clásico (30g)", importe: 15.00 },
            { productId: 73, cantidad: 4, nombre: "Morochas (paquete)", importe: 6.00 },
            { productId: 78, cantidad: 2, nombre: "King Kong lambayecano (450g)", importe: 36.00 }
        ],
        subtotal: 57.00,
        delivery: 0.00,
        total: 57.00,
        gananciaEstimada: 15.96,
        estado: "En camino"
    },
    {
        numero: "B001-000104",
        fecha: "04/12/2026 17:50",
        cliente: "Ana Lucía Paredes",
        telefono: "998 776 543",
        correo: "analucia.p@gmail.com",
        direccion: "Av. Brasil 1890, Int. 4B (Jesús María)",
        pago: "Yape / Plin",
        items: [
            { productId: 47, cantidad: 6, nombre: "Leche evaporada (tarro 400g)", importe: 25.80 },
            { productId: 54, cantidad: 2, nombre: "Azúcar rubia (2 kg)", importe: 16.80 },
            { productId: 59, cantidad: 1, nombre: "Café tostado/molido (250g)", importe: 16.50 }
        ],
        subtotal: 59.10,
        delivery: 0.00,
        total: 59.10,
        gananciaEstimada: 16.55,
        estado: "Preparando"
    },
    {
        numero: "B001-000105",
        fecha: "05/12/2026 10:15",
        cliente: "Diego Armando Huamán",
        telefono: "956 443 221",
        correo: "diego.huaman@outlook.com",
        direccion: "Mz. D Lt. 12 Urb. Santa Rosa (Callao)",
        pago: "Línea de Crédito Bodega (Fiado)",
        items: [
            { productId: 11, cantidad: 2, nombre: "Frijol canario (1 kg)", importe: 21.00 },
            { productId: 26, cantidad: 2, nombre: "Ají amarillo en pasta (215g)", importe: 9.00 },
            { productId: 50, cantidad: 3, nombre: "Conserva de atún (lata 170g)", importe: 18.60 }
        ],
        subtotal: 48.60,
        delivery: 5.00,
        total: 53.60,
        gananciaEstimada: 13.61,
        estado: "Confirmado"
    },
    {
        numero: "B001-000106",
        fecha: "05/12/2026 13:40",
        cliente: "Valeria Castro Silva",
        telefono: "934 889 102",
        correo: "valeria.castro@gmail.com",
        direccion: "Av. Arequipa 2410 (Lince)",
        pago: "Yape / Plin",
        items: [
            { productId: 89, cantidad: 1, nombre: "Turrón de Doña Pepa (500g)", importe: 16.00 }
        ],
        subtotal: 16.00,
        delivery: 5.00,
        total: 21.00,
        gananciaEstimada: 4.48,
        estado: "Anulado"
    }
];

const documentosDemoIniciales = [
    {
        tipo: "Boleta de Venta",
        numero: "B001-000105",
        fecha: "05/12/2026 10:15",
        titular: "Diego Armando Huamán",
        detalle: "2x Frijol canario (1 kg), 2x Ají amarillo en pasta, 3x Conserva de atún",
        monto: 53.60
    },
    {
        tipo: "Boleta de Venta",
        numero: "B001-000104",
        fecha: "04/12/2026 17:50",
        titular: "Ana Lucía Paredes",
        detalle: "6x Leche evaporada, 2x Azúcar rubia (2 kg), 1x Café tostado/molido",
        monto: 59.10
    },
    {
        tipo: "Boleta de Venta",
        numero: "B001-000103",
        fecha: "04/12/2026 11:10",
        titular: "Jorge Luis Quispe",
        detalle: "6x Sublime clásico, 4x Morochas, 2x King Kong lambayecano",
        monto: 57.00
    },
    {
        tipo: "Boleta de Venta",
        numero: "B001-000102",
        fecha: "03/12/2026 14:20",
        titular: "María Fernanda Rojas",
        detalle: "2x Detergente Bolívar, 2x Lejía Clorox, 2x Papel higiénico Suave",
        monto: 52.80
    },
    {
        tipo: "Boleta de Venta",
        numero: "B001-000101",
        fecha: "03/12/2026 09:45",
        titular: "Carlos Alberto Mendoza",
        detalle: "2x Quinua blanca, 3x Arroz extra, 2x Aceite vegetal",
        monto: 55.40
    },
    {
        tipo: "Factura Proveedor",
        numero: "F001-000842",
        fecha: "01/12/2026 09:30",
        titular: "Alicorp S.A.A. (RUC 20100055237)",
        detalle: "Aceite vegetal, fideos, detergente Bolívar y galletas",
        monto: 480.00
    },
    {
        tipo: "Factura Proveedor",
        numero: "F002-001190",
        fecha: "02/12/2026 11:15",
        titular: "Granos Andinos del Perú S.A.C.",
        detalle: "Quinua blanca, kiwicha, cañihua y menestras seleccionadas",
        monto: 320.00
    }
];

const creditosDemoIniciales = {
    "carlos.mendoza@gmail.com": {
        nombre: "Carlos Alberto Mendoza",
        telefono: "987 654 321",
        correo: "carlos.mendoza@gmail.com",
        limite: 250.00,
        usado: 0.00
    },
    "mrojas.peru@hotmail.com": {
        nombre: "María Fernanda Rojas",
        telefono: "945 112 890",
        correo: "mrojas.peru@hotmail.com",
        limite: 200.00,
        usado: 52.80
    },
    "jquispe88@gmail.com": {
        nombre: "Jorge Luis Quispe",
        telefono: "912 334 556",
        correo: "jquispe88@gmail.com",
        limite: 300.00,
        usado: 0.00
    },
    "analucia.p@gmail.com": {
        nombre: "Ana Lucía Paredes",
        telefono: "998 776 543",
        correo: "analucia.p@gmail.com",
        limite: 150.00,
        usado: 0.00
    },
    "diego.huaman@outlook.com": {
        nombre: "Diego Armando Huamán",
        telefono: "956 443 221",
        correo: "diego.huaman@outlook.com",
        limite: 150.00,
        usado: 53.60
    }
};

// Cargar desde localStorage o inicializar con los datos de demostración si está vacío
let clienteRegistrado = JSON.parse(localStorage.getItem('bodegaCliente')) || null;

let historialPedidos = JSON.parse(localStorage.getItem('bodegaPedidos'));
if (!historialPedidos || historialPedidos.length === 0) {
    historialPedidos = pedidosDemoIniciales;
    localStorage.setItem('bodegaPedidos', JSON.stringify(historialPedidos));
}

let documentosCompra = JSON.parse(localStorage.getItem('bodegaDocumentos'));
if (!documentosCompra || documentosCompra.length === 0) {
    documentosCompra = documentosDemoIniciales;
    localStorage.setItem('bodegaDocumentos', JSON.stringify(documentosCompra));
}

let clientesCredito = JSON.parse(localStorage.getItem('bodegaCreditos'));
if (!clientesCredito || Object.keys(clientesCredito).length === 0) {
    clientesCredito = creditosDemoIniciales;
    localStorage.setItem('bodegaCreditos', JSON.stringify(clientesCredito));
}

if (!localStorage.getItem('bodegaCorrelativo')) {
    localStorage.setItem('bodegaCorrelativo', '106');
}

let ultimaBoletaGenerada = null;
const MARGEN_NETO_ESTIMADO = 0.28;

const registerModal = document.getElementById('registerModal');
const registerForm = document.getElementById('registerForm');
const navUserName = document.getElementById('navUserName');
const cartClientInfo = document.getElementById('cartClientInfo');

function asegurarRegistroCreditoCliente(cliente) {
    if (!cliente || !cliente.correo) return;
    if (!clientesCredito[cliente.correo]) {
        clientesCredito[cliente.correo] = {
            nombre: `${cliente.nombres} ${cliente.apellidos}`,
            telefono: cliente.telefono,
            correo: cliente.correo,
            limite: 150.00, // Límite de crédito inicial por defecto S/ 150
            usado: 0.00
        };
        localStorage.setItem('bodegaCreditos', JSON.stringify(clientesCredito));
    } else {
        clientesCredito[cliente.correo].nombre = `${cliente.nombres} ${cliente.apellidos}`;
        clientesCredito[cliente.correo].telefono = cliente.telefono;
        localStorage.setItem('bodegaCreditos', JSON.stringify(clientesCredito));
    }
}

function actualizarDatosClienteUI() {
    if (clienteRegistrado) {
        asegurarRegistroCreditoCliente(clienteRegistrado);
        const primerNombre = clienteRegistrado.nombres.split(' ')[0];
        navUserName.textContent = `Hola, ${primerNombre}`;
        cartClientInfo.innerHTML = `<strong>${clienteRegistrado.nombres}</strong> • ${clienteRegistrado.direccion} (${clienteRegistrado.distrito})`;
        
        document.getElementById('regNombres').value = clienteRegistrado.nombres;
        document.getElementById('regApellidos').value = clienteRegistrado.apellidos;
        document.getElementById('regTelefono').value = clienteRegistrado.telefono;
        document.getElementById('regCorreo').value = clienteRegistrado.correo;
        document.getElementById('regDistrito').value = clienteRegistrado.distrito;
        document.getElementById('regDireccion').value = clienteRegistrado.direccion;
    } else {
        navUserName.textContent = 'Registrarse';
        cartClientInfo.textContent = 'Completa tu registro para la entrega';
    }
}

function abrirRegistro() {
    registerModal.classList.remove('hidden');
}

function cerrarRegistro() {
    registerModal.classList.add('hidden');
}

if (clienteRegistrado) {
    cerrarRegistro();
    actualizarDatosClienteUI();
}

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clienteRegistrado = {
        nombres: document.getElementById('regNombres').value.trim(),
        apellidos: document.getElementById('regApellidos').value.trim(),
        telefono: document.getElementById('regTelefono').value.trim(),
        correo: document.getElementById('regCorreo').value.trim(),
        distrito: document.getElementById('regDistrito').value.trim(),
        direccion: document.getElementById('regDireccion').value.trim()
    };

    localStorage.setItem('bodegaCliente', JSON.stringify(clienteRegistrado));
    asegurarRegistroCreditoCliente(clienteRegistrado);
    actualizarDatosClienteUI();
    cerrarRegistro();
    mostrarNotificacion(`¡Bienvenido a BODEGA, ${clienteRegistrado.nombres.split(' ')[0]}!`);
});

// ==========================================
// CARRUSEL DE IMÁGENES EN PORTADA
// ==========================================
let slideActual = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.hero-dot');

function cambiarSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slideActual = index;
    slides[slideActual].classList.add('active');
    dots[slideActual].classList.add('active');
}

setInterval(() => {
    cambiarSlide((slideActual + 1) % slides.length);
}, 4500);

function irACategoria(cat) {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    const btn = document.querySelector(`[data-category="${cat}"]`);
    if (btn) btn.classList.add('active');
    categoriaActual = cat;
    filtrarProductos();
    document.getElementById('categoryFilters').scrollIntoView({ behavior: 'smooth' });
}

// CATÁLOGO COMPLETO DE 124 PRODUCTOS CON PRECIOS REALES DEL MERCADO PERUANO (S/)
const catalogoBase = [
    // 1. ABARROTES Y DESPENSA (71 productos)
    { nombre: "Quinua blanca", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 12.00, porKilo: true, img: "https://buenazo.cronosmedia.glr.pe/original/2020/08/18/5f3bfb817975753bdc05e6cc.jpg" },
    { nombre: "Kiwicha", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 11.50, porKilo: true, img: "https://peru.info/archivos/publicacion/143-imagen-1847112332020.jpg" },
    { nombre: "Cañihua", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 13.00, porKilo: true, img: "https://www.agroperu.pe/wp-content/uploads/agroperu-informa_canihua-amaranto-granos-andinos.jpg" },
    { nombre: "Trigo mote", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 6.50, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM1XTwS7-buTi30ZVHceBrtu_bj6OVS1n3MD4QrKNeC9VIzc1fDEzYa5tM&s=10" },
    { nombre: "Morón", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 5.50, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQAfSfZwvDyExji_EUaGdKAFCgH6bIFb1CwoqGcbob-A&s=10" },
    { nombre: "Maíz morado", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 5.00, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvD-wgJpCFBxOi00wK9S4AeatENg3FjXklpTJQC6FWpQ&s=10" },
    { nombre: "Maíz chulpi", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 9.00, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgjJ_7kQtHakiR-znwVlSYgjohNIZ1A2V4M1vvu_ZXxg&s=10" },
    { nombre: "Maíz gigante del Cusco", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 11.00, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc-M8d8po28WiVaGBR30cZcuddtWUCeseXtIZPgNz71Q&s=10" },
    { nombre: "Maíz cancha blanco", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 7.50, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuNtboEQeuJnWeak6rKdFqZIxxyEjULQLdFRhkFzF8pg&s=10" },
    { nombre: "Arroz extra", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 4.80, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnu23VeYMHeMfhSmfWEiV6-FvL57QcPQgU9wj1h4pOBQ&s=10" },
    { nombre: "Frijol canario", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 10.50, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMkjYSRDGvhJCRmRMr94ytjLH2-72UOZfO-cxM3rmJvw&s=10" },
    { nombre: "Frijol castilla", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 7.80, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJBO7SWua5Su9zY7mow25LGgggpKPWQpQLPzWX2jomJQ&s=10" },
    { nombre: "Pallares", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 12.00, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBVPqoFwLNFMw43tRMou1AShUqoBKKVlpuRAqWpJ0vQg&s=10" },
    { nombre: "Lentejas", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 7.50, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5kSfb9e_fDveR_xzmWwIOiz5uAZPY74GBca6RAMaVrw&s=10" },
    { nombre: "Arveja partida", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 6.00, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtGgn8zprItVSTmiI9LQsEJgVBakRd5ymuzbMmVXa5Nw&s=10" },
    { nombre: "Garbanzos", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 8.50, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuuh0GKXyehVNRHw04-nyPr5HUu1ITAn8otbQJ-O9_cw&s=10" },
    { nombre: "Tarwi (chocho)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 8.00, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGLKOPQLGOZqaCO4KhbZI-mT6qYnrBCvsNvGMBpcNnUg&s=10" },
    { nombre: "Papa seca", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 9.50, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKUok2C8AwE5YDcwfO3odaCTCDVN2rM_KcQnawXKttdQ&s=10" },
    { nombre: "Chuño blanco (tunta)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 14.00, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs2uWQ0vr2IMAb-kasl4m94ky737Bj2dhztomxYSO_eA&s=10" },
    { nombre: "Chuño negro", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 11.00, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzAyFMYHy_ST2GsKD7nNfz1jyT7wF09adSml5A-2erjw&s=10" },
    { nombre: "Chuño inglés (fécula de papa)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 6.50, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTya0cOlARLMw5FmnUoGfB2In1rO8gp05UgCqYOd9ZJTw&s=10" },
    { nombre: "Harina de maca", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 18.00, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnMBu82Z1_M0N99Uw_RsEM3hyYr_m4uy60vDyP6i_3yA&s=10" },
    { nombre: "Harina de lúcuma", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 22.00, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgygDSnx-xs8I0XJtMPVEdGyG97-pe2eVjlCr4mX8YOw&s=10" },
    { nombre: "Harina de camote", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 9.50, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeryIVh7zk0RaVciFhE83wUNx5n70gsTPLUA8IBk4jAw&s=10" },
    { nombre: "Harina de plátano", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 10.00, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8DPcbuaXOrwwswkemLn9g5ZWFJOv58k5sGo0w2WmJTw&s=10" },
    { nombre: "Ají amarillo en pasta (215g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 4.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbaQnr-27_SW18PAb5ZJfM0w-oYsqha_Pwj-t1uQ_rng&s=10" },
    { nombre: "Ají panca en pasta (215g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 4.80, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq2jzNCa_2J8dg84mrANtWmHeS_5J8CIOeA62n7BpB2Q&s=10" },
    { nombre: "Ají mirasol seco", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 16.00, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUz6PtOfPPRt-gRkVLWocJphQ9WmQdOvg280nQemon4A&s=10" },
    { nombre: "Rocoto molido (215g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 4.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgWWPRXAwznCuiPongrKJmMxUxDHadlGHYZKhxMGvKjw&s=10" },
    { nombre: "Ají limo fresco", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 8.00, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS3EtZ1Rxl3PZnLifgbQJgpuJnhrmCXpye1o1eb5T8Ww&s=10" },
    { nombre: "Palillo (sobre 30g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 2.00, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBUoNgUbGiNLtFvuk6-0hQIXLAzfWnVEULkAoQdWkXmw&s" },
    { nombre: "Achiote (sobre 30g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 2.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ32IURVvk5WELv9Cjzdru1mn-byTXh3Fn6un0vfEioiw&s=10" },
    { nombre: "Huacatay en pasta (200g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 4.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqKHESxt84VWZiZqfwYsOiNpnB2sO9GwpHmhCrfi-AlA&s=10" },
    { nombre: "Culantro en pasta (200g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 4.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpzb2uGg1SA08VVcfVDQaiMPmZOEf6KBoxujsrn1iyBg&s=10" },
    { nombre: "Pimienta molida (sobre 25g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 2.20, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7jwtIf7BRhYYg9OMr8q6T76juz9cwjR74tZcnBIW8FQ&s=10" },
    { nombre: "Comino molido (sobre 25g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 2.20, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx5Jg_rVSP5eb8smdP1XGIcPVyDKcqCiekJqD1uYwChA&s=10" },
    { nombre: "Sal de Maras rosada", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 8.50, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPsi_LyfnpGmX4vPAU-5PZdmLz9eHpxcPyBpqzYSp4gg&s=10" },
    { nombre: "Sal de cocina (Emsal 1 kg)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 2.20, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaz4YP5Cij3yolU9jTxhUSfMyvYpfHEtK-CwOEvwm3rw&s=10" },
    { nombre: "Sillao (frasco 500ml)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 5.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxi-UFLP-W9s1qTONQEepOszh7vexHZ6_dvDKQM4L_Bg&s=10" },
    { nombre: "Salsa de ostión (frasco 250g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 7.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGxsG6O43Z6ZZ1IBvqTXlVS5v3t_4VV2aDU_62Q37ZvA&s" },
    { nombre: "Aceite de ajonjolí (frasco 180ml)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 13.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRjF_9OnDlKO7TAiHr68nzldn0313Lige802qSaiVXsQ&s=10" },
    { nombre: "Vinagre tinto (botella 500ml)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 3.80, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7aJImLMmKE929LVTuRx_hwakvdEz2GEGcoEo9rOOdVA&s=10" },
    { nombre: "Vinagre blanco (botella 500ml)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 3.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqFb86JtktMvYs_sQdhlnKzGK1HfTKMpkxwB0vILRa9Q&s" },
    { nombre: "Aceite vegetal (botella 900ml)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 8.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_fDGlSoXyZXd9lQOSAs9wiPdt0bwi_SxltNnzGlih7g&s" },
    { nombre: "Aceite de sacha inchi (250ml)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 25.00, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9HQm-pSCWZM7elmhh3edl2qpfg086ysaVYlDAWpdLDw&s=10" },
    { nombre: "Aceite de oliva (botella 500ml)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 24.90, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGF8k02QmsacorSQuJU2e2_eBnkDE7GBs7ETzB8RvW3g&s=10" },
    { nombre: "Leche evaporada (tarro 400g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 4.30, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSWVZT827a9H30FT4-wugppErO5kS21O4FaYWrUgPMKg&s=10" },
    { nombre: "Manjar blanco (pote 500g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 8.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4xVMjGTniSjm-sg60qPiFrmFUcNLTgkm3KR4wshvMig&s=10" },
    { nombre: "Conserva de anchoveta (lata)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 5.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7fF-ayAX8iffj5fwA76NCqy2k8e2HsTPv46j0E2qTkg&s=10" },
    { nombre: "Conserva de atún (lata 170g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 6.20, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWtC2HlATdLfjc-nqkJrmG8IXHs_5NDxTKolAOzQQp8w&s=10" },
    { nombre: "Conserva de caballa (lata 425g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 6.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAoSdgluS_MDNlnL2m_ZFCuaVytkZi0ohL08kPWYyfXQ&s=10" },
    { nombre: "Espárragos en conserva (frasco)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 10.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9enE0TAoKPkK6cISSNCgzKFily38QsuqF_1t31vEHjg&s=10" },
    { nombre: "Aceitunas botija", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 14.00, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsHZUAZ1KCEJCQ-WEuZBkeoo6VegTJ7y03_C6yaj6b-Q&s=10" },
    { nombre: "Azúcar rubia", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 4.20, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMGZZxiLYeOUNgxkiNNnX2Hi2jsXfrnwZO07wPOg7eLA&s=10" },
    { nombre: "Azúcar blanca", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 4.50, porKilo: true, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMYklJ38TWlYBtS-vK9evSPJ8be2etg1wmtKbPzFbi5g&s=10" },
    { nombre: "Chancaca (tapa 450g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 5.00, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeZJm4m1Mjl68dyugSNjFxJxHHeo0TZd3ZYm452a_xUw&s=10" },
    { nombre: "Miel de abeja (frasco 500g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 16.00, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj8ACbBLkFQOSbtAVTDasccqimqCchvHN2M-VBLAmdTA&s=10" },
    { nombre: "Algarrobina (botella 500g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 14.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX4hs-zwbknsRgVt2N3rbYMxybZ15ugC7TWmlrUUfHUA&s=10" },
    { nombre: "Café tostado/molido (250g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 16.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTue55dz_gWaTI5me7QFwGPYmJFFf6f8SAMGQzxpv5MOA&s=10" },
    { nombre: "Mate de coca (caja 25 sobres)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 4.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqGwRleWABwhqQ4ZVb_M-RG6PDKESgdH-GHLgMCYadGA&s=10" },
    { nombre: "Hierba luisa (caja 25 sobres)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 3.80, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOnWp0VxbSn3s7NyWl5XCuFSyb70p3QdWp_ZJ5pqD98w&s=10" },
    { nombre: "Muña (caja 25 sobres)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 4.20, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfZK3uydtJwtI7wzsokWK6i5Wf9A5uFEsr6OoQra6e3Q&s=10" },
    { nombre: "Manzanilla (caja 25 sobres)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 3.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBYxZFiYHUdP2h7gT5L_E6M2KMfz2lOalDZGmD4THiTg&s=10" },
    { nombre: "Anís (caja 25 sobres)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 3.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE8SAayHvuRLeP7XjTGlSt8ZL0K3Q2g8GJlciRVirEew&s" },
    { nombre: "Chocolate para taza (tableta 90g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 4.80, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6byxpxdL_Ex-Yt3KtkzO-3oPoiMPNk1oQbTHuwYHxGg&s=10" },
    { nombre: "Cacao en polvo (bolsa 200g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 11.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8rfT4F7wND8p4Sk9KG6S4R50qu2nnhi9QL9iawDrjpg&s=10" },
    { nombre: "Fideos (paquete 500g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 3.20, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn5cTwT9JyjBNennzpaZfM26aUvBpZlBL8tEVaRvTvbg&s=10" },
    { nombre: "Chifles piuranos (bolsa 150g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 5.00, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl6jlFnLxQfcHLygF2pzkl8jFqcf4cRoWHWTPDW_mbfQ&s=10" },
    { nombre: "Camote frito (bolsa 150g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 4.80, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtQda4yRp3sUGYMgk0jMUp002OTwob7mC-ZPEuFN83sg&s" },
    { nombre: "Habas saladas (bolsa 150g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 4.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0V2F3TuHEqHmOcjUgYUpkgVHswaV6yhvv6oKeXAjdgg&s=10" },
    { nombre: "Kiwicha pop (bolsa 120g)", cat: "abarrotes", etiqueta: "Abarrotes y Despensa", precio: 4.00, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyb94QFEzJPuiRRsVBo9VpWwSvyq0v-2kpu6IGLYQJPg&s=10" },

    // 2. DULCES, GALLETAS Y GOLOSINAS (29 productos)
    { nombre: "Galletas de soda (San Jorge 6 pack)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 3.80, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRS8mktn94ha31kg3xgT1dJ4DIQqwpS6w3J6eijM4L3Q&s" },
    { nombre: "Morochas (paquete)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 1.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmGhMOxvDRkW66e5n0vyTBsiRWg5A_PwV6-OjFQ5x7Pg&s=10" },
    { nombre: "Pícaras (paquete)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 1.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj3Vjb7yYaFtekVe1CqQe4PkrE9CNHP2FCNc2J7VasNQ&s=10" },
    { nombre: "Rellenitas (paquete)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 1.20, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDrBUg0rO10d_i-l2TfgTR66yc7WzJ28ClHAwVAc26Vw&s=10" },
    { nombre: "Casino (paquete)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 1.20, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJK9NDKHYyz_03WlwCKoaudLNLzb-eVzXcgMwAcfXqiw&s=10" },
    { nombre: "Galleta Doña Pepa (unidad)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 1.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTajbdBtkrgUG8j9gt4nvH2yopEObfqAZmw_vBM6rW2FA&s=10" },
    { nombre: "King Kong lambayecano (450g)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 18.00, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_EhgPmFmOsCi1bysut2qH1fQaoj7FSVdOkk90xiz-Yw&s=10" },
    { nombre: "Tejas / Chocotejas (caja x 6)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 14.00, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIKCVsy2BcTucSHvo1ZgVHDCahs0l_OPia8FsCHSdqTQ&s=10" },
    { nombre: "Sublime clásico (30g)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 2.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvLMq4ytlPdLdNLbV7IzhMEDItVaB0FPZDzMwV7D-2bQ&s=10" },
    { nombre: "Princesa (30g)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 2.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD6ymop2Sd28kyca16mNalJBr1KxCjWcmU1Ot9KblBXw&s=10" },
    { nombre: "Triángulo D'Onofrio (30g)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 2.80, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjM_jv0sEYsNUARob1HEsPrc_lJL8TQgOyensUwfuoNA&s=10" },
    { nombre: "Cua Cua (unidad)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 1.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGlnklv4zbLGBQ32nwwzGGe6OOMUj-vHdjWZ5RnMcE6w&s=10" },
    { nombre: "Chin Chin (bolsita)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 2.00, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNeCygLY9wwbYVMPXCZwoYXPA-4OH-RiVcq1Swms5_3Q&s=10" },
    { nombre: "Olé Olé (unidad)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 1.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH6NYdmpxQfI_m07rOeFdYIaj3hchgYzYchKv6jrL3Yg&s=10" },
    { nombre: "Cañonazo (unidad)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 1.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw140q6N-tqHdAE8kGFgC-qGJSpbjDMRZq5N86SXFTeg&s=10" },
    { nombre: "Lentejas de chocolate (bolsita)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 2.00, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx2ymnX4XGXxwH6g2DlNHQ_oQhqzXQQ0INElrbFLLg3A&s" },
    { nombre: "Chocomel (unidad)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 1.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8J2G7tA8AFKq0W-QB8QleR4qfXvO7NLZ56Yj8X1ls3Q&s=10" },
    { nombre: "Turrón de Doña Pepa (500g)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 16.00, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWKmF6b-TD2nd7pAcseM3wXVwl0V2_QhWxJGK2wjaWnQ&s=10" },
    { nombre: "Frejol colado (pote 250g)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 8.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQItTIjpdlNWtQtyO63M5LNUXhg1Ooz9vTV8tUgPgh7AA&s=10" },
    { nombre: "Natilla piurana (pote 300g)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 12.00, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX2bfcIy6yZolwjFvDRXZ9XcykqVFFzohE5k91k4jLUQ&s=10" },
    { nombre: "Mazamorra morada (sobre 150g)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 3.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTN8twIFm5WZlxz2Rm8vagTSWUuKNrBtYBduflalv28nQ&s=10" },
    { nombre: "Chicha morada (sobre 65g)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 2.20, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2xpAHPXIRkaPCuJd-Bl_M7dZm4gX55VjzgK-EI6e-9g&s=10" },
    { nombre: "Caramelos de limón (bolsa 100 unid)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 5.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSQlRTXt31Zlcew30RcMRrU_5MbMVaH7_18_6fA7dAow&s" },
    { nombre: "Caramelos de chicha morada (bolsa)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 5.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-qVqoseKmhdjm8oyv_0i1Jpdj13fdwazwj6E9gfW-BQ&s=10" },
    { nombre: "Caramelos de coca (bolsa)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 6.00, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY0aFxMQqn8rtDEe6N8Oj6Kepoe7BM8zK313f0PPGOAw&s=10" },
    { nombre: "Toffees (D'Onofrio / Ambrosoli bolsa)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 7.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRQioBTAz9Y3W0ULWMO7v-9tuIcRzmkTBF_y5ZuxtwTA&s=10" },
    { nombre: "Chupetines Globo Pop (bolsa x 24)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 8.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHEU5WjIov-r_ooIXQ2YfmO06wzPUMgvIR4WRZMDMi2w&s=10" },
    { nombre: "Gomitas (Ambrosoli bolsa 100g)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 3.80, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmGnziZk5n71AUb4yIzfM7weKnkUxLhEHDIom7yRfBZg&s=10" },
    { nombre: "Marshmallows (Olé Olé bolsa 140g)", cat: "dulces", etiqueta: "Dulces, Galletas y Golosinas", precio: 4.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ8AwdL1XgMMQp66dpJzkpTNxwhUargBfGmJtPeBN6IQ&s=10" },

    // 3. PRODUCTOS DE ASEO Y LIMPIEZA (24 productos)
    { nombre: "Detergente en polvo (Bolívar / Opal 750g)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 10.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSthDVhreGBGr-37KIu3giN5A--LFoS6rOmq1cH2-UtLg&s=10" },
    { nombre: "Detergente líquido (Bolívar / Opal 1.8L)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 21.90, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRinMIyuaayU9fLgy-Oly6hrh0Pnjv_HvtBwYZY8NDPgA&s" },
    { nombre: "Jabón de lavar ropa en barra (Bolívar / Marsella)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 3.80, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT44REby_9Ts9TDCDlQKeTX5fylFfd63JpxBqnSn30vLA&s=10" },
    { nombre: "Suavizante de ropa (Bolívar / Suavitel 800ml)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 9.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7p5AX1g6JA5uuGq26Gb9sjxcuw4vehKIfRSFdZzyBRA&s" },
    { nombre: "Lejía (Clorox / Sapolio 1L)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 4.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwN-jkuggHW3lPcrfdT4FOeF__oWHco0DNA_Bck34kew&s=10" },
    { nombre: "Lavavajillas en pasta (Sapolio / Ayudín 300g)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 5.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTutgQxINNYmTIlWs4StVvlp8l_nZZOE65LMrz7i5NJg&s=10" },
    { nombre: "Lavavajillas líquido (Sapolio / Ayudín 750ml)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 8.90, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHgpvO-z3XPM7lPJpHO8_4tKidJ15zKDLqvOP7SYaHog&s=10" },
    { nombre: "Limpiatodo (Sapolio / Poett 900ml)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 6.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIXzAq9egxWH54tV7c3IHtK184g5E-vmbCtL80Sb2f_w&s=10" },
    { nombre: "Desinfectante (Pinesol / Sapolio 900ml)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 7.80, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1A3GFL6Wzgbz8Uu3Wxet5c7AfFSiw23mEvhfRB0Bjlw&s=10" },
    { nombre: "Cera para pisos (Sapolio / Tekno)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 8.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRbE6BCYStliE_9bJ8NjXrMo2ieyjPIQVg1Nw4QLAPcw&s=10" },
    { nombre: "Insecticida en aerosol (Sapolio / Baygon)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 13.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJgizMTL8hyQfLJ1IimUT9Vs6rZs_2b82sdDLDPqfuYw&s" },
    { nombre: "Ambientador en aerosol (Sapolio / Glade)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 9.90, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTccwwzxV33HWE4X8qDk04xOokfdmFKNCSj_PxJwyUoLw&s=10" },
    { nombre: "Lustramuebles (Sapolio)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 8.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmdb2gQjJwdDNQqLy5_sg_x5BsSiiC6nBBu1l4h7ZD-Q&s=10" },
    { nombre: "Limpiavidrios (Sapolio 650ml)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 6.90, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr9i5DLBBoii3RtECGMv_OxJW2PVIYuFyf1DvbNc0SLA&s=10" },
    { nombre: "Papel higiénico (Suave / Elite 4 rollos)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 8.90, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvjRAT9YVFNvXiD7ARdgh7sdqEQs4UOcsHms6Hc0_pvA&s=10" },
    { nombre: "Papel toalla (Suave / Nova 2 rollos)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 6.80, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi8L2Bq1KodX8MP261_S0TiNOykO95q5ycAGTmJ8cUNA&s" },
    { nombre: "Servilletas de papel (Elite / Suave)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 3.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLDqzHvKMStTFOyXrPCi000jCxg2jgBY2TuP9TjL6iOg&s=10" },
    { nombre: "Jabón de tocador (Aval / Moncler / Bolívar)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 3.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQelNG8BNo1oLEGmsK9CbfXyy-pZfqpuhTzy1Vl91Ed-g&s" },
    { nombre: "Champú y acondicionador (Aval / Ego / Sedal)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 14.90, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsn-wYWOBTLXw6w31w_kFBoaxtJ2PU3c0-8hDYGDdr8g&s=10" },
    { nombre: "Crema dental (Dento / Kolynos)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 5.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSRoOSo1ezT5hZ8iB4tDfiOhO103l8AK0_hoOotQfaTA&s=10" },
    { nombre: "Cepillo dental (Dento)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 4.20, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_ptGAeePt6igg4DdnVpbGI9tMfwW94uqMqUMqskkPpw&s=10" },
    { nombre: "Desodorante (Aval / Ego)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 9.80, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4klr10_k7-Daq9V3rbp710zgNxJLAy0t7U6VSlmhJWw&s=10" },
    { nombre: "Pañales (Babysec / Huggies paquete)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 29.90, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7QXrJvrvh_Eb1a5g-budHukBl2F8gjCtlWqkP3TC0IA&s=10" },
    { nombre: "Toallas higiénicas (Nosotras / Kotex)", cat: "aseo", etiqueta: "Productos de Aseo y Limpieza", precio: 6.50, porKilo: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQClDuBiEUf0KiNb9ZOLhtrcLEtT4JOPXruuqIfOlAC9Q&s=10" }
];

const productos = catalogoBase.map((item, index) => ({
    id: index + 1,
    ...item
}));

const opcionesKilos = [
    { factor: 0.25, texto: "250g (1/4 kg)" },
    { factor: 0.5,  texto: "500g (1/2 kg)" },
    { factor: 1,    texto: "1 kg" },
    { factor: 2,    texto: "2 kg" },
    { factor: 5,    texto: "5 kg" }
];

let carrito = [];
let categoriaActual = 'todos';
let metodoPagoActual = 'Yape / Plin';
let toastTimeout;

const productsGrid = document.getElementById('productsGrid');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const searchInput = document.getElementById('searchInput');
const openCartBtn = document.getElementById('openCartBtn');
const catalogStatus = document.getElementById('catalogStatus');

const imagenPendiente = "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect fill='%23e9ecef' width='400' height='300'/%3E%3Ctext fill='%236c757d' font-family='sans-serif' font-size='16' font-weight='bold' x='50%25' y='50%25' text-anchor='middle' dominant-baseline='middle'%3EImagen no disponible%3C/text%3E%3C/svg%3E";

function actualizarPrecioTarjeta(id) {
    const prod = productos.find(p => p.id === id);
    const select = document.getElementById(`peso-${id}`);
    const precioEl = document.getElementById(`precio-${id}`);
    if (!prod || !select || !precioEl) return;

    const factor = parseFloat(select.value);
    const nuevoPrecio = prod.precio * factor;
    precioEl.innerHTML = `S/ ${nuevoPrecio.toFixed(2)} <span class="price-unit">/ ${select.options[select.selectedIndex].text}</span>`;
}

function mostrarProductos(lista) {
    productsGrid.innerHTML = '';
    catalogStatus.textContent = `Mostrando ${lista.length} ${lista.length === 1 ? 'producto' : 'productos'}`;

    if (lista.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding: 2rem; color: #666;">No se encontraron productos con ese nombre.</p>';
        return;
    }

    const fragment = document.createDocumentFragment();
    lista.forEach(prod => {
        const esPorKilo = prod.porKilo === true;
        const selectorHTML = esPorKilo ? `
            <div class="weight-selector">
                <select class="weight-select" id="peso-${prod.id}" onchange="actualizarPrecioTarjeta(${prod.id})">
                    ${opcionesKilos.map(op => `<option value="${op.factor}" ${op.factor === 1 ? 'selected' : ''}>${op.texto} - S/ ${(prod.precio * op.factor).toFixed(2)}</option>`).join('')}
                </select>
            </div>
        ` : '';

        const unidadInicial = esPorKilo ? ` <span class="price-unit">/ 1 kg</span>` : '';

        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="img-wrapper">
                <img src="${prod.img}" alt="${prod.nombre}" class="product-img" loading="lazy" onerror="this.onerror=null; this.src='${imagenPendiente}';">
            </div>
            <div class="product-info">
                <span class="product-cat">${prod.etiqueta}</span>
                <h3 class="product-title">${prod.nombre}</h3>
                ${selectorHTML}
                <div class="product-price" id="precio-${prod.id}">S/ ${prod.precio.toFixed(2)}${unidadInicial}</div>
                <button class="add-btn" id="btn-${prod.id}" onclick="agregarAlCarrito(${prod.id})">
                    <i class="fas fa-plus"></i> Agregar
                </button>
            </div>
        `;
        fragment.appendChild(card);
    });
    productsGrid.appendChild(fragment);
}

function filtrarProductos() {
    const texto = searchInput.value.toLowerCase().trim();
    const filtrados = productos.filter(p => {
        const coincideCat = categoriaActual === 'todos' || p.cat === categoriaActual;
        const coincideTexto = p.nombre.toLowerCase().includes(texto) || p.etiqueta.toLowerCase().includes(texto);
        return coincideCat && coincideTexto;
    });
    mostrarProductos(filtrados);
}

function resetearFiltros() {
    searchInput.value = '';
    categoriaActual = 'todos';
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('[data-category="todos"]').classList.add('active');
    filtrarProductos();
}

document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        categoriaActual = e.target.dataset.category;
        filtrarProductos();
    });
});

searchInput.addEventListener('input', filtrarProductos);

function mostrarNotificacion(mensaje) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = mensaje;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 2400);
}

// SELECCIONAR MÉTODO DE PAGO (YAPE/PLIN, TARJETA O CRÉDITO)
function seleccionarPago(tipo) {
    const optYapePlin = document.getElementById('optYapePlin');
    const optTarjeta = document.getElementById('optTarjeta');
    const optCredito = document.getElementById('optCredito');
    const detailsBox = document.getElementById('paymentDetailsBox');

    optYapePlin.classList.remove('active');
    optTarjeta.classList.remove('active');
    optCredito.classList.remove('active');

    if (tipo === 'yape_plin') {
        optYapePlin.classList.add('active');
        metodoPagoActual = 'Yape / Plin';
        detailsBox.innerHTML = `
            <strong><i class="fas fa-mobile-alt" style="color: #742384;"></i> Transferencia inmediata:</strong><br>
            Número Yape / Plin: <strong>999 999 999</strong> (BODEGA Joshuar y Adriano).<br>
            <span style="font-size: 0.74rem; color: #666;">Envía tu captura al confirmar por WhatsApp.</span>
        `;
    } else if (tipo === 'tarjeta') {
        optTarjeta.classList.add('active');
        metodoPagoActual = 'Tarjeta de Crédito / Débito';
        detailsBox.innerHTML = `
            <strong><i class="fas fa-credit-card" style="color: #1a237e;"></i> Pago con Tarjeta (POS o Link):</strong>
            <div class="card-inputs">
                <input type="text" placeholder="Número de tarjeta (opcional si pagas con POS)" maxlength="19">
                <div class="card-row">
                    <input type="text" placeholder="MM/AA" maxlength="5">
                    <input type="text" placeholder="CVV" maxlength="4">
                </div>
            </div>
        `;
    } else {
        optCredito.classList.add('active');
        metodoPagoActual = 'Línea de Crédito Bodega (Fiado)';
        let disponible = 150.00;
        let limite = 150.00;
        if (clienteRegistrado && clientesCredito[clienteRegistrado.correo]) {
            const c = clientesCredito[clienteRegistrado.correo];
            limite = c.limite;
            disponible = Math.max(0, c.limite - c.usado);
        }
        detailsBox.innerHTML = `
            <strong><i class="fas fa-handshake" style="color: #7e22ce;"></i> Línea de Crédito Personal:</strong><br>
            Límite aprobado: <strong>S/ ${limite.toFixed(2)}</strong> • Disponible: <strong style="color:#2e7d32;">S/ ${disponible.toFixed(2)}</strong><br>
            <span style="font-size: 0.72rem; color: #666;">El consumo se cargará a tu cuenta y podrás pagarlo en tu próxima compra.</span>
        `;
    }
}

function agregarAlCarrito(id) {
    if (!clienteRegistrado) {
        abrirRegistro();
        mostrarNotificacion("Por favor regístrate antes de agregar productos");
        return;
    }

    const producto = productos.find(p => p.id === id);
    let factor = 1;
    let presentacion = '';

    if (producto.porKilo) {
        const select = document.getElementById(`peso-${id}`);
        if (select) {
            factor = parseFloat(select.value);
            const opcionObj = opcionesKilos.find(o => o.factor === factor);
            presentacion = opcionObj ? opcionObj.texto : '1 kg';
        }
    }

    const cartKey = `${id}-${factor}`;
    const precioFinal = producto.precio * factor;
    const nombreConPeso = presentacion ? `${producto.nombre} (${presentacion})` : producto.nombre;
    const itemExistente = carrito.find(item => item.cartKey === cartKey);
    
    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({
            ...producto,
            productId: producto.id,
            cartKey,
            nombre: nombreConPeso,
            precio: precioFinal,
            cantidad: 1
        });
    }

    const btn = document.getElementById(`btn-${id}`);
    if (btn) {
        btn.classList.add('added');
        btn.innerHTML = '<i class="fas fa-check"></i> ¡Agregado!';
        setTimeout(() => {
            btn.classList.remove('added');
            btn.innerHTML = '<i class="fas fa-plus"></i> Agregar';
        }, 800);
    }

    openCartBtn.classList.remove('bounce');
    void openCartBtn.offsetWidth;
    openCartBtn.classList.add('bounce');

    mostrarNotificacion(`Agregaste "${nombreConPeso}"`);
    actualizarCarrito();
}

function cambiarCantidad(cartKey, delta) {
    const item = carrito.find(i => i.cartKey === cartKey);
    if (!item) return;
    item.cantidad += delta;
    if (item.cantidad <= 0) {
        carrito = carrito.filter(i => i.cartKey !== cartKey);
    }
    actualizarCarrito();
}

function vaciarCarrito() {
    if (carrito.length === 0) return;
    carrito = [];
    actualizarCarrito();
    mostrarNotificacion("Canasta vaciada");
}

function actualizarCarrito() {
    cartItemsContainer.innerHTML = '';
    let subtotalProductos = 0;
    let cantidadTotal = 0;
    const metaEnvioGratis = 50.00;

    if (carrito.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-state">
                <div class="empty-cart-icon"><i class="fas fa-shopping-basket"></i></div>
                <h4>Tu canasta está vacía</h4>
                <p>Explora nuestro catálogo y agrega tus productos peruanos favoritos.</p>
            </div>
        `;
    } else {
        carrito.forEach(item => {
            subtotalProductos += item.precio * item.cantidad;
            cantidadTotal += item.cantidad;

            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <img src="${item.img}" alt="${item.nombre}" class="cart-item-thumb" onerror="this.onerror=null; this.src='${imagenPendiente}';">
                <div class="cart-item-info">
                    <h4>${item.nombre}</h4>
                    <p>S/ ${(item.precio * item.cantidad).toFixed(2)}</p>
                </div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="cambiarCantidad('${item.cartKey}', -1)">-</button>
                    <span style="font-weight: 700; min-width: 20px; text-align: center; font-size: 0.86rem;">${item.cantidad}</span>
                    <button class="qty-btn" onclick="cambiarCantidad('${item.cartKey}', 1)">+</button>
                </div>
            `;
            cartItemsContainer.appendChild(div);
        });
    }

    const cartSubtitle = document.getElementById('cartSubtitle');
    if (cartSubtitle) {
        cartSubtitle.textContent = `${cantidadTotal} ${cantidadTotal === 1 ? 'producto seleccionado' : 'productos seleccionados'}`;
    }

    const shippingBox = document.getElementById('freeShippingBox');
    const shippingText = document.getElementById('shippingText');
    const shippingBarFill = document.getElementById('shippingBarFill');
    const shippingCostText = document.getElementById('shippingCostText');

    const porcentaje = Math.min((subtotalProductos / metaEnvioGratis) * 100, 100);
    if (shippingBarFill) shippingBarFill.style.width = `${porcentaje}%`;

    let costoDelivery = 0;
    if (subtotalProductos === 0) {
        shippingBox.classList.remove('unlocked');
        shippingText.innerHTML = `<i class="fas fa-truck"></i> Agrega <strong>S/ 50.00</strong> para obtener <strong>envío gratis</strong>`;
        shippingCostText.textContent = 'S/ 0.00';
        shippingCostText.classList.remove('free');
    } else if (subtotalProductos >= metaEnvioGratis) {
        shippingBox.classList.add('unlocked');
        shippingText.innerHTML = `<i class="fas fa-check-circle"></i> ¡Felicidades! Tienes <strong>ENVÍO GRATIS</strong>`;
        shippingCostText.textContent = 'GRATIS';
        shippingCostText.classList.add('free');
    } else {
        const faltante = metaEnvioGratis - subtotalProductos;
        costoDelivery = 5.00;
        shippingBox.classList.remove('unlocked');
        shippingText.innerHTML = `<i class="fas fa-truck"></i> Te faltan <strong>S/ ${faltante.toFixed(2)}</strong> para <strong>envío gratis</strong>`;
        shippingCostText.textContent = 'S/ 5.00';
        shippingCostText.classList.remove('free');
    }

    const totalFinal = subtotalProductos + costoDelivery;
    cartCount.textContent = cantidadTotal;
    cartTotal.textContent = `S/ ${totalFinal.toFixed(2)}`;
}

// ==========================================
// GENERAR BOLETA, GUARDAR EN REGISTRO ADMIN Y COMPARTIR
// ==========================================
function finalizarCompra() {
    if (!clienteRegistrado) {
        cerrarCarrito();
        abrirRegistro();
        mostrarNotificacion("Completa tu registro antes de confirmar el pedido");
        return;
    }

    if (carrito.length === 0) {
        mostrarNotificacion("Agrega productos a tu carrito primero");
        return;
    }

    let subtotal = 0;
    const itemsComprados = carrito.map(item => {
        const importe = item.precio * item.cantidad;
        subtotal += importe;
        return {
            productId: item.productId || item.id,
            cantidad: item.cantidad,
            nombre: item.nombre,
            importe: importe
        };
    });

    const delivery = subtotal >= 50 ? 0 : 5.00;
    const totalFinal = subtotal + delivery;

    // Validar límite de crédito si eligió pagar con Crédito Bodega
    asegurarRegistroCreditoCliente(clienteRegistrado);
    const cuentaCliente = clientesCredito[clienteRegistrado.correo];

    if (metodoPagoActual.includes('Crédito')) {
        const disponible = cuentaCliente.limite - cuentaCliente.usado;
        if (totalFinal > disponible) {
            mostrarNotificacion(`Crédito insuficiente. Disponible: S/ ${disponible.toFixed(2)}`);
            return;
        }
        cuentaCliente.usado += totalFinal;
        localStorage.setItem('bodegaCreditos', JSON.stringify(clientesCredito));
    }

    let correlativo = parseInt(localStorage.getItem('bodegaCorrelativo') || '100', 10) + 1;
    localStorage.setItem('bodegaCorrelativo', correlativo.toString());
    const numeroBoleta = `B001-${String(correlativo).padStart(6, '0')}`;

    const ahora = new Date();
    const fechaFormateada = ahora.toLocaleDateString('es-PE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    }) + ' ' + ahora.toLocaleTimeString('es-PE', {
        hour: '2-digit',
        minute: '2-digit'
    });

    const gananciaEstimada = subtotal * MARGEN_NETO_ESTIMADO;

    const registroBoleta = {
        numero: numeroBoleta,
        fecha: fechaFormateada,
        cliente: `${clienteRegistrado.nombres} ${clienteRegistrado.apellidos}`,
        telefono: clienteRegistrado.telefono,
        correo: clienteRegistrado.correo,
        direccion: `${clienteRegistrado.direccion} (${clienteRegistrado.distrito})`,
        pago: metodoPagoActual,
        items: itemsComprados,
        subtotal: subtotal,
        delivery: delivery,
        total: totalFinal,
        gananciaEstimada: gananciaEstimada,
        estado: 'Confirmado'
    };

    // Guardar en el historial del Administrador
    historialPedidos.unshift(registroBoleta);
    localStorage.setItem('bodegaPedidos', JSON.stringify(historialPedidos));

    // Guardar también en el Registro de Facturas y Boletas
    documentosCompra.unshift({
        tipo: "Boleta de Venta",
        numero: numeroBoleta,
        fecha: fechaFormateada,
        titular: registroBoleta.cliente,
        detalle: itemsComprados.map(i => `${i.cantidad}x ${i.nombre}`).join(', '),
        monto: totalFinal
    });
    localStorage.setItem('bodegaDocumentos', JSON.stringify(documentosCompra));

    ultimaBoletaGenerada = registroBoleta;
    mostrarVistaBoleta(registroBoleta);

    carrito = [];
    actualizarCarrito();
    cerrarCarrito();
}

function mostrarVistaBoleta(b) {
    ultimaBoletaGenerada = b;
    document.getElementById('boletaNumero').textContent = `N° ${b.numero}`;
    document.getElementById('boletaFecha').textContent = b.fecha;
    document.getElementById('boletaCliente').textContent = b.cliente;
    document.getElementById('boletaTelefono').textContent = b.telefono;
    document.getElementById('boletaCorreo').textContent = b.correo;
    document.getElementById('boletaDireccion').textContent = b.direccion;
    document.getElementById('boletaPago').textContent = b.pago;

    const boletaItemsTbody = document.getElementById('boletaItems');
    boletaItemsTbody.innerHTML = b.items.map(it => `
        <tr>
            <td><strong>${it.cantidad}x</strong></td>
            <td>${it.nombre}</td>
            <td style="text-align: right;">S/ ${it.importe.toFixed(2)}</td>
        </tr>
    `).join('');

    document.getElementById('boletaSubtotal').textContent = `S/ ${b.subtotal.toFixed(2)}`;
    document.getElementById('boletaDelivery').textContent = b.delivery === 0 ? 'GRATIS' : `S/ ${b.delivery.toFixed(2)}`;
    document.getElementById('boletaTotal').textContent = `S/ ${b.total.toFixed(2)}`;

    document.getElementById('receiptModal').classList.remove('hidden');
}

function compartirBoletaWhatsApp() {
    if (!ultimaBoletaGenerada) return;
    const b = ultimaBoletaGenerada;

    let mensaje = `*BOLETA ELECTRÓNICA - BODEGA Joshuar y Adriano*%0A`;
    mensaje += `*Comprobante:* ${b.numero}%0A`;
    mensaje += `*Fecha:* ${b.fecha}%0A%0A`;
    mensaje += `*DATOS DEL CLIENTE:*%0A`;
    mensaje += `• *Nombre:* ${b.cliente}%0A`;
    mensaje += `• *Celular:* ${b.telefono}%0A`;
    mensaje += `• *Correo:* ${b.correo}%0A`;
    mensaje += `• *Entrega:* ${b.direccion}%0A`;
    mensaje += `• *Método de pago:* ${b.pago}%0A%0A`;
    mensaje += `*PRODUCTOS COMPRADOS:*%0A`;

    b.items.forEach(item => {
        mensaje += `- ${item.cantidad}x ${item.nombre} (S/ ${item.importe.toFixed(2)})%0A`;
    });

    mensaje += `%0ASubtotal: S/ ${b.subtotal.toFixed(2)}`;
    mensaje += `%0ADelivery: ${b.delivery === 0 ? 'GRATIS' : 'S/ ' + b.delivery.toFixed(2)}`;
    mensaje += `%0A*TOTAL PAGADO: S/ ${b.total.toFixed(2)}*%0A%0A`;
    mensaje += `_¡Gracias por su preferencia!_`;

    const telefonoTienda = "51999999999";
    window.open(`https://wa.me/${telefonoTienda}?text=${mensaje}`, '_blank');
}

function imprimirBoleta() {
    window.print();
}

function cerrarBoleta() {
    document.getElementById('receiptModal').classList.add('hidden');
}

// ==========================================
// PANEL EXCLUSIVO DE ADMINISTRADOR
// ==========================================
function abrirLoginAdmin() {
    document.getElementById('adminPasswordInput').value = '';
    document.getElementById('adminLoginModal').classList.remove('hidden');
}

function cerrarLoginAdmin() {
    document.getElementById('adminLoginModal').classList.add('hidden');
}

document.getElementById('adminLoginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const clave = document.getElementById('adminPasswordInput').value.trim();
    if (clave === 'admin123' || clave === '2026') {
        cerrarLoginAdmin();
        abrirPanelAdmin();
        mostrarNotificacion("Acceso concedido al Panel de Administrador");
    } else {
        mostrarNotificacion("Clave incorrecta. Intenta con: admin123");
    }
});

function abrirPanelAdmin() {
    renderizarDashboardAdmin();
    document.getElementById('adminPanelModal').classList.remove('hidden');
}

function cerrarPanelAdmin() {
    document.getElementById('adminPanelModal').classList.add('hidden');
}

function cambiarTabAdmin(tabId, btn) {
    document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${tabId}`).classList.add('active');
}

function cambiarEstadoPedido(index, nuevoEstado) {
    historialPedidos[index].estado = nuevoEstado;
    localStorage.setItem('bodegaPedidos', JSON.stringify(historialPedidos));
    mostrarNotificacion(`Pedido ${historialPedidos[index].numero} actualizado a: ${nuevoEstado}`);
}

function verBoletaDesdeAdmin(index) {
    const pedido = historialPedidos[index];
    if (pedido) {
        mostrarVistaBoleta(pedido);
    }
}

function actualizarLimiteCredito(correo) {
    const inputLimite = document.getElementById(`lim-${correo}`);
    const nuevoLimite = parseFloat(inputLimite.value);
    if (isNaN(nuevoLimite) || nuevoLimite < 0) {
        mostrarNotificacion("Ingresa un límite válido en Soles");
        return;
    }
    clientesCredito[correo].limite = nuevoLimite;
    localStorage.setItem('bodegaCreditos', JSON.stringify(clientesCredito));
    renderizarDashboardAdmin();
    mostrarNotificacion("Límite de crédito actualizado");
}

function saldarDeudaCliente(correo) {
    if (!clientesCredito[correo]) return;
    clientesCredito[correo].usado = 0;
    localStorage.setItem('bodegaCreditos', JSON.stringify(clientesCredito));
    renderizarDashboardAdmin();
    mostrarNotificacion("Deuda de crédito liquidada a S/ 0.00");
}

document.getElementById('facturaCompraForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const ahora = new Date();
    const fecha = ahora.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' +
                  ahora.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });

    const nuevoDoc = {
        tipo: document.getElementById('docTipo').value,
        numero: document.getElementById('docSerie').value.trim(),
        fecha: fecha,
        titular: document.getElementById('docProveedor').value.trim(),
        detalle: document.getElementById('docDetalle').value.trim(),
        monto: parseFloat(document.getElementById('docMonto').value)
    };

    documentosCompra.unshift(nuevoDoc);
    localStorage.setItem('bodegaDocumentos', JSON.stringify(documentosCompra));
    e.target.reset();
    renderizarDashboardAdmin();
    mostrarNotificacion("Documento registrado correctamente");
});

function renderizarDashboardAdmin() {
    // 1. Calcular KPIs globales
    let ventasTotales = 0;
    let gananciaNetaTotal = 0;
    const pedidosValidos = historialPedidos.filter(p => p.estado !== 'Anulado');

    pedidosValidos.forEach(p => {
        ventasTotales += p.total;
        gananciaNetaTotal += (p.gananciaEstimada || (p.subtotal * MARGEN_NETO_ESTIMADO));
    });

    let creditoTotalUsado = 0;
    let creditoTotalLimite = 0;
    Object.values(clientesCredito).forEach(c => {
        creditoTotalUsado += c.usado;
        creditoTotalLimite += c.limite;
    });

    document.getElementById('kpiTotalVentas').textContent = `S/ ${ventasTotales.toFixed(2)}`;
    document.getElementById('kpiGananciaNeta').textContent = `S/ ${gananciaNetaTotal.toFixed(2)}`;
    document.getElementById('kpiTotalPedidos').textContent = `${historialPedidos.length} pedidos`;
    document.getElementById('kpiCreditoGlobal').textContent = `S/ ${creditoTotalUsado.toFixed(2)} / S/ ${creditoTotalLimite.toFixed(2)}`;

    // 2. Renderizar Tab 1: Gestión de Pedidos y Compras
    const pedidosBody = document.getElementById('adminPedidosBody');
    if (historialPedidos.length === 0) {
        pedidosBody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:1.5rem; color:#6b7280;">Aún no se han realizado compras en la tienda.</td></tr>`;
    } else {
        pedidosBody.innerHTML = historialPedidos.map((p, idx) => {
            const listaProductos = p.items.map(i => `• ${i.cantidad}x ${i.nombre}`).join('<br>');
            const ganancia = p.gananciaEstimada || (p.subtotal * MARGEN_NETO_ESTIMADO);
            return `
                <tr>
                    <td><strong>${p.numero}</strong><br><small style="color:#6b7280;">${p.fecha}</small></td>
                    <td><strong>${p.cliente}</strong><br><small>${p.telefono}</small><br><small style="color:#6b7280;">${p.direccion}</small></td>
                    <td style="font-size:0.76rem; line-height:1.4;">${listaProductos}</td>
                    <td><strong style="color:#1b5e20;">S/ ${p.total.toFixed(2)}</strong></td>
                    <td><strong style="color:#d97706;">S/ ${ganancia.toFixed(2)}</strong></td>
                    <td><small>${p.pago}</small></td>
                    <td>
                        <select class="status-select" onchange="cambiarEstadoPedido(${idx}, this.value)">
                            <option value="Confirmado" ${p.estado === 'Confirmado' ? 'selected' : ''}>Confirmado</option>
                            <option value="Preparando" ${p.estado === 'Preparando' ? 'selected' : ''}>Preparando</option>
                            <option value="En camino" ${p.estado === 'En camino' ? 'selected' : ''}>En camino</option>
                            <option value="Entregado" ${p.estado === 'Entregado' ? 'selected' : ''}>Entregado</option>
                            <option value="Anulado" ${p.estado === 'Anulado' ? 'selected' : ''}>Anulado</option>
                        </select>
                    </td>
                    <td>
                        <button type="button" class="btn-mini-boleta" onclick="verBoletaDesdeAdmin(${idx})">
                            <i class="fas fa-receipt"></i> Boleta
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    // 3. Calcular estadísticas por producto para Top Productos y Productos Hueso
    const conteoVentas = {};
    pedidosValidos.forEach(p => {
        p.items.forEach(item => {
            const key = item.productId || item.nombre;
            if (!conteoVentas[key]) {
                const prodCatalogo = productos.find(pr => pr.id === item.productId) || { nombre: item.nombre, etiqueta: 'General' };
                conteoVentas[key] = {
                    id: item.productId,
                    nombre: prodCatalogo.nombre,
                    etiqueta: prodCatalogo.etiqueta,
                    unidades: 0,
                    ingresos: 0
                };
            }
            conteoVentas[key].unidades += item.cantidad;
            conteoVentas[key].ingresos += item.importe;
        });
    });

    const rankingTop = Object.values(conteoVentas).sort((a, b) => b.ingresos - a.ingresos);
    const topBody = document.getElementById('adminTopBody');
    if (rankingTop.length === 0) {
        topBody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:1.5rem; color:#6b7280;">Realiza al menos una venta para generar el ranking de Top Productos.</td></tr>`;
    } else {
        topBody.innerHTML = rankingTop.map((item, idx) => `
            <tr>
                <td><strong>#${idx + 1}</strong></td>
                <td><strong>${item.nombre}</strong></td>
                <td>${item.etiqueta}</td>
                <td>${item.unidades} unid/paq</td>
                <td><strong style="color:#2e7d32;">S/ ${item.ingresos.toFixed(2)}</strong></td>
                <td><strong style="color:#d97706;">S/ ${(item.ingresos * MARGEN_NETO_ESTIMADO).toFixed(2)}</strong></td>
            </tr>
        `).join('');
    }

    // 4. Renderizar Tab 3: Reporte de Productos "Hueso" (0 ventas)
    const idsVendidos = new Set(rankingTop.map(r => r.id));
    const productosHueso = productos.filter(pr => !idsVendidos.has(pr.id));

    document.getElementById('huesoSummaryBar').innerHTML = `
        <i class="fas fa-info-circle"></i> Total en catálogo: <strong>${productos.length}</strong> productos • 
        Con rotación: <strong>${idsVendidos.size}</strong> • 
        Productos "Hueso" (0 ventas): <strong>${productosHueso.length}</strong>
    `;

    const huesoBody = document.getElementById('adminHuesoBody');
    huesoBody.innerHTML = productosHueso.map(pr => `
        <tr>
            <td>#PRD-${String(pr.id).padStart(3, '0')}</td>
            <td><strong>${pr.nombre}</strong></td>
            <td>${pr.etiqueta}</td>
            <td>S/ ${pr.precio.toFixed(2)}</td>
            <td><span style="background:#fee2e2; color:#991b1b; padding:2px 8px; border-radius:12px; font-weight:700; font-size:0.74rem;">0 vendidos</span></td>
            <td><small style="color:#4b5563;">Armar combo ahorro o aplicar 10% dcto.</small></td>
        </tr>
    `).join('');

    // 5. Renderizar Tab 4: Registro de Facturas y Boletas de Compra
    const compBody = document.getElementById('adminComprobantesBody');
    compBody.innerHTML = documentosCompra.map(doc => {
        const esBoletaVenta = doc.tipo === 'Boleta de Venta';
        const badgeStyle = esBoletaVenta
            ? 'background:#e8f5e9; color:#1b5e20;'
            : 'background:#e0f2fe; color:#075985;';
        return `
            <tr>
                <td><span style="${badgeStyle} padding:3px 8px; border-radius:8px; font-weight:700; font-size:0.74rem;">${doc.tipo}</span></td>
                <td><strong>${doc.numero}</strong></td>
                <td>${doc.fecha}</td>
                <td>${doc.titular}</td>
                <td style="font-size:0.76rem;">${doc.detalle}</td>
                <td><strong>S/ ${doc.monto.toFixed(2)}</strong></td>
            </tr>
        `;
    }).join('');

    // 6. Renderizar Tab 5: Límite de Crédito por Cliente
    const creditoBody = document.getElementById('adminCreditoBody');
    const listaCreditos = Object.values(clientesCredito);
    if (listaCreditos.length === 0) {
        creditoBody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:1.5rem; color:#6b7280;">No hay clientes registrados aún.</td></tr>`;
    } else {
        creditoBody.innerHTML = listaCreditos.map(c => {
            const disponible = Math.max(0, c.limite - c.usado);
            return `
                <tr>
                    <td><strong>${c.nombre}</strong></td>
                    <td>${c.telefono}<br><small style="color:#6b7280;">${c.correo}</small></td>
                    <td><strong>S/ ${c.limite.toFixed(2)}</strong></td>
                    <td><strong style="color:${c.usado > 0 ? '#dc2626' : '#374151'};">S/ ${c.usado.toFixed(2)}</strong></td>
                    <td><strong style="color:#2e7d32;">S/ ${disponible.toFixed(2)}</strong></td>
                    <td>
                        <div class="credit-edit-box">
                            <input type="number" id="lim-${c.correo}" value="${c.limite}" step="10" min="0">
                            <button type="button" onclick="actualizarLimiteCredito('${c.correo}')">Guardar</button>
                            ${c.usado > 0 ? `<button type="button" style="background:#2e7d32;" onclick="saldarDeudaCliente('${c.correo}')">Saldar</button>` : ''}
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }
}

function exportarReporteAdmin() {
    let texto = `REPORTE ADMINISTRATIVO - BODEGA JOSHUAR Y ADRIANO\n`;
    texto += `Fecha de emisión: ${new Date().toLocaleString('es-PE')}\n`;
    texto += `Total Pedidos: ${historialPedidos.length}\n`;
    const totalVentas = historialPedidos.reduce((acc, p) => acc + (p.estado !== 'Anulado' ? p.total : 0), 0);
    texto += `Ventas Totales: S/ ${totalVentas.toFixed(2)}\n`;
    texto += `Ganancia Neta Estimada: S/ ${(totalVentas * MARGEN_NETO_ESTIMADO).toFixed(2)}\n\n`;
    texto += `DETALLE DE PEDIDOS:\n`;
    historialPedidos.forEach(p => {
        texto += `- ${p.numero} | ${p.fecha} | ${p.cliente} | Total: S/ ${p.total.toFixed(2)} | Estado: ${p.estado}\n`;
    });

    const blob = new Blob([texto], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Reporte_Admin_Bodega_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
}

// ABRIR / CERRAR MODAL DEL CARRITO
const cartModal = document.getElementById('cartModal');
const overlay = document.getElementById('overlay');

openCartBtn.onclick = () => {
    cartModal.classList.add('open');
    overlay.classList.add('active');
};

const cerrarCarrito = () => {
    cartModal.classList.remove('open');
    overlay.classList.remove('active');
};

document.getElementById('closeCartBtn').onclick = cerrarCarrito;
overlay.onclick = cerrarCarrito;

// INICIALIZAR TIENDA
mostrarProductos(productos);
actualizarCarrito();