// Estúdio da abertura: cada objeto da cena é uma ferramenta do portfólio.
// O visitante acende os objetos clicando (ou com Enter); a ficha embaixo diz o que é e leva ao projeto.
// Nome, cor e links vêm de /dados/projetos.json pelo slug; aqui fica só o desenho e onde cada coisa está.
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const CHAVE = 'estudio';
  const IMG = '/assets/prints/';
  const LARG = 1200, ALT = 536;

  // ordem do tour ("Próxima"): começa pelo editor, como alguém entrando no estúdio
  const TOUR = ['talho', 'teleprompteria', 'radio-ueg-app', 'tela-mais', 'omnimix', 'capiau-bd', 'capiaudio', 'grava',
    'comunicador', 'transmissao-kit', 'gtmais', 'contatos', 'acervo-cartoes', 'radio-ueg-hub', 'modelos-ia',
    'audiovisual-skills', 'videos-de-app', 'skills-design-revisao'];
  // ordem de desenho: do fundo para a frente, para o que está na mesa ficar por cima dos monitores
  const CAMADAS = ['contatos', 'audiovisual-skills', 'videos-de-app', 'acervo-cartoes', 'skills-design-revisao', 'tela-mais',
    'modelos-ia', 'transmissao-kit', 'capiau-bd', 'talho', 'omnimix', 'radio-ueg-hub', 'gtmais', 'teleprompteria',
    'capiaudio', 'radio-ueg-app', 'grava', 'comunicador'];

  // tela com print recortado: c = [x, y, largura, altura] do recorte, em pixels da imagem
  const tela = (x, y, w, h, arq, iw, ih, c, cls = '') => {
    const [cx, cy, cw, ch] = c || [0, 0, iw, ih];
    return `<rect class="tela" x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5"/>` +
      `<svg class="print" x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${cx} ${cy} ${cw} ${ch}" preserveAspectRatio="xMidYMid slice">` +
      `<image class="${cls}" href="${IMG + arq}" width="${iw}" height="${ih}"/></svg>`;
  };

  // a = ponto de achar (e onde o rótulo aparece); d = desenho
  const OBJ = {
    talho: {
      a: [612, 204], pt: 'O monitor principal da ilha de edição', en: 'The main monitor of the edit suite',
      d: () => `<rect class="c" x="490" y="204" width="245" height="147" rx="5"/>
        ${tela(497, 211, 231, 133, 'talho.webp', 1200, 630, [52, 0, 1105, 630])}
        <rect class="c" x="606" y="351" width="14" height="22"/><rect class="c" x="578" y="372" width="70" height="8" rx="3"/>`
    },
    'capiau-bd': {
      a: [407, 225], pt: 'O monitor da esquerda', en: 'The left monitor',
      d: () => `<rect class="c" x="335" y="225" width="145" height="91" rx="4"/>
        ${tela(341, 231, 133, 79, 'capiau-bd.webp', 1440, 900, [0, 0, 1440, 855])}
        <rect class="c" x="401" y="316" width="12" height="57"/><rect class="c" x="380" y="372" width="54" height="8" rx="3"/>`
    },
    omnimix: {
      a: [823, 252], pt: 'O monitor largo da mesa de controle', en: 'The wide control-desk monitor',
      d: () => `<rect class="c" x="752" y="252" width="143" height="64" rx="4"/>
        ${tela(757, 257, 133, 54, 'omnimix.webp', 1310, 546, [0, 0, 1310, 532])}
        <rect class="c" x="817" y="316" width="12" height="57"/><rect class="c" x="796" y="372" width="54" height="8" rx="3"/>`
    },
    'tela-mais': {
      a: [596, 40], pt: 'A TV na parede', en: 'The TV on the wall',
      d: () => `<rect class="c" x="470" y="40" width="252" height="144" rx="4"/>
        ${tela(477, 47, 238, 130, 'tela-mais-alex.webp', 1440, 900, [0, 40, 1440, 787])}
        <circle class="led" cx="712" cy="179" r="2"/>`
    },
    'modelos-ia': {
      a: [822, 46], pt: 'O quadro-negro com o cardápio', en: 'The chalkboard menu',
      d: t => `<rect class="c" x="742" y="46" width="160" height="120" rx="3"/>
        <rect class="lousa" x="750" y="54" width="144" height="104"/>
        <g class="giz-sujo"><path d="M764 92 l30 4 M806 122 l40 -6 M772 142 l24 2"/></g>
        <g class="so giz">
          <text class="giz-t" x="762" y="76">${t('est.lousa.t')}</text><line x1="762" y1="83" x2="852" y2="83"/>
          <text x="762" y="101">${t('est.lousa.1')}</text><text x="884" y="101" text-anchor="end">$0</text>
          <text x="762" y="118">${t('est.lousa.2')}</text><text x="884" y="118" text-anchor="end">$</text>
          <text x="762" y="135">${t('est.lousa.3')}</text><text x="884" y="135" text-anchor="end">$$</text>
          <text x="762" y="152">${t('est.lousa.4')}</text><text x="884" y="152" text-anchor="end">$$$</text>
        </g>
        <rect class="c" x="758" y="166" width="128" height="5" rx="2"/>`
    },
    'transmissao-kit': {
      a: [1110, 196], pt: 'A luz de no ar', en: 'The on-air light',
      d: t => `<line class="cl" x1="1110" y1="182" x2="1110" y2="196"/>
        <rect class="so anel-luz" x="1055" y="189" width="110" height="50" rx="9"/>
        <rect class="c caixa-luz" x="1062" y="196" width="96" height="36" rx="5"/>
        <text class="txt-luz" x="1110" y="220" text-anchor="middle">${t('est.noar')}</text>`
    },
    teleprompteria: {
      a: [1068, 284], pt: 'O teleprompter na câmera', en: 'The teleprompter on the camera',
      d: () => `<path class="cl" d="M1118 354 L1080 500 M1118 354 L1156 500 M1118 354 L1118 500"/>
        <rect class="c" x="1102" y="344" width="32" height="10" rx="2"/>
        <path class="cl" d="M1068 352 V360 H1112"/>
        <rect class="c" x="1150" y="284" width="22" height="12" rx="2"/>
        <rect class="c" x="1112" y="296" width="64" height="48" rx="5"/>
        <rect class="c" x="1096" y="308" width="18" height="26" rx="2"/>
        <rect class="c" x="1036" y="284" width="64" height="68" rx="3"/>
        ${tela(1041, 289, 54, 40, 'teleprompteria.webp', 1440, 900, [262, 367, 720, 533], 'rola')}
        <path class="cl" d="M1044 338 h48 M1044 344 h36"/>`
    },
    gtmais: {
      a: [987, 364], pt: 'O notebook na mesinha', en: 'The laptop on the side table',
      d: () => `<rect class="c" x="948" y="364" width="78" height="52" rx="3"/>
        ${tela(952, 368, 70, 44, 'tela-mais-goias-tec.webp', 1440, 900, [5, 0, 1430, 900])}
        <path class="c" d="M940 416 H1034 L1028 422 H946 Z"/>`
    },
    capiaudio: {
      a: [358, 328], pt: 'O gravador de áudio', en: 'The audio recorder',
      d: () => `<rect class="c" x="347" y="328" width="9" height="18" rx="3" transform="rotate(-16 351 346)"/>
        <rect class="c" x="360" y="328" width="9" height="18" rx="3" transform="rotate(16 365 346)"/>
        <rect class="c" x="345" y="344" width="26" height="36" rx="4"/>
        <rect class="tela" x="350" y="350" width="16" height="10" rx="1"/>
        <path class="so medidor" d="M353 357 v-2 M357 357 v-4 M361 357 v-5 M365 357 v-3"/>
        <circle class="rec" cx="358" cy="370" r="3.2"/>`
    },
    'radio-ueg-app': {
      a: [453, 318], pt: 'O celular tocando a rádio', en: 'The phone playing the radio',
      d: () => `<rect class="c" x="438" y="318" width="30" height="57" rx="5"/>
        ${tela(441, 322, 24, 49, 'radio-ueg-app-celular.webp', 390, 844, [0, 0, 390, 796])}
        <path class="c" d="M432 380 L438 372 H468 L474 380 Z"/>
        <path class="so onda" d="M477 334 q6 9 0 18 M483 329 q10 14 0 28"/>`
    },
    grava: {
      a: [774, 322], pt: 'O celular no tripezinho, gravando', en: 'The phone on the mini tripod, recording',
      d: () => `<rect class="c" x="762" y="322" width="24" height="46" rx="4"/>
        ${tela(765, 326, 18, 38, 'grava-gravando.webp', 432, 956, [0, 0, 432, 912])}
        <rect class="c" x="770" y="368" width="8" height="4" rx="1"/>
        <path class="cl" d="M774 372 L764 380 M774 372 L784 380 M774 372 V380"/>`
    },
    comunicador: {
      a: [880, 344], pt: 'O fone da equipe', en: 'The crew headset',
      d: () => `<path class="cl grosso" d="M864 372 C864 342 896 342 896 372"/>
        <rect class="c" x="857" y="362" width="14" height="18" rx="4"/>
        <rect class="c" x="889" y="362" width="14" height="18" rx="4"/>
        <path class="cl" d="M858 374 C848 374 844 364 847 357"/><circle class="c" cx="847" cy="355" r="3"/>
        <path class="so onda" d="M872 334 q8 -7 16 0 M866 327 q14 -12 28 0"/>`
    },
    contatos: {
      a: [131, 200], pt: 'O quadro de cortiça com o mapa', en: 'The corkboard map',
      d: () => `<rect class="c" x="30" y="200" width="202" height="132" rx="3"/>
        <rect class="cortica" x="38" y="208" width="186" height="116" rx="1"/>
        <path class="mapa" d="M66 252 L100 232 L146 238 L188 226 L206 256 L198 292 L160 314 L116 308 L80 298 Z"/>
        <path class="so fio" d="M88 252 L131 264 L178 242 M131 264 L162 296 L108 292 M131 264 L192 278"/>
        <rect class="c" x="46" y="298" width="30" height="20" rx="1"/><rect class="c" x="196" y="212" width="24" height="18" rx="1"/>
        ${[[88, 252], [131, 264], [178, 242], [162, 296], [108, 292], [192, 278]].map(([x, y]) => `<circle class="pino" cx="${x}" cy="${y}" r="4.5"/>`).join('')}`
    },
    'acervo-cartoes': {
      a: [92, 138], pt: 'Os estojos de cartão SD', en: 'The SD card cases',
      d: () => [40, 66, 92, 118, 144].map(x => `<rect class="c" x="${x}" y="142" width="22" height="30" rx="2"/>
        <rect class="qr" x="${x + 5}" y="147" width="12" height="12"/>
        <path class="so qr-p" d="M${x + 7} 149 h3 v3 h-3 z M${x + 12} 154 h3 v3 h-3 z M${x + 7} 154 h2 v2 h-2 z"/>
        <line class="cl" x1="${x + 5}" y1="165" x2="${x + 17}" y2="165"/>`).join('')
    },
    'skills-design-revisao': {
      a: [204, 114], pt: 'O pote de lápis e o leque de cores', en: 'The pencil cup and the colour fan',
      d: () => `<path class="cl" d="M188 148 L184 122 M196 148 L197 118"/><path class="cl lapis" d="M203 148 L209 124"/>
        <rect class="c" x="182" y="146" width="26" height="26" rx="3"/>
        ${[[-12, 'var(--cor)'], [0, '#fbbf24'], [12, '#60a5fa'], [24, '#34d399']].map(([r, a]) =>
          `<rect class="c amostra" x="222" y="118" width="10" height="52" rx="2" style="--a:${a}" transform="rotate(${r} 227 168)"/>`).join('')}
        <circle class="c" cx="227" cy="166" r="2"/>`
    },
    'audiovisual-skills': {
      a: [80, 34], pt: 'Os livros da estante', en: 'The books on the shelf',
      d: () => [[40, 14, 52, '72%'], [56, 12, 46, '46%'], [70, 16, 54, '86%'], [88, 12, 44, '36%'], [102, 14, 50, '62%'], [118, 12, 42, '28%']]
        .map(([x, w, h, p]) => `<rect class="c livro" x="${x}" y="${92 - h}" width="${w}" height="${h}" rx="1.5" style="--p:${p}"/>
          <line class="cl" x1="${x + 3}" y1="${99 - h}" x2="${x + w - 3}" y2="${99 - h}"/>`).join('') +
        `<rect class="c livro" x="132" y="46" width="12" height="46" rx="1.5" style="--p:54%" transform="rotate(16 138 92)"/>`
    },
    'videos-de-app': {
      a: [207, 44], pt: 'O mascote da estante', en: 'The mascot on the shelf',
      d: () => `<g class="pula">
        <line class="cl" x1="187" y1="40" x2="187" y2="34"/><circle class="c" cx="187" cy="31" r="2.5"/>
        <path class="cl" d="M174 76 L165 69 M200 76 L209 68"/>
        <rect class="c" x="173" y="68" width="28" height="24" rx="9"/>
        <circle class="c" cx="187" cy="54" r="14"/>
        <circle class="olho" cx="182" cy="52" r="2"/><circle class="olho" cx="192" cy="52" r="2"/>
        <path class="cl" d="M183 59 q4 3 8 0"/>
        <path class="tri" d="M183 74 L193 80 L183 86 Z"/></g>`
    },
    'radio-ueg-hub': {
      a: [89, 392], pt: 'O rack com a antena', en: 'The rack with the antenna',
      d: () => `<path class="cl" d="M120 392 L132 344"/><circle class="c" cx="133" cy="341" r="3"/>
        <path class="so onda" d="M140 334 q6 7 0 14 M146 329 q10 12 0 24"/>
        <rect class="c" x="44" y="392" width="90" height="108" rx="3"/>
        ${[402, 430, 458].map((y, i) => `<rect class="c" x="52" y="${y}" width="74" height="20" rx="2"/>
          ${[60, 68, 76].map((x, k) => `<circle class="led" cx="${x}" cy="${y + 10}" r="2.4" style="--d:${((i * 3 + k) * 0.17).toFixed(2)}s"/>`).join('')}
          <line class="cl" x1="88" y1="${y + 10}" x2="118" y2="${y + 10}"/>`).join('')}`
    }
  };

  // o que não é ferramenta: parede, chão, estantes, mesa, luz, cartaz, claquete
  const CENARIO = `<rect width="${LARG}" height="500" class="parede"/><rect y="500" width="${LARG}" height="${ALT - 500}" class="chao"/>
    <line class="estr-l" x1="0" y1="500" x2="${LARG}" y2="500"/>
    <rect class="estr" x="30" y="92" width="222" height="5" rx="1"/><rect class="estr" x="30" y="172" width="222" height="5" rx="1"/>
    <rect class="estr" x="352" y="56" width="96" height="134" rx="2"/><rect class="estr" x="360" y="64" width="80" height="94"/>
    <circle class="estr" cx="416" cy="90" r="9"/><path class="estr-l" d="M362 150 L388 118 L402 134 L420 110 L438 150"/>
    <path class="estr-l" d="M362 170 h56 M362 180 h36"/>
    <path class="estr-l" d="M282 470 L262 500 M282 470 L302 500 M282 470 V306"/><path class="estr" d="M256 232 L304 252 V302 L256 322 Z"/>
    <rect class="estr" x="320" y="380" width="590" height="10" rx="2"/>
    <rect class="estr" x="332" y="390" width="8" height="110"/><rect class="estr" x="894" y="390" width="8" height="110"/>
    <rect class="estr" x="344" y="390" width="80" height="74" rx="2"/><path class="estr-l" d="M372 410 h24 M372 440 h24"/>
    <path class="estr" d="M540 380 L546 372 H686 L692 380 Z"/><rect class="estr" x="704" y="372" width="14" height="8" rx="4"/>
    <rect class="estr" x="932" y="422" width="110" height="7" rx="2"/><path class="estr-l" d="M942 429 V500 M1032 429 V500"/>
    <rect class="estr" x="952" y="172" width="70" height="44" rx="2"/><path class="estr" d="M952 172 L1022 172 L1018 158 L948 158 Z"/>
    <path class="estr-l" d="M964 158 l-4 14 M980 158 l-4 14 M996 158 l-4 14 M1012 158 l-4 14 M960 186 h50 M960 198 h34"/>`;

  let ctx = null, raiz = null, lang = null, atual = null;
  let achados = new Set();
  try { achados = new Set(JSON.parse(localStorage.getItem(CHAVE) || '[]')); } catch (e) { achados = new Set(); }
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify([...achados])); } catch (e) { /* ok */ } };
  const calmo = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  const projeto = s => ctx.dados.projetos.find(p => p.slug === s);
  const ativos = lista => lista.filter(s => OBJ[s] && projeto(s));

  function cena() {
    const { t, esc } = ctx;
    const objs = ativos(CAMADAS).map((s, i) => {
      const o = OBJ[s], p = projeto(s);
      return `<g class="obj" data-s="${s}" style="--cor:${p.cor}" tabindex="0" role="button" aria-label="${esc(p.nome)}: ${esc(o[lang])}">` +
        `${o.d(k => esc(t(k)))}<g class="ponto" style="--d:${((i % 6) * 0.45).toFixed(2)}s"><circle class="anel" cx="${o.a[0]}" cy="${o.a[1]}" r="9"/>` +
        `<circle class="miolo" cx="${o.a[0]}" cy="${o.a[1]}" r="3.2"/></g></g>`;
    }).join('');
    return `<svg viewBox="0 0 ${LARG} ${ALT}" role="group" aria-label="${esc(t('est.rotulo'))}">${CENARIO}${objs}` +
      `<g class="rotulo" aria-hidden="true"><rect class="fundo" height="24" rx="5"/><rect class="barra" width="3" height="14" rx="1"/><text></text></g></svg>`;
  }

  function montar() {
    const { t, esc } = ctx;
    const antes = raiz.querySelector('.palco');
    const sx = antes ? antes.scrollLeft : null;
    raiz.innerHTML = `<p class="dica-arraste">${esc(t('est.arraste'))}</p>
      <div class="palco">${cena()}</div>
      <div class="ficha"><div class="ficha-info" aria-live="polite"></div>
        <div class="ficha-lado"><div class="trilha" aria-hidden="true">${ativos(TOUR).map(s => `<span data-s="${s}" style="--cor:${projeto(s).cor}"></span>`).join('')}</div>
          <p class="conta"></p><div class="ficha-botoes"></div></div></div>`;
    // área de clique um pouco maior que o desenho; serve também de contorno do foco e do item atual
    raiz.querySelectorAll('.obj').forEach(g => {
      const b = g.getBBox(), r = document.createElementNS(NS, 'rect');
      r.setAttribute('class', 'alvo'); r.setAttribute('rx', '6');
      r.setAttribute('x', b.x - 5); r.setAttribute('y', b.y - 5);
      r.setAttribute('width', b.width + 10); r.setAttribute('height', b.height + 10);
      g.insertBefore(r, g.firstChild);
    });
    const palco = raiz.querySelector('.palco');
    if (sx !== null) palco.scrollLeft = sx;
    else requestAnimationFrame(() => trazer(atual || 'talho', false));
    if (!raiz.dataset.ok) { raiz.dataset.ok = '1'; ligar(); }
  }

  function ligar() {
    raiz.addEventListener('click', e => {
      const b = e.target.closest('[data-a]');
      if (b) return acao(b.dataset.a);
      const g = e.target.closest('.obj');
      if (g) acender(g.dataset.s, false);
    });
    raiz.addEventListener('keydown', e => {
      const g = e.target.closest('.obj');
      if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); acender(g.dataset.s, false); }
    });
    raiz.addEventListener('pointerover', e => { const g = e.target.closest('.obj'); if (g) rotulo(g); });
    raiz.addEventListener('pointerout', e => { const g = e.target.closest('.obj'); if (g && !g.contains(e.relatedTarget)) rotulo(null); });
    raiz.addEventListener('focusin', e => { const g = e.target.closest('.obj'); rotulo(g || null); if (g) trazer(g.dataset.s, true); });
    raiz.addEventListener('focusout', () => rotulo(null));
  }

  function rotulo(g) {
    const r = raiz.querySelector('.rotulo');
    if (!g) { r.classList.remove('ver'); return; }
    const s = g.dataset.s, o = OBJ[s], p = projeto(s);
    const tx = r.querySelector('text');
    tx.textContent = p.nome;
    const w = tx.getComputedTextLength() + 26;
    const x = Math.min(Math.max(o.a[0] - w / 2, 6), LARG - 6 - w);
    const y = o.a[1] < 70 ? o.a[1] + 14 : o.a[1] - 36;
    const f = r.querySelector('.fundo');
    f.setAttribute('x', x); f.setAttribute('y', y); f.setAttribute('width', w);
    const b = r.querySelector('.barra');
    b.setAttribute('x', x + 8); b.setAttribute('y', y + 5);
    tx.setAttribute('x', x + 16); tx.setAttribute('y', y + 16.5);
    r.style.setProperty('--cor', p.cor);
    r.classList.add('ver');
  }

  // no celular a cena rola de lado: traz o objeto para o meio
  function trazer(s, suave) {
    const palco = raiz && raiz.querySelector('.palco');
    if (!palco || palco.scrollWidth <= palco.clientWidth + 2) return;
    const g = raiz.querySelector(`.obj[data-s="${s}"]`);
    if (!g) return;
    const r = g.getBoundingClientRect(), pr = palco.getBoundingClientRect();
    const fora = r.left < pr.left + 12 || r.right > pr.right - 12;
    if (suave && !fora) return;
    palco.scrollTo({ left: palco.scrollLeft + (r.left + r.width / 2) - (pr.left + pr.width / 2), behavior: suave && !calmo() ? 'smooth' : 'auto' });
  }

  function acender(s, rolar) {
    achados.add(s); salvar(); atual = s;
    marcar(); ficha();
    if (rolar) trazer(s, true);
  }

  function acao(a) {
    // os botões são redesenhados a cada ação: devolve o foco ao mesmo botão, para o tour seguir pelo teclado
    const comFoco = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.a : null;
    feito(a);
    const b = comFoco && (raiz.querySelector(`[data-a="${comFoco}"]`) || raiz.querySelector('[data-a="proxima"]'));
    if (b) b.focus({ preventScroll: true });
  }

  function feito(a) {
    const lista = ativos(TOUR);
    if (a === 'proxima') {
      const i = lista.indexOf(atual);
      const resto = [...lista.slice(i + 1), ...lista.slice(0, i + 1)];
      const s = resto.find(x => !achados.has(x)) || resto[0];
      acender(s, true);
    } else if (a === 'todas') {
      lista.forEach(s => achados.add(s)); salvar(); atual = null; marcar(); ficha();
    } else if (a === 'zera') {
      achados.clear(); salvar(); atual = null; marcar(); ficha();
    }
  }

  function marcar() {
    raiz.querySelectorAll('.obj').forEach(g => {
      g.classList.toggle('on', achados.has(g.dataset.s));
      g.classList.toggle('atual', g.dataset.s === atual);
    });
    raiz.querySelectorAll('.trilha span').forEach(sp => sp.classList.toggle('on', achados.has(sp.dataset.s)));
  }

  function ficha() {
    const { t, esc, url, gh } = ctx;
    const lista = ativos(TOUR), n = lista.filter(s => achados.has(s)).length, total = lista.length;
    const info = raiz.querySelector('.ficha-info');
    const p = atual && projeto(atual);
    if (p) {
      const x = p[lang], u = url(p);
      const rotuloAcao = p.nivel === 'site' ? t('card.site') : p.nivel === 'pagina' ? t('card.pagina') : p.demo ? t('card.demo') : p.publico ? t('card.repo') : '';
      const fora = u && /^https?:/.test(u) && !u.includes('fernangcortes.github.io') ? ' rel="noopener"' : '';
      let links = u ? `<a class="btn cor" href="${esc(u)}"${fora}>${esc(rotuloAcao)} →</a>` : `<span class="fechado">${esc(t('card.fechado'))}</span>`;
      if (p.publico && !(u || '').includes('github.com')) links += `<a href="${esc(gh(p.repo))}" rel="noopener">GitHub</a>`;
      info.style.setProperty('--cor', p.cor);
      info.innerHTML = `<p class="onde">${esc(OBJ[atual][lang])}</p><h3><i></i>${esc(p.nome)}</h3>
        <p class="tag">${esc(p.nivel === 'site' ? x.resumo : x.tag)}</p><div class="links">${links}</div>`;
    } else if (n === total) {
      info.style.setProperty('--cor', 'var(--ink)');
      info.innerHTML = `<h3>${esc(t('est.completo.t'))}</h3><p class="tag">${esc(t('est.completo.p'))}</p>
        <div class="links"><a class="btn forte" href="#junto">${esc(t('est.completo.b'))}</a></div>`;
    } else {
      info.style.setProperty('--cor', 'var(--ink)');
      info.innerHTML = `<h3>${esc(t('est.inicio.t'))}</h3><p class="tag">${esc(t('est.inicio.p'))}</p>`;
    }
    raiz.querySelector('.conta').textContent = t('est.conta').replace('{n}', n).replace('{t}', total);
    const bt = [];
    if (n === 0) bt.push(`<button type="button" class="forte" data-a="proxima">${esc(t('est.comecar'))}</button>`);
    else bt.push(`<button type="button" class="forte" data-a="proxima">${esc(t('est.proxima'))} →</button>`);
    if (n < total) bt.push(`<button type="button" data-a="todas">${esc(t('est.todas'))}</button>`);
    if (n > 0) bt.push(`<button type="button" data-a="zera">${esc(t('est.zera'))}</button>`);
    raiz.querySelector('.ficha-botoes').innerHTML = bt.join('');
  }

  function desenhar(alvo, c) {
    if (!alvo || !c || !c.dados) return;
    ctx = c;
    if (raiz !== alvo || lang !== c.lang) { raiz = alvo; lang = c.lang; montar(); }
    marcar(); ficha();
  }

  window.Estudio = { desenhar };
})();
