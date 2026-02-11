document.addEventListener('DOMContentLoaded', () => {
    cargarRutas();
    cargarNoticias();
    mostrarReportesGuardados();
    configurarInputsDinamicos();
    actualizarCampoDinamico("Quema");
});

function showSection(id) {
    const navbarCollapse = document.querySelector('.navbar-collapse');
    if (navbarCollapse.classList.contains('show')) {
        bootstrap.Collapse.getInstance(navbarCollapse).hide();
    }
    document.querySelectorAll('.content-section').forEach(s => s.classList.add('d-none'));
    const section = document.getElementById(id);
    if(section) section.classList.remove('d-none');
    window.scrollTo(0,0);
}

function configurarInputsDinamicos() {
    document.querySelectorAll('input[name="tipo"]').forEach(radio => {
        radio.addEventListener('change', (e) => actualizarCampoDinamico(e.target.value));
    });
}

function actualizarCampoDinamico(tipo) {
    const contenedor = document.getElementById('campoDinamico');
    let label = tipo === "Quema" ? "¿Qué material se quema?" : (tipo === "Basura" ? "¿Días acumulada?" : "¿Hora del fallo?");
    contenedor.innerHTML = `<label class="fw-bold mb-1 small text-success-custom">${label}</label><input type="text" id="detalleExtra" class="form-control rounded-pill mb-2 shadow-sm" required>`;
}

function cargarNoticias() {
    const news = [
        {
            title: "Plan de Emergencia Lagunillas", 
            url: "https://primeraedicioncol.com/gobierno-regional-y-nacional-activaran-plan-de-emergencia-ante-problemas-del-servicio-de-aseo-urbano-en-lagunillas/", 
            img: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=500&q=80"
        },
        {
            title: "Neutralizan Botadero Callejón Mérida", 
            url: "https://diarioelregionaldelzulia.com/neutralizan-botadero-clandestino-de-basura-en-el-callejon-merida-de-ciudad-ojeda/", 
            img: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=500&q=80"
        },
        {
            title: "Sustancia Tóxica en La Cañada", 
            url: "https://primeraedicioncol.com/zulia-determinan-la-sustancia-que-provoco-intoxicacion-en-escuela-de-la-canada-de-urdaneta/", 
            img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=500&q=80"
        }
    ];
    const grid = document.getElementById('newsGrid');
    grid.innerHTML = news.map(n => `
        <div class="col-md-4">
            <div class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                <div class="news-image-container">
                    <img src="${n.img}" alt="${n.title}">
                </div>
                <div class="card-body text-center p-3">
                    <h6 class="fw-bold mb-3" style="min-height: 45px;">${n.title}</h6>
                    <a href="${n.url}" target="_blank" class="btn btn-outline-success rounded-pill btn-sm w-100 fw-bold">Leer más</a>
                </div>
            </div>
        </div>
    `).join('');
}

function cargarRutas() {
    const rutas = [
        {p: "P. Libertad", d: "Av. Cristóbal Colón."},
        {p: "P. Paraute", d: "Las Morochas I y II."},
        {p: "P. Alonso", d: "Carretera L."},
        {p: "P. Tamare", d: "Urb. Tamare."},
        {p: "P. El Danto", d: "Complejo Habitacional."},
        {p: "P. Venezuela", d: "Barrio Libertad."},
        {p: "Sector Rural", d: "Hacienda La Victoria."},
        {p: "Z. Industrial", d: "Av. Intercomunal."}
    ];
    document.getElementById('rutasGrid').innerHTML = rutas.map(r => `
        <div class="col-6 col-md-3">
            <div class="p-3 border rounded-4 bg-white shadow-sm h-100 text-start border-start border-4 border-success-custom">
                <strong class="text-success-custom" style="font-size:0.9rem;">${r.p}</strong><br>
                <small class="text-muted" style="font-size:0.75rem;">${r.d}</small>
            </div>
        </div>
    `).join('');
}

document.getElementById('formDenuncia').addEventListener('submit', function(e) {
    e.preventDefault();
    const reader = new FileReader();
    reader.onload = function(event) {
        const reporte = {
            id: Date.now(),
            nombre: document.getElementById('nombre').value,
            lugar: document.getElementById('ubicacion').value,
            tipo: document.querySelector('input[name="tipo"]:checked').value,
            extra: document.getElementById('detalleExtra').value,
            foto: event.target.result,
            fecha: new Date().toLocaleDateString()
        };
        let reportes = JSON.parse(localStorage.getItem('ecovigia_db')) || [];
        reportes.unshift(reporte);
        localStorage.setItem('ecovigia_db', JSON.stringify(reportes));
        mostrarReportesGuardados();
        bootstrap.Modal.getInstance(document.getElementById('modalDenuncia')).hide();
        document.getElementById('formDenuncia').reset();
        showSection('reportes');
    };
    reader.readAsDataURL(document.getElementById('fotoArchivo').files[0]);
});

function mostrarReportesGuardados() {
    const reportes = JSON.parse(localStorage.getItem('ecovigia_db')) || [];
    const grid = document.getElementById('muroGrid');
    grid.innerHTML = reportes.length ? reportes.map(rep => `
        <div class="col-md-4"><div class="card p-2 border-0 shadow-sm rounded-4">
            <img src="${rep.foto}" class="rounded-4 mb-2" style="height:150px; object-fit:cover;">
            <div class="d-flex justify-content-between small mb-1"><span class="badge bg-success-custom">${rep.tipo}</span><span>${rep.fecha}</span></div>
            <h6 class="fw-bold mb-0">${rep.nombre}</h6><p class="small text-danger mb-0">${rep.lugar}</p>
        </div></div>`).join('') : '<p class="text-center w-100 py-5">No hay reportes.</p>';
}