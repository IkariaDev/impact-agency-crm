/**
 * Twenty CRM High-Fidelity Multi-View Simulator
 * Replicates the complete Twenty CRM UI with Companies, People, Opportunities (Kanban),
 * Tasks, Dashboards, Workflows, real brand logos, profile photos, and interactive AI Chat.
 */

// Embedded Crisp Brand Logos (SVG Data)
const BRAND_LOGOS = {
  anthropic: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#191919"><path d="M13.8 3.5h3.4L24 20.5h-3.6l-1.9-4.8h-7.8l-1.9 4.8H5.2L13.8 3.5zm2.4 9.5l-2.6-6.6-2.6 6.6h5.2zM3.6 20.5H0L6.7 3.5h3.6L3.6 20.5z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#0A66C2"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
  slack: `<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#E01E5A" d="M5.04 15.02a2.52 2.52 0 0 1-2.52-2.52c0-1.39 1.13-2.52 2.52-2.52h2.52v2.52c0 1.39-1.13 2.52-2.52 2.52z"/><path fill="#E01E5A" d="M6.3 15.02a2.52 2.52 0 0 1 2.52-2.52c1.39 0 2.52 1.13 2.52 2.52v6.3A2.52 2.52 0 0 1 8.82 23.84a2.52 2.52 0 0 1-2.52-2.52v-6.3z"/><path fill="#36C5F0" d="M8.82 5.04a2.52 2.52 0 0 1 2.52-2.52c1.39 0 2.52 1.13 2.52 2.52v2.52H8.82V5.04z"/><path fill="#36C5F0" d="M8.82 6.3a2.52 2.52 0 0 1 2.52 2.52c0 1.39-1.13 2.52-2.52 2.52H2.52A2.52 2.52 0 0 1 0 8.82a2.52 2.52 0 0 1 2.52-2.52h6.3z"/><path fill="#2EB67D" d="M18.96 8.82c1.39 0 2.52 1.13 2.52 2.52 0 1.39-1.13 2.52-2.52 2.52h-2.52V8.82h2.52z"/><path fill="#2EB67D" d="M17.7 8.82a2.52 2.52 0 0 1-2.52 2.52c-1.39 0-2.52-1.13-2.52-2.52V2.52C12.66 1.13 13.79 0 15.18 0c1.39 0 2.52 1.13 2.52 2.52v6.3z"/><path fill="#ECB22E" d="M15.18 18.96a2.52 2.52 0 0 1-2.52 2.52c-1.39 0-2.52-1.13-2.52-2.52v-2.52h2.52v2.52z"/><path fill="#ECB22E" d="M15.18 17.7a2.52 2.52 0 0 1-2.52-2.52c0-1.39 1.13-2.52 2.52-2.52h6.3c1.39 0 2.52 1.13 2.52 2.52 0 1.39-1.13 2.52-2.52 2.52h-6.3z"/></svg>`,
  notion: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#000000"><path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.76c-.42-.326-.98-.7-2.053-.607L3.01 2.273c-.466.046-.56.28-.373.466l1.822 1.469zm.84 4.013v12.458c0 .84.42 1.12 1.12 1.073l14.195-.84c.746-.046.933-.513.933-1.166V7.38c0-.653-.28-.98-.84-.933l-14.568.84c-.56.047-.84.374-.84.934zm12.367 1.073c.093.42 0 .84-.42.887l-.746.14v7.792c-.373.56-1.027.887-1.82.887-.933 0-1.4-.42-2.146-1.353l-4.433-6.439v5.926l1.353.326c.42.094.467.42.467.747 0 .42-.233.466-.653.466l-3.36-.046c-.093-.374.047-.794.42-.887l.793-.187V10.13c0-.42-.14-.653-.606-.699l-.887-.094c-.093-.373.14-.793.653-.84l3.547-.233 4.806 6.859V9.944l-1.073-.187c-.42-.093-.467-.42-.467-.746 0-.42.233-.467.653-.467l3.267.14c.046.186.046.373.046.56z"/></svg>`,
  figma: `<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#F24E1E" d="M12 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0z"/><path fill="#A259FF" d="M6 18a3 3 0 0 1 3-3h3v3a3 3 0 0 1-6 0z"/><path fill="#F24E1E" d="M6 6a3 3 0 0 1 3-3h3v6H9a3 3 0 0 1-3-3z"/><path fill="#FF7262" d="M12 3h3a3 3 0 1 1 0 6h-3V3z"/><path fill="#1ABCFE" d="M6 12a3 3 0 0 1 3-3h3v6H9a3 3 0 0 1-3-3z"/><path fill="#0ACF83" d="M6 18a3 3 0 0 0 3 3 3 3 0 0 0 3-3v-3H9a3 3 0 0 0-3 3z"/></svg>`,
  github: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#181717"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>`,
  airbnb: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#FF5A5F"><path d="M12 0C5.373 0 0 5.373 0 12c0 3.738 1.706 7.078 4.384 9.278.468.384 1.15.22 1.41-.334l2.124-4.526c.214-.456.096-1.002-.27-1.32-1.442-1.254-2.338-3.08-2.338-5.098 0-3.694 3.002-6.69 6.69-6.69s6.69 2.996 6.69 6.69c0 2.018-.896 3.844-2.338 5.098-.366.318-.484.864-.27 1.32l2.124 4.526c.26.554.942.718 1.41.334C22.294 19.078 24 15.738 24 12c0-6.627-5.373-12-12-12zm0 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></svg>`,
  stripe: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#635BFF"><path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697.5 12.834.5 6.442.5 2.12 3.82 2.12 9.473c0 5.86 4.989 7.42 8.784 8.784 2.458.887 3.518 1.603 3.518 2.668 0 .977-.847 1.543-2.316 1.543-2.428 0-5.334-1.12-7.234-2.227l-.92 5.568c1.69.96 4.793 1.691 7.828 1.691 6.74 0 11.23-3.078 11.23-9.068 0-5.46-4.524-7.536-9.034-9.282z"/></svg>`,
  sequoia: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#006644"><path d="M12 2L4 22h16L12 2zm0 5.5l4.8 12H7.2L12 7.5z"/></svg>`,
  segment: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#52BD95"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-1.5 17.5h-3v-3h3v3zm6 0h-3v-3h3v3zm-6-6h-3v-3h3v3zm6 0h-3v-3h3v3z"/></svg>`,
  mailchimp: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#FFE01B"><circle cx="12" cy="12" r="11" fill="#FFE01B"/><path d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm-2 5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm4 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-2 7.5c-2.2 0-3.8-1.5-4-1.7l1.2-1.2c.1.1 1.3 1.4 2.8 1.4s2.7-1.3 2.8-1.4l1.2 1.2c-.2.2-1.8 1.7-4 1.7z" fill="#000"/></svg>`,
  accel: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#6B21A8"><rect width="24" height="24" rx="4" fill="#6B21A8"/><text x="12" y="17" font-size="14" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">A</text></svg>`,
  foundersfund: `<svg viewBox="0 0 24 24" width="18" height="18"><rect width="24" height="24" rx="4" fill="#1E293B"/><path d="M4 8h16M4 12h12M4 16h8" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  google: `<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/><path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.14-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/></svg>`,
  apple: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#111"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.64-.78 1.08-1.86.96-2.95-1 .04-2.12.67-2.78 1.45-.58.68-1.1 1.77-.96 2.83 1.12.09 2.14-.55 2.78-1.33z"/></svg>`
};

