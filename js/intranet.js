
(function () {
  const sessionActive = sessionStorage.getItem("utec_session_active") === "true";
  let registro = null;

  try {
    const raw = localStorage.getItem("utec_matricula_data");
    registro = raw ? JSON.parse(raw) : null;
  } catch (_err) {
    registro = null;
  }

  if (!sessionActive || !registro) {
    alert("Acceso restringido: debes iniciar sesión con tus credenciales de matrícula para ingresar a la Intranet.");
    window.location.href = "login.html";
    return;
  }

  const dp = registro.datosPersonales;
  const car = registro.carrera;
  const res = registro.resumen;

  // Saludo y constancia
  document.getElementById("intraWelcome").textContent = `Bienvenido(a), ${dp.nombre} ${dp.apellidoPaterno}`;
  document.getElementById("intraSubtitle").textContent = `Matriculado(a) en ${car.nombre} · ${registro.fechaMatricula}`;
  document.getElementById("intraCodeBadge").textContent = `Constancia: ${registro.codigoConstancia}`;

  // KPIs
  document.getElementById("kpiCarrera").textContent = car.nombre;
  document.getElementById("kpiCursos").textContent = `${res.totalCursos} curso(s)`;
  document.getElementById("kpiCreditos").textContent = `${res.totalCreditos} créditos`;
  document.getElementById("kpiTotal").textContent = formatoSoles(res.totalPagar);

  // Datos personales completos dentro del menú desplegable
  const personalFields = [
    ["Nombre completo", `${dp.nombre} ${dp.apellidoPaterno} ${dp.apellidoMaterno}`],
    ["Edad", `${dp.edad} años`],
    ["DNI", dp.dni],
    ["Correo Electrónico", dp.correo],
    ["Teléfono Celular", dp.celular],
    ["Teléfono Fijo", dp.fijo],
    ["Usuario de Intranet", registro.credenciales.usuario],
    ["Fecha de Matrícula", registro.fechaMatricula]
  ];

  document.getElementById("intraPersonalGrid").innerHTML = personalFields.map(([lbl, val]) => `
    <div class="summary-item">
      <strong>${escaparHTML(lbl)}</strong>
      <span>${escaparHTML(val)}</span>
    </div>
  `).join("");

  // Detalle de carrera y cursos
  document.getElementById("intraRateBadge").textContent = `${formatoSoles(car.costoCredito)} / crédito`;
  document.getElementById("intraCareerDesc").textContent = car.descripcion || "";

  document.getElementById("intraCoursesBody").innerHTML = registro.cursos.map((c) => {
    const badgeCls = c.ciclo === 1 ? "badge-c1" : "badge-c2";
    return `
      <tr>
        <td><strong>${escaparHTML(c.codigo)}</strong></td>
        <td>${escaparHTML(c.nombre)}</td>
        <td><span class="badge ${badgeCls}">Ciclo ${c.ciclo}</span></td>
        <td>${escaparHTML(c.horarioTexto)}</td>
        <td>${c.creditos}</td>
        <td><strong>${formatoSoles(c.creditos * car.costoCredito)}</strong></td>
      </tr>
    `;
  }).join("");

  document.getElementById("intraCoursesFoot").innerHTML = `
    <tr>
      <td colspan="4">Ciclo 1: ${res.cursosC1} curso(s) · ${res.creditosC1} créd.</td>
      <td>${res.creditosC1}</td>
      <td>${formatoSoles(res.totalC1)}</td>
    </tr>
    <tr>
      <td colspan="4">Ciclo 2: ${res.cursosC2} curso(s) · ${res.creditosC2} créd.</td>
      <td>${res.creditosC2}</td>
      <td>${formatoSoles(res.totalC2)}</td>
    </tr>
    <tr style="background:#0d2b4e;color:#ffffff;">
      <td colspan="4" style="color:#ffffff;">TOTAL GENERAL (${res.totalCursos} cursos matriculados)</td>
      <td style="color:#67e8f9;">${res.totalCreditos}</td>
      <td style="color:#67e8f9;">${formatoSoles(res.totalPagar)}</td>
    </tr>
  `;

  // Tabla semanal
  document.getElementById("intraScheduleTable").innerHTML = construirTablaHorarioHTML(registro.cursos);

  // Comprobante de pago
  const payWrap = document.getElementById("intraPaymentContent");
  const imgHtml = registro.pago && registro.pago.dataUrl
    ? `<img src="${registro.pago.dataUrl}" alt="Comprobante de pago" style="width:120px;height:120px;object-fit:cover;border-radius:10px;border:1.5px solid var(--border);">`
    : `<div style="width:100px;height:100px;border-radius:10px;background:var(--ok-bg);border:1.5px solid var(--ok-border);display:grid;place-items:center;color:var(--ok);font-weight:800;font-size:0.8rem;text-align:center;padding:8px;">Pago validado</div>`;

  payWrap.innerHTML = `
    ${imgHtml}
    <div>
      <strong style="color:var(--utec-navy);display:block;font-size:1rem;">${escaparHTML(registro.pago.nombre || "Comprobante registrado")}</strong>
      <span style="color:var(--text-muted);font-size:0.88rem;">Tamaño: ${escaparHTML(registro.pago.tamanoTexto || "Verificado")} · Estado: Registrado al momento de la matrícula.</span>
    </div>
  `;

  // Imprimir / Cerrar sesión
  document.getElementById("btnPrintIntranet").addEventListener("click", () => window.print());
  document.getElementById("btnLogout").addEventListener("click", () => {
    sessionStorage.removeItem("utec_session_active");
    window.location.href = "login.html";
  });
})();
