// ALTA · menu lateral e utilidades compartilhadas por todas as telas
(function () {
  const NAV = [
    { group: 'Gestão', items: [
      ['painel', 'Painel', 'layout-grid'],
      ['agenda', 'Agenda', 'calendar'],
      ['vencimentos', 'Vencimentos', 'certificate', 4],
      ['presenca', 'Presença', 'qrcode'],
      ['notificacoes', 'Notificações', 'brand-whatsapp'],
    ]},
    { group: 'Cadastros', items: [
      ['colaboradores', 'Colaboradores', 'users'],
      ['instrutores', 'Instrutores', 'school'],
      ['salas', 'Salas', 'door'],
    ]},
  ];

  const page = document.body.dataset.page;
  const aside = document.getElementById('sidebar');
  if (aside) {
    const groups = NAV.map(g => `
      <div class="nav-group">
        <div class="nav-label">${g.group}</div>
        <nav class="nav">
          ${g.items.map(([id, label, icon, count]) => `
            <a href="${id}.html" class="${id === page ? 'active' : ''}">
              <i class="ti ti-${icon}"></i>${label}${count ? `<span class="count">${count}</span>` : ''}
            </a>`).join('')}
        </nav>
      </div>`).join('');

    aside.className = 'card sidebar';
    aside.innerHTML = `
      <a class="brand" href="painel.html">
        <span class="brand-mark"><img src="logo-alta.png" alt="ALTA"></span>
        <img class="brand-word" src="logo-alta-nome.png" alt="ALTA">
      </a>
      ${groups}
      <div class="profile">
        <div class="avatar" style="background:var(--accent-soft);color:var(--accent-text)">MA</div>
        <div style="min-width:0;line-height:1.3"><div style="font-weight:600">Mariana Costa</div><div class="muted" style="font-size:var(--fs-xs)">Gestora de SST</div></div>
        <i class="ti ti-selector muted" style="margin-left:auto"></i>
      </div>`;
  }

  // controles segmentados: marca o botão clicado
  document.querySelectorAll('.seg').forEach(seg => {
    seg.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      seg.querySelectorAll('button').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
    });
  });

  // interruptores
  document.querySelectorAll('.switch').forEach(s => s.addEventListener('click', () => s.classList.toggle('on')));

  // aviso rápido no rodapé
  const toast = document.createElement('div');
  toast.className = 'toast';
  document.body.appendChild(toast);
  let timer;
  window.altaToast = function (msg) {
    toast.innerHTML = `<i class="ti ti-circle-check"></i>${msg}`;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 2400);
  };
  document.querySelectorAll('[data-toast]').forEach(el =>
    el.addEventListener('click', e => { e.preventDefault(); window.altaToast(el.dataset.toast); }));
})();