// Profile Avatars with high-resolution portraits
const AVATARS = {
  dario: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80',
  reid: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80',
  stewart: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80',
  ivan: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=80&auto=format&fit=crop&q=80',
  dylan: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=80&auto=format&fit=crop&q=80',
  thomas: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&auto=format&fit=crop&q=80',
  brian: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&auto=format&fit=crop&q=80',
  patrick: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&auto=format&fit=crop&q=80',
  roelof: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=80&auto=format&fit=crop&q=80',
  peter: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=80&auto=format&fit=crop&q=80',
  ben: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=80&auto=format&fit=crop&q=80',
  sundar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&auto=format&fit=crop&q=80',
  eddy: 'https://images.unsplash.com/photo-1528892952291-009c663ce843?w=80&auto=format&fit=crop&q=80',
  jeff: 'https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?w=80&auto=format&fit=crop&q=80',
  chris: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=80&auto=format&fit=crop&q=80',
  katherine: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&auto=format&fit=crop&q=80',
  ryan: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=80&auto=format&fit=crop&q=80',
  ping: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=80&auto=format&fit=crop&q=80',
  thiel: 'https://images.unsplash.com/photo-1480429370139-e0132c086e2a?w=80&auto=format&fit=crop&q=80'
};

class CRMSimulator {
  constructor() {
    this.activeView = 'companies'; // default view to show Companies table on page load/refresh
    this.cursorTimeouts = [];
    this.init();
  }

  init() {
    this.initSidebarNavigation();
    this.renderCompaniesTable();
    this.renderPeopleTable();
    this.renderTasksTable();
    this.renderNotesTable();
    this.renderKanbanBoard();
    this.initViewControls();
    this.initMultiCursors();
    this.switchView('companies'); // set initial view to Companies
  }

