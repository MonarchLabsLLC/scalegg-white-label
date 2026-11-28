// Dedicated app pages — redirect instead of rendering generic template
const dedicatedPages = {
  clickcampaigns: "../campaigns/",
  pagebuilder: "../pages/",
  blogbaser: "../blog/",
  creatorstudio: "../studio/",
  imager: "../images/",
  brandbaser: "../brands/",
  chatbaser: "../chatagent/",
  courses: "../courses/",
  docsigner: "../documents/",
  videoplayer: "../video/",
  quizfunnels: "../quiz/",
  funnelmapper: "../funnel-mapping/",
  hdhelpdesk: "../helpdesk/",
  scalegpts: "../gpts/",
  highticketgpt: "../high-ticket-offers/",
  "pipeleads-finder": "../leadfinder/",
  "pipeleads-crm": "../crm/",
  pipeleads: "../sales-suite/",
  calendarbug: "../calendar/",
  invoicer: "../invoices/",
  projectbaser: "../projects/",
  affiliatepages: "../affiliate-pages/",
  tosdocs: "../terms-docs/",
  localsparkseo: "../local-seo/",
  mystore: "../store/"
};

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (id && dedicatedPages[id]) {
    window.location.replace(dedicatedPages[id]);
    return;
  }

  const app = apps.find(a => a.id === id);
  const content = document.getElementById("app-content");

  if (!app) {
    content.innerHTML = `
      <div class="not-found">
        <h1>App not found</h1>
        <p>The application you're looking for doesn't exist.</p>
        <a href="../" class="hero-cta">&larr; Back to Home</a>
      </div>
    `;
    return;
  }

  document.title = `${app.name} - The CRM Platform`;

  const color = appAccents[app.id] || '#6c63ff';
  const iconSvg = getIconSVG(app.icon);
  const dotStyle = `background:${color};`;

  // Build inline SVG logo (icon + app name)
  const iconInner = iconSvg.replace(/<svg[^>]*>/, '').replace(/<\/svg>/, '');
  const vb = iconSvg.match(/viewBox="([^"]*)"/);
  const viewBox = vb ? vb[1] : '0 0 24 24';
  const nameLen = app.name.length;
  const svgW = 62 + nameLen * 13;
  const appLogoSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svgW} 60" class="app-hero-logo">
    <rect x="2" y="6" width="48" height="48" rx="12" fill="${color}14" stroke="${color}33" stroke-width="1"/>
    <g transform="translate(14, 18)" fill="none" stroke="${color}" stroke-width="2">
      <svg viewBox="${viewBox}" width="24" height="24">${iconInner}</svg>
    </g>
    <text x="62" y="40" font-family="Inter, system-ui, sans-serif" font-weight="700" font-size="24" fill="currentColor">${app.name.replace(/&/g,'&amp;')}</text>
  </svg>`;

  content.innerHTML = `
    <div class="app-hero">
      <a href="../" class="app-back">&larr; All Apps</a>
      <div class="app-hero-logo-wrap">${appLogoSVG}</div>
      <p class="tagline">${app.tagline}</p>
    </div>
    <div class="app-content">
      <p class="app-description">${app.description}</p>
      <div class="features-grid">
        ${app.features.map(f => `
          <div class="feature-card">
            <span style="width:8px;height:8px;border-radius:50%;${dotStyle}flex-shrink:0;"></span>
            ${f}
          </div>
        `).join("")}
      </div>
    </div>
  `;
});
