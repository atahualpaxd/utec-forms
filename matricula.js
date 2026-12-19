
(function () {
  // Referencias DOM - Sección A
  const fields = {
    nombre: document.getElementById("nombre"),
    apellidoPaterno: document.getElementById("apellidoPaterno"),
    apellidoMaterno: document.getElementById("apellidoMaterno"),
    edad: document.getElementById("edad"),
    celular: document.getElementById("celular"),
    fijo: document.getElementById("fijo"),
    dni: document.getElementById("dni"),
    correo: document.getElementById("correo")
  };

  const countersUI = {
    edad: document.getElementById("counter-edad"),
    celular: document.getElementById("counter-celular"),
    fijo: document.getElementById("counter-fijo"),
    dni: document.getElementById("counter-dni")
  };

  // Referencias DOM - Secciones B, C, D
  const careerRadioGrid = document.getElementById("careerRadioGrid");
  const btnLimpiarCarrera = document.getElementById("btnLimpiarCarrera");
  const activeCareerBanner = document.getElementById("activeCareerBanner");
  const ciclo1List = document.getElementById("ciclo1List");
  const ciclo2List = document.getElementById("ciclo2List");
  const badgeC1 = document.getElementById("badgeC1");
  const badgeC2 = document.getElementById("badgeC2");

  // Contadores readonly
  const ro = {
    c1Cursos: document.getElementById("c1Cursos"),
    c1Creditos: document.getElementById("c1Creditos"),
    c1Total: document.getElementById("c1Total"),
    c2Cursos: document.getElementById("c2Cursos"),
    c2Creditos: document.getElementById("c2Creditos"),
    c2Total: document.getElementById("c2Total"),
    totalCursos: document.getElementById("totalCursos"),
    totalCreditos: document.getElementById("totalCreditos"),
    totalPagar: document.getElementById("totalPagar")
  };

  // Pago y acciones
  const pagoInput = document.getElementById("pagoInput");
  const btnSubirPago = document.getElementById("btnSubirPago");
  const btnSubirPagoGrid = document.getElementById("btnSubirPagoGrid");
  const btnQuitarPago = document.getElementById("btnQuitarPago");
  const paymentStatusBox = document.getElementById("paymentStatusBox");
  const paymentThumb = document.getElementById("paymentThumb");
  const paymentFileMeta = document.getElementById("paymentFileMeta");

  const btnMostrar = document.getElementById("btnMostrar");
  const btnPDF = document.getElementById("btnPDF");
  const btnLimpiarTodo = document.getElementById("btnLimpiarTodo");
  const btnVerHorario = document.getElementById("btnVerHorario");
  const btnMatricularme = document.getElementById("btnMatricularme");

  const summaryOutput = document.getElementById("summaryOutput");
  const scheduleOutput = document.getElementById("scheduleOutput");

  // Modal de celebración y confeti
  const celebrationModal = document.getElementById("celebrationModal");
  const confettiCanvas = document.getElementById("confettiCanvas");
  const celebMsg = document.getElementById("celebMsg");
  const celebUser = document.getElementById("celebUser");
  const celebPass = document.getElementById("celebPass");
  const celebCareer = document.getElementById("celebCareer");
  const celebTotal = document.getElementById("celebTotal");
  const countdownNum = document.getElementById("countdownNum");
  const redirectNote = document.getElementById("redirectNote");
  const btnPauseRedirect = document.getElementById("btnPauseRedirect");

  // Estado en memoria
  let selectedCareerId = null;
  let displayedCareerId = UTEC_DATA.carreras[0].id; // Malla referencial inicial
  let selectedCourses = []; // Objetos curso completos
  let pagoState = {
    registrado: false,
    nombre: "",
    tamanoTexto: "",
    dataUrl: "",
    previewUrl: ""
  };

  // Protección contra bucles de alerta al hacer clic en botones de acción/navegación
  let bypassBlur = false;
  let suppressBlurUntil = 0;
  let redirectTimer = null;
  let confettiAnimId = null;

  document.querySelectorAll(
    "#btnLimpiarTodo, #btnLimpiarCarrera, #btnPDF, #btnMostrar, #btnVerHorario, #btnSubirPago, #btnSubirPagoGrid, #btnQuitarPago, #btnMatricularme, .site-header a"
  ).forEach((el) => {
    el.addEventListener("pointerdown", () => { bypassBlur = true; });
    el.addEventListener("mousedown", () => { bypassBlur = true; });
    el.addEventListener("click", () => { setTimeout(() => { bypassBlur = false; }, 120); });
  });
  window.addEventListener("pointerup", () => { setTimeout(() => { bypassBlur = false; }, 160); });

  // -------------------------------------------------------------------------
  // 1. Restricciones de longitud y tipo en tiempo real (Sección A)
  // -------------------------------------------------------------------------
  function attachNumericLimit(inputEl, maxLen, counterEl, isCompleteFn) {
    function sync() {
      const cleaned = inputEl.value.replace(/\D/g, "").slice(0, maxLen);
      if (inputEl.value !== cleaned) {
        inputEl.value = cleaned;
      }
      if (counterEl) {
        counterEl.textContent = `${cleaned.length}/${maxLen}`;
        const complete = isCompleteFn(cleaned);
        counterEl.classList.toggle("ok", complete);
      }
    }
    inputEl.addEventListener("input", sync);
    inputEl.addEventListener("keydown", (e) => {
      // Permitir teclas de control, navegación, copiar/pegar/seleccionar
      const allowed = [
        "Backspace", "Delete", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown",
        "Tab", "Home", "End", "Enter"
      ];
      if (allowed.includes(e.key) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (!/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        return;
      }
      // Bloquear si ya llegó al máximo y no hay texto seleccionado para reemplazar
      const selLen = (inputEl.selectionEnd || 0) - (inputEl.selectionStart || 0);
      if (inputEl.value.length >= maxLen && selLen === 0) {
        e.preventDefault();
      }
    });
    sync();
  }

  attachNumericLimit(fields.edad, 2, countersUI.edad, (v) => v.length > 0 && Number(v) >= 16);
  attachNumericLimit(fields.celular, 9, countersUI.celular, (v) => /^9\d{8}$/.test(v));
  attachNumericLimit(fields.fijo, 6, countersUI.fijo, (v) => /^\d{6}$/.test(v));
  attachNumericLimit(fields.dni, 8, countersUI.dni, (v) => /^\d{8}$/.test(v));

  fields.correo.addEventListener("input", () => {
    const sinEspacios = fields.correo.value.replace(/\s/g, "").slice(0, 80);
    if (fields.correo.value !== sinEspacios) fields.correo.value = sinEspacios;
  });

  // -------------------------------------------------------------------------
  // 2. Validación inmediata en blur (alerta exacta + borrado + devolver foco)
  // -------------------------------------------------------------------------
  const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+(?:\s+[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+)*$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validateFieldValue(key, rawValue) {
    const val = rawValue.trim();
    if (!val) return { ok: true, empty: true, msg: "" };

    switch (key) {
      case "nombre":
        if (val.length < 2 || !nameRegex.test(val)) {
          return { ok: false, msg: "Error en Nombre: Ingresa solo letras (mínimo 2 caracteres), sin números ni símbolos." };
        }
        return { ok: true };
      case "apellidoPaterno":
        if (val.length < 2 || !nameRegex.test(val)) {
          return { ok: false, msg: "Error en Apellido Paterno: Ingresa solo letras (mínimo 2 caracteres), sin números ni símbolos." };
        }
        return { ok: true };
      case "apellidoMaterno":
        if (val.length < 2 || !nameRegex.test(val)) {
          return { ok: false, msg: "Error en Apellido Materno: Ingresa solo letras (mínimo 2 caracteres), sin números ni símbolos." };
        }
        return { ok: true };
      case "edad": {
        if (!/^\d+$/.test(val)) {
          return { ok: false, msg: "Error en Edad: Ingresa únicamente números." };
        }
        const n = parseInt(val, 10);
        if (n < 16) {
          return { ok: false, msg: "Error en Edad: La edad mínima permitida para matricularse es de 16 años." };
        }
        return { ok: true };
      }
      case "celular":
        if (!/^\d+$/.test(val)) {
          return { ok: false, msg: "Error en Teléfono Celular: Ingresa únicamente dígitos numéricos." };
        }
        if (!val.startsWith("9")) {
          return { ok: false, msg: "Error en Teléfono Celular: Debe empezar obligatoriamente con el dígito 9 (formato Perú) y tener 9 dígitos." };
        }
        if (val.length !== 9) {
          return { ok: false, msg: "Error en Teléfono Celular: Debe contener exactamente 9 dígitos numéricos." };
        }
        return { ok: true };
      case "fijo":
        if (!/^\d{6}$/.test(val)) {
          return { ok: false, msg: "Error en Teléfono Fijo: Debe contener exactamente 6 dígitos numéricos." };
        }
        return { ok: true };
      case "dni":
        if (!/^\d{8}$/.test(val)) {
          return { ok: false, msg: "Error en DNI: Debe contener exactamente 8 dígitos numéricos (puede iniciar con cero)." };
        }
        return { ok: true };
      case "correo":
        if (!val.includes("@")) {
          return { ok: false, msg: "Error en Correo Electrónico: Debe incluir obligatoriamente el símbolo @." };
        }
        if (!emailRegex.test(val)) {
          return { ok: false, msg: "Error en Correo Electrónico: Ingresa un correo válido (ejemplo: alumno@utec.edu.pe)." };
        }
        return { ok: true };
      default:
        return { ok: true };
    }
  }

  function updateCounterForKey(key) {
    const mapMax = { edad: 2, celular: 9, fijo: 6, dni: 8 };
    if (!mapMax[key]) return;
    countersUI[key].textContent = `${fields[key].value.length}/${mapMax[key]}`;
    countersUI[key].classList.remove("ok");
  }

  Object.keys(fields).forEach((key) => {
    const el = fields[key];
    el.addEventListener("blur", () => {
      if (bypassBlur || Date.now() < suppressBlurUntil) return;
      const raw = el.value;
      // Si el usuario dejó espacios en blanco solamente, también es dato inválido
      if (raw.length > 0 && raw.trim().length === 0) {
        triggerBlurError(key, el, "Error de validación: El campo no puede contener solo espacios en blanco.");
        return;
      }
      const res = validateFieldValue(key, raw);
      if (!res.ok) {
        triggerBlurError(key, el, res.msg);
      } else if (!res.empty) {
        el.classList.remove("is-error");
        el.classList.add("is-valid");
      } else {
        el.classList.remove("is-valid");
      }
    });
    el.addEventListener("input", () => {
      el.classList.remove("is-error");
      if (el.value.trim() === "") el.classList.remove("is-valid");
    });
  });

  function triggerBlurError(key, el, message) {
    suppressBlurUntil = Date.now() + 260;
    alert(message);
    el.value = "";
    el.classList.remove("is-valid");
    el.classList.add("is-error");
    updateCounterForKey(key);
    setTimeout(() => {
      suppressBlurUntil = Date.now() + 180;
      el.focus();
    }, 15);
  }

  // -------------------------------------------------------------------------
  // 3. Sección B: Render de las 9 carreras (input type="radio")
  // -------------------------------------------------------------------------
  function renderCareerRadios() {
    careerRadioGrid.innerHTML = UTEC_DATA.carreras.map((c) => `
      <label class="career-radio-label" data-career-label="${c.id}">
        <input type="radio" name="carrera" value="${c.id}">
        <div class="career-radio-info">
          <strong>${escaparHTML(c.nombre)}</strong>
          <span class="rate">${formatoSoles(c.costoCredito)} / crédito</span>
          <small>${escaparHTML(c.categoria)} · 9 cursos C1 + 9 cursos C2</small>
        </div>
      </label>
    `).join("");

    careerRadioGrid.querySelectorAll('input[name="carrera"]').forEach((radio) => {
      radio.addEventListener("change", () => seleccionarCarrera(radio.value, true));
    });
  }

  function seleccionarCarrera(careerId, userInitiated) {
    const carrera = UTEC_DATA.carreras.find((c) => c.id === careerId);
    if (!carrera) return;

    const cambioReal = selectedCareerId !== null && selectedCareerId !== careerId;
    const habiaCursos = selectedCourses.length > 0;

    selectedCareerId = careerId;
    displayedCareerId = careerId;

    // Resaltar tarjeta radio activa
    careerRadioGrid.querySelectorAll(".career-radio-label").forEach((lbl) => {
      lbl.classList.toggle("selected", lbl.getAttribute("data-career-label") === careerId);
    });
    const radioEl = careerRadioGrid.querySelector(`input[value="${careerId}"]`);
    if (radioEl) radioEl.checked = true;

    // Si el estudiante cambió de carrera, reiniciar selección previa para evitar cruces de planes
    if (cambioReal) {
      selectedCourses = [];
    }

    renderCoursesForCareer(carrera);
    updateBanner(carrera, cambioReal && habiaCursos && userInitiated);
    recalcularTotales();

    if (scheduleOutput.classList.contains("visible")) {
      renderSchedule();
    }
    if (summaryOutput.classList.contains("visible")) {
      renderSummary();
    }
  }

  function updateBanner(carrera, resetNotice) {
    activeCareerBanner.classList.remove("empty", "courses-switch-flash");
    void activeCareerBanner.offsetWidth; // Reiniciar animación CSS
    if (!carrera) {
      activeCareerBanner.classList.add("empty");
      activeCareerBanner.innerHTML =
        '<span><strong>Vista previa referencial:</strong> selecciona tu carrera en la Sección B para activar sus cursos propios del Ciclo 1 y Ciclo 2 y habilitar el cálculo de costos.</span>';
      return;
    }
    const extra = resetNotice
      ? ' <span class="badge badge-c1" style="margin-left:8px;">Cursos actualizados; selección previa reiniciada</span>'
      : "";
    activeCareerBanner.classList.add("courses-switch-flash");
    activeCareerBanner.innerHTML = `
      <span><strong>Plan activo:</strong> ${escaparHTML(carrera.nombre)} — Costo por crédito: <strong>${formatoSoles(carrera.costoCredito)}</strong>.${extra}</span>
      <span class="badge badge-ok">18 cursos cargados</span>
    `;
  }

  btnLimpiarCarrera.addEventListener("click", () => {
    limpiarSeccionCarrera();
  });

  function limpiarSeccionCarrera() {
    selectedCareerId = null;
    selectedCourses = [];
    careerRadioGrid.querySelectorAll('input[name="carrera"]').forEach((r) => { r.checked = false; });
    careerRadioGrid.querySelectorAll(".career-radio-label").forEach((lbl) => { lbl.classList.remove("selected"); });
    displayedCareerId = UTEC_DATA.carreras[0].id;
    renderCoursesForCareer(UTEC_DATA.carreras[0], true);
    updateBanner(null, false);
    recalcularTotales();
    if (scheduleOutput.classList.contains("visible")) renderSchedule();
    if (summaryOutput.classList.contains("visible")) renderSummary();
  }

  // -------------------------------------------------------------------------
  // 4. Sección C: Cursos dinámicos Ciclo 1 & Ciclo 2 + Detección de cruces
  // -------------------------------------------------------------------------
  function renderCoursesForCareer(carrera, esVistaPrevia = false) {
    const costo = carrera.costoCredito;

    function buildHtml(listaCursos, cycleNum) {
      return listaCursos.map((curso) => {
        const isChecked = !esVistaPrevia && selectedCourses.some((s) => s.codigo === curso.codigo);
        const clsChecked = isChecked ? (cycleNum === 1 ? "checked-c1" : "checked-c2") : "";
        const precioCurso = curso.creditos * costo;
        return `
          <label class="course-item ${clsChecked}" data-course-code="${curso.codigo}">
            <input type="checkbox"
                   value="${curso.codigo}"
                   data-ciclo="${cycleNum}"
                   ${isChecked ? "checked" : ""}>
            <div class="course-info">
              <div class="course-title-row">
                <strong>${escaparHTML(curso.nombre)}</strong>
                <span class="course-code">${escaparHTML(curso.codigo)}</span>
              </div>
              <div class="course-details">
                <span>${escaparHTML(curso.horarioTexto)}</span>
                <span>${curso.creditos} créditos</span>
                <span class="cost-tag">${esVistaPrevia ? "Costo ref.: " : ""}${formatoSoles(precioCurso)}</span>
              </div>
            </div>
          </label>
        `;
      }).join("");
    }

    ciclo1List.innerHTML = buildHtml(carrera.ciclo1, 1);
    ciclo2List.innerHTML = buildHtml(carrera.ciclo2, 2);
    badgeC1.textContent = `${carrera.ciclo1.length} cursos`;
    badgeC2.textContent = `${carrera.ciclo2.length} cursos`;

    const allCursos = [...carrera.ciclo1, ...carrera.ciclo2];
    document.querySelectorAll('#fieldsetC input[type="checkbox"]').forEach((chk) => {
      chk.addEventListener("change", () => manejarCambioCurso(chk, allCursos));
    });
  }

  function manejarCambioCurso(chk, listaCursosCarrera) {
    if (!selectedCareerId) {
      chk.checked = false;
      alert("Primero debes seleccionar una carrera en la Sección B para activar sus cursos y calcular costos.");
      return;
    }

    const codigo = chk.value;
    const curso = listaCursosCarrera.find((c) => c.codigo === codigo);
    if (!curso) return;

    const itemLabel = chk.closest(".course-item");

    if (chk.checked) {
      // Buscar cruce contra TODOS los cursos ya seleccionados (mismo ciclo o entre ambos ciclos)
      const conflicto = selectedCourses.find((elegido) => hayCruceHorario(curso, elegido));
      if (conflicto) {
        chk.checked = false;
        alert(
          "CRUCE DE HORARIO DETECTADO\n\n" +
          `El curso seleccionado: "${curso.nombre}" (${curso.codigo}, Ciclo ${curso.ciclo})\n` +
          `Horario: ${curso.horarioTexto}\n\n` +
          `se cruza con el curso ya elegido: "${conflicto.nombre}" (${conflicto.codigo}, Ciclo ${conflicto.ciclo})\n` +
          `Horario: ${conflicto.horarioTexto}\n\n` +
          `Se desmarcará la última selección y se conservará "${conflicto.nombre}".`
        );
        return;
      }
      selectedCourses.push(curso);
      itemLabel.classList.add(curso.ciclo === 1 ? "checked-c1" : "checked-c2");
    } else {
      selectedCourses = selectedCourses.filter((c) => c.codigo !== codigo);
      itemLabel.classList.remove("checked-c1", "checked-c2");
    }

    recalcularTotales();
    if (scheduleOutput.classList.contains("visible")) renderSchedule();
    if (summaryOutput.classList.contains("visible")) renderSummary();
  }

  function getSelectedCareerObj() {
    return UTEC_DATA.carreras.find((c) => c.id === selectedCareerId) || null;
  }

  function recalcularTotales() {
    const carrera = getSelectedCareerObj();
    const costoCred = carrera ? carrera.costoCredito : 0;

    const c1 = selectedCourses.filter((c) => c.ciclo === 1);
    const c2 = selectedCourses.filter((c) => c.ciclo === 2);

    const cred1 = c1.reduce((acc, c) => acc + c.creditos, 0);
    const cred2 = c2.reduce((acc, c) => acc + c.creditos, 0);
    const tot1 = cred1 * costoCred;
    const tot2 = cred2 * costoCred;

    ro.c1Cursos.value = String(c1.length);
    ro.c1Creditos.value = String(cred1);
    ro.c1Total.value = formatoSoles(tot1);

    ro.c2Cursos.value = String(c2.length);
    ro.c2Creditos.value = String(cred2);
    ro.c2Total.value = formatoSoles(tot2);

    ro.totalCursos.value = String(c1.length + c2.length);
    ro.totalCreditos.value = String(cred1 + cred2);
    ro.totalPagar.value = formatoSoles(tot1 + tot2);
  }

  // -------------------------------------------------------------------------
  // 5. Subir Pago (imagen de comprobante + compresión segura para localStorage)
  // -------------------------------------------------------------------------
  function abrirSelectorPago() {
    pagoInput.click();
  }

  btnSubirPago.addEventListener("click", abrirSelectorPago);
  btnSubirPagoGrid.addEventListener("click", abrirSelectorPago);

  pagoInput.addEventListener("change", () => {
    const file = pagoInput.files && pagoInput.files[0];
    if (!file) return;
    if (!file.type || !file.type.startsWith("image/")) {
      alert("Formato no válido: debes seleccionar una imagen (JPG, PNG, WEBP, etc.) de tu comprobante de pago.");
      pagoInput.value = "";
      return;
    }

    const sizeKB = Math.max(1, Math.round(file.size / 1024));
    const reader = new FileReader();
    reader.onload = (ev) => {
      const fullDataUrl = ev.target.result;
      comprimirImagenDataUrl(fullDataUrl, 480, 0.72, (thumbDataUrl) => {
        pagoState = {
          registrado: true,
          nombre: file.name,
          tamanoTexto: sizeKB >= 1024 ? `${(sizeKB / 1024).toFixed(2)} MB` : `${sizeKB} KB`,
          dataUrl: thumbDataUrl,
          previewUrl: fullDataUrl
        };
        paymentThumb.src = fullDataUrl;
        paymentFileMeta.textContent = `${file.name} (${pagoState.tamanoTexto})`;
        paymentStatusBox.classList.add("visible");
        if (summaryOutput.classList.contains("visible")) renderSummary();
      });
    };
    reader.readAsDataURL(file);
  });

  function comprimirImagenDataUrl(dataUrl, maxWidth, quality, cb) {
    const img = new Image();
    img.onload = () => {
      try {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        cb(canvas.toDataURL("image/jpeg", quality));
      } catch (_err) {
        cb("");
      }
    };
    img.onerror = () => cb("");
    img.src = dataUrl;
  }

  btnQuitarPago.addEventListener("click", limpiarPago);

  function limpiarPago() {
    pagoInput.value = "";
    pagoState = { registrado: false, nombre: "", tamanoTexto: "", dataUrl: "", previewUrl: "" };
    paymentThumb.removeAttribute("src");
    paymentFileMeta.textContent = "";
    paymentStatusBox.classList.remove("visible");
    if (summaryOutput.classList.contains("visible")) renderSummary();
  }

  // -------------------------------------------------------------------------
  // 6. Botón 1: Mostrar (sin scrollbars ni líneas ocultas + faltantes en rojo)
  // -------------------------------------------------------------------------
  function renderSummary() {
    const defs = [
      { key: "nombre", label: "Nombre" },
      { key: "apellidoPaterno", label: "Apellido Paterno" },
      { key: "apellidoMaterno", label: "Apellido Materno" },
      { key: "edad", label: "Edad" },
      { key: "celular", label: "Teléfono Celular" },
      { key: "fijo", label: "Teléfono Fijo" },
      { key: "dni", label: "DNI" },
      { key: "correo", label: "Correo Electrónico" }
    ];

    const personalCards = defs.map((d) => {
      const el = fields[d.key];
      const val = el.value.trim();
      const falta = val === "";
      if (falta) {
        el.classList.add("is-error");
        el.classList.remove("is-valid");
      }
      return `
        <div class="summary-item ${falta ? "missing" : ""}">
          <strong>${escaparHTML(d.label)}</strong>
          <span>${falta ? "⚠ Falta completar este campo" : escaparHTML(val)}</span>
        </div>
      `;
    }).join("");

    const carrera = getSelectedCareerObj();
    const carreraHtml = carrera
      ? `<div class="summary-item" style="grid-column:1 / -1;">
           <strong>Carrera Seleccionada</strong>
           <span>${escaparHTML(carrera.nombre)} — ${formatoSoles(carrera.costoCredito)} por crédito</span>
         </div>`
      : `<div class="summary-item missing" style="grid-column:1 / -1;">
           <strong>Carrera Seleccionada</strong>
           <span>⚠ Falta seleccionar una carrera en la Sección B</span>
         </div>`;

    let cursosHtml = "";
    if (selectedCourses.length === 0) {
      cursosHtml = `<div class="summary-item missing"><strong>Cursos Elegidos</strong><span>⚠ No hay cursos seleccionados aún</span></div>`;
    } else {
      const ordenados = [...selectedCourses].sort((a, b) => a.ciclo - b.ciclo || a.codigo.localeCompare(b.codigo));
      const costoCred = carrera ? carrera.costoCredito : 0;
      const totCred = ordenados.reduce((s, c) => s + c.creditos, 0);
      const totMonto = totCred * costoCred;

      const rows = ordenados.map((c) => `
        <tr>
          <td>${escaparHTML(c.codigo)}</td>
          <td>${escaparHTML(c.nombre)}</td>
          <td>Ciclo ${c.ciclo}</td>
          <td>${escaparHTML(c.horarioTexto)}</td>
          <td>${c.creditos}</td>
          <td>${formatoSoles(c.creditos * costoCred)}</td>
        </tr>
      `).join("");

      cursosHtml = `
        <div class="summary-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Curso</th>
                <th>Ciclo</th>
                <th>Horario</th>
                <th>Créd.</th>
                <th>Costo</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
            <tfoot>
              <tr>
                <td colspan="4">Total general (${ordenados.length} cursos)</td>
                <td>${totCred}</td>
                <td>${formatoSoles(totMonto)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      `;
    }

    const pagoHtml = pagoState.registrado
      ? `<div class="summary-item" style="margin-top:14px;background:var(--ok-bg);border-color:var(--ok-border);">
           <strong style="color:var(--ok);">Comprobante de Pago</strong>
           <span>Registrado: ${escaparHTML(pagoState.nombre)} (${escaparHTML(pagoState.tamanoTexto)})</span>
         </div>`
      : `<div class="summary-item missing" style="margin-top:14px;">
           <strong>Comprobante de Pago</strong>
           <span>⚠ Falta adjuntar la imagen del comprobante de pago</span>
         </div>`;

    summaryOutput.innerHTML = `
      <h3>Resumen Completo de Inscripción</h3>
      <div class="summary-data-grid">
        ${personalCards}
        ${carreraHtml}
      </div>
      <h4 style="margin:0 0 10px;color:var(--utec-navy);">Cursos Seleccionados</h4>
      ${cursosHtml}
      ${pagoHtml}
    `;
    summaryOutput.classList.add("visible");
  }

  btnMostrar.addEventListener("click", () => {
    renderSummary();
    summaryOutput.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  // -------------------------------------------------------------------------
  // 7. Botón 2: PDF (window.print sin exigir validación previa)
  // -------------------------------------------------------------------------
  btnPDF.addEventListener("click", () => {
    window.print();
  });

  // -------------------------------------------------------------------------
  // 8. Botón 3: Limpiar todo (restablece desde cero las 4 secciones)
  // -------------------------------------------------------------------------
  btnLimpiarTodo.addEventListener("click", () => {
    Object.keys(fields).forEach((k) => {
      fields[k].value = "";
      fields[k].classList.remove("is-error", "is-valid");
      updateCounterForKey(k);
    });
    limpiarSeccionCarrera();
    limpiarPago();
    summaryOutput.innerHTML = "";
    summaryOutput.classList.remove("visible");
    scheduleOutput.innerHTML = "";
    scheduleOutput.classList.remove("visible");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // -------------------------------------------------------------------------
  // 9. Botón 4: Ver horario (tabla semanal Lun–Vie 7:00 a.m. a 1:00 p.m.)
  // -------------------------------------------------------------------------
  function renderSchedule() {
    const info = selectedCourses.length === 0
      ? '<p style="margin:0 0 12px;color:var(--text-muted);font-size:0.88rem;">Aún no has seleccionado cursos. Marca cursos en la Sección C para visualizarlos en tu horario semanal.</p>'
      : `<p style="margin:0 0 12px;color:var(--text-muted);font-size:0.88rem;">Mostrando <strong>${selectedCourses.length}</strong> curso(s) seleccionado(s) sin cruces de horario.</p>`;

    scheduleOutput.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
        <h3 style="margin:0;color:var(--utec-navy);">Horario Semanal (Lunes a Viernes · 7:00 a.m. a 1:00 p.m.)</h3>
        <div class="schedule-legend" style="margin:0;">
          <span class="legend-chip"><i style="background:var(--c1-bg);border:1px solid var(--c1-color);"></i>Ciclo 1</span>
          <span class="legend-chip"><i style="background:var(--c2-bg);border:1px solid var(--c2-color);"></i>Ciclo 2</span>
        </div>
      </div>
      ${info}
      ${construirTablaHorarioHTML(selectedCourses)}
    `;
    scheduleOutput.classList.add("visible");
  }

  btnVerHorario.addEventListener("click", () => {
    renderSchedule();
    scheduleOutput.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  // -------------------------------------------------------------------------
  // 10. Botón 6: MATRICULARME (validación integral + confeti + guardado + login)
  // -------------------------------------------------------------------------
  btnMatricularme.addEventListener("click", () => {
    const errores = [];

    const checks = [
      { key: "nombre", label: "Nombre" },
      { key: "apellidoPaterno", label: "Apellido Paterno" },
      { key: "apellidoMaterno", label: "Apellido Materno" },
      { key: "edad", label: "Edad" },
      { key: "celular", label: "Teléfono Celular" },
      { key: "fijo", label: "Teléfono Fijo" },
      { key: "dni", label: "DNI" },
      { key: "correo", label: "Correo Electrónico" }
    ];

    checks.forEach((c) => {
      const el = fields[c.key];
      const val = el.value.trim();
      if (!val) {
        el.classList.add("is-error");
        el.classList.remove("is-valid");
        errores.push(`Falta completar el campo "${c.label}".`);
      } else {
        const res = validateFieldValue(c.key, val);
        if (!res.ok) {
          el.classList.add("is-error");
          el.classList.remove("is-valid");
          errores.push(res.msg);
        }
      }
    });

    const carrera = getSelectedCareerObj();
    if (!carrera) {
      errores.push("Falta seleccionar una carrera en la Sección B.");
    }

    if (selectedCourses.length === 0) {
      errores.push("Falta seleccionar al menos un curso en la Sección C.");
    }

    // Doble verificación matemática de cruces
    for (let i = 0; i < selectedCourses.length; i++) {
      for (let j = i + 1; j < selectedCourses.length; j++) {
        if (hayCruceHorario(selectedCourses[i], selectedCourses[j])) {
          errores.push(
            `Existe un cruce de horario entre "${selectedCourses[i].nombre}" y "${selectedCourses[j].nombre}".`
          );
        }
      }
    }

    if (!pagoState.registrado) {
      errores.push("Falta registrar la imagen del comprobante de pago en la Sección D.");
    }

    if (errores.length > 0) {
      alert(
        "No se pudo completar la matrícula. Revisa lo siguiente:\n\n• " +
        errores.join("\n• ")
      );
      return;
    }

    // Calcular totales finales
    const c1 = selectedCourses.filter((c) => c.ciclo === 1);
    const c2 = selectedCourses.filter((c) => c.ciclo === 2);
    const cred1 = c1.reduce((s, c) => s + c.creditos, 0);
    const cred2 = c2.reduce((s, c) => s + c.creditos, 0);
    const totalCred = cred1 + cred2;
    const totalMonto = totalCred * carrera.costoCredito;

    const now = new Date();
    const codigoConstancia = `UTEC-${now.getFullYear()}-${String(Math.floor(100000 + Math.random() * 900000))}`;
    const nombreVal = fields.nombre.value.trim();
    const apPatVal = fields.apellidoPaterno.value.trim();
    const usuarioGenerado = `${nombreVal} ${apPatVal}`;

    const registro = {
      codigoConstancia,
      fechaMatricula: now.toLocaleString("es-PE"),
      datosPersonales: {
        nombre: nombreVal,
        apellidoPaterno: apPatVal,
        apellidoMaterno: fields.apellidoMaterno.value.trim(),
        edad: fields.edad.value.trim(),
        celular: fields.celular.value.trim(),
        fijo: fields.fijo.value.trim(),
        dni: fields.dni.value.trim(),
        correo: fields.correo.value.trim()
      },
      credenciales: {
        usuario: usuarioGenerado,
        dni: fields.dni.value.trim()
      },
      carrera: {
        id: carrera.id,
        nombre: carrera.nombre,
        categoria: carrera.categoria,
        costoCredito: carrera.costoCredito,
        descripcion: carrera.descripcion
      },
      cursos: [...selectedCourses].sort((a, b) => a.ciclo - b.ciclo || a.codigo.localeCompare(b.codigo)),
      resumen: {
        cursosC1: c1.length,
        creditosC1: cred1,
        totalC1: cred1 * carrera.costoCredito,
        cursosC2: c2.length,
        creditosC2: cred2,
        totalC2: cred2 * carrera.costoCredito,
        totalCursos: selectedCourses.length,
        totalCreditos: totalCred,
        totalPagar: totalMonto
      },
      pago: {
        registrado: true,
        nombre: pagoState.nombre,
        tamanoTexto: pagoState.tamanoTexto,
        dataUrl: pagoState.dataUrl
      }
    };

    try {
      localStorage.setItem("utec_matricula_data", JSON.stringify(registro));
    } catch (_err) {
      // Si la imagen excede la cuota de localStorage, guardar sin miniatura para asegurar la matrícula
      registro.pago.dataUrl = "";
      localStorage.setItem("utec_matricula_data", JSON.stringify(registro));
    }
    sessionStorage.removeItem("utec_session_active");

    mostrarCelebracion(registro);
  });

  // -------------------------------------------------------------------------
  // 11. Animación de confeti y chispitas (Canvas puro)
  // -------------------------------------------------------------------------
  function lanzarConfeti() {
    const ctx = confettiCanvas.getContext("2d");
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const colors = ["#00a9e0", "#22d3ee", "#059669", "#f59e0b", "#fb7185", "#a78bfa", "#ffffff", "#fde047"];
    const pieces = [];
    for (let i = 0; i < 160; i++) {
      pieces.push({
        x: Math.random() * confettiCanvas.width,
        y: -20 - Math.random() * confettiCanvas.height * 0.6,
        w: 6 + Math.random() * 8,
        h: 4 + Math.random() * 10,
        vx: (Math.random() - 0.5) * 4.2,
        vy: 2.8 + Math.random() * 4.8,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.22,
        color: colors[i % colors.length],
        sparkle: i % 5 === 0
      });
    }

    function tick() {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.spin;
        if (p.y > confettiCanvas.height + 20) {
          p.y = -15;
          p.x = Math.random() * confettiCanvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        if (p.sparkle) {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      });
      confettiAnimId = requestAnimationFrame(tick);
    }
    if (confettiAnimId) cancelAnimationFrame(confettiAnimId);
    tick();
  }

  function mostrarCelebracion(registro) {
    celebMsg.textContent = `¡Bienvenido(a), ${registro.datosPersonales.nombre}! Tu matrícula (${registro.codigoConstancia}) en UTEC ha sido registrada correctamente.`;
    celebUser.textContent = registro.credenciales.usuario;
    celebPass.textContent = registro.credenciales.dni;
    celebCareer.textContent = registro.carrera.nombre;
    celebTotal.textContent = formatoSoles(registro.resumen.totalPagar);

    celebrationModal.classList.add("open");
    celebrationModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lanzarConfeti();

    let seconds = 6;
    countdownNum.textContent = String(seconds);
    if (redirectTimer) clearInterval(redirectTimer);
    redirectTimer = setInterval(() => {
      seconds -= 1;
      countdownNum.textContent = String(Math.max(0, seconds));
      if (seconds <= 0) {
        clearInterval(redirectTimer);
        window.location.href = "login.html";
      }
    }, 1000);

    btnPauseRedirect.textContent = "Pausar redirección";
    btnPauseRedirect.disabled = false;
  }

  btnPauseRedirect.addEventListener("click", () => {
    if (redirectTimer) {
      clearInterval(redirectTimer);
      redirectTimer = null;
      redirectNote.textContent = "Redirección automática en pausa. Haz clic en 'Ir a la Intranet (Login)' cuando estés listo.";
      btnPauseRedirect.textContent = "Pausado";
      btnPauseRedirect.disabled = true;
    }
  });

  window.addEventListener("resize", () => {
    if (celebrationModal.classList.contains("open")) {
      confettiCanvas.width = window.innerWidth;
      confettiCanvas.height = window.innerHeight;
    }
  });

  // -------------------------------------------------------------------------
  // Inicialización de la página (con soporte ?carrera=<id> desde index.html)
  // -------------------------------------------------------------------------
  renderCareerRadios();

  const params = new URLSearchParams(window.location.search);
  const carreraParam = params.get("carrera");
  if (carreraParam && UTEC_DATA.carreras.some((c) => c.id === carreraParam)) {
    seleccionarCarrera(carreraParam, false);
  } else {
    renderCoursesForCareer(UTEC_DATA.carreras[0], true);
    updateBanner(null, false);
    recalcularTotales();
  }
})();
