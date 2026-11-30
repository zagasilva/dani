/* Daniela Silva · interações do site (sem dependências) */
(function () {
  'use strict';

  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Cabeçalho e barra fixa ---------- */
  var topo = document.getElementById('topo');
  var barra = document.getElementById('barra-marcar');
  var hero = document.getElementById('inicio');
  var marcar = document.getElementById('marcar');
  var agendado = false;

  function aoRolar() {
    agendado = false;
    var y = window.scrollY;
    topo.classList.toggle('solido', y > 40);
    if (barra) {
      var passouHero = y > hero.offsetHeight * 0.7;
      var r = marcar.getBoundingClientRect();
      var naMarcacao = r.top < window.innerHeight && r.bottom > 0;
      barra.classList.toggle('visivel', passouHero && !naMarcacao);
    }
  }
  window.addEventListener('scroll', function () {
    if (!agendado) { agendado = true; requestAnimationFrame(aoRolar); }
  }, { passive: true });
  aoRolar();

  /* ---------- Menu em telemóvel ---------- */
  var botao = document.querySelector('.menu-botao');
  var menu = document.getElementById('menu');
  function abre(sim) {
    menu.classList.toggle('aberto', sim);
    botao.setAttribute('aria-expanded', String(sim));
    botao.setAttribute('aria-label', sim ? 'Fechar menu' : 'Abrir menu');
    if (sim) topo.classList.add('solido'); else aoRolar();
  }
  botao.addEventListener('click', function () { abre(botao.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) abre(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') abre(false); });

  /* ---------- Revelação ao rolar ---------- */
  var revela = document.querySelectorAll('.revela');
  if ('IntersectionObserver' in window && !reduz) {
    // escalonar irmãos
    revela.forEach(function (el) {
      var irmaos = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.classList.contains('revela'); });
      el.style.setProperty('--i', Math.min(irmaos.indexOf(el), 5));
    });
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visivel'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revela.forEach(function (el) { io.observe(el); });
  } else {
    revela.forEach(function (el) { el.classList.add('visivel'); });
  }

  /* ---------- Mensagem de marcação ---------- */
  var TEL = '351913572171';
  var EMAIL = 'psi.danielapdsilva@gmail.com';
  var previa = document.getElementById('previa-texto');
  var ctaWa = document.getElementById('cta-wa');
  var ctaEmail = document.getElementById('cta-email');

  function mensagem(tema) {
    return tema
      ? 'Olá Daniela, gostaria de marcar uma primeira consulta sobre ' + tema + '.'
      : 'Olá Daniela, gostaria de marcar uma primeira consulta.';
  }
  function atualiza(tema) {
    var m = mensagem(tema);
    previa.textContent = m;
    ctaWa.href = 'https://wa.me/' + TEL + '?text=' + encodeURIComponent(m);
    ctaEmail.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Primeira consulta' + (tema ? ' · ' + tema : '')) + '&body=' + encodeURIComponent(m);
  }
  function escolhe(tema) {
    var r = document.querySelector('.temas input[value="' + tema + '"]');
    if (r) { r.checked = true; atualiza(tema); }
  }
  document.querySelectorAll('.temas input').forEach(function (r) {
    r.addEventListener('change', function () { atualiza(r.value); });
  });
  // Os botões "Falar sobre…" levam à marcação já com o tema escolhido.
  document.querySelectorAll('[data-tema]').forEach(function (a) {
    a.addEventListener('click', function () { escolhe(a.getAttribute('data-tema')); });
  });

  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
