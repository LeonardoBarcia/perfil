(function () {
  'use strict';

  /* ---------- Configuración de EmailJS (se mantiene la original) ---------- */
  var EMAILJS_PUBLIC_KEY = '7lczLpBOkxU8oQUQU-';
  var EMAILJS_SERVICE_ID = 'service_o8z2gtm';
  // Atención: el sitio anterior usaba el mismo valor para servicio y plantilla.
  // Si el envío falla, revisar en el panel de EmailJS el ID de la plantilla (suele empezar con "template_").
  var EMAILJS_TEMPLATE_ID = 'service_o8z2gtm';
  var CONTACT_EMAIL = 'barcialeonardoexequiel@gmail.com';

  var root = document.documentElement;

  /* ---------- Tema claro / oscuro ---------- */
  var themeBtn = document.getElementById('themeToggle');

  function applyThemeUI() {
    var isDark = root.getAttribute('data-theme') !== 'light';
    var use = themeBtn.querySelector('use');
    // El ícono muestra a qué tema se va a cambiar
    use.setAttribute('href', isDark ? '#i-sun' : '#i-moon');
    themeBtn.setAttribute('aria-label', isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#0d1722' : '#f6f8fb');
  }

  if (themeBtn) {
    applyThemeUI();
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      applyThemeUI();
    });
  }

  /* ---------- Menú en pantallas chicas ---------- */
  var menuBtn = document.getElementById('menuToggle');
  var menu = document.getElementById('menu');

  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }

  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      setMenu(!menu.classList.contains('is-open'));
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenu(false);
        menuBtn.focus();
      }
    });
  }

  /* ---------- Entrada suave de bloques (sin librerías) ---------- */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll(
      '.section:not(.hero) h2, .stack-group, .project, .other-projects > li, .practices > div'
    );
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    targets.forEach(function (el) {
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* ---------- Formulario de contacto ---------- */
  var form = document.getElementById('formularioContacto');
  var status = document.getElementById('estadoFormulario');
  var submitBtn = document.getElementById('enviar');

  function showStatus(state, html) {
    status.hidden = false;
    status.setAttribute('data-state', state);
    status.innerHTML = html;
  }

  function mailtoFallback() {
    return 'Puedes escribirme directamente a <a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + '</a>.';
  }

  if (form) {
    if (window.emailjs) {
      window.emailjs.init(EMAILJS_PUBLIC_KEY);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Validación simple con mensajes visibles
      var fields = form.querySelectorAll('input, textarea');
      var firstInvalid = null;
      fields.forEach(function (f) {
        var ok = f.checkValidity() && f.value.trim() !== '';
        f.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !firstInvalid) firstInvalid = f;
      });
      if (firstInvalid) {
        showStatus('error', 'Revisa los campos marcados: todos son obligatorios y el correo debe ser válido.');
        firstInvalid.focus();
        return;
      }

      if (!window.emailjs) {
        showStatus('error', 'No se pudo cargar el servicio de envío. ' + mailtoFallback());
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando…';
      showStatus('ok', 'Enviando mensaje…');

      window.emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form).then(
        function () {
          form.reset();
          form.hidden = true;
          showStatus('ok', '¡Gracias por tu mensaje! Te responderé pronto.');
        },
        function (error) {
          console.error('EmailJS:', error);
          submitBtn.disabled = false;
          submitBtn.textContent = 'Enviar mensaje';
          showStatus('error', 'No se pudo enviar el mensaje. ' + mailtoFallback());
        }
      );
    });
  }
})();
