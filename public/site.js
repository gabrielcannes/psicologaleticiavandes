/* Entrada suave: cada bloco com [data-reveal] ganha .is-in ao entrar na tela (uma vez). */
(function () {
  var els = [].slice.call(document.querySelectorAll('[data-reveal]'));
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('is-in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach(function (e) { io.observe(e); });
})();

/* Google Analytics 4: só carrega depois que a pessoa aceita o aviso de cookies.
   O ID fica no atributo data-ga da tag <script src="site.js"> no index.html.
   Enquanto o ID for o de exemplo (G-XXXXXXXXXX), nada é carregado e nenhum aviso aparece. */
(function () {
  var tag = document.currentScript;
  var ID = (tag && tag.getAttribute('data-ga')) || '';
  if (!/^G-[A-Z0-9]{6,}$/.test(ID) || ID === 'G-XXXXXXXXXX') return;

  var KEY = 'lv-cookies';            // 'yes' ou 'no'
  var loaded = false, box = null;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function load() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID);
    document.head.appendChild(s);
  }

  // Eventos de conversão: clique no WhatsApp e no Instagram (só depois do aceite).
  document.addEventListener('click', function (e) {
    if (!loaded || !window.gtag || !e.target.closest) return;
    var a = e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var sec = a.closest('section, header, footer');
    var where = sec ? (sec.id || sec.tagName.toLowerCase()) : 'pagina';
    if (href.indexOf('wa.me/') > -1) window.gtag('event', 'click_whatsapp', { link_location: where });
    else if (href.indexOf('instagram.com/') > -1) window.gtag('event', 'click_instagram', { link_location: where });
  });

  function hide() { if (box) { box.remove(); box = null; } }

  function ask() {
    if (box) return;
    box = document.createElement('div');
    box.className = 'lv-consent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Aviso de cookies');
    box.innerHTML =
      '<p>Usamos o Google Analytics para medir os acessos ao site. Ele só é ativado se você aceitar, e nenhum dado seu é coletado se você recusar.</p>' +
      '<div class="lv-consent__btns">' +
      '<button type="button" data-v="no">Recusar</button>' +
      '<button type="button" data-v="yes">Aceitar</button>' +
      '</div>';
    box.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute('data-v');
      if (!v) return;
      save(v);
      if (v === 'yes') load();
      hide();
    });
    document.body.appendChild(box);
  }

  // Link no rodapé para a pessoa rever a escolha.
  var nav = document.querySelector('.lv-footnav');
  if (nav) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'lv-linklike';
    b.textContent = 'Preferências de cookies';
    b.addEventListener('click', ask);
    nav.appendChild(b);
  }

  var saved = read();
  if (saved === 'yes') load();
  else if (saved !== 'no') ask();
})();
