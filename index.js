
(function () {
  const grid = document.getElementById("careersGrid");
  const filterContainer = document.getElementById("categoryFilters");
  const modal = document.getElementById("curriculumModal");
  const modalHead = document.getElementById("modalHead");
  const modalTitle = document.getElementById("modalCareerTitle");
  const modalSub = document.getElementById("modalCareerSub");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");

  function renderCareers(category) {
    const lista = category === "Todas"
      ? UTEC_DATA.carreras
      : UTEC_DATA.carreras.filter((c) => c.categoria === category);

    grid.innerHTML = lista.map((c) => {
      const iconSvg = UTEC_ICONS[c.icon] || UTEC_ICONS.code;
      const minCurso = Math.min(
        ...c.ciclo1.map((x) => x.creditos),
        ...c.ciclo2.map((x) => x.creditos)
      ) * c.costoCredito;
      const maxCurso = Math.max(
        ...c.ciclo1.map((x) => x.creditos),
        ...c.ciclo2.map((x) => x.creditos)
      ) * c.costoCredito;

      return `
        <article class="career-card" tabindex="0">
          <div class="career-visual" style="background: ${c.gradiente};">
            <span class="career-cat">${escaparHTML(c.categoria)}</span>
            <div class="career-icon-title">
              <h3>${escaparHTML(c.nombre)}</h3>
            </div>
            <div class="svg-deco" aria-hidden="true">${iconSvg}</div>
            <div class="career-promo-overlay">
              <span>Destacado ${escaparHTML(UTEC_DATA.institucion.sigla)}</span>
              <p>${escaparHTML(c.promo)}</p>
            </div>
          </div>
          <div class="career-body">
            <p class="career-desc">${escaparHTML(c.descripcion)}</p>
            <div class="career-meta">
              <div>
                <small>Costo / crédito</small>
                <strong>${formatoSoles(c.costoCredito)}</strong>
              </div>
              <div>
                <small>Por curso (ref.)</small>
                <strong>${formatoSoles(minCurso)}–${formatoSoles(maxCurso)}</strong>
              </div>
            </div>
            <div class="career-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-view="${c.id}">Ver cursos y costos</button>
              <a href="matricula.html?carrera=${encodeURIComponent(c.id)}" class="btn btn-primary btn-sm">Matricularse</a>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => abrirModalCarrera(btn.getAttribute("data-view")));
    });
  }

  function renderListaCiclo(cursos, costoCredito, numCiclo) {
    const items = cursos.map((cu) => `
      <li>
        <strong>${escaparHTML(cu.codigo)} · ${escaparHTML(cu.nombre)}</strong>
        <div class="mini-course-meta">
          <span>${escaparHTML(cu.horarioTexto)}</span>
          <span>${cu.creditos} cr. · <b style="color:var(--utec-blue);">${formatoSoles(cu.creditos * costoCredito)}</b></span>
        </div>
      </li>
    `).join("");

    const headClass = numCiclo === 1 ? "c1" : "c2";
    return `
      <div class="cycle-box">
        <div class="cycle-box-head ${headClass}">
          <span>Ciclo ${numCiclo}</span>
          <span>${cursos.length} cursos</span>
        </div>
        <ul class="mini-course-list">${items}</ul>
      </div>
    `;
  }

  function abrirModalCarrera(careerId) {
    const carrera = UTEC_DATA.carreras.find((c) => c.id === careerId);
    if (!carrera) return;

    modalHead.style.background = carrera.gradiente;
    modalTitle.textContent = carrera.nombre;
    modalSub.textContent = `${carrera.categoria} · Costo por crédito: ${formatoSoles(carrera.costoCredito)} · Turno Lun–Vie 7:00 a.m. a 1:00 p.m.`;

    modalBody.innerHTML = `
      <p style="margin:0 0 16px;color:var(--text-muted);font-size:0.93rem;">${escaparHTML(carrera.descripcion)}</p>
      <div class="curriculum-cols">
        ${renderListaCiclo(carrera.ciclo1, carrera.costoCredito, 1)}
        ${renderListaCiclo(carrera.ciclo2, carrera.costoCredito, 2)}
      </div>
      <div style="display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;margin-top:20px;">
        <button type="button" class="btn btn-secondary" id="modalCloseInline">Cerrar</button>
        <a href="matricula.html?carrera=${encodeURIComponent(carrera.id)}" class="btn btn-primary">Matricularse en esta carrera</a>
      </div>
    `;

    document.getElementById("modalCloseInline").addEventListener("click", cerrarModal);
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function cerrarModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  filterContainer.querySelectorAll(".pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      filterContainer.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderCareers(pill.getAttribute("data-cat"));
    });
  });

  closeModalBtn.addEventListener("click", cerrarModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) cerrarModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) cerrarModal();
  });

  renderCareers("Todas");
})();
