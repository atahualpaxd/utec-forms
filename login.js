
(function () {
  const form = document.getElementById("loginForm");
  const usuarioInput = document.getElementById("loginUsuario");
  const passInput = document.getElementById("loginPassword");
  const counterDni = document.getElementById("counter-loginDni");
  const togglePassBtn = document.getElementById("togglePassBtn");
  const loginAlert = document.getElementById("loginAlert");

  function showInlineAlert(type, text) {
    loginAlert.className = `inline-alert ${type}`;
    loginAlert.textContent = text;
  }

  function loadStoredEnrollment() {
    try {
      const raw = localStorage.getItem("utec_matricula_data");
      return raw ? JSON.parse(raw) : null;
    } catch (_err) {
      return null;
    }
  }

  // Restricción DNI: solo dígitos, máximo 8
  function syncDni() {
    const clean = passInput.value.replace(/\D/g, "").slice(0, 8);
    if (passInput.value !== clean) passInput.value = clean;
    counterDni.textContent = `${clean.length}/8`;
    counterDni.classList.toggle("ok", clean.length === 8);
  }

  passInput.addEventListener("input", syncDni);
  passInput.addEventListener("keydown", (e) => {
    const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Home", "End", "Enter"];
    if (allowed.includes(e.key) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (!/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      return;
    }
    const selLen = (passInput.selectionEnd || 0) - (passInput.selectionStart || 0);
    if (passInput.value.length >= 8 && selLen === 0) e.preventDefault();
  });

  togglePassBtn.addEventListener("click", () => {
    const hidden = passInput.type === "password";
    passInput.type = hidden ? "text" : "password";
    togglePassBtn.textContent = hidden ? "Ocultar" : "Ver";
  });

  // Advertencia inicial si aún no existe una matrícula registrada
  if (!loadStoredEnrollment()) {
    showInlineAlert(
      "warn",
      "Aún no existe una matrícula registrada en este navegador. Completa tu inscripción primero en la página de Matrícula."
    );
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const registro = loadStoredEnrollment();

    if (!registro || !registro.datosPersonales) {
      const msg = "No se encontró ninguna matrícula registrada. Por favor, regístrate primero en matricula.html.";
      showInlineAlert("warn", msg);
      alert(msg);
      return;
    }

    const userRaw = usuarioInput.value.trim();
    const passVal = passInput.value.trim();

    if (!userRaw || !passVal) {
      const msg = "Por favor, ingresa tu Usuario (Nombre + Apellido Paterno) y tu Contraseña (DNI de 8 dígitos).";
      showInlineAlert("error", msg);
      alert(msg);
      return;
    }

    // Permitir tanto "Carlos Mendoza" como "CarlosMendoza" (insensible a mayúsculas/minúsculas)
    const esperadoConEspacio = normalizarUsuario(
      `${registro.datosPersonales.nombre} ${registro.datosPersonales.apellidoPaterno}`
    );
    const esperadoSinEspacio = esperadoConEspacio.replace(/\s+/g, "");

    const ingresadoNorm = normalizarUsuario(userRaw);
    const ingresadoSinEspacio = ingresadoNorm.replace(/\s+/g, "");

    const usuarioOk = ingresadoNorm === esperadoConEspacio || ingresadoSinEspacio === esperadoSinEspacio;
    const passOk = passVal === String(registro.datosPersonales.dni);

    if (!usuarioOk || !passOk) {
      const msg = "Usuario o contraseña incorrectos. Verifica que tu usuario sea Nombre + Apellido Paterno y tu contraseña sea tu DNI de 8 dígitos.";
      showInlineAlert("error", msg);
      alert(msg);
      passInput.value = "";
      syncDni();
      passInput.focus();
      return;
    }

    sessionStorage.setItem("utec_session_active", "true");
    window.location.href = "intranet.html";
  });
})();
