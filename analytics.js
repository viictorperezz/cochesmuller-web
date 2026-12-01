(() => {
  const GA_ID = 'G-9BS5H7HTBQ';
  const STORAGE_KEY = 'cm_cookies_v1';

  const leerPreferencia = () => {
    try {
      const val = localStorage.getItem(STORAGE_KEY);
      return val === 'aceptar' || val === 'rechazar' ? val : null;
    } catch {
      return null;
    }
  };

  const guardarPreferencia = (val) => {
    try {
      localStorage.setItem(STORAGE_KEY, val);
    } catch {
      // Modo privado o almacenamiento bloqueado: seguimos aplicando en esta sesión
    }
  };

  const saved = leerPreferencia();
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };

  window.gtag('consent', 'default', {
    analytics_storage: saved === 'aceptar' ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500,
  });
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { anonymize_ip: true });

  const gtagScript = document.createElement('script');
  gtagScript.async = true;
  gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(gtagScript);

  const detectarUbicacion = (el) => {
    if (el.closest('.cabecera')) return 'cabecera';
    if (el.classList.contains('flotante')) return 'flotante';
    if (el.closest('.pack')) return 'pack';
    if (el.closest('#contacto, .cta-final')) return 'contacto';
    if (el.closest('.portada, .hero')) return 'portada';
    if (el.closest('.tarjetas')) return 'servicios';
    return 'pagina';
  };

  document.addEventListener('click', (e) => {
    const enlace = e.target.closest('a[href*="wa.me"]');
    if (!enlace) return;
    window.gtag('event', 'click_whatsapp', {
      event_category: 'contacto',
      ubicacion: detectarUbicacion(enlace),
      page_path: location.pathname,
    });
  });

  const iniciarInterfaz = () => {
    const style = document.createElement('style');
    style.textContent = `
      .cm-cookies { position: fixed; left: 16px; bottom: 16px; z-index: 60; width: min(390px, calc(100vw - 104px)); background: #0a1220; color: #fff; border: 1px solid rgb(255 107 44 / .42); border-radius: 16px; padding: 16px 18px; box-shadow: 0 22px 48px -12px rgb(0 0 0 / .8); font: 400 14px/1.5 Barlow, system-ui, sans-serif; display: grid; gap: 12px; }
      .cm-cookies[hidden] { display: none; }
      .cm-cookies strong { color: #ff6b2c; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; font-size: 12px; display: block; margin-bottom: 3px; }
      .cm-cookies p { margin: 0; color: rgb(255 255 255 / .84); }
      .cm-cookies-acciones { display: flex; gap: 8px; flex-wrap: wrap; }
      .cm-cookies-acciones button { flex: 1 1 110px; border-radius: 999px; padding: 9px 14px; font: 600 13px/1.1 Barlow, system-ui, sans-serif; letter-spacing: .06em; text-transform: uppercase; cursor: pointer; transition: background .2s, border-color .2s, color .2s; }
      .cm-cookies-rechazar { background: transparent; color: rgb(255 255 255 / .88); border: 1px solid rgb(255 255 255 / .28); }
      .cm-cookies-rechazar:hover { border-color: #ff6b2c; color: #fff; }
      .cm-cookies-aceptar { background: #ff6b2c; color: #0f1a2c; border: 1px solid transparent; }
      .cm-cookies-aceptar:hover { background: #ff8550; }
      .cm-cookies-btn { background: none; border: 0; padding: 0; color: inherit; font: inherit; cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }
      .cm-cookies-btn:hover { color: #ff6b2c; }
      footer .legal { padding-right: 76px; }
      @media (max-width: 760px) { .cm-cookies { left: 16px; right: 88px; width: auto; padding: 14px 15px; } }
    `;
    document.head.appendChild(style);

    const banner = document.createElement('aside');
    banner.className = 'cm-cookies';
    banner.setAttribute('aria-label', 'Preferencias de cookies');
    banner.hidden = saved !== null;
    banner.innerHTML = `
      <div>
        <strong>Cookies analíticas</strong>
        <p>Usamos Google Analytics para saber qué coches y servicios interesan más. Sin fines publicitarios.</p>
      </div>
      <div class="cm-cookies-acciones">
        <button type="button" class="cm-cookies-rechazar" data-accion="rechazar">Rechazar</button>
        <button type="button" class="cm-cookies-aceptar" data-accion="aceptar">Aceptar</button>
      </div>
    `;
    document.body.appendChild(banner);

    const aplicar = (accion) => {
      guardarPreferencia(accion);
      window.gtag('consent', 'update', {
        analytics_storage: accion === 'aceptar' ? 'granted' : 'denied',
      });
      banner.hidden = true;
    };

    banner.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-accion]');
      if (btn) aplicar(btn.dataset.accion);
    });

    const legal = document.querySelector('footer .legal');
    if (legal) {
      const configBtn = document.createElement('button');
      configBtn.type = 'button';
      configBtn.className = 'cm-cookies-btn';
      configBtn.textContent = 'Configurar cookies';
      configBtn.addEventListener('click', () => { banner.hidden = false; });
      if (legal.firstElementChild) legal.firstElementChild.after(configBtn);
      else legal.appendChild(configBtn);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarInterfaz, { once: true });
  } else {
    iniciarInterfaz();
  }
})();