  /* -------------------------------------------------------------------------
     1. SIDEBAR NAVIGATION & VIEW SWITCHER
     ------------------------------------------------------------------------- */
  initSidebarNavigation() {
    const sidebarItems = document.querySelectorAll('.sidebar-item[data-view]');
    sidebarItems.forEach((item) => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const targetView = item.getAttribute('data-view');
        if (targetView) {
          this.switchView(targetView);
        }
      });
    });
  }

  switchView(viewName) {
    this.activeView = viewName;

    // Update active sidebar item
    document.querySelectorAll('.sidebar-item').forEach((i) => i.classList.remove('active'));
    const activeItem = document.querySelector(`.sidebar-item[data-view="${viewName}"]`);
    if (activeItem) activeItem.classList.add('active');

    // Update Topbar Title & Icon Badge
    const topbarTitle = document.getElementById('topbar-view-title');
    const topbarBadge = document.getElementById('topbar-view-badge');
    const subbarCount = document.getElementById('subbar-count');
    const subbarTitle = document.getElementById('subbar-view-title');

    // Hide all panes, show target pane
    document.querySelectorAll('.crm-view-pane').forEach((p) => p.classList.remove('active'));
    const targetPane = document.getElementById(`view-${viewName}`);
    if (targetPane) targetPane.classList.add('active');

    // Set view metadata with exact Twenty badges & SVGs
    const viewMeta = {
      companies: {
        title: 'Companies',
        badgeClass: 'badge-companies',
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01"/></svg>',
        sub: 'All Companies',
        count: '9'
      },
      people: {
        title: 'People',
        badgeClass: 'badge-people',
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
        sub: 'All People',
        count: '5'
      },
      opportunities: {
        title: 'Opportunities',
        badgeClass: 'badge-opportunities',
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
        sub: 'Best leads',
        count: '7'
      },
      tasks: {
        title: 'Tasks',
        badgeClass: 'badge-tasks',
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="m9 12 2 2 4-4"/></svg>',
        sub: 'All Tasks',
        count: '2'
      },
      notes: {
        title: 'Notes',
        badgeClass: 'badge-notes',
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 4a2 2 0 0 1 2-2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>',
        sub: 'All Notes',
        count: '2'
      },
      dashboards: {
        title: 'Sales Dashboard',
        badgeClass: 'badge-dashboards',
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
        sub: 'Q3 Overview',
        count: 'Live'
      },
      workflows: {
        title: 'Workflows',
        badgeClass: 'badge-workflows',
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
        sub: 'Active Automations',
        count: '4'
      }
    };

    const meta = viewMeta[viewName] || viewMeta.companies;
    if (topbarTitle) topbarTitle.textContent = meta.title;
    if (topbarBadge) {
      topbarBadge.className = `twenty-icon-badge ${meta.badgeClass}`;
      topbarBadge.innerHTML = meta.iconSvg;
    }
    if (subbarTitle) subbarTitle.textContent = meta.sub;
    if (subbarCount) subbarCount.textContent = meta.count;

    // Clear any pending cursor timeouts
    if (this.cursorTimeouts) {
      this.cursorTimeouts.forEach((t) => clearTimeout(t));
    }
    this.cursorTimeouts = [];

    // Show multi-cursors (LISA, MARKUS, BOB) ONLY on Companies and Opportunities tabs with explicit staggered delays
    const cursorLisa = document.getElementById('cursor-lisa');
    const cursorMarkus = document.getElementById('cursor-markus');
    const cursorBob = document.getElementById('cursor-bob');
    const showCursors = ['companies', 'opportunities'].includes(viewName);

    if (cursorLisa) {
      cursorLisa.classList.remove('visible');
      cursorLisa.style.display = showCursors ? 'flex' : 'none';
    }
    if (cursorMarkus) {
      cursorMarkus.classList.remove('visible');
      cursorMarkus.style.display = showCursors ? 'flex' : 'none';
    }
    if (cursorBob) {
      cursorBob.classList.remove('visible');
      cursorBob.style.display = showCursors ? 'flex' : 'none';
    }

    if (showCursors) {
      // LISA: appears after 0.5s (500ms)
      this.cursorTimeouts.push(
        setTimeout(() => {
          if (['companies', 'opportunities'].includes(this.activeView) && cursorLisa) {
            cursorLisa.classList.add('visible');
          }
        }, 500)
      );

      // MARKUS: appears after 0.9s (900ms)
      this.cursorTimeouts.push(
        setTimeout(() => {
          if (['companies', 'opportunities'].includes(this.activeView) && cursorMarkus) {
            cursorMarkus.classList.add('visible');
          }
        }, 900)
      );

      // BOB: appears after 1.5s (1500ms)
      this.cursorTimeouts.push(
        setTimeout(() => {
          if (['companies', 'opportunities'].includes(this.activeView) && cursorBob) {
            cursorBob.classList.add('visible');
          }
        }, 1500)
      );
    }

    // Re-trigger cascade drop animations on view switch
    if (viewName === 'companies') {
      this.renderCompaniesTable();
      this.animateTableRows('companies-table-body');
    } else if (viewName === 'people') {
      this.renderPeopleTable();
      this.animateTableRows('people-table-body');
    } else if (viewName === 'tasks') {
      this.renderTasksTable();
      this.animateTableRows('tasks-table-body');
    } else if (viewName === 'notes') {
      this.renderNotesTable();
      this.animateTableRows('notes-table-body');
    } else if (viewName === 'dashboards') {
      this.animateDashboardCards();
    }
  }

  animateTableRows(tbodyId) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    const rows = tbody.querySelectorAll('tr');
    rows.forEach((tr, i) => {
      tr.classList.remove('table-row-animate');
      const cells = tr.querySelectorAll('td');
      cells.forEach((td) => {
        td.style.animation = 'none';
        void td.offsetWidth; // Force CSS reflow on each cell
        td.style.animation = `cellGlideIn 0.42s cubic-bezier(0.16, 1, 0.3, 1) ${i * 40}ms both`;
      });
      void tr.offsetWidth; // Force reflow
      tr.classList.add('table-row-animate');
    });
  }

  animateDashboardCards() {
    const pane = document.getElementById('view-dashboards');
    if (!pane) return;

    // 1. Cards Glide In Stagger
    const cards = pane.querySelectorAll('.dash-card-item');
    cards.forEach((card, i) => {
      card.classList.remove('dash-card-animate');
      void card.offsetWidth;
      card.style.animationDelay = `${i * 50}ms`;
      card.classList.add('dash-card-animate');
    });

    // 2. KPI Values Glide In
    const kpiVals = pane.querySelectorAll('.kpi-num-val');
    kpiVals.forEach((val, i) => {
      val.classList.remove('kpi-val-animated');
      void val.offsetWidth;
      val.style.animationDelay = `${(i + 1) * 70}ms`;
      val.classList.add('kpi-val-animated');
    });

    // 3. ARR Line & Area Chart Animated Draw
    const arrLine = document.getElementById('arr-line-svg');
    const arrArea = document.getElementById('arr-area-svg');
    if (arrLine) {
      arrLine.classList.remove('arr-line-animated');
      void arrLine.offsetWidth;
      arrLine.classList.add('arr-line-animated');
    }
    if (arrArea) {
      arrArea.classList.remove('arr-area-animated');
      void arrArea.offsetWidth;
      arrArea.classList.add('arr-area-animated');
    }

    // 4. Bar Chart Stage Bars Rise Up Stagger
    const stageBars = pane.querySelectorAll('.dash-stage-bar');
    stageBars.forEach((bar, i) => {
      bar.classList.remove('dash-bar-animated');
      void bar.offsetWidth;
      bar.style.animationDelay = `${120 + (i * 60)}ms`;
      bar.classList.add('dash-bar-animated');
    });

    // 5. Donut Chart Rotate & Scale In
    const donutSvg = document.getElementById('donut-svg');
    if (donutSvg) {
      donutSvg.classList.remove('donut-animated');
      void donutSvg.offsetWidth;
      donutSvg.classList.add('donut-animated');
    }
  }

  /* -------------------------------------------------------------------------
     2. COMPANIES TABLE RENDERER (Screenshot 3 & 4)
     ------------------------------------------------------------------------- */
  renderCompaniesTable() {
    const tbody = document.getElementById('companies-table-body');
    if (!tbody) return;

    const companiesData = [
      { logo: BRAND_LOGOS.anthropic, name: 'Anthropic', url: 'anthropic.com', creator: 'Dario Amodei', creatorPic: AVATARS.dario, address: '18 Rue De Nav...', owner: 'Dario Amodei', ownerPic: AVATARS.dario, icp: true },
      { logo: BRAND_LOGOS.linkedin, name: 'Linkedin', url: 'linkedin.com', creator: 'Reid Hoffman', creatorPic: AVATARS.reid, address: '1226 Moises C...', owner: 'Ryan Roslansky', ownerPic: AVATARS.ryan, icp: false },
      { logo: BRAND_LOGOS.slack, name: 'Slack', url: 'slack.com', creator: 'Stewart Butterfield', creatorPic: AVATARS.stewart, address: '1316 Dameon ...', owner: 'Stewart Butterfield', ownerPic: AVATARS.stewart, icp: true },
      { logo: BRAND_LOGOS.notion, name: 'Notion', url: 'notion.com', creator: 'API - Key name', creatorPic: null, address: '1162 Sammy C...', owner: 'Ivan Zhao', ownerPic: AVATARS.ivan, icp: false },
      { logo: BRAND_LOGOS.figma, name: 'Figma', url: 'figma.com', creator: 'Workflow name', creatorPic: null, address: '110 Oswald Ju...', owner: 'Dylan Field', ownerPic: AVATARS.dylan, icp: true },
      { logo: BRAND_LOGOS.github, name: 'Github', url: 'github.com', creator: 'Chris Wanstrath', creatorPic: AVATARS.chris, address: '3891 Ranchvie...', owner: 'Thomas Dohmke', ownerPic: AVATARS.thomas, icp: true },
      { logo: BRAND_LOGOS.airbnb, name: 'Airbnb', url: 'airbnb.com', creator: 'Joe Gebbia', creatorPic: AVATARS.brian, address: '4517 Washingt...', owner: 'Brian Chesky', ownerPic: AVATARS.brian, icp: true },
      { logo: BRAND_LOGOS.stripe, name: 'Stripe', url: 'stripe.com', creator: 'Patrick Collison', creatorPic: AVATARS.patrick, address: '2118 Thornridg...', owner: 'Patrick Collison', ownerPic: AVATARS.patrick, icp: true },
      { logo: BRAND_LOGOS.sequoia, name: 'Sequoia', url: 'sequoia.com', creator: 'Roelof Botha', creatorPic: AVATARS.roelof, address: '1316 Dameon ...', owner: 'Roelof Botha', ownerPic: AVATARS.roelof, icp: false },
      { logo: BRAND_LOGOS.segment, name: 'Segment', url: 'segment.com', creator: 'Peter Reinhardt', creatorPic: AVATARS.peter, address: '8502 Preston ...', owner: 'Peter Reinhardt', ownerPic: AVATARS.peter, icp: true },
      { logo: BRAND_LOGOS.mailchimp, name: 'Mailchimp', url: 'mailchimp.com', creator: 'Ben Chestnut', creatorPic: AVATARS.ben, address: '3517 W. Gray St.', owner: 'Ben Chestnut', ownerPic: AVATARS.ben, icp: false },
      { logo: BRAND_LOGOS.accel, name: 'Accel', url: 'accel.com', creator: 'Ray Damm', creatorPic: AVATARS.ping, address: '4140 Parker Rd.', owner: 'Ping Li', ownerPic: AVATARS.ping, icp: true },
      { logo: BRAND_LOGOS.foundersfund, name: 'Founders Fund', url: 'foundersfund.com', creator: 'System', creatorPic: null, address: '2715 Ash Dr. S...', owner: 'Peter Thiel', ownerPic: AVATARS.thiel, icp: true },
      { logo: BRAND_LOGOS.google, name: 'Google', url: 'google.com', creator: 'Sundar Pichai', creatorPic: AVATARS.sundar, address: '4140 Parker Rd.', owner: 'Sundar Pichai', ownerPic: AVATARS.sundar, icp: false }
    ];

    tbody.innerHTML = '';
    companiesData.forEach((row, i) => {
      const tr = document.createElement('tr');
      tr.className = 'table-row-animate';
      tr.style.animationDelay = `${i * 35}ms`;
      tr.innerHTML = `
        <td style="width: 28px; text-align: center;"><input type="checkbox" class="row-selector" /></td>
        <td>
          <div class="brand-cell">
            <span class="brand-logo-icon">${row.logo}</span>
            <span>${row.name}</span>
          </div>
        </td>
        <td><a href="#" class="url-pill-tag">${row.url}</a></td>
        <td>
          <div class="avatar-person-cell">
            ${row.creatorPic ? `<img src="${row.creatorPic}" class="person-avatar-img" alt="${row.creator}" />` : `<span style="font-family: var(--font-mono); font-size: 0.72rem; background: #EEE; padding: 2px 5px; border-radius: 3px;">API</span>`}
            <span>${row.creator}</span>
          </div>
        </td>
        <td style="color: var(--ink-secondary); font-size: 0.78rem;">${row.address}</td>
        <td>
          <div class="avatar-person-cell">
            <img src="${row.ownerPic}" class="person-avatar-img" alt="${row.owner}" />
            <span>${row.owner}</span>
          </div>
        </td>
        <td>
          <span style="font-family: var(--font-mono); font-size: 0.75rem; color: ${row.icp ? '#059669' : '#6B7280'};">
            ${row.icp ? '✓ True' : '× False'}
          </span>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  /* -------------------------------------------------------------------------
     3. PEOPLE TABLE RENDERER (Screenshot 2)
     ------------------------------------------------------------------------- */
  renderPeopleTable() {
    const tbody = document.getElementById('people-table-body');
    if (!tbody) return;

    const peopleData = [
      { name: 'Dario Amodei', avatar: AVATARS.dario, company: 'Anthropic', logo: BRAND_LOGOS.anthropic, email: 'dario@anthropic.com', phone: '+1 415 555 0101', role: 'CEO' },
      { name: 'Ryan Roslansky', avatar: AVATARS.ryan, company: 'Linkedin', logo: BRAND_LOGOS.linkedin, email: 'ryan@linkedin.com', phone: '+1 650 555 0134', role: 'CEO' },
      { name: 'Stewart Butterfield', avatar: AVATARS.stewart, company: 'Slack', logo: BRAND_LOGOS.slack, email: 'stewart@slack.com', phone: '+1 415 555 0142', role: 'Co-founder' },
      { name: 'Ivan Zhao', avatar: AVATARS.ivan, company: 'Notion', logo: BRAND_LOGOS.notion, email: 'ivan@notion.com', phone: '+1 628 555 0186', role: 'CEO' },
      { name: 'Dylan Field', avatar: AVATARS.dylan, company: 'Figma', logo: BRAND_LOGOS.figma, email: 'dylan@figma.com', phone: '+1 415 555 0128', role: 'CEO' },
      { name: 'Thomas Dohmke', avatar: AVATARS.thomas, company: 'Github', logo: BRAND_LOGOS.github, email: 'thomas@github.com', phone: '+1 415 555 0199', role: 'CEO' },
      { name: 'Patrick Collison', avatar: AVATARS.patrick, company: 'Stripe', logo: BRAND_LOGOS.stripe, email: 'patrick@stripe.com', phone: '+1 415 555 0177', role: 'CEO' }
    ];

    tbody.innerHTML = '';
    peopleData.forEach((p, i) => {
      const tr = document.createElement('tr');
      tr.className = 'table-row-animate';
      tr.style.animationDelay = `${i * 45}ms`;
      tr.innerHTML = `
        <td style="width: 28px; text-align: center;"><input type="checkbox" class="row-selector" /></td>
        <td>
          <div class="avatar-person-cell">
            <img src="${p.avatar}" class="person-avatar-img" alt="${p.name}" />
            <span style="font-weight: 500;">${p.name}</span>
          </div>
        </td>
        <td>
          <div class="kanban-pill-brand">
            <span class="brand-logo-icon" style="width: 14px; height: 14px;">${p.logo}</span>
            <span>${p.company}</span>
          </div>
        </td>
        <td><a href="mailto:${p.email}" class="url-pill-tag">${p.email}</a></td>
        <td style="font-family: var(--font-mono); font-size: 0.76rem;">${p.phone}</td>
        <td style="font-weight: 500; color: var(--ink-secondary);">${p.role}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  /* -------------------------------------------------------------------------
     3b. TASKS TABLE RENDERER (1:1 from User Screenshot)
     ------------------------------------------------------------------------- */
  renderTasksTable() {
    const tbody = document.getElementById('tasks-table-body');
    if (!tbody) return;

    const tasksData = [
      { badge: 'N', badgeClass: 'badge-task-s', title: 'NDA versenden' },
      { badge: 'A', badgeClass: 'badge-task-r', title: 'Angebot prüfen' }
    ];

    tbody.innerHTML = '';
    tasksData.forEach((task) => {
      const tr = document.createElement('tr');
      tr.className = 'table-row-animate';
      tr.innerHTML = `
        <td style="width: 28px; text-align: center;"><input type="checkbox" /></td>
        <td style="width: 320px;">
          <div class="task-title-cell">
            <span class="task-badge ${task.badgeClass}">${task.badge}</span>
            <span style="font-weight: 500; font-size: 0.84rem; color: var(--ink-primary);">${task.title}</span>
          </div>
        </td>
        <td></td>
      `;
      tbody.appendChild(tr);
    });
  }

  /* -------------------------------------------------------------------------
     3c. NOTES TABLE RENDERER (1:1 from User Screenshot)
     ------------------------------------------------------------------------- */
  renderNotesTable() {
    const tbody = document.getElementById('notes-table-body');
    if (!tbody) return;

    const notesData = [
      { badge: 'E', badgeClass: 'badge-task-s', title: 'Erstgespräch Notizen' },
      { badge: 'D', badgeClass: 'badge-task-s', title: 'Design-System Meeting' }
    ];

    tbody.innerHTML = '';
    notesData.forEach((note) => {
      const tr = document.createElement('tr');
      tr.className = 'table-row-animate';
      tr.innerHTML = `
        <td style="width: 28px; text-align: center;"><input type="checkbox" /></td>
        <td style="width: 320px;">
          <div class="task-title-cell">
            <span class="task-badge ${note.badgeClass}">${note.badge}</span>
            <span style="font-weight: 500; font-size: 0.84rem; color: var(--ink-primary);">${note.title}</span>
          </div>
        </td>
        <td></td>
      `;
      tbody.appendChild(tr);
    });
  }

  /* -------------------------------------------------------------------------
     4. KANBAN BOARD RENDERER (Screenshot 1)
     ------------------------------------------------------------------------- */
  renderKanbanBoard() {
    const container = document.getElementById('kanban-board-wrapper');
    if (!container) return;

    const columns = [
      {
        id: 'new',
        name: 'New',
        count: 2,
        pillClass: 'stage-new',
        cards: [
          {
            title: 'Enterprise Expansion',
            initials: 'E',
            amount: '$ 500,000',
            company: 'Anthropic',
            logo: BRAND_LOGOS.anthropic,
            contactName: 'Eddy Cue',
            contactPic: AVATARS.eddy,
            stars: '★★★☆☆',
            date: 'Jul 1, 2023',
            ownerName: 'Dario Amodei',
            ownerPic: AVATARS.dario,
            oppId: 'OPP-1'
          },
          {
            title: 'AI Prototyping',
            initials: 'A',
            amount: '$ 3,500,000',
            company: 'Figma',
            logo: BRAND_LOGOS.figma,
            contactName: 'Jeff Williams',
            contactPic: AVATARS.jeff,
            stars: '★★☆☆☆',
            date: 'Jul 12, 2023',
            ownerName: 'Dylan Field',
            ownerPic: AVATARS.dylan,
            oppId: 'OPP-2'
          }
        ]
      },
      {
        id: 'screening',
        name: 'Screening',
        count: 1,
        pillClass: 'stage-screening',
        cards: [
          {
            title: 'Workspace Consolid...',
            initials: 'W',
            amount: '$ 750,000',
            company: 'Notion',
            logo: BRAND_LOGOS.notion,
            contactName: 'Sundar Pichai',
            contactPic: AVATARS.sundar,
            stars: '★★★★☆',
            date: 'Jul 8, 2023',
            ownerName: 'Ivan Zhao',
            ownerPic: AVATARS.ivan,
            oppId: 'OPP-3'
          }
        ]
      },
      {
        id: 'meeting',
        name: 'Meeting',
        count: 2,
        pillClass: 'stage-meeting',
        cards: [
          {
            title: 'Copilot Rollout',
            initials: 'C',
            amount: '$ 900,000',
            company: 'Github',
            logo: BRAND_LOGOS.github,
            contactName: 'Chris Wanstrath',
            contactPic: AVATARS.chris,
            stars: '★★★☆☆',
            date: 'Jul 14, 2023',
            ownerName: 'Thomas Dohmke',
            ownerPic: AVATARS.thomas,
            oppId: 'OPP-4'
          },
          {
            title: 'Billing Expansion',
            initials: 'B',
            amount: '$ 1,800,000',
            company: 'Stripe',
            logo: BRAND_LOGOS.stripe,
            contactName: 'Katherine Adams',
            contactPic: AVATARS.katherine,
            stars: '★★★★★',
            date: 'Jul 17, 2023',
            ownerName: 'Patrick Collison',
            ownerPic: AVATARS.patrick,
            oppId: 'OPP-5'
          }
        ]
      },
      {
        id: 'proposal',
        name: 'Proposal',
        count: 0,
        pillClass: 'stage-proposal',
        cards: []
      }
    ];

    container.innerHTML = '';
    columns.forEach((col) => {
      const colEl = document.createElement('div');
      colEl.className = 'kanban-column';
      colEl.setAttribute('data-stage', col.id);

      colEl.innerHTML = `
        <div class="kanban-column-header">
          <span class="kanban-stage-pill ${col.pillClass}">
            ${col.name} <span style="opacity: 0.7;">${col.cards.length}</span>
          </span>
          <button class="btn-add-kanban" style="border: none; padding: 2px 6px;" title="Neuer Deal">+</button>
        </div>
        <div class="kanban-cards-list" id="col-list-${col.id}"></div>
        <button class="btn-add-kanban" onclick="window.crmSimulator.addNewKanbanCard('${col.id}')">+ New</button>
      `;

      const cardsList = colEl.querySelector(`#col-list-${col.id}`);

      col.cards.forEach((c) => {
        const cardEl = document.createElement('div');
        cardEl.className = 'kanban-card';
        cardEl.innerHTML = `
          <div class="kanban-card-title-row">
            <span class="kanban-icon-badge" style="background: ${this.getLetterColor(c.initials)};">${c.initials}</span>
            <span>${c.title}</span>
          </div>
          <div class="kanban-card-amount">${c.amount}</div>
          <div class="kanban-pill-brand">
            <span class="brand-logo-icon" style="width: 13px; height: 13px;">${c.logo}</span>
            <span>${c.company}</span>
          </div>
          <div class="kanban-meta-row">
            <div class="avatar-person-cell" style="font-size: 0.74rem;">
              <img src="${c.contactPic}" class="person-avatar-img" style="width: 16px; height: 16px;" alt="${c.contactName}" />
              <span>${c.contactName}</span>
            </div>
            <span class="star-rating">${c.stars}</span>
          </div>
          <div class="kanban-footer-row">
            <span>📅 ${c.date}</span>
            <div class="avatar-person-cell">
              <img src="${c.ownerPic}" class="person-avatar-img" style="width: 14px; height: 14px;" alt="${c.ownerName}" />
              <span style="font-size: 0.7rem;">${c.oppId}</span>
            </div>
          </div>
        `;

        // Click on card to move to next column smoothly
        cardEl.addEventListener('click', () => {
          this.cycleCardStage(cardEl, col.id);
        });

        cardsList.appendChild(cardEl);
      });

      container.appendChild(colEl);
    });
  }

  getLetterColor(char) {
    const map = { E: '#F59E0B', A: '#10B981', W: '#EF4444', C: '#EC4899', B: '#3B82F6', H: '#6366F1' };
    return map[char] || '#3154F5';
  }

  cycleCardStage(cardEl, currentStageId) {
    const stages = ['new', 'screening', 'meeting', 'proposal'];
    const nextIdx = (stages.indexOf(currentStageId) + 1) % stages.length;
    const nextStageId = stages[nextIdx];

    const targetCol = document.getElementById(`col-list-${nextStageId}`);
    if (targetCol) {
      cardEl.style.transform = 'scale(0.95)';
      setTimeout(() => {
        targetCol.appendChild(cardEl);
        cardEl.style.transform = 'scale(1)';
      }, 150);
    }
  }

  addNewKanbanCard(stageId = 'new') {
    const targetList = document.getElementById(`col-list-${stageId}`);
    if (!targetList) return;

    const newCard = document.createElement('div');
    newCard.className = 'kanban-card';
    newCard.innerHTML = `
      <div class="kanban-card-title-row">
        <span class="kanban-icon-badge" style="background: #3154F5;">N</span>
        <span>Custom AI CRM Integration</span>
      </div>
      <div class="kanban-card-amount">$ 1,200,000</div>
      <div class="kanban-pill-brand">
        <span class="brand-logo-icon" style="width: 13px; height: 13px;">${BRAND_LOGOS.google}</span>
        <span>Google Cloud</span>
      </div>
      <div class="kanban-meta-row">
        <div class="avatar-person-cell" style="font-size: 0.74rem;">
          <img src="${AVATARS.sundar}" class="person-avatar-img" style="width: 16px; height: 16px;" alt="Sundar Pichai" />
          <span>Sundar Pichai</span>
        </div>
        <span class="star-rating">★★★★★</span>
      </div>
      <div class="kanban-footer-row">
        <span>📅 Aug 18, 2026</span>
        <div class="avatar-person-cell">
          <img src="${AVATARS.dario}" class="person-avatar-img" style="width: 14px; height: 14px;" />
          <span style="font-size: 0.7rem;">OPP-7</span>
        </div>
      </div>
    `;

    targetList.prepend(newCard);
    newCard.addEventListener('click', () => {
      this.cycleCardStage(newCard, stageId);
    });
  }

  /* -------------------------------------------------------------------------
     5. CONTROLS, FILTER & SEARCH
     ------------------------------------------------------------------------- */
  initViewControls() {
    const filterBtn = document.getElementById('btn-filter-view');
    const sortBtn = document.getElementById('btn-sort-view');
    const newBtn = document.getElementById('btn-top-new');

    // Controls are styled read-only to match 1:1 Twenty mockup
  }

  /* -------------------------------------------------------------------------
     6. MULTI-CURSOR COLLABORATIVE MOVEMENT (BOB, LISA, MARKUS)
     ------------------------------------------------------------------------- */
  initMultiCursors() {
    const cursorLisa = document.getElementById('cursor-lisa');
    const cursorMarkus = document.getElementById('cursor-markus');
    const cursorBob = document.getElementById('cursor-bob');

    const move = (el, xMin, xMax, yMin, yMax, delay) => {
      if (!el) return;
      setInterval(() => {
        const x = Math.floor(Math.random() * (xMax - xMin)) + xMin;
        const y = Math.floor(Math.random() * (yMax - yMin)) + yMin;
        el.style.transform = `translate(${x}px, ${y}px)`;
      }, delay);
    };

    move(cursorLisa, 140, 500, 80, 240, 2600);
    move(cursorMarkus, 380, 750, 110, 360, 3200);
    move(cursorBob, 220, 620, 190, 420, 3900);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.crmSimulator = new CRMSimulator();
});
