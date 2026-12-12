
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    const pageSections = {
      About: [
        ['Our Direction', 'our-direction'],
        ['Brand Principles', 'brand-principles']
      ],
      'Our Solutions': [
        ['Intelligence Capabilities', 'solutions'],
        ['For Brands & Agencies', 'audience'],
        ['Regional Intelligence', 'regional-intelligence'],
        ['Trade Activations', 'trade-activations']
      ],
      'How It Works': [
        ['The Process', 'process'],
        ['Measure', 'measure'],
        ['Understand', 'understand'],
        ['Decide', 'decide'],
        ['Act', 'act'],
        ['Measure Again', 'measure-again']
      ],
      'Use Cases': [
        ['Beauty & Personal Care', 'beauty-personal-care'],
        ['Coming Soon', 'coming-soon']
      ],
      Articles: [
        ['Recent Articles', 'published-articles']
      ],
      'Book a Pilot': [
        ['Pilot Process', 'pilot-process'],
        ['What You Receive', 'pilot-deliverables']
      ]
    };

    Array.from(nav.children).filter(child => child.tagName === 'A').forEach((link, index) => {
      const label = link.textContent.trim();
      const sections = pageSections[label];
      if (!sections) return;

      const item = document.createElement('div');
      item.className = 'nav-item';
      link.parentNode.insertBefore(item, link);
      item.appendChild(link);

      const button = document.createElement('button');
      button.className = 'nav-dropdown-toggle';
      button.type = 'button';
      button.setAttribute('aria-label', `Show ${label} sections`);
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-haspopup', 'true');
      button.dataset.pageLabel = label;

      const submenu = document.createElement('div');
      submenu.className = 'nav-dropdown';
      submenu.id = `nav-submenu-${index}`;
      submenu.setAttribute('aria-label', `${label} sections`);
      button.setAttribute('aria-controls', submenu.id);

      sections.forEach(([sectionLabel, sectionId]) => {
        const sectionLink = document.createElement('a');
        sectionLink.href = `${link.getAttribute('href')}#${sectionId}`;
        sectionLink.textContent = sectionLabel;
        submenu.appendChild(sectionLink);
      });

      item.append(button, submenu);
      const setOpen = open => {
        item.classList.toggle('open', open);
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', `${open ? 'Hide' : 'Show'} ${label} sections`);
      };

      button.addEventListener('click', () => {
        const open = !item.classList.contains('open');
        nav.querySelectorAll('.nav-item.open').forEach(openItem => {
          openItem.classList.remove('open');
          const openButton = openItem.querySelector('.nav-dropdown-toggle');
          openButton.setAttribute('aria-expanded', 'false');
          openButton.setAttribute('aria-label', `Show ${openButton.dataset.pageLabel} sections`);
        });
        setOpen(open);
      });
      item.addEventListener('mouseenter', () => {
        if (!window.matchMedia('(max-width: 1060px)').matches) setOpen(true);
      });
      item.addEventListener('mouseleave', () => {
        if (!window.matchMedia('(max-width: 1060px)').matches && !item.contains(document.activeElement)) setOpen(false);
      });
    });

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      if (!open) {
        nav.querySelectorAll('.nav-item.open').forEach(item => {
          item.classList.remove('open');
          const button = item.querySelector('.nav-dropdown-toggle');
          button.setAttribute('aria-expanded', 'false');
          button.setAttribute('aria-label', `Show ${button.dataset.pageLabel} sections`);
        });
      }
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      nav.querySelectorAll('.nav-item.open').forEach(item => {
        item.classList.remove('open');
        const button = item.querySelector('.nav-dropdown-toggle');
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-label', `Show ${button.dataset.pageLabel} sections`);
      });
      toggle.setAttribute('aria-expanded', 'false');
    }));
    document.addEventListener('click', event => {
      if (!nav.contains(event.target)) {
        nav.querySelectorAll('.nav-item.open').forEach(item => {
          item.classList.remove('open');
          const button = item.querySelector('.nav-dropdown-toggle');
          button.setAttribute('aria-expanded', 'false');
          button.setAttribute('aria-label', `Show ${button.dataset.pageLabel} sections`);
        });
      }
    });
    nav.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        const openItem = nav.querySelector('.nav-item.open');
        if (openItem) {
          openItem.classList.remove('open');
          const button = openItem.querySelector('.nav-dropdown-toggle');
          button.setAttribute('aria-expanded', 'false');
          button.setAttribute('aria-label', `Show ${button.dataset.pageLabel} sections`);
          openItem.dataset.closedWithEscape = 'true';
          button.focus();
        }
      }
    });
    nav.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('focusin', () => {
        if (item.dataset.closedWithEscape !== 'true') {
          item.classList.add('open');
          const button = item.querySelector('.nav-dropdown-toggle');
          button.setAttribute('aria-expanded', 'true');
          button.setAttribute('aria-label', `Hide ${button.dataset.pageLabel} sections`);
        }
      });
      item.addEventListener('focusout', event => {
        if (!item.contains(event.relatedTarget)) {
          item.classList.remove('open');
          const button = item.querySelector('.nav-dropdown-toggle');
          button.setAttribute('aria-expanded', 'false');
          button.setAttribute('aria-label', `Show ${button.dataset.pageLabel} sections`);
          delete item.dataset.closedWithEscape;
        }
      });
    });
  }

  const tabs = document.querySelectorAll('.audience-tab');
  if (tabs.length) {
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(candidate => {
          const selected = candidate === tab;
          candidate.classList.toggle('active', selected);
          candidate.setAttribute('aria-selected', String(selected));
          const panel = document.getElementById(candidate.dataset.tab);
          if (panel) {
            panel.classList.toggle('active', selected);
            panel.hidden = !selected;
          }
        });
      });
    });
  }

  const form = document.querySelector('#contact-form');
  if (form) {
    const pilotParam = new URLSearchParams(window.location.search).get('pilot');
    const pilotField = form.querySelector('[name="pilot"]');
    if (pilotParam && pilotField) {
      const matchingOption = Array.from(pilotField.options).find(option =>
        option.value.toLowerCase() === pilotParam.toLowerCase()
      );
      if (matchingOption) pilotField.value = pilotParam;
    }
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const status = document.querySelector('#form-status');
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const subject = encodeURIComponent(`MIPOL ${data.get('pilot') || 'pilot'} enquiry — ${data.get('organisation')}`);
      const body = encodeURIComponent(
        `Name: ${data.get('name')}\nBusiness email: ${data.get('email')}\nOrganisation: ${data.get('organisation')}\nRole: ${data.get('role')}\nBusiness type: ${data.get('business_type')}\nType of pilot: ${data.get('pilot')}\n\nChallenge:\n${data.get('challenge')}`
      );
      status.textContent = 'Opening your email application with the enquiry prepared…';
      window.location.href = `mailto:hello@mipolhq.com?subject=${subject}&body=${body}`;
      window.setTimeout(() => {
        status.textContent = 'Your email draft is ready. Please send it from your email application to complete the enquiry.';
      }, 700);
    });
  }

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
