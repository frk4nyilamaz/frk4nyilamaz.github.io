const filters = document.getElementById('project-filters');
const buttons = [...filters.querySelectorAll('button[data-filter]')];
const projects = [...document.querySelectorAll('#project-list [data-area]')];
const resultCount = document.getElementById('project-count');
const projectsById = new Map(projects.map(project => [project.id, project]));
const areas = new Set(buttons.map(button => button.dataset.filter));

function showProjects(area) {
  let visibleCount = 0;
  for (const project of projects) {
    project.hidden = area !== 'all' && project.dataset.area !== area;
    if (!project.hidden) visibleCount += 1;
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === area));
  }
  resultCount.textContent = `${visibleCount} proje`;
}

function showFromUrl() {
  const pinnedProject = projectsById.get(window.location.hash.slice(1));
  const area = new URLSearchParams(window.location.search).get('alan');
  showProjects(pinnedProject || !areas.has(area) ? 'all' : area);
}

filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;

  const area = button.dataset.filter;
  const url = new URL(window.location.href);
  if (area === 'all') {
    url.searchParams.delete('alan');
  } else {
    url.searchParams.set('alan', area);
  }
  if (projectsById.has(url.hash.slice(1))) url.hash = 'projeler';

  window.history.replaceState(null, '', url);
  showProjects(area);
});

window.addEventListener('hashchange', () => {
  showFromUrl();
  projectsById.get(window.location.hash.slice(1))?.scrollIntoView();
});
window.addEventListener('popstate', showFromUrl);

showFromUrl();
filters.hidden = false;
