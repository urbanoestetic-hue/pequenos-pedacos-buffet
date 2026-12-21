/* ==========================================================================
   Pequenos Pedaços Buffet & Bar de Drinks — Interactive Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Navbar & Floating CTA scroll state
  const navbar = document.getElementById('navbar');
  const whatsappFab = document.querySelector('.whatsapp-fab');
  const onScroll = () => {
    if (window.scrollY > 36) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
    if (whatsappFab) {
      whatsappFab.classList.toggle('is-visible', window.scrollY > 460);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Mobile Menu Drawer
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const setMenuOpen = (open) => {
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  navToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('is-open');
    setMenuOpen(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  // 3. Interactive Menu Tabs
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuPanels = document.querySelectorAll('.menu-panel');

  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      menuTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      menuPanels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.id === `panel-${target}`);
      });
    });
  });

  // 4. Filterable Gallery + Lightbox
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      galleryItems.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !match);
      });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTag = document.getElementById('lightboxTag');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxClose = document.getElementById('lightboxClose');

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxTag.textContent = item.dataset.tag || 'Pequenos Pedaços';
      lightboxTitle.textContent = item.dataset.title || img.alt;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  // 5. Smart Quote Builder
  const state = {
    type: 'Casamento',
    region: 'São Paulo Capital',
    guests: 100,
    modules: [
      'Ilha de Massas no Parmesão',
      'Mesa de Frios & Antepastos',
      'Bar de Drinks Completo'
    ],
    name: '',
    date: ''
  };

  const sumType = document.getElementById('sumType');
  const sumRegion = document.getElementById('sumRegion');
  const sumGuests = document.getElementById('sumGuests');
  const sumDate = document.getElementById('sumDate');
  const sumModules = document.getElementById('sumModules');
  const guestsRange = document.getElementById('guestsRange');
  const guestsDisplay = document.getElementById('guestsDisplay');
  const clientName = document.getElementById('clientName');
  const eventDate = document.getElementById('eventDate');

  const formatDateBR = (iso) => {
    if (!iso) return 'A definir';
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
  };

  const renderSummary = () => {
    sumType.textContent = state.type;
    sumRegion.textContent = state.region;
    sumGuests.textContent = `${state.guests} convidados`;
    guestsDisplay.textContent = `${state.guests} convidados`;
    sumDate.textContent = formatDateBR(state.date);

    sumModules.innerHTML = '';
    if (state.modules.length === 0) {
      const emptyTag = document.createElement('span');
      emptyTag.className = 'summary-tag';
      emptyTag.textContent = 'Cardápio personalizado sob consulta';
      sumModules.appendChild(emptyTag);
    } else {
      state.modules.forEach((mod) => {
        const tag = document.createElement('span');
        tag.className = 'summary-tag';
        tag.textContent = mod;
        sumModules.appendChild(tag);
      });
    }
  };

  // Single-select chip groups
  const bindChipGroup = (containerId, key) => {
    const group = document.getElementById(containerId);
    group.querySelectorAll('.choice-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        group.querySelectorAll('.choice-chip').forEach((c) => c.classList.remove('is-selected'));
        chip.classList.add('is-selected');
        state[key] = chip.dataset.value;
        renderSummary();
      });
    });
  };

  bindChipGroup('eventTypeGroup', 'type');
  bindChipGroup('regionGroup', 'region');

  // Experience card presets
  document.querySelectorAll('[data-preset]').forEach((link) => {
    link.addEventListener('click', () => {
      const preset = link.dataset.preset;
      const chip = document.querySelector(`#eventTypeGroup .choice-chip[data-value="${preset}"]`);
      if (chip) chip.click();
    });
  });

  // Parmesan CTA ensures module is selected
  const ctaParmesao = document.getElementById('ctaParmesao');
  if (ctaParmesao) {
    ctaParmesao.addEventListener('click', () => {
      const modBtn = document.querySelector('.module-card[data-module="Ilha de Massas no Parmesão"]');
      if (modBtn && !modBtn.classList.contains('is-selected')) {
        modBtn.click();
      }
    });
  }

  // Guests slider
  guestsRange.addEventListener('input', (e) => {
    state.guests = Number(e.target.value);
    renderSummary();
  });

  // Multi-select modules
  document.querySelectorAll('#modulesGroup .module-card').forEach((card) => {
    card.addEventListener('click', () => {
      const mod = card.dataset.module;
      const selected = card.classList.toggle('is-selected');
      if (selected && !state.modules.includes(mod)) {
        state.modules.push(mod);
      } else if (!selected) {
        state.modules = state.modules.filter((m) => m !== mod);
      }
      renderSummary();
    });
  });

  clientName.addEventListener('input', (e) => {
    state.name = e.target.value.trim();
  });

  eventDate.addEventListener('change', (e) => {
    state.date = e.target.value;
    renderSummary();
  });

  const buildMessage = () => {
    const greeting = state.name ? `Olá, Pequenos Pedaços Buffet! Meu nome é *${state.name}*.` : 'Olá, Pequenos Pedaços Buffet!';
    const mods = state.modules.length > 0 ? state.modules.map((m) => `• ${m}`).join('\n') : '• Cardápio personalizado sob consulta';
    return [
      greeting,
      '',
      'Gostaria de solicitar um orçamento personalizado com os detalhes abaixo:',
      `• *Tipo de evento:* ${state.type}`,
      `• *Região:* ${state.region}`,
      `• *Convidados:* ${state.guests} pessoas`,
      `• *Data prevista:* ${formatDateBR(state.date)}`,
      '',
      '*Experiências de interesse:*',
      mods,
      '',
      'Podem me enviar opções de cardápio e valores?'
    ].join('\n');
  };

  const toast = document.getElementById('toast');
  let toastTimer = null;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3000);
  };

  document.getElementById('sendWhatsAppBtn').addEventListener('click', () => {
    const text = encodeURIComponent(buildMessage());
    const url = `https://wa.me/?text=${text}`;
    window.open(url, '_blank', 'noopener');
    showToast('Abrindo WhatsApp com sua proposta pronta!');
  });

  document.getElementById('copyQuoteBtn').addEventListener('click', async () => {
    const plain = buildMessage().replace(/\*/g, '');
    try {
      await navigator.clipboard.writeText(plain);
      showToast('Resumo do orçamento copiado com sucesso!');
    } catch {
      showToast('Resumo pronto — use o botão do WhatsApp acima.');
    }
  });

  renderSummary();

  // 6. Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
});
