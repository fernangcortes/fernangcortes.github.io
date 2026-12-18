// Vitrine fernangcortes.github.io
// Monta a página inicial e as páginas de projeto a partir de /dados/projetos.json.
// Textos fixos ficam no HTML (data-t) e no dicionário T abaixo; os dos projetos, no JSON.
(() => {
  const USUARIO = 'fernangcortes';
  const T = {
    pt: {
      'nav.ferramentas': 'Ferramentas', 'nav.sobre': 'Sobre', 'nav.junto': 'Construir junto',
      'abre.titulo': 'Sou cineasta. Faço os filmes e as ferramentas para fazê-los.',
      'abre.lead': 'Cada ferramenta aqui nasceu de um problema de set, de ilha de edição ou de acervo. O código está no GitHub: use, teste e me conte o que faltou.',
      'abre.ver': 'Ver as ferramentas', 'abre.junto': 'Construir junto',
      'ferr.titulo': 'Ferramentas',
      'sobre.titulo': 'Sobre',
      'sobre.texto': 'Fernando G. Côrtes é cineasta e técnico de audiovisual no CriaLab, o laboratório de audiovisual da UEG, em Goiás. Constrói, com ajuda de IA, as ferramentas que usa no trabalho, e publica o que pode servir a outras equipes.',
      'sobre.cv': 'Currículo completo',
      'junto.titulo': 'Construir junto',
      'junto.texto': 'Procuro gente para testar estas ferramentas em produção, contribuir com código e apoiar as que mais fazem falta. Se alguma delas resolve um problema seu, ou se você quer ajudar a levá-la mais longe, fale comigo.',
      'junto.email': 'E-mail',
      'nav.outros': 'Mais repositórios', 'outros.titulo': 'Mais repositórios', 'outros.texto': 'Ferramentas menores, estudos e projetos pessoais. Os privados aparecem só com a descrição.', 'outros.privado': 'privado', 'outros.arquivado': 'arquivado', 'outros.vazio': 'código ainda não enviado',
      'proj.noar': 'No ar, feitos com ele', 'proj.telas': 'Telas', 'proj.skills': 'Skills da coleção', 'skill.pronta': 'no repositório', 'skill.vem': 'em uso, entra em breve',
      'pe.feito': 'Feito à mão, em Goiás.',
      'card.site': 'site completo', 'card.pagina': 'conheça', 'card.demo': 'abrir a demo', 'card.repo': 'ver no GitHub',
      'card.fechado': 'código ainda fechado', 'atualizado': 'atualizado em', 'estrelas': 'estrelas',
      'proj.repo': 'Repositório no GitHub', 'proj.demo': 'Abrir a demo', 'proj.baixar': 'Baixar o app (Android)',
      'proj.deploy': 'Instalar na Cloudflare', 'proj.faz': 'O que faz', 'proj.licenca': 'Licença',
      'proj.semlicenca': 'O repositório ainda não declara licença.',
      'proj.privado': 'O código deste projeto ainda não está aberto. Se você quer acompanhar ou testar, fale comigo.',
      'proj.outros': 'Mais em', 'proj.voltar': 'Todas as ferramentas', 'proj.nao': 'Projeto não encontrado.',
      'est.rotulo': 'Estúdio: cada objeto é uma ferramenta. Clique para acender.',
      'est.arraste': 'Arraste para os lados para ver o estúdio inteiro.',
      'est.inicio.t': 'Este é o estúdio.', 'est.inicio.p': 'Cada coisa aqui dentro é uma ferramenta que eu fiz. Clique nos pontos para acender, ou siga o tour.',
      'est.completo.t': 'Você achou todas.', 'est.completo.p': 'Se alguma delas resolve um problema seu, ou se você quer ajudar a levá-la mais longe, vamos conversar.', 'est.completo.b': 'Construir junto',
      'est.conta': '{n} de {t} encontradas', 'est.comecar': 'Começar o tour', 'est.proxima': 'Próxima', 'est.todas': 'Acender tudo', 'est.zera': 'Recomeçar',
      'est.noar': 'NO AR', 'est.lousa.t': 'CARDÁPIO', 'est.lousa.1': 'grátis', 'est.lousa.2': 'em conta', 'est.lousa.3': 'meio', 'est.lousa.4': 'de ponta',
      'idioma': 'English'
    },
    en: {
      'nav.ferramentas': 'Tools', 'nav.sobre': 'About', 'nav.junto': 'Build together',
      'abre.titulo': "I'm a filmmaker. I make the films, and the tools to make them.",
      'abre.lead': 'Every tool here started as a problem on set, in the edit suite or in the archive. The code is on GitHub: use it, test it, and tell me what was missing.',
      'abre.ver': 'See the tools', 'abre.junto': 'Build together',
      'ferr.titulo': 'Tools',
      'sobre.titulo': 'About',
      'sobre.texto': 'Fernando G. Côrtes is a filmmaker and audiovisual technician at CriaLab, the audiovisual lab of UEG, the state university of Goiás, Brazil. With the help of AI he builds the tools he uses at work, and publishes the ones that can serve other crews.',
      'sobre.cv': 'Full CV',
      'junto.titulo': 'Build together',
      'junto.texto': "I'm looking for people to test these tools in real productions, contribute code, and back the ones most needed. If one of them solves a problem of yours, or you'd like to help take it further, get in touch.",
      'junto.email': 'Email',
      'nav.outros': 'More repositories', 'outros.titulo': 'More repositories', 'outros.texto': 'Smaller tools, studies and personal projects. Private ones are listed with their description only.', 'outros.privado': 'private', 'outros.arquivado': 'archived', 'outros.vazio': 'code not pushed yet',
      'proj.noar': 'Live, built with it', 'proj.telas': 'Screens', 'proj.skills': 'Skills in the collection', 'skill.pronta': 'in the repository', 'skill.vem': 'in use, coming soon',
      'pe.feito': 'Handmade in Goiás, Brazil.',
      'card.site': 'full site', 'card.pagina': 'learn more', 'card.demo': 'open the demo', 'card.repo': 'see on GitHub',
      'card.fechado': 'code not open yet', 'atualizado': 'updated', 'estrelas': 'stars',
      'proj.repo': 'GitHub repository', 'proj.demo': 'Open the demo', 'proj.baixar': 'Download the app (Android)',
      'proj.deploy': 'Install on Cloudflare', 'proj.faz': 'What it does', 'proj.licenca': 'Licence',
      'proj.semlicenca': 'The repository does not declare a licence yet.',
      'proj.privado': "This project's code is not open yet. If you'd like to follow it or test it, get in touch.",
      'proj.outros': 'More in', 'proj.voltar': 'All tools', 'proj.nao': 'Project not found.',
      'est.rotulo': 'Studio: every object is a tool. Click to light it up.',
      'est.arraste': 'Drag sideways to see the whole studio.',
      'est.inicio.t': 'This is the studio.', 'est.inicio.p': 'Everything in here is a tool I built. Click the dots to light them up, or take the tour.',
      'est.completo.t': 'You found them all.', 'est.completo.p': "If one of them solves a problem of yours, or you'd like to help take it further, let's talk.", 'est.completo.b': 'Build together',
      'est.conta': '{n} of {t} found', 'est.comecar': 'Start the tour', 'est.proxima': 'Next', 'est.todas': 'Light them all', 'est.zera': 'Start over',
      'est.noar': 'ON AIR', 'est.lousa.t': 'MENU', 'est.lousa.1': 'free', 'est.lousa.2': 'cheap', 'est.lousa.3': 'mid', 'est.lousa.4': 'top',
      'idioma': 'Português'
    }
  };

  let lang = 'pt';
  try { lang = localStorage.getItem('lang') || ''; } catch (e) { lang = ''; }
  if (lang !== 'pt' && lang !== 'en') lang = (navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en';

  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const t = k => T[lang][k] ?? T.pt[k] ?? k;
  const gh = r => `https://github.com/${USUARIO}/${r}`;
  const url = p => p.nivel === 'site' ? p.site : p.nivel === 'pagina' ? `/p/${p.slug}/` : (p.demo || (p.publico ? gh(p.repo) : ''));

  let dados = null, repos = {};

  // Data do último envio e estrelas, lidas da API pública do GitHub (só repositórios públicos).
  async function lerGitHub() {
    try {
      const c = JSON.parse(sessionStorage.getItem('gh') || 'null');
      if (c && Date.now() - c.em < 36e5) return c.r;
    } catch (e) { /* sem cache */ }
    try {
      const res = await fetch(`https://api.github.com/users/${USUARIO}/repos?per_page=100`);
      if (!res.ok) return {};
      const r = {};
      for (const x of await res.json()) r[x.name] = { em: x.pushed_at, estrelas: x.stargazers_count };
      try { sessionStorage.setItem('gh', JSON.stringify({ em: Date.now(), r })); } catch (e) { /* ok */ }
      return r;
    } catch (e) { return {}; }
  }
  const data = iso => new Date(iso).toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  function metaGH(p) {
    const g = repos[p.repo];
    if (!g) return '';
    let s = `<span>${t('atualizado')} ${esc(data(g.em))}</span>`;
    if (g.estrelas > 10) s += `<span>${g.estrelas} ${t('estrelas')}</span>`;
    return s;
  }

  function card(p) {
    const x = p[lang], u = url(p);
    const acao = p.nivel === 'site' ? t('card.site') : p.nivel === 'pagina' ? t('card.pagina') : p.demo ? t('card.demo') : p.publico ? t('card.repo') : '';
    const pe = `<div class="pe">${acao ? `<b>${acao} →</b>` : ''}${p.publico ? metaGH(p) : `<span>${t('card.fechado')}</span>`}</div>`;
    const cls = p.nivel === 'site' ? 'card grande' : p.nivel === 'pagina' ? 'card pagina' : 'card';
    const im = (p.prints || [])[0];
    const capa = im ? `<img class="capa" src="${esc(im.arq)}" alt="${esc(im[lang])}" loading="lazy">` : '';
    const corpo = `${capa}<div class="corpo"><div class="nome"><i></i><h3>${esc(p.nome)}</h3></div><p>${esc(p.nivel === 'site' ? x.resumo : x.tag)}</p>${pe}</div>`;
    const fora = u && /^https?:/.test(u) && !u.includes(`${USUARIO}.github.io`) ? ' rel="noopener"' : '';
    return u ? `<a class="${cls}" style="--cor:${p.cor}" href="${esc(u)}"${fora}>${corpo}</a>` : `<div class="${cls}" style="--cor:${p.cor}">${corpo}</div>`;
  }

  // contato montado na hora, para o e-mail não ficar inteiro no HTML
  function contatos() {
    const m = ['escrevaprofernando', 'gmail.com'].join('@');
    document.querySelectorAll('[data-c="m"]').forEach(a => { a.href = 'mailto:' + m; a.textContent = m; });
    document.querySelectorAll('[data-c="w"]').forEach(a => { a.href = 'https://wa.me/' + ['55', '62', '981899522'].join(''); });
  }

  function traduzir() {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    const b = $('#idioma'); if (b) b.textContent = t('idioma');
  }

  function inicio() {
    const P = dados.projetos;
    // estúdio da abertura (assets/estudio.js): cada objeto é uma ferramenta
    if (window.Estudio) window.Estudio.desenhar($('#estudio'), { dados, lang, t, esc, url, gh });
    $('#frentes').innerHTML = dados.frentes.map(f => {
      const ps = P.filter(p => p.frente === f.id);
      return `<section class="frente" id="f-${f.id}"><header><h3>${esc(f[lang].nome)}</h3><p>${esc(f[lang].intro)}</p></header>
        <div class="cards">${ps.map(p => card(p).replace(/^<(a|div) /, `<$1 id="${esc(p.slug)}" `)).join('')}</div></section>`;
    }).join('');
  }

  // lista compacta, por blocos, dos repositórios que não estão na vitrine
  function outros() {
    const alvo = $('#outros-lista');
    if (!alvo || !dados.outros) return;
    alvo.innerHTML = dados.outros.map(b => `<section class="bloco"><h3>${esc(b[lang])}</h3><ul>${b.itens.map(i => {
      const u = i.site || (i.publico && !i.vazio ? (i.link || gh(i.repo)) : '');
      const nome = u ? `<a href="${esc(u)}" rel="noopener">${esc(i.nome)}</a>` : `<span>${esc(i.nome)}</span>`;
      const selos = (i.publico ? '' : `<em>${t('outros.privado')}</em>`) + (i.vazio ? `<em>${t('outros.vazio')}</em>` : '') + (i.arquivado ? `<em>${t('outros.arquivado')}</em>` : '');
      return `<li><div class="titulo">${nome}${selos}</div><p>${esc(i[lang])}</p></li>`;
    }).join('')}</ul></section>`).join('');
  }

  function projeto(slug) {
    const p = dados.projetos.find(x => x.slug === slug);
    const alvo = $('#projeto');
    if (!p) { alvo.innerHTML = `<p class="aviso wrap">${t('proj.nao')}</p>`; return; }
    const x = p[lang], f = dados.frentes.find(z => z.id === p.frente);
    document.title = `${p.nome} — ${x.tag}`;
    document.documentElement.style.setProperty('--cor', p.cor);
    const bt = [];
    if (p.baixar) bt.push(`<a class="btn cor" href="${esc(p.baixar)}">${t('proj.baixar')}</a>`);
    if (p.deploy) bt.push(`<a class="btn cor" href="${esc(p.deploy)}" rel="noopener">${t('proj.deploy')}</a>`);
    if (p.demo) bt.push(`<a class="btn ${bt.length ? '' : 'cor'}" href="${esc(p.demo)}" rel="noopener">${t('proj.demo')}</a>`);
    if (p.publico) bt.push(`<a class="btn ${bt.length ? '' : 'cor'}" href="${esc(gh(p.repo))}" rel="noopener">${t('proj.repo')}</a>`);
    const lic = x.licencaTexto || (p.licenca ? p.licenca : (p.publico ? t('proj.semlicenca') : ''));
    const outros = dados.projetos.filter(z => z.frente === p.frente && z.slug !== p.slug);
    alvo.innerHTML = `
      <section class="proj-topo band"><div class="wrap">
        <div class="proj-nome"><i></i>${esc(p.nome)}</div>
        <h1>${esc(x.tag)}</h1>
        <div class="faixa" aria-hidden="true"></div>
        <p class="lead">${esc(x.resumo)}</p>
        ${x.estado ? `<p class="estado">${esc(x.estado)}</p>` : ''}
        ${bt.length ? `<div class="botoes">${bt.join('')}</div>` : ''}
        ${p.publico ? `<div class="meta">${metaGH(p)}</div>` : `<p class="meta">${t('proj.privado')}</p>`}
      </div></section>
      ${p.skills ? `<section class="band"><div class="wrap"><h2>${t('proj.skills')}</h2>
        <ul class="skills">${p.skills.map(k => `<li class="${k.pronta ? 'pronta' : ''}"><code>${esc(k.nome)}</code><span class="selo">${t(k.pronta ? 'skill.pronta' : 'skill.vem')}</span><p>${esc(k[lang])}</p></li>`).join('')}</ul></div></section>` : ''}
      <section class="band"><div class="wrap">
        <h2>${t('proj.faz')}</h2>
        <ul class="recursos">${(x.recursos || []).map(r => `<li>${esc(r)}</li>`).join('')}</ul>
        ${lic ? `<h3 style="margin-top:40px">${t('proj.licenca')}</h3><p class="licenca">${esc(lic)}</p>` : ''}
      </div></section>
      ${(p.noAr || []).length ? `<section class="band"><div class="wrap"><h2>${t('proj.noar')}</h2>
        <ul class="noar">${p.noAr.map(n => `<li><a href="${esc(n.url)}" rel="noopener">${esc(n.nome)}</a><span>${esc(n.url.replace(/^https?:\/\//, ''))}</span><p>${esc(n[lang])}</p></li>`).join('')}</ul></div></section>` : ''}
      ${(p.prints || []).length ? `<section class="band"><div class="wrap"><h2>${t('proj.telas')}</h2>
        <div class="telas">${p.prints.map(im => `<figure><a href="${esc(im.arq)}"><img src="${esc(im.arq)}" alt="${esc(im[lang])}" loading="lazy"></a><figcaption>${esc(im[lang])}${im.url ? ` <a href="${esc(im.url)}" rel="noopener">${esc(im.url.replace(/^https?:\/\//, ''))}</a>` : ''}</figcaption></figure>`).join('')}</div></div></section>` : ''}
      ${outros.length ? `<section class="band"><div class="wrap"><h2>${t('proj.outros')} ${esc(f[lang].nome)}</h2>
        <div class="cards" style="margin-top:20px">${outros.map(card).join('')}</div>
        <p style="margin-top:28px"><a href="/#ferramentas">← ${t('proj.voltar')}</a></p></div></section>` : ''}`;
  }

  function desenhar() {
    traduzir();
    const slug = document.body.dataset.projeto;
    if (!dados) return;
    if (slug) projeto(slug); else { inicio(); outros(); }
  }

  document.addEventListener('DOMContentLoaded', async () => {
    $('#idioma')?.addEventListener('click', () => {
      lang = lang === 'pt' ? 'en' : 'pt';
      try { localStorage.setItem('lang', lang); } catch (e) { /* ok */ }
      desenhar();
    });
    traduzir();
    contatos();
    try { dados = await (await fetch('/dados/projetos.json')).json(); } catch (e) { dados = null; }
    desenhar();
    repos = await lerGitHub();
    desenhar();
  });
})();
