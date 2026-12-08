
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, ui, l } from './site.mjs';
import cluster from './featured/cluster.mjs';
import rag from './featured/rag.mjs';
import vision from './featured/vision.mjs';
import netchat from './featured/netchat.mjs';
import { network } from './network.mjs';
import { other, legacy } from './other.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const featured = [cluster, rag, vision, netchat];
const projects = [...featured, ...network, ...other, legacy];
const languages = ['tr', 'en'];
const cssVersion = createHash('sha256').update(readFileSync(join(root, 'assets/common.css'))).digest('hex').slice(0, 10);
const publicCv = site.publicCv && existsSync(join(root, site.publicCv)) ? site.publicCv : null;
const from = (value, lang) => typeof value === 'string' ? value : value[lang];
const escape = value => value.replace(/[&<>"']/gu, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);
const content = (value, lang) => escape(from(value, lang));
const relPath = (file, lang) => lang === 'en' ? 'en/' + file : file;
const canonical = (file, lang) => new URL(
  file === 'index.html' ? (lang === 'en' ? 'en/' : './') : relPath(file, lang),
  site.origin
).href;
const repoUrl = project => site.github + '/' + project.repo;
const shareImage = new URL('assets/portfolio-share.png', site.origin).href;
const shareImageAlt = l('Furkan Yılmaz — Bilgisayar Mühendisi. Sistem mühendisliği, yapay zekâ ve ağ teknolojileri.','Furkan Yılmaz — Computer Engineer. Systems engineering, AI, and networking.');

function languageLinks(file, lang) {
  return '<nav class="language-selector" aria-label="' + content(ui.languages, lang) + '">\n' +
    languages.map(language => {
      const path = (lang === 'en' ? '../' : '') + relPath(file, language);
      const label = language.toUpperCase() + ' | ' + content(language === 'tr' ? ui.languageTR : ui.languageEN, lang);
      return '  <a href="' + path + '" hreflang="' + language + '" aria-label="' + label +
        '"' + (language === lang ? ' aria-current="page"' : '') + '>' + language.toUpperCase() + '</a>';
    }).join('\n') + '\n</nav>';
}

function header(file, lang) {
  const homePage = file === 'index.html';
  const target = homePage ? '' : 'index.html';
  const sections = [
    ['devops', ui.navExperience],
    ['projeler', ui.navProjects],
    ['yetkinlikler', ui.navSkills],
    ['iletisim', ui.contact]
  ];
  return '<header class="site-header" id="sayfa-basi">\n' +
    '  <div class="shell header-inner">\n' +
    (homePage ? '' : '    <a href="index.html#summary" class="wordmark"><span class="wordmark-symbol" aria-hidden="true">FY</span> ' + escape(site.name) + '</a>\n') +
    '    <div class="header-links">\n' +
    '      <nav class="site-nav" aria-label="' + content(ui.menu, lang) + '">\n' +
    sections.map(([id, label]) => '        <a href="' + target + '#' + id + '">' + content(label, lang) + '</a>').join('\n') +
    '\n      </nav>\n' +
    languageLinks(file, lang) + '\n' +
    '    </div>\n  </div>\n</header>\n';
}

function page({file, lang, title, description, main, archived = false}) {
  const textTitle = escape(title);
  const textDescription = escape(description);
  const assets = lang === 'en' ? '../assets/' : 'assets/';
  return '<!doctype html>\n<html lang="' + lang + '">\n<head>\n' +
    '  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '  <title>' + textTitle + '</title>\n' +
    '  <meta name="description" content="' + textDescription + '">\n' +
    '  <meta name="theme-color" content="#f7f8f4" media="(prefers-color-scheme: light)">\n' +
    '  <meta name="theme-color" content="#13211b" media="(prefers-color-scheme: dark)">\n' +
    (archived ? '  <meta name="robots" content="noindex">\n' : '') +
    '  <link rel="canonical" href="' + canonical(file, lang) + '">\n' +
    '  <link rel="alternate" hreflang="tr" href="' + canonical(file, 'tr') + '">\n' +
    '  <link rel="alternate" hreflang="en" href="' + canonical(file, 'en') + '">\n' +
    '  <link rel="alternate" hreflang="x-default" href="' + canonical(file, 'tr') + '">\n' +
    '  <meta property="og:type" content="website">\n' +
    '  <meta property="og:site_name" content="' + escape(site.name) + '">\n' +
    '  <meta property="og:title" content="' + textTitle + '">\n' +
    '  <meta property="og:description" content="' + textDescription + '">\n' +
    '  <meta property="og:url" content="' + canonical(file, lang) + '">\n' +
    '  <meta property="og:image" content="' + shareImage + '">\n' +
    '  <meta property="og:image:width" content="1200">\n' +
    '  <meta property="og:image:height" content="630">\n' +
    '  <meta property="og:image:alt" content="' + content(shareImageAlt, lang) + '">\n' +
    '  <meta name="twitter:card" content="summary_large_image">\n' +
    '  <meta name="twitter:image" content="' + shareImage + '">\n' +
    '  <meta property="og:locale" content="' + (lang === 'tr' ? 'tr_TR' : 'en_US') + '">\n' +
    '  <meta property="og:locale:alternate" content="' + (lang === 'tr' ? 'en_US' : 'tr_TR') + '">\n' +
    '  <link rel="icon" type="image/png" href="' + assets + 'favicon.png">\n' +
    '  <link rel="stylesheet" href="' + assets + 'common.css?v=' + cssVersion + '">\n' +
    (site.email && file === 'index.html' ? '  <script defer src="' + assets + 'contact.js"></script>\n' : '') +
    '</head>\n<body>\n' +
    '  <a class="skip-link" href="#icerik">' + content(ui.skip, lang) + '</a>\n' +
    header(file, lang) + main + '\n' +
    '  <footer class="site-footer"><div class="shell footer-inner"><span>' + escape(site.name) + '</span>' +
    '<span aria-hidden="true">·</span>' + labeledLink(content(ui.top, lang), '#sayfa-basi') +
    '</div></footer>\n</body>\n</html>\n';
}

function svgBox(x, y, width, label, accent = false, mobileLabel) {
  const center = x + width / 2;
  const lines = Array.isArray(label) ? label : [label];
  const renderLines = (entries, className = '') => entries.map((line, index) =>
    '<tspan' + (className ? ' class="' + className + '"' : '') + ' x="' + center +
    '" y="' + (y + 18 + (entries.length === 1 ? 0 : index ? 6 : -6)) + '">' + line + '</tspan>'
  ).join('');
  const text = mobileLabel
    ? renderLines(lines, 'diagram-label-desktop') + renderLines(
      Array.isArray(mobileLabel) ? mobileLabel : [mobileLabel], 'diagram-label-mobile')
    : lines.length === 1 ? lines[0] : renderLines(lines);
  return '<rect class="diagram-node' + (accent ? ' diagram-node-accent' : '') + '" x="' + x +
    '" y="' + y + '" width="' + width + '" height="36" rx="5"/>' +
    '<text x="' + center + '" y="' + (y + 18) + '">' + text + '</text>';
}

function diagram(data, lang) {
  const labels = value => Array.isArray(value) ? value.map(line => content(line, lang)) : content(value, lang);
  const props = 'class="engineering-svg" role="img" aria-label="' + content(data.label, lang) + '"';
  if (data.graph) {
    const {height, edges, boxes, notes = []} = data.graph;
    return '<svg ' + props + ' viewBox="0 0 330 ' + height + '" xmlns="http://www.w3.org/2000/svg">' +
      edges.map(edge => {
        const [path, dashed] = typeof edge === 'string' ? [edge, false] : edge;
        return '<path class="diagram-line' + (dashed ? ' diagram-secondary' : '') + '" d="' + path + '"/>';
      }).join('') +
      boxes.map(([x, y, width, value, accent, mobile]) =>
        svgBox(x, y, width, labels(value), accent, mobile ? labels(mobile) : undefined)).join('') +
      notes.map(([x, y, value]) => '<text class="diagram-note" x="' + x + '" y="' + y + '">' +
        content(value, lang) + '</text>').join('') +
      '</svg>';
  }
  const nodes = data.nodes.map(labels);
  const mobileNodes = data.mobileNodes?.map(labels) ?? [];
  if (data.type === 'cluster') {
    return '<svg ' + props + ' viewBox="0 0 330 112" xmlns="http://www.w3.org/2000/svg">' +
      '<path class="diagram-line" d="M106 36h24m-5-4 5 4-5 4"/>' +
      '<path class="diagram-line diagram-secondary" d="M215 55v19"/>' +
      svgBox(4,18,102,nodes[0],true) + svgBox(132,18,166,nodes[1]) + svgBox(132,74,166,nodes[2]) +
      '</svg>';
  }
  const connectors = data.bidirectional
    ? 'M96 30h18m-5-4 5 4-5 4m-8-8-5 4 5 4M212 30h18m-5-4 5 4-5 4m-8-8-5 4 5 4'
    : 'M96 30h18m-5-4 5 4-5 4M212 30h18m-5-4 5 4-5 4';
  return '<svg ' + props + ' viewBox="0 0 330 60" xmlns="http://www.w3.org/2000/svg">' +
    '<path class="diagram-line" d="' + connectors + '"/>' +
    svgBox(2,12,92,nodes[0],false,mobileNodes[0]) +
    svgBox(116,12,94,nodes[1],true,mobileNodes[1]) + svgBox(232,12,96,nodes[2],false,mobileNodes[2]) +
    '</svg>';
}

function figure(data, lang) {
  return '<figure class="flow-figure"><div class="diagram-panel">' + diagram(data, lang) +
    '</div><figcaption>' + content(data.caption, lang) + '</figcaption></figure>';
}

function labeledLink(label, href, className = '', labelContext = '') {
  return '<a href="' + escape(href) + '"' + (className ? ' class="' + className + '"' : '') +
    (labelContext ? ' aria-label="' + label + ': ' + labelContext + '"' : '') + '>' + label + '</a>';
}

function projectLinks(project, lang, button = false) {
  return '<div class="project-links">' +
    labeledLink(content(ui.detail, lang), project.file, button ? 'button button-primary' : '', content(project.name, lang)) +
    (project.repo ? labeledLink('GitHub', repoUrl(project), '', content(project.name, lang)) : '') + '</div>';
}

function featuredCard(project, lang) {
  const height = project.preview.type === 'cluster' ? ' diagram-cluster' : '';
  return [
    '<li class="showcase-card" id="' + project.anchor + '">',
    '  <div class="diagram-panel' + height + '">' + diagram(project.preview, lang) + '</div>',
    '  <div class="showcase-copy">',
    '    <p class="card-category">' + content(project.kind, lang) + '</p>',
    '    <h3' + (project.anchor === 'ai-rag' ? ' id="feature-title"' : '') + '>' + content(project.name, lang) + '</h3>',
    '    <p class="showcase-summary">' + content(project.summary, lang) + '</p>',
    '    <p class="card-tech">' + escape(project.cardTech.join(' · ')) + '</p>',
    '    ' + projectLinks(project, lang, true),
    '  </div>',
    '</li>'
  ].join('\n');
}

function compactCard(project, lang) {
  return [
    '<li class="compact-card" id="' + project.anchor + '">',
    '  <p class="card-category">' + content(project.kind, lang) + '</p>',
    '  <h3>' + content(project.name, lang) + '</h3>',
    '  <p>' + content(project.summary, lang) + '</p>',
    '  ' + projectLinks(project, lang),
    '</li>'
  ].join('\n');
}

function collection(lang) {
  return [
    '<li class="compact-card network-collection" id="ag-koleksiyonu">',
    '  <h3>' + content(ui.network, lang) + '</h3>',
    '  <p>' + content(ui.networkDescription, lang) + '</p>',
    '  <ul class="collection-list" role="list">',
    ...network.map(project => [
      '    <li id="' + project.anchor + '">',
      '      <h4>' + content(project.name, lang) + '</h4>',
      '      <p>' + content(project.summary, lang) + '</p>',
      '      ' + projectLinks(project, lang),
      '    </li>'
    ].join('\n')),
    '  </ul>',
    '</li>'
  ].join('\n');
}

function contactLinks(lang, inProfile) {
  const prefix = lang === 'en' ? '../' : '';
  const links = [
    ['LinkedIn', site.linkedin],
    ['GitHub', site.github],
    ...(site.email ? [[from(ui.contactEmail, lang), 'mailto:' + site.email]] : []),
    ...(publicCv ? [[from(ui.cv, lang), prefix + publicCv]] : [])
  ];
  const markup = links.map(([label, href], index) => labeledLink(
    escape(label),
    href,
    inProfile ? 'button ' + (index ? 'button-secondary' : 'button-primary') : ''
  ));
  if (!inProfile && publicCv) markup.push('<a href="' + escape(prefix + publicCv) + '" download>' + content(ui.cvDownload, lang) + '</a>');
  if (!inProfile && site.email) {
    markup.push('<span class="copy-email"><button type="button" class="button button-secondary" hidden data-copy-email="' +
      escape(site.email) + '" data-copied="' + content(ui.copiedEmail, lang) + '" data-failed="' +
      content(ui.copyFailed, lang) + '">' + content(ui.copyEmail, lang) +
      '</button><span class="copy-message" role="status"></span></span>');
  }
  return markup.join('\n');
}

function home(lang) {
  return page({
    file:'index.html', lang,
    title:site.name + ' | ' + from(site.role, lang),
    description:from(site.description, lang),
    main:[
      '  <main class="shell" id="icerik" tabindex="-1">',
      '    <section class="hero" id="summary" aria-labelledby="hero-title">',
      '      <p class="eyebrow">' + content(site.role, lang) + '</p>',
      '      <h1 id="hero-title">' + escape(site.name) + '</h1>',
      '      <p class="hero-description">' + content(site.profile, lang) + '</p>',
      '      <div class="hero-actions">' + contactLinks(lang, true) + '</div>',
      '    </section>',
      '    <section class="home-section experience-section" id="devops" aria-labelledby="experience-title">',
      '      <h2 id="experience-title">' + content(ui.experience, lang) + '</h2>',
      '      <article class="experience-item"><div>',
      '        <p class="card-category">' + content(site.internship.role, lang) + '</p>',
      '        <h3>' + escape(site.internship.name) + '</h3>',
      '        <p>' + content(site.internship.summary, lang) + '</p>',
      '        <p>' + content(site.clusterWork, lang) + '</p>',
      '      </div>' + labeledLink(content(ui.clusterSetup, lang), cluster.file, 'button button-secondary') + '</article>',
      '    </section>',
      '    <section class="home-section projects-section" id="projeler" aria-labelledby="featured-title">',
      '      <h2 id="featured-title">' + content(ui.featured, lang) + '</h2>',
      '      <ul class="showcase-grid" id="project-list" role="list">',
      ...featured.map(project => featuredCard(project, lang)),
      '      </ul>',
      '    </section>',
      '    <section class="home-section" id="diger-projeler" aria-labelledby="projects-title">',
      '      <h2 id="projects-title">' + content(ui.projects, lang) + '</h2>',
      '      <ul class="compact-grid" role="list">',
      collection(lang),
      ...other.map(project => compactCard(project, lang)),
      '      </ul>',
      '    </section>',
      '    <section class="home-section" id="yetkinlikler" aria-labelledby="skills-title">',
      '      <h2 id="skills-title">' + content(ui.skills, lang) + '</h2>',
      '      <dl class="skills-list">',
      ...site.skills.map(([label, text, links]) => '<div><dt>' + content(label, lang) + '</dt><dd>' + content(text, lang) +
        '<div class="skill-links">' + links.map(([name, href]) => labeledLink(content(name, lang), href)).join('') + '</div></dd></div>'),
      '      </dl>',
      '    </section>',
      '    <section class="home-section contact-section" id="iletisim" aria-labelledby="contact-title">',
      '      <h2 id="contact-title">' + content(ui.contact, lang) + '</h2>',
      '      <div class="contact-links">' + contactLinks(lang, false) + '</div>',
      '    </section>',
      '  </main>'
    ].join('\n')
  });
}

function table(data, heading, lang) {
  const cells = data.columns.map(value => '<th scope="col">' + content(value, lang) + '</th>').join('');
  const rows = data.rows.map(([head, ...values]) =>
    '  <tr><th scope="row">' + content(head, lang) + '</th>' +
    values.map(value => '<td>' + content(value, lang) + '</td>').join('') + '</tr>'
  ).join('\n');
  const layout = data.numeric ? ' numeric-table' : data.keyValue ? ' key-value-table' : '';
  return '<table class="project-table' + layout + '" aria-labelledby="' + heading +
    '">\n<thead><tr>' + cells + '</tr></thead>\n<tbody>\n' + rows + '\n</tbody>\n</table>' +
    (data.note ? '\n<p class="table-note">' + content(data.note, lang) + '</p>' : '');
}

function screenshot(data, lang) {
  if (!existsSync(join(root, data.file))) return '';
  const src = (lang === 'en' ? '../' : '') + data.file;
  return '<figure class="project-figure"><img src="' + escape(src) + '" width="' + data.width + '" height="' + data.height +
    '" loading="lazy" alt="' + content(data.alt, lang) + '"><figcaption>' + content(data.caption, lang) + ' ' +
    labeledLink(content(ui.screenshotSource, lang), data.source) + '</figcaption></figure>';
}

function detail(project, lang) {
  const inShowcase = featured.includes(project);
  const back = inShowcase || project.archived ? '#projeler' : (network.includes(project) ? '#ag-koleksiyonu' : '#diger-projeler');
  const reading = project.sections.length > 2 ? [
    '<nav class="reading-nav" aria-label="' + content(ui.contents, lang) + '">',
    '  <h2>' + content(ui.contents, lang) + '</h2>',
    ...project.sections.map(section => '  ' + labeledLink(content(section.title, lang), '#' + section.id)),
    '</nav>'
  ].join('\n') : '';
  return page({
    file:project.file, lang, archived:project.archived,
    title:from(project.name, lang) + ' | ' + site.name,
    description:from(project.summary, lang),
    main:[
      '  <main class="shell detail" id="icerik" tabindex="-1">',
      '    <a class="back-link" href="index.html' + back + '"><span aria-hidden="true">←</span> ' + content(ui.back, lang) + '</a>',
      '    <article aria-labelledby="detail-title">',
      '      <header class="detail-header">',
      '        <p class="eyebrow">' + content(project.kind, lang) + '</p>',
      '        <h1 id="detail-title">' + content(project.name, lang) + '</h1>',
      '        <p class="detail-intro">' + content(project.intro, lang) + '</p>',
      '      </header>',
      '      <div class="detail-layout">',
      '        <aside class="detail-meta" aria-labelledby="tech-title">',
      '          <h2 id="tech-title">' + content(ui.tech, lang) + '</h2>',
      '          <ul role="list">' + project.tech.map(item=>'<li>' + escape(item) + '</li>').join('') + '</ul>',
      project.repo ? labeledLink(content(ui.git, lang), repoUrl(project), 'button button-primary') : '',
      reading,
      '        </aside>',
      '        <div class="detail-body">',
      ...project.sections.map(section => [
        '          <section' + (section.previousId ? ' id="' + section.previousId + '"' : '') + ' aria-labelledby="' + section.id + '">',
        '            <h2 id="' + section.id + '">' + content(section.title, lang) + '</h2>',
        ...section.paragraphs.map(p => '            <p>' + content(p, lang) + '</p>'),
        section.diagram ? figure(section.diagram === true ? project.preview : section.diagram, lang) : '',
        section.table ? table(section.table, section.id, lang) : '',
        section.screenshot ? screenshot(section.screenshot, lang) : '',
        '          </section>'
      ].filter(Boolean).join('\n')),
      '        </div>',
      '      </div>',
      '    </article>',
      '  </main>'
    ].filter(Boolean).join('\n')
  });
}

function save(filename, text) {
  const target = join(root, filename);
  mkdirSync(dirname(target), { recursive:true });
  writeFileSync(target, text, 'utf8');
}

for (const lang of languages) {
  save(relPath('index.html', lang), home(lang));
  for (const project of projects) save(relPath(project.file, lang), detail(project, lang));
}
const indexed = ['index.html', ...projects.filter(project=>!project.archived).map(project=>project.file)];
const urls = indexed.flatMap(file => languages.map(lang =>
  '  <url><loc>' + canonical(file, lang) + '</loc><xhtml:link rel="alternate" hreflang="tr" href="' +
  canonical(file, 'tr') + '"/><xhtml:link rel="alternate" hreflang="en" href="' + canonical(file, 'en') + '"/></url>'
));
save('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  urls.join('\n') + '\n</urlset>\n');
console.log('Generated ' + languages.length * (projects.length + 1) + ' static HTML pages and sitemap.xml.');
