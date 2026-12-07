import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import {
  Activity,
  Baby,
  BookOpen,
  Brain,
  CalendarDays,
  CheckCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  CloudRain,
  HeartCrack,
  HeartHandshake,
  HeartPulse,
  Infinity as InfinityIcon,
  Leaf,
  Lock,
  LogOut,
  Mail,
  Menu,
  Monitor,
  Moon,
  Phone,
  Puzzle,
  Send,
  ShieldCheck,
  Smile,
  Sparkles,
  Sun,
  User,
  Users,
  Download,
  Wifi,
  Wrench,
  X,
  Zap
} from 'lucide-react';
import { io } from 'socket.io-client';
import './styles.css';

// Primary header nav: top-level tabs only. Section-level movement lives in
// the floating homepage chips, not in the global header.
const navItems = [
  ['/about-us', 'Home'],
  ['/services', 'Services'],
  ['/careers', 'Careers'],
  ['/neurocogno-insight', 'Insight'],
  ['/workshops-events', 'Workshops']
];

const siteUrl = 'https://neurocogno.com';

const seoByRoute = {
  home: {
    title: 'NeuroCogno | Mental Wellness, Counselling & Emotional Wellbeing',
    description:
      'NeuroCogno provides confidential counselling, psychological support, anxiety support, stress management, parent guidance, relationship counselling and emotional wellbeing services for children, teens, adults and seniors.',
    path: '/',
    keywords:
      'mental wellness counselling, psychological support, anxiety support, stress management, emotional wellbeing, relationship counselling, child counselling, teen counselling, adult counselling, senior counselling, parent guidance, online counselling, in person counselling',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'NeuroCogno',
        url: siteUrl,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${siteUrl}/?q={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'NeuroCogno',
        url: siteUrl,
        logo: `${siteUrl}/logo.png`,
        email: 'info@neurocogno.com',
        description:
          'Confidential counselling and mental wellness support for children, teenagers, adults, seniors, parents and relationships.',
        areaServed: 'India',
        knowsAbout: [
          'Counselling',
          'Mental wellness',
          'Anxiety support',
          'Stress management',
          'Relationship counselling',
          'Parent guidance',
          'Child counselling',
          'Teen counselling',
          'Emotional wellbeing'
        ],
        makesOffer: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Counselling' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Anxiety Support' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Stress Management' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Relationship Counselling' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Parent Guidance' } }
        ]
      }
    ]
  },
  about: {
    title: 'About NeuroCogno | Our Approach, Founders & Team',
    description:
      'Learn about NeuroCogno\'s approach to confidential counselling and mental wellness support, our founders, and the team behind our psychological and developmental care.',
    path: '/about-us',
    keywords:
      'about NeuroCogno, NeuroCogno founders, NeuroCogno team, mental wellness approach, counselling philosophy, NeuroCogno about us',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About NeuroCogno',
        url: `${siteUrl}/about-us`,
        description: 'Our approach to confidential counselling and mental wellness support, and the team behind it.'
      }
    ]
  },
  collaborations: {
    title: 'Collaborate With NeuroCogno | Mental Wellness Programs & Workshops',
    description:
      'Partner with NeuroCogno for school wellness programs, corporate mental health workshops, community awareness drives, counselling events and emotional wellbeing collaborations.',
    path: '/collaborations',
    keywords:
      'mental wellness collaboration, counselling workshop, school wellness program, corporate mental health workshop, community mental health camp, psychology awareness event, emotional wellbeing program, NeuroCogno collaboration',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Collaborate With NeuroCogno',
        url: `${siteUrl}/collaborations`,
        description:
          'Collaboration enquiries for school wellness programs, workplace mental health workshops, community counselling awareness drives and emotional wellbeing events.'
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Mental Wellness Collaboration Programs',
        provider: {
          '@type': 'Organization',
          name: 'NeuroCogno',
          url: siteUrl
        },
        serviceType: 'Mental wellness workshops and counselling awareness collaborations',
        audience: [
          { '@type': 'Audience', audienceType: 'Schools' },
          { '@type': 'Audience', audienceType: 'Workplaces' },
          { '@type': 'Audience', audienceType: 'Community organizations' }
        ]
      }
    ]
  },
  insights: {
    title: 'NeuroCogno Insight Hub | Mental Wellness Blogs, Resources & Learning',
    description:
      'Explore NeuroCogno Insight Hub for mental wellness blogs, counselling education, parent guidance resources, psychology articles, therapy creativity stories and video learning.',
    path: '/neurocogno-insight',
    keywords:
      'mental wellness blogs, psychology articles, counselling resources, therapy learning, child development resources, parent guidance articles, anxiety education, stress management resources, NeuroCogno Insight Hub',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'NeuroCogno Insight Hub',
        url: `${siteUrl}/neurocogno-insight`,
        description:
          'Mental wellness education, blogs, podcasts, photo stories, videos and practical resources from NeuroCogno.'
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'NeuroCogno mental wellness learning sections',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Blogs' },
          { '@type': 'ListItem', position: 2, name: 'Podcasts' },
          { '@type': 'ListItem', position: 3, name: 'Expert Articles' },
          { '@type': 'ListItem', position: 4, name: 'Resources' },
          { '@type': 'ListItem', position: 5, name: 'Photo Stories' }
        ]
      }
    ]
  },
  workshops: {
    title: 'NeuroCogno Workshops & Events | Mental Wellness Programs',
    description:
      'View NeuroCogno workshops and events for schools, workplaces, parents and communities, including awareness drives, wellbeing camps and counselling education sessions.',
    path: '/workshops-events',
    keywords:
      'mental health workshops, counselling events, school anxiety awareness, corporate stress management workshop, parent child communication session, mental wellbeing awareness camp, NeuroCogno events',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'NeuroCogno Workshops & Events',
        url: `${siteUrl}/workshops-events`,
        description:
          'Upcoming and past mental wellness workshops, counselling awareness events and community wellbeing programs by NeuroCogno.'
      },
      {
        '@context': 'https://schema.org',
        '@type': 'EventSeries',
        name: 'NeuroCogno mental wellness workshops',
        organizer: {
          '@type': 'Organization',
          name: 'NeuroCogno',
          url: siteUrl
        },
        eventAttendanceMode: 'https://schema.org/MixedEventAttendanceMode'
      }
    ]
  },
  services: {
    title: 'NeuroCogno Services | Counselling, Therapy & Homecare Support',
    description:
      'Discover NeuroCogno counselling services including anxiety support, stress management, emotional wellness, parent guidance, developmental support, collaborations and home help.',
    path: '/services',
    keywords:
      'counselling services, therapy support, anxiety counselling, stress management counselling, parent guidance, developmental support, emotional wellness, homecare therapy, NeuroCogno services',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'NeuroCogno counselling and mental wellness services',
        provider: {
          '@type': 'ProfessionalService',
          name: 'NeuroCogno',
          url: siteUrl
        },
        serviceType: 'Counselling, therapy, parent guidance, emotional wellbeing and homecare support',
        areaServed: 'India',
        audience: [
          { '@type': 'Audience', audienceType: 'Children' },
          { '@type': 'Audience', audienceType: 'Teenagers' },
          { '@type': 'Audience', audienceType: 'Adults' },
          { '@type': 'Audience', audienceType: 'Families' }
        ]
      }
    ]
  },
  careers: {
    title: 'Careers at NeuroCogno | Join Our Team',
    description: 'Explore opportunities to work with NeuroCogno in mental wellness and counselling. Get in touch with our team to share your experience and interests.',
    path: '/careers',
    keywords: 'NeuroCogno careers, counselling careers, mental wellness jobs, psychology opportunities',
    schema: [{
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Careers at NeuroCogno',
      url: `${siteUrl}/careers`
    }]
  }
};

function setMeta(name, content, attribute = 'name') {
  if (!content) return;
  let tag = document.head.querySelector(`meta[${attribute}="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setLink(rel, href) {
  let tag = document.head.querySelector(`link[rel="${rel}"]`);
  if (!tag) {
    tag = document.createElement('link');
    tag.setAttribute('rel', rel);
    document.head.appendChild(tag);
  }
  tag.setAttribute('href', href);
}

function useSeo(routeKey) {
  useEffect(() => {
    const seo = seoByRoute[routeKey] || seoByRoute.home;
    const canonical = `${siteUrl}${seo.path}`;
    const image = `${siteUrl}/logo.png`;

    document.title = seo.title;
    setMeta('description', seo.description);
    setMeta('keywords', seo.keywords);
    setMeta('og:url', canonical, 'property');
    setMeta('og:title', seo.title, 'property');
    setMeta('og:description', seo.description, 'property');
    setMeta('og:image', image, 'property');
    setMeta('twitter:title', seo.title);
    setMeta('twitter:description', seo.description);
    setMeta('twitter:image', image);
    setLink('canonical', canonical);

    document.head.querySelectorAll('script[data-route-schema="true"]').forEach((script) => script.remove());
    seo.schema.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.routeSchema = 'true';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [routeKey]);
}

function useThemeMode() {
  const [theme, setTheme] = useState(() => localStorage.getItem('neurocogno_theme') || 'light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('neurocogno_theme', theme);
    setMeta('theme-color', theme === 'dark' ? '#172a46' : '#6aaee8');
  }, [theme]);

  return [theme, () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))];
}

let adminCsrfToken = '';
let adminRefreshPromise = null;

async function adminFetch(path, options = {}) {
  const requestOptions = { credentials: 'include', ...options };
  let response = await fetch(path, requestOptions);
  const protectedPath = path.startsWith('/api/admin') || ['/api/auth/me', '/api/auth/logout', '/api/auth/revoke-all'].includes(path);
  if (response.status !== 401 || !protectedPath) return response;
  if (!adminRefreshPromise) {
    adminRefreshPromise = fetch('/api/auth/refresh', { method: 'POST', credentials: 'include' })
      .then((refreshResponse) => refreshResponse.ok)
      .catch(() => false)
      .finally(() => { adminRefreshPromise = null; });
  }
  if (await adminRefreshPromise) response = await fetch(path, requestOptions);
  return response;
}

async function protectedMutationHeaders(path) {
  if (!path.startsWith('/api/admin') && !['/api/auth/logout', '/api/auth/revoke-all'].includes(path)) return {};
  if (!adminCsrfToken) {
    const response = await adminFetch('/api/auth/me');
    if (response.ok) adminCsrfToken = (await response.json()).csrfToken || '';
  }
  return adminCsrfToken ? { 'X-CSRF-Token': adminCsrfToken } : {};
}

const api = {
  async get(path) {
    const res = await adminFetch(path);
    if (!res.ok) throw new Error((await res.json()).message || 'Request failed');
    const data = await res.json();
    if (path === '/api/auth/me' && data.csrfToken) adminCsrfToken = data.csrfToken;
    return data;
  },
  async post(path, body) {
    const res = await adminFetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...await protectedMutationHeaders(path) },
      credentials: 'include',
      body: JSON.stringify(body)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || 'Request failed');
    if (path === '/api/auth/login' && data.csrfToken) adminCsrfToken = data.csrfToken;
    return data;
  },
  async patch(path, body) {
    const res = await adminFetch(path, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...await protectedMutationHeaders(path) },
      credentials: 'include',
      body: JSON.stringify(body)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || 'Request failed');
    return data;
  },
  async delete(path) {
    const res = await adminFetch(path, { method: 'DELETE', headers: await protectedMutationHeaders(path) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || 'Request failed');
    return data;
  }
};


function useSiteContent(section) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    let alive = true;
    const query = section ? `?section=${encodeURIComponent(section)}` : '';

    async function loadContent() {
      try {
        const data = await api.get(`/api/public/site-content${query}`);
        if (alive) setItems(data.items || []);
      } catch {
        // Keep the last published content visible during a transient API error.
      }
    }

    loadContent();
    const socket = io('/', { withCredentials: true });
    socket.on('site-content:updated', loadContent);
    return () => {
      alive = false;
      socket.disconnect();
    };
  }, [section]);

  return items;
}

function contentByKey(items, key, fallback = '') {
  const item = items.find((entry) => entry.key === key && entry.isActive !== false);
  return item?.value || item?.body || item?.title || fallback;
}

function sortContentItems(items) {
  return [...items].sort((a, b) => {
    const orderDiff = Number(a.order || 0) - Number(b.order || 0);
    if (orderDiff !== 0) return orderDiff;
    return new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0);
  });
}

function carouselFromContent(items, fallback, placement = '') {
  const target = placement.toLowerCase();
  const cmsItems = sortContentItems(
    items.filter((item) => {
      if (item.isActive === false || !['carousel_item', 'image'].includes(item.type)) return false;
      if (!target) return true;
      const placementText = `${item.key || ''} ${item.placement || ''} ${item.label || ''}`.toLowerCase();
      return placementText.includes(target);
    })
  ).map((item) => ({
    image: item.imageUrl || item.url || '/logo.png',
    href: item.url || '',
    tag: item.subtitle || item.placement || item.section,
    title: item.title || item.label,
    copy: item.description || item.body || item.value || '',
    alt: item.alt || item.label || item.title,
    order: Number(item.order || 0)
  }));

  if (!cmsItems.length) return fallback;
  const merged = [...fallback];
  cmsItems.forEach((item) => {
    const slot = Number.isFinite(item.order) ? Math.max(0, Math.floor(item.order)) : merged.length;
    if (slot < merged.length) merged[slot] = item;
    else merged.push(item);
  });
  return merged;
}

function videoFromContent(items, fallback = '', keyHint = '') {
  const target = keyHint.toLowerCase();
  const videos = sortContentItems(
    items.filter((entry) => {
      if (entry.isActive === false || entry.type !== 'video') return false;
      if (!target) return true;
      return `${entry.key || ''} ${entry.placement || ''} ${entry.label || ''}`.toLowerCase().includes(target);
    })
  );
  const item = videos[0];
  return item?.url || item?.value || fallback;
}
function mediaByKey(items, key) {
  return items.find((entry) => entry.key === key && entry.isActive !== false);
}

function itemsByPlacement(items, placement) {
  const target = placement.toLowerCase();
  return items.filter((item) => item.isActive !== false && String(item.placement || '').toLowerCase().includes(target));
}

function youtubeEmbedUrl(url) {
  if (!url) return '';
  let value = String(url).trim();
  const iframeSrc = value.match(/src=["']([^"']+)["']/i)?.[1];
  if (iframeSrc) value = iframeSrc;
  if (!/^https?:\/\//i.test(value)) value = `https://${value.replace(/^\/\//, '')}`;

  try {
    const parsed = new URL(value);
    const host = parsed.hostname.replace(/^www\./, '').replace(/^m\./, '');
    const path = parsed.pathname.split('/').filter(Boolean);
    let id = '';

    if (host === 'youtu.be') id = path[0] || '';
    if (host.includes('youtube.com') || host.includes('youtube-nocookie.com')) {
      if (path[0] === 'embed' || path[0] === 'shorts' || path[0] === 'live') id = path[1] || '';
      if (!id && path[0] === 'watch') id = parsed.searchParams.get('v') || '';
      if (!id && parsed.searchParams.get('v')) id = parsed.searchParams.get('v') || '';
      if (!id && parsed.searchParams.get('list')) return `https://www.youtube.com/embed/videoseries?list=${parsed.searchParams.get('list')}&rel=0`;
    }

    id = id.replace(/[^a-zA-Z0-9_-]/g, '');
    return id ? `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1` : value;
  } catch {
    return value;
  }
}
function visitorId() {
  const key = 'neurocogno_visitor_id';
  const existing = localStorage.getItem(key);
  if (existing) return existing;
  const value = `vis_${crypto.randomUUID?.() || Math.random().toString(36).slice(2)}`;
  localStorage.setItem(key, value);
  return value;
}

function track(type, payload = {}) {
  api.post('/api/public/visitor-events', {
    visitorId: visitorId(),
    type,
    path: window.location.pathname,
    ...payload
  }).catch(() => {});
}

function navigateTo(path, options = {}) {
  const targetPath = path || '/about-us';
  const hash = options.hash ? `#${options.hash}` : '';
  const nextUrl = `${targetPath}${hash}`;
  if (window.location.pathname !== targetPath || window.location.hash !== hash) {
    if (hash) sessionStorage.setItem('neurocogno_pending_hash_scroll', hash.slice(1));
    window.history.pushState({}, '', nextUrl);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  track('nav_click', { section: targetPath, metadata: options.hash ? { hash: options.hash } : undefined });
  window.setTimeout(() => {
    if (options.hash) {
      document.getElementById(options.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, 50);
}

function scrollToSection(id) {
  if (typeof id === 'string' && id.startsWith('/')) {
    navigateTo(id);
    return;
  }

  const routeBySection = {
    home: '/about-us',
    'about-us': '/about-us',
    insights: '/neurocogno-insight',
    workshops: '/workshops-events',
    collaboration: '/collaborations',
    services: '/services'
  };

  if (routeBySection[id]) {
    navigateTo(routeBySection[id]);
    return;
  }

  if (id === 'booking' || id === 'faqs') {
    navigateTo('/about-us', { hash: id });
    return;
  }

  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  track('section_jump', { section: id });
}

function goToBooking() {
  window.dispatchEvent(new CustomEvent('neurocogno:open-appointment'));
  track('cta_click', { section: 'appointment_modal' });
}

function goHome() {
  navigateTo('/about-us');
}

function Logo({ subtitle = 'Mental Wellness & Counselling' }) {
  return (
    <button type="button" className="logoButton" onClick={goHome} aria-label="Go to About Us">
      <span className="logoMark">
        <img src="/logo.png" alt="" onError={(event) => event.currentTarget.classList.add('missingLogo')} />
      </span>
      <span>
        <strong>
          Neuro<span>Cogno</span>
        </strong>
        <small>{subtitle}</small>
      </span>
    </button>
  );
}

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';
  return (
    <button
      className={`themeToggle ${isDark ? 'active' : ''}`}
      onClick={onToggle}
      type="button"
      aria-label={isDark ? 'Switch to day mode' : 'Switch to night mode'}
      title={isDark ? 'Day mode' : 'Night mode'}
    >
      <span className="themeToggleTwinkle" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="themeToggleOrb">
        <Sun className="themeToggleIcon themeToggleIcon--sun" size={13} />
        <Moon className="themeToggleIcon themeToggleIcon--moon" size={13} />
      </span>
    </button>
  );
}

function activeNavPath() {
  const currentPath = window.location.pathname === '/' ? '/about-us' : window.location.pathname;
  const currentHash = (window.location.hash || '').replace('#', '');
  const byHash = navItems.find(([path, , hash]) => hash && currentPath === path && currentHash === hash);
  if (byHash) return `${byHash[0]}#${byHash[2]}`;
  const byPath = navItems.find(([path, , hash]) => !hash && (currentPath === path || currentPath.startsWith(`${path}/`)));
  return byPath ? byPath[0] : '/about-us';
}

function Header({ contact, theme, onToggleTheme }) {
  const currentNavPath = activeNavPath();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    // Keep a CSS var in sync with the header's *real* rendered height, so
    // the mobile menu overlay (which starts right below the header) never
    // drifts out of sync with it - the header's height isn't a fixed
    // number: it changes with logo size, font loading, and text wrapping
    // (e.g. the eyebrow kicker line), and a stale hardcoded fallback here
    // previously let the header cover the first nav item(s).
    const el = headerRef.current;
    if (!el) return undefined;
    const setVar = () => {
      document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`);
    };
    setVar();
    const observer = new ResizeObserver(setVar);
    observer.observe(el);
    window.addEventListener('resize', setVar);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', setVar);
    };
  }, []);

  useEffect(() => {
    // Close the mobile menu automatically on any route change (nav click,
    // back/forward, programmatic navigateTo), so it never stays open over
    // the next page by mistake.
    const closeMenu = () => setMenuOpen(false);
    window.addEventListener('popstate', closeMenu);
    return () => window.removeEventListener('popstate', closeMenu);
  }, []);

  useEffect(() => {
    // Prevent background scroll while the mobile menu overlay is open.
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const closeOnDesktop = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    window.addEventListener('resize', closeOnDesktop);
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('resize', closeOnDesktop);
    };
  }, [menuOpen]);

  function go(path, hash) {
    setMenuOpen(false);
    navigateTo(path, hash ? { hash } : undefined);
  }

  function goBookFromMenu() {
    setMenuOpen(false);
    goToBooking();
  }

  return (
    <header className="siteHeader" ref={headerRef}>
      <Logo />
      <nav className="navLinks" aria-label="Main navigation">
        {navItems.map(([path, label, hash]) => {
          const itemKey = hash ? `${path}#${hash}` : path;
          const isActive = currentNavPath === itemKey;
          return (
            <button
              key={itemKey}
              className={isActive ? 'active' : ''}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => navigateTo(path, hash ? { hash } : undefined)}
            >
              {label}
            </button>
          );
        })}
      </nav>
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      <button className="outlineButton headerCrisisButton" type="button" onClick={() => navigateTo('/about-us', { hash: 'crisis-support' })}>
        <HeartPulse size={18} />
        Crisis support
      </button>
      <button className="primaryButton headerCta" onClick={goToBooking}>
        <CalendarDays size={18} />
        Book a session
      </button>
      <a className="mobileCall" href={`tel:${contact.ceoPhone}`} aria-label="Connect with NeuroCogno team">
        <Phone size={18} />
      </a>
      <button
        type="button"
        className="mobileMenuToggle"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      {menuOpen &&
        createPortal(
          <div className="mobileMenuOverlay responsiveHeaderDrawer" role="dialog" aria-modal="true" aria-label="Site menu">
            <nav className="mobileMenuLinks" aria-label="Main navigation (mobile)">
              {navItems.map(([path, label, hash]) => {
                const itemKey = hash ? `${path}#${hash}` : path;
                const isActive = currentNavPath === itemKey;
                return (
                  <button
                    key={itemKey}
                    className={isActive ? 'active' : ''}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => go(path, hash)}
                  >
                    {label}
                  </button>
                );
              })}
            </nav>
            <div className="mobileMenuActions">
              <button
                className="outlineButton mobileMenuCrisis"
                type="button"
                onClick={() => go('/about-us', 'crisis-support')}
              >
                <HeartPulse size={18} />
                Crisis support
              </button>
              <button className="primaryButton" type="button" onClick={goBookFromMenu}>
                <CalendarDays size={18} />
                Book a session
              </button>
              <a className="outlineButton mobileMenuCall" href={`tel:${contact.ceoPhone}`} onClick={() => setMenuOpen(false)}>
                <Phone size={18} />
                Call the team
              </a>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}

const dailyInsights = [
  {
    title: 'Name the feeling',
    kicker: 'Today\'s Gentle Insight',
    body: 'Affect labeling, simply naming what you feel, can reduce emotional intensity and make the next step easier to choose.',
    action: 'Try saying: "I am noticing worry," not "I am worried."'
  },
  {
    title: 'One slower breath',
    kicker: 'Today\'s Mind Hack',
    body: 'A longer exhale can signal safety to the nervous system. It is a small reset, not a cure, and it works best when repeated gently.',
    action: 'Inhale for four, exhale for six, three times.'
  },
  {
    title: 'Attention is trainable',
    kicker: 'Psychology Note',
    body: 'The mind wanders naturally. Bringing attention back without self-criticism is the useful part of the practice.',
    action: 'Pick one sound nearby and listen to it for ten seconds.'
  },
  {
    title: 'Tiny routines help',
    kicker: 'Wellbeing Cue',
    body: 'Predictable routines reduce decision load. Even a two-minute ritual can make the day feel less scattered.',
    action: 'Choose one small anchor: water, sunlight, stretch, or journaling.'
  },
  {
    title: 'Rest is information',
    kicker: 'Gentle Reminder',
    body: 'Tiredness is not failure. It is data from the body asking for pacing, support, or recovery.',
    action: 'Ask: what would make the next hour 5 percent lighter?'
  },
  {
    title: 'Connection regulates',
    kicker: 'Human Care Fact',
    body: 'Supportive social contact can help the body move out of threat mode. A short honest message is often enough to begin.',
    action: 'Send one person: thinking of you, hope your day is okay.'
  },
  {
    title: 'Thoughts are events',
    kicker: 'Cognitive Skill',
    body: 'A thought can be real as an experience without being the final truth. Creating distance helps choice return.',
    action: 'Try: I am having the thought that...'
  }
];

function todayInsight() {
  const start = new Date(new Date().getFullYear(), 0, 0);
  const day = Math.floor((Date.now() - start.getTime()) / 86400000);
  return dailyInsights[day % dailyInsights.length];
}

function DailyInsight() {
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef(null);
  const insight = todayInsight();

  useEffect(() => {
    if (!open) return undefined;
    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
      if (event.key === 'Tab') {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      previousFocus?.focus?.();
    };
  }, [open]);

  return (
    <>
      <button className="dailyInsightChip" type="button" onClick={() => setOpen(true)}>
        <Sparkles size={18} />
        <span>Today's Wellbeing Tip</span>
      </button>
      {open && createPortal(
        <div className="insightOverlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}>
          <div className="insightCloud" role="dialog" aria-modal="true" aria-labelledby="daily-insight-title" aria-describedby="daily-insight-body">
            <button ref={closeButtonRef} className="insightClose" type="button" aria-label="Close daily insight" onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
            <div className="insightHeading">
              <span className="insightIcon" aria-hidden="true"><Sparkles size={23} /></span>
              <div>
                <p className="insightEyebrow">Today's wellbeing tip</p>
                <p className="insightKicker">{insight.kicker}</p>
              </div>
            </div>
            <h2 id="daily-insight-title">{insight.title}</h2>
            <p className="insightBody" id="daily-insight-body">{insight.body}</p>
            <div className="insightAction">
              <span className="insightActionLabel">A small step to try</span>
              <p>{insight.action}</p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}


function MiniCareScene({ type = 'counselling', className = '' }) {
  const Person = ({ x = 0, y = 0, tone = '', scale = 1, mirror = false }) => (
    <g className={`scenePerson ${tone}`} transform={`translate(${x} ${y}) scale(${mirror ? -scale : scale} ${scale})`}>
      <circle className="sceneHead" cx="16" cy="15" r="8" />
      <path className="sceneHair" d="M8 13c3-9 15-10 18-2-6-2-12-1-18 2z" />
      <path className="sceneBody" d="M4 34c4-13 21-13 25 0l4 31H0l4-31z" />
    </g>
  );

  const Desk = () => <path className="sceneTable" d="M63 73h30c5 0 8 3 8 8v4H55v-4c0-5 3-8 8-8z" />;

  const scenes = {
    confidential: (
      <>
        <ellipse className="sceneShadow" cx="78" cy="103" rx="62" ry="13" />
        <rect className="sceneObject" x="24" y="42" width="38" height="43" rx="7" />
        <path className="sceneLine" d="M33 42v-8c0-13 10-23 23-23s23 10 23 23v8" />
        <Person x="96" y="26" tone="alt" />
        <path className="sceneAccent" d="M100 75l8 8 19-24" />
        <path className="sceneLine soft" d="M35 60h14M35 70h18" />
      </>
    ),
    psychologist: (
      <>
        <ellipse className="sceneShadow" cx="78" cy="103" rx="62" ry="13" />
        <rect className="sceneChair" x="24" y="60" width="38" height="28" rx="8" />
        <Person x="35" y="24" />
        <Desk />
        <path className="sceneLine" d="M91 43h32l13 12-13 12H91z" />
        <path className="sceneAccent" d="M100 53h17M100 60h11" />
      </>
    ),
    supportive: (
      <>
        <ellipse className="sceneShadow" cx="78" cy="103" rx="62" ry="13" />
        <Person x="39" y="27" />
        <Person x="103" y="27" tone="alt" mirror />
        <path className="sceneAccent" d="M70 55c5-9 13-9 18 0 5-9 18-5 18 5 0 13-18 21-27 28-9-7-27-15-27-28 0-10 13-14 18-5z" />
        <path className="sceneArm" d="M65 74c9 7 19 7 28 0" />
      </>
    ),
    online: (
      <>
        <ellipse className="sceneShadow" cx="78" cy="103" rx="60" ry="13" />
        <rect className="sceneScreen" x="26" y="34" width="58" height="42" rx="7" />
        <circle className="sceneHead" cx="55" cy="51" r="8" />
        <path className="sceneBody" d="M43 67c4-10 21-10 24 0" />
        <path className="sceneLine" d="M50 87h20M60 76v11" />
        <path className="sceneAccent" d="M101 42c8 8 8 24 0 32M113 34c14 14 14 38 0 52" />
      </>
    ),
    counselling: (
      <>
        <ellipse className="sceneShadow" cx="78" cy="103" rx="62" ry="13" />
        <rect className="sceneChair" x="24" y="59" width="38" height="29" rx="9" />
        <rect className="sceneChair sceneChairAlt" x="94" y="59" width="38" height="29" rx="9" />
        <Person x="35" y="25" />
        <Person x="109" y="25" tone="alt" mirror />
        <Desk />
        <path className="sceneLine soft" d="M68 53h20M68 62h25" />
      </>
    ),
    anxiety: (
      <>
        <ellipse className="sceneShadow" cx="78" cy="103" rx="58" ry="13" />
        <Person x="63" y="31" />
        <path className="sceneHalo" d="M48 62c-9-22 4-46 28-50M108 62c9-22-4-46-28-50" />
        <path className="sceneBreath" d="M31 76c13-8 25-8 38 0M87 76c13-8 25-8 38 0" />
        <path className="sceneAccent" d="M45 36c-8 6-13 14-15 24M111 36c8 6 13 14 15 24" />
      </>
    ),
    stress: (
      <>
        <ellipse className="sceneShadow" cx="78" cy="103" rx="60" ry="13" />
        <rect className="sceneObject" x="28" y="38" width="39" height="50" rx="7" />
        <path className="sceneLine" d="M39 53h17M39 65h20M39 77h14" />
        <Person x="94" y="31" />
        <path className="sceneArm" d="M92 73l-25 8" />
        <path className="sceneAccent" d="M94 25l8-9 8 9M118 23l10-6M84 21l-8-7" />
      </>
    ),
    parent: (
      <>
        <ellipse className="sceneShadow" cx="78" cy="103" rx="62" ry="13" />
        <Person x="39" y="25" />
        <Person x="92" y="41" tone="alt" scale="0.78" />
        <path className="sceneArm" d="M68 70c9 8 17 8 25 0" />
        <path className="sceneAccent" d="M73 54c4-7 10-7 14 0 5-8 16-4 16 5 0 11-15 17-23 24-8-7-23-13-23-24 0-9 11-13 16-5z" />
      </>
    ),
    emotional: (
      <>
        <ellipse className="sceneShadow" cx="78" cy="103" rx="58" ry="13" />
        <Person x="63" y="31" />
        <path className="sceneHalo" d="M43 66c0-29 16-50 37-50s37 21 37 50" />
        <path className="sceneAccent" d="M57 51c4-8 11-8 15 0 5-8 16-4 16 5 0 11-15 18-23 25-8-7-23-14-23-25 0-9 11-13 15-5z" />
      </>
    ),
    developmental: (
      <>
        <ellipse className="sceneShadow" cx="78" cy="103" rx="60" ry="13" />
        <Person x="34" y="34" />
        <path className="sceneLine" d="M91 80V43M91 80h34M91 64h25M91 49h16" />
        <path className="sceneAccent" d="M80 42c10-12 24-17 43-13M80 59c13-9 26-12 42-8" />
        <circle className="sceneDot" cx="126" cy="43" r="4" />
      </>
    ),
    collaboration: (
      <>
        <ellipse className="sceneShadow" cx="78" cy="103" rx="63" ry="13" />
        <rect className="sceneScreen" x="25" y="37" width="48" height="37" rx="7" />
        <circle className="sceneHead" cx="49" cy="53" r="8" />
        <path className="sceneBody" d="M37 69c4-10 21-10 24 0" />
        <path className="sceneLine" d="M49 85h18M58 74v11" />
        <Person x="100" y="33" tone="alt" scale="0.9" />
        <path className="sceneAccent" d="M80 55h20M80 67h25" />
      </>
    )
  };

  return (
    <svg className={`miniCareScene ${className}`} viewBox="0 0 156 120" aria-hidden="true" focusable="false">
      {scenes[type] || scenes.counselling}
    </svg>
  );
}

function Hero({ contact, content = [], onOpenSurvey }) {
  const heroImage = mediaByKey(content, 'homepage.hero.image');
  const [heroImageFailed, setHeroImageFailed] = useState(false);
  const defaultHeroImage = '/images/home-hero-hd.webp';
  // The original CMS upload was only 612 × 408 pixels and becomes blurry in this tall panel.
  const isLegacyHeroImage = heroImage?.imageUrl?.includes('evu9efxgdsscxmygsios');
  const heroImageUrl = heroImage?.imageUrl && !isLegacyHeroImage && !heroImageFailed
    ? heroImage.imageUrl
    : defaultHeroImage;

  useEffect(() => {
    setHeroImageFailed(false);
  }, [heroImage?.imageUrl]);

  return (
    <section className="hero section" id="home">
      <div className="heroCopy">
        <p className="eyebrow heroKicker">Every Mind Matters, Every Journey Counts</p>
        <p className="eyebrow">{contentByKey(content, 'homepage.hero.eyebrow', 'Compassionate. Confidential. Caring.')}</p>
        <h1>
          Empowering Minds,
          <br />
          Enriching <span>Lives.</span>
        </h1>
        <p className="heroText">
          {contentByKey(
            content,
            'homepage.hero.subtitle',
            'Professional counselling and psychological support for children, teens, adults, seniors (geriatric), family and educators.'
          )}
        </p>
        <DailyInsight />
        <div className="heroActions">
          <button className="primaryButton" onClick={goToBooking}>
            <CalendarDays size={18} />
            Book Appointment
          </button>
          <a
            className="outlineButton"
            href={`tel:${contact.ceoPhone}`}
            onClick={() => track('cta_click', { section: 'call_founder' })}
          >
            <Phone size={18} />
            Connect with Team
          </a>
        </div>
        <div className="trustStrip iconTrustStrip">
          <span>
            <ShieldCheck size={22} /> 100% Confidential
          </span>
          <span>
            <User size={22} /> Professional Care
          </span>
          <span>
            <HeartHandshake size={22} /> Safe & Supportive
          </span>
          <span>
            <Monitor size={22} /> Online & In-Person
          </span>
        </div>
      </div>
      <div className="heroVisual hasCmsImage">
        <img
          className="heroCmsImage"
          src={heroImageUrl}
          alt={heroImageUrl === defaultHeroImage ? 'An illuminated brain above an open hand at sunset' : heroImage.alt || heroImage.label || 'NeuroCogno counselling visual'}
          fetchPriority="high"
          decoding="async"
          onError={() => setHeroImageFailed(true)}
        />
      </div>
    </section>
  );
}

const helpCards = [
  {
    title: 'Children',
    Icon: Baby,
    avatar: 'child',
    photo: '/images/life-stages/children.jpg',
    points: ['Individualised Support', 'Home-Based Support', 'Individualised Education Plans', 'Parent and Family Guidance'],
    detail:
      'Every child has unique strengths, needs, and ways of experiencing the world. At NeuroCogno, we provide individualised support for neurodivergent, neurotypical, and gifted children, helping them develop essential life skills, build independence, and participate more confidently in their everyday environments.\n\nOur approach focuses on understanding each child as an individual and creating support strategies that suit their needs, both at home and in other important settings.',
    focus: [
      ['Individualised Support for Children', "Approaches tailored to each child's strengths, needs, and developmental goals."],
      ['Home-Based Support', "Personalised assistance in the child's home environment to encourage independence and everyday life skills."],
      ['Individualised Education Plans (IEPs)', "Structured plans designed around the child's individual needs, goals, and support requirements."],
      ['Parent and Family Guidance', "Helping parents and families understand their child's needs and use consistent, supportive approaches in daily life."]
    ]
  },
  {
    title: 'Teenagers',
    Icon: Sparkles,
    avatar: 'teen',
    photo: '/images/life-stages/teenagers.jpg',
    points: ['Emotional Wellbeing', 'Confidence and Self-Understanding', 'Personal and Social Relationships', 'Personal Growth and Independence'],
    detail:
      'The teenage years bring changes in emotions, relationships, self-understanding, and everyday life. At NeuroCogno, we provide a supportive, non-judgmental space where teenagers can express themselves, understand their experiences, and develop skills to navigate challenges with greater confidence.\n\nOur approach is tailored to each teenager\'s individual needs, helping them build emotional awareness, strengthen relationships, and develop a healthier understanding of themselves.',
    focus: [
      ['Emotional Wellbeing', 'Understanding emotions and developing healthy ways to cope with everyday challenges.'],
      ['Confidence and Self-Understanding', 'Building self-esteem, recognising personal strengths, and developing a positive sense of self.'],
      ['Personal and Social Relationships', 'Developing healthy communication skills and navigating friendships, family relationships, and social situations.'],
      ['Personal Growth and Independence', 'Developing practical skills to manage challenges, make decisions, and navigate the transition towards adulthood.']
    ]
  },
  {
    title: 'Adults',
    Icon: User,
    avatar: 'adult',
    photo: '/images/life-stages/adults.jpg',
    points: ['Stress and Emotional Wellbeing', 'Self-Understanding and Emotional Clarity', 'Relationships and Communication', 'Personal and Professional Wellbeing'],
    detail:
      "Life can bring challenges that affect our emotions, relationships, work, and overall well-being. At NeuroCogno, we provide a supportive and non-judgmental space where adults can talk openly, understand their experiences, and explore ways to manage life's challenges.\n\nOur approach is tailored to each person's needs, helping them develop greater self-awareness, navigate difficult situations, and work towards meaningful, lasting changes.",
    focus: [
      ['Stress and Emotional Wellbeing', 'Understanding and managing stress, emotional exhaustion, and everyday challenges.'],
      ['Self-Understanding and Emotional Clarity', 'Exploring thoughts, feelings, and behavioural patterns to develop a better understanding of yourself.'],
      ['Relationships and Communication', 'Understanding relationship patterns and developing healthier ways to communicate and connect with others.'],
      ['Personal and Professional Wellbeing', 'Navigating life transitions, workplace challenges, and the balance between personal and professional responsibilities.']
    ]
  },
  {
    title: 'Seniors',
    Icon: Leaf,
    avatar: 'senior',
    photo: '/images/life-stages/seniors.jpg',
    points: ['Emotional Wellbeing and Social Connection', 'Adjusting to Life Changes', 'Grief and Loss Support', 'Coping with Emotional Challenges'],
    detail:
      "Later stages of life can bring changes in relationships, routines, independence, and emotional well-being. At NeuroCogno, we offer a respectful and supportive space where older adults can share their experiences, navigate life changes, and receive psychological support tailored to their individual needs.\n\nOur approach values each person's life experiences, dignity, and independence while helping them manage emotional challenges and maintain meaningful connections.",
    focus: [
      ['Emotional Wellbeing and Social Connection', 'Addressing feelings of loneliness and supporting meaningful relationships and connections.'],
      ['Adjusting to Life Changes', 'Navigating changes in daily routines, independence, family roles, and life circumstances.'],
      ['Grief and Loss Support', 'Providing compassionate support when coping with bereavement or other significant losses.'],
      ['Coping with Emotional Challenges', 'Exploring feelings, managing emotional difficulties, and developing practical ways to navigate everyday challenges.']
    ]
  },
  {
    title: 'Love & Relationships',
    Icon: HeartPulse,
    avatar: 'relationship',
    photo: '/images/life-stages/relationships.jpg',
    points: ['Healthy Communication', 'Trust and Emotional Connection', 'Understanding and Managing Conflict', 'Boundaries and Mutual Respect'],
    detail:
      'Relationships can bring joy and connection, but they can also involve misunderstandings, trust concerns, communication difficulties, and emotional challenges. At NeuroCogno, we provide a supportive space to explore relationship concerns, understand recurring patterns, and develop healthier ways of connecting with others.\n\nOur approach focuses on helping individuals and couples build mutual understanding, communicate openly, establish healthy boundaries, and work towards more fulfilling relationships.',
    focus: [
      ['Healthy Communication', 'Understanding communication patterns and expressing thoughts, feelings, and needs more clearly.'],
      ['Trust and Emotional Connection', 'Exploring trust concerns and understanding the factors that influence emotional closeness.'],
      ['Understanding and Managing Conflict', 'Recognising recurring disagreements and developing healthier ways to address differences.'],
      ['Boundaries and Mutual Respect', 'Understanding personal boundaries, respecting individual needs, and building healthier relationship dynamics.']
    ]
  }
];

function HelpDetailModal({ card, onClose }) {
  if (!card) return null;
  const Icon = card.Icon;
  const book = () => {
    onClose();
    window.setTimeout(goToBooking, 120);
  };

  return createPortal(
    <div className="helpDetailOverlay" role="dialog" aria-modal="true" aria-label={`${card.title} support details`}>
      <div className="helpDetailModal">
        <button className="helpDetailClose" type="button" aria-label="Close details" onClick={onClose}>
          <X size={18} />
        </button>
        <div className="helpDetailIcon">
          <Icon size={34} />
        </div>
        <p className="eyebrow">How NeuroCogno Helps</p>
        <h2>{card.title}</h2>
        <div className="helpDetailCopy">
          {card.detail.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="helpDetailFocus">
          {card.focus.map(([title, copy]) => (
            <span key={title}>
              <strong>{title}</strong>
              <small>{copy}</small>
            </span>
          ))}
        </div>
        <div className="helpDetailActions">
          <button className="primaryButton" type="button" onClick={book}>
            <CalendarDays size={18} />
            Book Appointment
          </button>
          <button className="outlineButton" type="button" onClick={onClose}>
            Keep Exploring
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

function WhoWeHelp() {
  const [activeHelp, setActiveHelp] = useState(null);

  return (
    <section className="section" id="who">
      <div className="exampleSectionIntro">
        <h2>Support for every stage of life</h2>
        <p>Five focus areas, each with a specific kind of care.</p>
      </div>
      <div className="helpGrid">
        {helpCards.map(({ title, Icon, avatar, photo, points }, index) => (
          <article className={`helpCard tone${index + 1}`} key={title}>
            <div className={`lifeAvatar lifeAvatar--${avatar}`}>
              {photo ? (
                <img src={photo} alt={`${title} - NeuroCogno support`} loading="lazy" decoding="async" />
              ) : (
                <Icon size={42} />
              )}
            </div>
            <h3>{title}</h3>
            <ul>
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <button onClick={() => setActiveHelp(helpCards[index])}>Learn more</button>
          </article>
        ))}
      </div>
      <HelpDetailModal card={activeHelp} onClose={() => setActiveHelp(null)} />
    </section>
  );
}

function SectionTitle({ title }) {
  return (
    <div className="sectionTitle">
      <h2>{title}</h2>
      <span />
    </div>
  );
}

const serviceDetails = {
  Counselling: {
    title: 'Counselling',
    intro: 'Counselling provides a safe and supportive space to talk about your thoughts, feelings, relationships, and personal challenges. It can help you understand yourself better, explore your concerns, and find practical ways to manage everyday difficulties at your own pace.',
    cta: 'Book an Appointment',
    action: goToBooking,
    sections: [
      ['What Is Counselling?', 'Counselling is a guided conversation with a trained professional who listens to your concerns without judgment. It gives you the opportunity to express your feelings, understand your experiences, and explore possible ways forward.'],
      ['When Can Counselling Help?', 'Counselling may be helpful when you are experiencing stress, anxiety, low mood, relationship difficulties, grief, low confidence, or major life changes. You do not need to have a specific diagnosis or know exactly what is troubling you to seek support.'],
      ['How Does NeuroCogno Approach Counselling?', 'At NeuroCogno, we begin by understanding your concerns, experiences, and individual needs. We work with you to identify suitable goals and decide on an approach that respects your comfort, personal circumstances, and pace.'],
      ['What Happens During a Session?', 'Sessions may involve guided conversations, reflective questions, exploring emotions and behavioural patterns, developing coping strategies, and identifying practical steps you can take in everyday life. The approach depends on your individual needs and goals.'],
      ['What Can You Expect?', 'Your first session is an opportunity to share your concerns, ask questions, and understand how counselling may help you. You do not need to have all the answers or know where to begin. We will take the time to listen and understand your needs before discussing the next steps.\n\nYour privacy and comfort are important to us. Information shared during counselling is treated confidentially, subject to applicable legal and professional exceptions.']
    ]
  },
  'Anxiety Support': {
    title: 'Anxiety Support',
    intro: 'Anxiety support helps people understand worry, fear, body tension and overthinking without treating them as weakness.',
    cta: 'Book an Appointment',
    action: goToBooking,
    sections: [
      ['What it means', 'Anxiety can show up as racing thoughts, restlessness, sleep difficulty, panic, avoidance or a constant feeling that something may go wrong.'],
      ['When to consider it', 'Support is useful when worry starts affecting school, work, relationships, sleep, decision-making or daily confidence.'],
      ['How it helps', 'It helps identify triggers, calm the nervous system, reduce avoidance and build steadier coping habits.'],
      ['How we do it', 'NeuroCogno uses a calm assessment, psychoeducation, grounding skills and practical routines that fit the client’s real life.'],
      ['Session focus', 'Sessions may explore thought loops, body signals, safety behaviours, pressure points and small steps for facing situations gradually.'],
      ['What to expect', 'The aim is not to erase every anxious feeling, but to make anxiety understandable and manageable.']
    ]
  },
  'Stress Management': {
    title: 'Stress Management',
    intro: 'Stress management helps people recognise overload and build healthier ways to respond before exhaustion becomes normal.',
    cta: 'Book an Appointment',
    action: goToBooking,
    sections: [
      ['What it means', 'Stress can come from workload, academics, family pressure, decisions, caregiving, deadlines or emotional responsibilities.'],
      ['When to consider it', 'It matters when tiredness, irritability, headaches, low focus, sleep issues or burnout patterns start repeating.'],
      ['How it helps', 'Support helps separate urgent from important, restore routines, regulate emotions and reduce pressure that feels constant.'],
      ['How we do it', 'NeuroCogno maps the stress cycle, identifies drains and builds a realistic plan for rest, boundaries and coping.'],
      ['Session focus', 'Sessions can include relaxation skills, time structure, thought reframing, emotional release and problem-solving.'],
      ['What to expect', 'The work stays practical and gentle so the person can make changes without adding more pressure.']
    ]
  },
  'Parent Guidance': {
    title: 'Parent Guidance',
    intro: "Every child has unique needs, emotions, and ways of communicating. Parent guidance helps parents and caregivers better understand their child and develop supportive ways to respond to their needs at home and in everyday situations.",
    cta: 'Book an Appointment',
    action: goToBooking,
    sections: [
      ['What Is Parent Guidance?', "Parent guidance provides parents with a supportive space to discuss their concerns, understand their child's needs, and explore practical ways to support their child's development. It is not about blaming parents or judging their parenting choices. It is about learning and working together to support the child."],
      ['When Can Parent Guidance Help?', "Parent guidance may be helpful when parents have concerns about their child's emotions, behaviour, communication, daily routines, independence, or interactions with family members. It can also help parents better understand their child's individual strengths, needs, and developmental differences."],
      ['How Does It Help?', "Parent guidance can help parents understand their child's responses, communicate more effectively, establish supportive routines, and respond to challenging situations with greater confidence. It also encourages a positive and supportive relationship between parents and children."],
      ['How Does NeuroCogno Approach Parent Guidance?', "At NeuroCogno, we take time to understand the child's needs, family circumstances, and everyday experiences. We work collaboratively with parents to identify practical strategies that suit their child's age, individual needs, and home environment."],
      ['What Happens During a Session?', "Sessions may include discussions about the child's needs, understanding behaviour patterns, exploring communication strategies, developing daily routines, and identifying practical ways to support emotional wellbeing and independence at home."],
      ['What Can You Expect?', "Parent guidance is a collaborative process. Parents are encouraged to share their concerns, ask questions, and discuss their experiences openly. Together, we explore practical approaches that can be adapted to the child's needs and the family's circumstances."]
    ]
  },
  'Emotional Wellness': {
    title: 'Emotional Wellness',
    intro: 'Emotional wellness is about understanding feelings, building self-awareness and responding to life with more steadiness.',
    cta: 'Book an Appointment',
    action: goToBooking,
    sections: [
      ['What it means', 'It includes mood, confidence, self-expression, relationships, emotional regulation and a person’s sense of inner safety.'],
      ['When to consider it', 'Support helps when feelings feel heavy, confusing, bottled up or difficult to explain to others.'],
      ['How it helps', 'It improves emotional language, self-understanding, coping and the ability to ask for support before things escalate.'],
      ['How we do it', 'NeuroCogno creates a soft space for reflection, then builds tools around the person’s needs and comfort.'],
      ['Session focus', 'Sessions may include emotion naming, journaling prompts, coping plans, self-compassion and relationship awareness.'],
      ['What to expect', 'The work is steady and non-judgmental, helping the person feel less alone with their emotions.']
    ]
  },
  'Developmental Support': {
    title: 'Developmental Support',
    intro: "Every child develops in their own way, with individual strengths, needs, and abilities. NeuroCogno provides personalised developmental support to help children understand their needs, build everyday skills, and develop greater independence and confidence.\n\nOur approach recognises each child's individuality and works towards meaningful goals in collaboration with parents and families.",
    cta: 'Book an Appointment',
    action: goToBooking,
    sections: [
      ['What Is Developmental Support?', "Developmental support focuses on understanding a child's individual needs, strengths, and developmental progress. It aims to provide appropriate guidance and practical strategies that support the child's participation in everyday activities and environments."],
      ['When Can It Help?', 'Developmental support may be helpful for children with different developmental needs, including neurodivergent and gifted children, as well as children who benefit from additional guidance to develop everyday skills and independence.'],
      ['How Does It Help?', 'Individualised support can help children develop practical life skills, build independence, participate more confidently in daily activities, and work towards goals suited to their needs and abilities.'],
      ['How Does NeuroCogno Approach Developmental Support?', "At NeuroCogno, we take time to understand each child's strengths, needs, and everyday environment. We work with parents and families to identify appropriate goals and develop support strategies suited to the child's individual circumstances.\n\nWhere appropriate, support may also include home-based assistance and the development of an Individualised Education Plan (IEP)."],
      ['What Does the Support Involve?', "Depending on the child's needs, support may include individualised developmental goals, practical everyday activities, structured support strategies, parent guidance, and personalised planning to encourage independence and participation."],
      ['What Can You Expect?', "Our approach is respectful, individualised, and focused on each child's abilities and potential. We aim to help children develop at their own pace while supporting families in understanding their needs and creating an environment where they can thrive."]
    ]
  },
  'Home-Based Support': {
    title: 'Home-Based Support',
    intro: 'Personalised support in the comfort of home. Every child has a unique way of learning, communicating, expressing emotions, and understanding the world. Some children may benefit from different approaches to learning, while others may need additional support with communication, everyday activities, or expressing their needs.\n\nAt NeuroCogno, our home-based support programme brings personalised care directly to the child. Our therapists work with children in their familiar home environment to support their academic learning, communication, daily living skills, emotional expression, and overall development. We also work closely with parents to help them understand their child\'s needs and create a supportive environment where the child can learn, communicate, and grow.',
    cta: 'Book an Appointment',
    action: goToBooking,
    sections: [
      ['What Is Home-Based Support?', "Home-based support involves a trained professional visiting the child's home to provide individualised developmental and educational support. Rather than expecting every child to learn or respond in the same way, we adapt our approach to suit each child's abilities, interests, communication style, and individual needs.\n\nOur goal is to help children develop essential skills, participate more confidently in everyday activities, and feel understood in their home environment."],
      ['Who Can Benefit?', "Our home-based support programme is designed primarily for neurodivergent children. It can also support gifted children who benefit from an individualised approach to learning and development.\n\nIt may be helpful for children who need support with academic learning, communication and language development, understanding and expressing emotions, daily living skills, everyday activities and routines, and positive relationships with parents and family members. Every child is different, so the type of support provided depends on the child's individual needs and goals."],
      ['Learning in a Way That Works for the Child', "Children learn in different ways. Our professionals adapt teaching methods and activities to help children understand concepts in ways that suit their individual learning needs. Where appropriate, academic support is provided by a special educator."],
      ['Building Communication and Expression', "Some children may find it difficult to express their thoughts, feelings, or needs. We work to help children communicate more effectively using approaches suited to their individual communication abilities."],
      ['Developing Everyday Life Skills', "We help children practise everyday activities and routines, supporting their participation, confidence, and independence according to their individual abilities and needs."],
      ['Understanding Emotions and Behaviour', "We help children express their feelings while working to understand what their behaviour may communicate about their needs, experiences, or environment."],
      ['Helping Parents Understand Their Child', "Parents may sometimes find it difficult to understand what their child is trying to communicate or how best to support them. We guide parents in recognising their child's communication cues, understanding their needs, and responding in ways that are appropriate for the child."],
      ['How Does NeuroCogno Approach Home-Based Support?', "We begin by understanding the child's strengths, needs, communication style, learning requirements, daily routines, and family environment. Based on this understanding, we develop an individualised support plan with meaningful goals for the child. Our professionals work directly with the child and guide parents in applying appropriate strategies during everyday activities.\n\nWe aim to connect the support provided during sessions with the child's everyday experiences, helping parents continue to support their child's development beyond the sessions."],
      ['What Does the Support Include?', "Depending on the child's needs, our home-based support programme may include academic support and special education where appropriate, communication and expression strategies, daily living skills, emotional and developmental support, parent guidance, and creating a supportive home environment."],
      ['What Can You Expect?', "Our approach is individualised, respectful, and centred on each child's needs, strengths, and abilities. We recognise that progress looks different for every child and that meaningful development takes time.\n\nBy working with both the child and their family, we aim to help children feel understood, develop greater independence, and empower parents with practical strategies to support their child's everyday experiences.\n\nAt NeuroCogno, we believe that when we understand a child better, we can find better ways to support them."]
    ]
  }
};

function ServiceInfoModal({ service, onClose }) {
  if (!service) return null;

  return createPortal(
    <div className="serviceInfoOverlay" role="dialog" aria-modal="true">
      <article className="serviceInfoModal">
        <button className="serviceInfoClose" type="button" onClick={onClose} aria-label="Close service information">
          <X size={20} strokeWidth={2.5} />
        </button>
        <div className="serviceInfoHeader">
          <p className="eyebrow">NeuroCogno service guide</p>
          <h2>{service.title}</h2>
          <div className="serviceInfoIntroCopy">
            {service.intro.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        <div className="serviceInfoGrid">
          {service.sections.map(([title, copy]) => (
            <section key={title}>
              <h3>{title}</h3>
              {copy.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
        </div>
        <div className="serviceInfoActions">
          <button className="outlineButton" type="button" onClick={onClose}>Close</button>
          <button
            className="primaryButton"
            type="button"
            onClick={() => {
              onClose();
              service.action();
            }}
          >
            {service.cta}
            <CalendarDays size={17} />
          </button>
        </div>
      </article>
    </div>,
    document.body
  );
}

const howItWorksSteps = [
  ['Book a Session', 'Choose a suitable time to connect with us and share your concerns.'],
  ['Initial Assessment', 'We listen, understand your concerns, and learn about your needs.'],
  ['Personalised Support Plan', 'We suggest an approach based on your individual needs and goals.'],
  ['Ongoing Support', 'We work with you through regular sessions and review your progress along the way.'],
  ['Progress Towards Wellbeing', 'Build understanding, develop practical skills, and work towards positive changes at your own pace.']
];

function HowItWorksHome() {
  return (
    <section className="servicesBand section howItWorksStandalone" id="how-it-works" aria-label="How NeuroCogno support works">
      <div className="processPanel" aria-labelledby="how-it-works-heading-home">
        <div className="exampleSectionIntro">
          <h2 id="how-it-works-heading-home">How it works</h2>
          <p className="workTimelineSubtitle"><em>Getting the right support starts with a simple conversation.</em></p>
        </div>
        <ol className="workTimeline">
          {howItWorksSteps.map(([label, copy], index) => (
            <li className="workStep" key={label}>
              <span>{index + 1}</span>
              <strong>{label}</strong>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Services() {
  const [activeService, setActiveService] = useState(null);
  const services = [
    ['Counselling', 'One-to-one talk therapy for personal and family concerns.', '/images/services/counselling-illustration.webp', 'Therapist and client in a calm illustrated counselling room'],
    ['Parent Guidance', "Help parents respond calmly and support their child's growth.", '/images/services/parent-guidance.webp', 'Family therapy illustration with parent and child'],
    ['Developmental Support', 'Play-based and skill-based help for focus, learning and behaviour.', '/images/services/developmental-support.webp', 'Play therapy and developmental support illustration'],
    ['Home-Based Support', 'Sessions in the comfort of your own home.', '/team/booking-room.png', 'Calm counselling room for home-based mental wellness support']
  ];

  return (
    <section className="serviceVisualSlides" aria-labelledby="service-visual-title">
      <div className="serviceVisualHeader">
        <div>
          <p className="eyebrow">Care in practice</p>
          <h2 id="service-visual-title">What we offer</h2>
          <p>Explore our care options and select one for more detail.</p>
        </div>
      </div>
      <div className="serviceVisualTrack" aria-label="Care options">
        {services.map(([label, copy, image, alt]) => (
          <button key={label} className="serviceVisualSlide" type="button" onClick={() => setActiveService(serviceDetails[label])}>
            <span className="serviceVisualImage">
              <img src={image} alt={alt} loading="lazy" onError={(event) => event.currentTarget.classList.add('missingMedia')} />
            </span>
            <span className="serviceVisualText"><strong>{label}</strong><small>{copy}</small></span>
          </button>
        ))}
      </div>
      <ServiceInfoModal service={activeService} onClose={() => setActiveService(null)} />
    </section>
  );
}

const issuesWeAssist = [
  ['Anxiety', 'Racing thoughts, restlessness and persistent worry.', Brain],
  ['Depression', 'Low mood, low energy and loss of interest.', CloudRain],
  ['Stress Management', 'Pressure from work, study, family or daily life.', Activity],
  ['Relationship Challenges', 'Conflict, communication and connection concerns.', HeartHandshake],
  ['Emotional Wellbeing', 'Building self-awareness and healthier coping.', Smile],
  ['Self-Esteem and Confidence', 'Self-worth, identity and inner confidence.', ShieldCheck],
  ['Grief and Loss', 'Support through bereavement and significant change.', HeartCrack],
  ['Gender and Sexual Concerns', 'A safe, respectful space for identity and concerns.', Users]
];

const neurodivergentSupport = [
  ['Intellectual Disabilities', 'Support suited to each person\u2019s pace, strengths and needs.', Puzzle],
  ['Autism Spectrum Disorder', 'Understanding, communication and skill-building support.', InfinityIcon],
  ['Attention-Deficit Hyperactivity Disorder', 'Focus, impulse control and everyday routine support.', Zap],
  ['Specific Learning Disorder', 'Practical strategies for reading, writing and maths challenges.', BookOpen]
];

function IssuesWeAssist() {
  return (
    <section className="issuesWeAssist section" id="issues-we-assist" aria-labelledby="issues-we-assist-heading">
      <div className="exampleSectionIntro">
        <p className="eyebrow">Support, without judgement</p>
        <h2 id="issues-we-assist-heading">Issues we assist with</h2>
        <p>
          NeuroCogno works with a wide range of everyday mental health and developmental concerns. This is a general
          overview of what we can help with, across children, teens, adults, seniors and families.
        </p>
      </div>
      <div className="issuesGrid">
        {issuesWeAssist.map(([label, copy, Icon]) => (
          <div className="issueCell" key={label}>
            <span className="issueIconRing" aria-hidden="true">
              <Icon size={28} />
            </span>
            <strong>{label}</strong>
            <span className="issueCopy">{copy}</span>
          </div>
        ))}
      </div>
      <div className="issuesSubGroup" aria-labelledby="neurodivergent-heading">
        <div className="issuesSubGroupHeader">
          <h3 id="neurodivergent-heading">Neurodivergent Support</h3>
          <p>Specialised, individualised support for neurodivergent people.</p>
        </div>
        <div className="issuesGrid issuesGridSub">
          {neurodivergentSupport.map(([label, copy, Icon]) => (
            <div className="issueCell" key={label}>
              <span className="issueIconRing" aria-hidden="true">
                <Icon size={28} />
              </span>
              <strong>{label}</strong>
              <span className="issueCopy">{copy}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const traversalLinks = [
  ['/about-us', 'Start with About Us', 'Meet NeuroCogno and book an appointment'],
  ['/neurocogno-insight', 'Read NeuroCogno Insight', 'Blogs, education, videos and resources'],
  ['/workshops-events', 'View Workshops & Events', 'Upcoming programs and awareness sessions'],
  ['/services', 'Explore Services', 'Counselling and mental wellness support areas']
];

function PageLinks({ current }) {
  return (
    <section className="pageLinks section" aria-label="Explore NeuroCogno pages">
      <div>
        <p className="eyebrow">Explore NeuroCogno</p>
        <h2>Move through the site without losing context.</h2>
      </div>
      <div className="pageLinkGrid">
        {traversalLinks
          .filter(([path]) => path !== current)
          .map(([path, title, copy]) => (
            <button key={path} onClick={() => navigateTo(path)}>
              <strong>{title}</strong>
              <span>{copy}</span>
            </button>
          ))}
      </div>
    </section>
  );
}

const homeSectionChips = [
  ['About', 'about-us'],
  ['Who We Help', 'who'],
  ['Issues We Assist', 'issues-we-assist'],
  ['Services', '/services', 'navigate'],
  ['Crisis Support', 'crisis-support'],
  ['Book', 'booking'],
  ['FAQs', 'faqs']
];

function HomeSectionRail() {
  function jumpTo(id, action) {
    if (action === 'popup' && id === 'crisis-support') {
      window.dispatchEvent(new CustomEvent('neurocogno:open-crisis-support'));
      track('section_jump', { section: id, mode: 'popup' });
      return;
    }
    if (action === 'navigate') {
      track('section_jump', { section: id, mode: 'navigate' });
      navigateTo(id);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    track('section_jump', { section: id });
  }

  return (
    <nav className="homeSectionRail" aria-label="Homepage sections">
      {homeSectionChips.map(([label, id, action]) => (
        <button type="button" key={id} onClick={() => jumpTo(id, action)}>
          {label}
        </button>
      ))}
    </nav>
  );
}

const serviceFaqs = [
  ['Which service should I choose first?', 'You do not need to decide alone. Share what is concerning you in an appointment request, and the team can help you choose between counselling, stress or anxiety support, parent and child guidance, developmental or home-based support, and other suitable options.'],
  ['What kinds of support does NeuroCogno offer?', 'Our care areas include counselling and emotional support, anxiety and stress management, parent guidance and child support, teen and young adult wellbeing, developmental and home-based support, and workshops for schools, workplaces and communities.'],
  ['Is this only for serious mental health concerns?', 'No. People also seek support for everyday stress, relationships, confidence, grief, parenting, learning concerns or academic pressure. You do not need a diagnosis or a fully formed explanation to start a conversation.'],
  ['Can parents enquire for a child or teenager?', 'Yes. Parents and caregivers can ask about parent guidance, child and developmental support, or support for a teenager. Include the young person’s age and the main concern so the team can suggest a useful first step.'],
  ['Do you support neurodivergent or gifted children?', 'Yes. Support is planned around each child’s strengths, communication, learning needs and everyday goals. Depending on the child, this may include developmental work, parent guidance, home-based support or an Individualised Education Plan.'],
  ['What does home-based support involve?', 'A professional works with a child in their familiar home environment. Goals may include learning, communication, daily living skills, emotional expression and practical strategies for parents. The team can discuss whether this format is suitable and available for your family.'],
  ['Can counselling be online or in person?', 'Yes. Online and in-person sessions can be considered depending on the kind of support needed, suitability and availability. The team will discuss the format with you before confirming a session.'],
  ['What happens in the first conversation?', 'The team listens to your concern, learns about your needs and answers your questions. From there, you can discuss a suitable support approach and next steps at a pace that feels comfortable.'],
  ['How do I request an appointment?', 'Use any Book Appointment or Book a Session button to open the same request form. After you share your details, the team can follow up by phone or WhatsApp to discuss the service and a suitable time. Sending the form is not an instant confirmation of a slot.'],
  ['Do I need to pay online to request an appointment?', 'No. The website does not collect an online payment for an appointment request. The team can explain any session fees and arrangements directly before confirming your booking.'],
  ['Is what I share confidential?', 'Your enquiry and counselling conversations are treated privately. As with any professional service, confidentiality has applicable legal and professional limits; the team can explain these before a session.'],
  ['Can a school or workplace request a workshop?', 'Yes. Workshops and psychoeducation sessions can be planned for schools, workplaces, parents and communities. Contact the team to discuss the topic, audience, format and goals so the session can be tailored appropriately.']
];

function ServicesDocumentation() {
  const testimonials = [
    'The sessions helped us understand the concern calmly and take practical next steps.',
    'The guidance felt structured, respectful and easy to follow between sessions.',
    'The workshop language was simple, warm and useful for both parents and students.'
  ];

  return (
    <section className="servicesDoc section" id="services">
      <div className="servicesDocHero">
        <p className="eyebrow">Professional care areas</p>
        <h1>NeuroCogno Services</h1>
        <p>
          NeuroCogno services are designed for people, families, students, parents, schools and organizations who need
          emotionally safe, practical and confidential mental wellness support. The goal is not to force a label, but to
          understand the concern clearly and decide the next helpful step.
        </p>
        <div className="docHeroActions">
          <button className="primaryButton" onClick={goToBooking}>Book Appointment</button>
          <button className="outlineButton" onClick={() => navigateTo('/neurocogno-insight')}>Check Our Insight Hub</button>
        </div>
      </div>

      <Services />

      <section className="serviceTestimonials">
        <SectionTitle title="What People Usually Value" />
        <div className="testimonials compactTestimonials">
          {testimonials.map((quote) => (
            <article key={quote}>
              <div className="stars">*****</div>
              <p>{quote}</p>
              <strong>- NeuroCogno client feedback</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="serviceFaqBlock">
        <SectionTitle title="General Service Questions" />
        <FaqAccordion items={serviceFaqs} />
      </section>
    </section>
  );
}
function About() {
  return (
    <section className="about aboutCanvas section" id="about-us">
      <div className="aboutIntro">
        <p className="eyebrow">Private, steady, human care</p>
        <h2>Support designed around the person, not the problem label.</h2>
      </div>
      <div className="aboutCopyPanel">
        <p>
          At NeuroCogno, we provide a safe and supportive space where children, adults, and families can talk openly
          about their concerns. We take time to understand each person's needs, help them recognise patterns in their
          thoughts, feelings, and behaviour, and work together towards practical ways to improve their well-being.
        </p>
        <div className="aboutCareNotes" aria-label="What you can expect from NeuroCogno">
          <p className="aboutCareNotesHeading">What you can expect from us:</p>
          <span><strong>A confidential first conversation</strong><small>Share your concerns in a safe, supportive space.</small></span>
          <span><strong>Support tailored to your needs</strong><small>We understand your situation before suggesting an appropriate approach.</small></span>
          <span><strong>Guidance at your own pace</strong><small>We respect your comfort, needs, and readiness throughout the process.</small></span>
        </div>
      </div>
    </section>
  );
}

const featureFlags = {
  showExpertArticles: false,
  showPodcasts: false
};

const announcementItems = [
  {
    title: 'Workshops & Events updates are now live',
    description: 'See current planning notes and upcoming mental wellness programs.',
    date: '2026-09-30',
    active: true,
    destination: '/workshops-events'
  },
  {
    title: 'Crisis support resources added',
    description: 'A dedicated support section keeps urgent helpline information easier to find.',
    date: '2026-09-30',
    active: true,
    destination: '/about-us',
    hash: 'crisis-support'
  }
];

const workshopUpdateItems = [
  {
    title: 'School anxiety awareness drive',
    description: 'Program planning space for student wellbeing and parent communication support.',
    date: 'July 2026',
    active: true,
    destination: '/workshops-events',
    hash: 'news-updates'
  },
  {
    title: 'Corporate stress management workshop',
    description: 'Workplace session updates can be published here as details are finalized.',
    date: 'August 2026',
    active: true,
    destination: '/workshops-events',
    hash: 'news-updates'
  },
  {
    title: 'Parent-child communication session',
    description: 'Guidance-led event placeholder ready for final date, venue and registration link.',
    date: 'September 2026',
    active: true,
    destination: '/workshops-events',
    hash: 'news-updates'
  }
];

const founderProfiles = [
  {
    name: 'Ritanjali Singh',
    designation: 'CEO, NeuroCogno',
    credentials: 'MA in Clinical Psychology – Amity University  ·  BA in Clinical Psychology – Amity University',
    image: '/images/team/neurocogno-founder-portrait.png',
    alt: 'Ritanjali Singh, CEO of NeuroCogno',
    bio:
      'NeuroCogno started with a simple thought: we wanted to create a space where no individual is defined or labelled solely by their diagnosis.\n\nEvery person has a story, and that story matters to us. We believe that understanding someone goes beyond diagnostic criteria. It involves understanding their experiences, emotions, challenges, strengths, and the circumstances that shape their lives. A diagnosis may offer an explanation, but it does not define the entirety of a person. Every individual is different, and their experiences deserve to be understood with patience and compassion.\n\nAnother important reason behind starting NeuroCogno was the recognition that therapists and mental health professionals are the backbone of this field. Yet, many professionals, particularly those beginning their careers, find it challenging to access the right opportunities, guidance, and professional support. I wanted to create a space where both experienced professionals and fresh graduates could feel valued, respected, and supported in their journey.\n\nI also wanted to build a space rooted in compassionate mental healthcare, where children, teenagers, adults, couples, and families feel safe, heard, guided, and respected. A space where people can openly share their experiences without fear of judgment and receive support that recognises their individual needs.\n\nAt NeuroCogno, we believe that compassion should extend to everyone involved in mental healthcare, including the professionals who provide it. We want our therapists to feel heard, valued, and respected, just as much as the individuals and families who seek our support.\n\nBeyond providing psychological and therapeutic services, we hope to contribute to greater awareness and understanding of mental health. We want to encourage conversations, challenge misconceptions, reduce stigma, and remind people that mental well-being deserves the same attention and respect as physical health.\n\nAt NeuroCogno, we believe that every mind matters, every story deserves to be heard, and everyone deserves to be understood.\n\nThis is the thought with which NeuroCogno began, and it is the belief we hope to carry forward.'
  },
  {
    name: 'Rita Singh',
    designation: 'Co-Founder, NeuroCogno',
    image: '/images/team/neurocogno-cofounder-portrait.png',
    alt: 'Rita Singh, Founder of NeuroCogno',
    bio:
      'Support designed around the person, not the problem label.\n\nWe believe every individual deserves to be understood beyond their diagnosis, challenges, or circumstances. Through personalised psychological and developmental support, we help individuals and families find an approach that respects their unique needs, strengths, and experiences.\n\nOne thought I want you to remember: NeuroCogno should not just tell people that you see the person beyond the diagnosis. Your entire website, services, and approach should demonstrate that philosophy. That\'s how a tagline becomes a meaningful brand identity.'
  },
  {
    name: 'Arjit Singh',
    designation: 'Co-Founder & COO, NeuroCogno',
    image: '/images/team/neurocogno-team-portrait.png',
    alt: 'Arjit Singh, Co-Founder and COO of NeuroCogno',
    bio:
      'Being part of NeuroCogno is deeply meaningful to me because I believe that good mental healthcare begins with understanding people. As COO, I hope to build an organisation where individuals and families feel supported, professionals feel valued, and every effort is guided by empathy, care, and a genuine commitment to making a difference.'
  }
];

const crisisSupportEntries = [
  {
    label: 'Tele-MANAS',
    phones: [{ display: '14416', href: 'tel:14416' }],
    note: 'Government of India mental health helpline. Free, 24/7, in English and 20 regional languages.',
    featured: true
  },
  {
    label: 'Vandrevala Foundation',
    phones: [
      { display: '1860 266 2345', href: 'tel:18602662345' },
      { display: '1800 233 3330', href: 'tel:18002333330' }
    ],
    note: 'Free, 24/7 crisis support. Call, chat or text.'
  },
  {
    label: 'AASRA',
    phones: [
      { display: '022 2754 6669', href: 'tel:02227546669' },
      { display: '+91 98204 66726', href: 'tel:+919820466726' }
    ],
    note: '24/7 crisis support.'
  },
  {
    label: 'iCALL',
    phones: [{ display: '+91 91529 87821', href: 'tel:+919152987821' }],
    note: 'Monday to Saturday, 8am to 9pm. Call and email counselling.'
  },
  {
    label: 'Fortis Hospital Helpline',
    phones: [{ display: '+91 83768 84102', href: 'tel:+918376884102' }],
    note: 'Hospital helpline for urgent mental health support.'
  }
];

function openDestination(item) {
  if (item.hash === 'crisis-support') {
    navigateTo('/about-us', { hash: 'crisis-support' });
    return;
  }
  navigateTo(item.destination || '/about-us', item.hash ? { hash: item.hash } : undefined);
}

function AnnouncementPanel({ items = announcementItems }) {
  const activeItems = items.filter((item) => item.active !== false).slice(0, 3);
  const [open, setOpen] = useState(false);
  if (!activeItems.length) return null;

  return (
    <aside className={`floatingAnnouncement ${open ? 'open' : ''}`} aria-label="Recent announcements">
      <button
        type="button"
        className="announcementOrb"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? 'Close announcements' : 'Open announcements'}
      >
        <span className="announcementOrbGlow" aria-hidden="true" />
        <Sparkles size={22} />
        <strong>Announcement</strong>
      </button>
      {open && (
        <div className="announcementDrawer" role="dialog" aria-modal="false" aria-label="Latest NeuroCogno announcements">
          <div className="announcementDrawerHeader">
            <p className="eyebrow">Latest updates</p>
            <h2>Announcements</h2>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close announcements">
              <X size={18} />
            </button>
          </div>
          <p className="announcementLead">
            Recent notices, support updates, and quick routes to the relevant NeuroCogno section.
          </p>
          <div className="announcementDrawerList">
            {activeItems.map((item, index) => (
              <button
                type="button"
                key={item.title}
                onClick={() => {
                  setOpen(false);
                  openDestination(item);
                }}
              >
                <span>{item.date}</span>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
                <small>{index === 0 ? 'New' : 'Update'}</small>
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

function NewsUpdates({ items = workshopUpdateItems, title = 'News & Updates', id = 'news-updates' }) {
  const activeItems = items.filter((item) => item.active !== false);
  if (!activeItems.length) return null;

  return (
    <section className="newsUpdates section" id={id}>
      <div className="newsUpdatesHeader">
        <p className="eyebrow">Fresh notes</p>
        <h2>{title}</h2>
      </div>
      <div className="newsUpdateGrid">
        {activeItems.map((item) => (
          <article key={item.title}>
            <span>{item.date}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            {(item.destination || item.hash) && (
              <button type="button" onClick={() => openDestination(item)}>
                Open Update
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function FoundersSection({ compact = false }) {
  return (
    <section className={`foundersSection section ${compact ? 'foundersSectionCompact' : ''}`} id="founders">
      <div className="foundersIntro">
        <p className="eyebrow">People behind NeuroCogno</p>
        <h2>Founders</h2>
        <p>Profile names, designations and biographies are kept in editable data so the final approved details can be entered cleanly.</p>
      </div>
      <div className="founderProfileGrid">
        {founderProfiles.map((profile) => (
          <article key={profile.designation} className="founderProfileCard">
            <div className="person-photo founderProfileImage">
              <img src={profile.image} alt={profile.alt || profile.name} />
            </div>
            <div>
              <span>{profile.designation}</span>
              <h3>{profile.name}</h3>
              <p>{profile.bio}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function FoundersPage({ theme, onToggleTheme }) {
  useSeo('home');
  useSectionTracking('founders');
  const config = usePublicConfig('founders');

  return (
    <SiteLayout config={config} theme={theme} onToggleTheme={onToggleTheme}>
      <FoundersSection />
    </SiteLayout>
  );
}

function CrisisSupportPanel({ contact }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const openCrisisSupport = () => setOpen(true);
    const toggleCrisisSupport = () => setOpen((value) => !value);
    window.addEventListener('neurocogno:open-crisis-support', openCrisisSupport);
    window.addEventListener('neurocogno:toggle-crisis-support', toggleCrisisSupport);
    return () => {
      window.removeEventListener('neurocogno:open-crisis-support', openCrisisSupport);
      window.removeEventListener('neurocogno:toggle-crisis-support', toggleCrisisSupport);
    };
  }, []);

  return (
    <aside className={`floatingCrisis ${open ? 'open' : ''}`} id="crisis-support-panel" aria-label="Suicide and crisis support">
      <button
        type="button"
        className="crisisOrb"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? 'Close crisis support' : 'Open crisis support'}
      >
        <span className="crisisOrbGlow" aria-hidden="true" />
        <HeartPulse size={22} />
        <strong>Crisis Support</strong>
      </button>
      {open && (
        <div className="crisisDrawer" role="dialog" aria-modal="false" aria-label="Suicide and crisis support information">
          <div className="crisisDrawerHeader">
            <p className="eyebrow">Suicide & crisis support</p>
            <h2>Immediate support</h2>
            <button className="crisisCloseButton" type="button" onClick={() => setOpen(false)} aria-label="Close crisis support">
              <X size={18} />
              <span>Close</span>
            </button>
          </div>
          <p className="crisisLead">
            If there is immediate danger, contact emergency services first. These resources are shown so help is easy to reach.
          </p>
          <div className="crisisDrawerList">
            {crisisSupportEntries.map((entry) => (
              <article key={entry.label}>
                <span>{entry.label}</span>
                {entry.phones.map((phone) => <a key={phone.href} href={phone.href}>{phone.display}</a>)}
                <p>{entry.note}</p>
              </article>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

function CrisisSupportSection({ contact }) {
  const iconMap = {
    'Tele-MANAS': HeartPulse,
    'Vandrevala Foundation': HeartPulse,
    AASRA: ShieldCheck,
    iCALL: Phone,
    'Fortis Hospital Helpline': ShieldCheck
  };

  return (
    <section className="crisisSupportHome nbh-help-section" id="crisis-support" aria-labelledby="crisis-support-heading">
      <div className="nbh-container wrap" id="help">
        <div className="crisisSupportHomeHeader head">
          <div className="crisisSupportHomeIntro">
            <p className="eyebrow">Crisis support numbers</p>
            <h2 id="crisis-support-heading">Talk to someone now</h2>
            <p>You do not have to handle this alone. These support services are available for crisis help and emotional distress.</p>
          </div>
          <p className="crisisSupportNotice safe" role="note">
            <strong>In immediate danger?</strong> Call emergency services first. For crisis support, contact one of the helplines below.
          </p>
        </div>
        <ul className="crisisSupportHomeGrid cards">
          {crisisSupportEntries.map((entry) => {
            const Icon = iconMap[entry.label] || Phone;
            return (
              <li className={`c ${entry.featured ? 'featured' : ''}`} key={entry.label}>
                <i className="ico" aria-hidden="true">
                  <Icon size={28} />
                </i>
                <span className="label">{entry.label}</span>
                <div className="crisisNumbers">
                  {entry.phones.map((phone) => (
                    <a className="num" key={phone.href} href={phone.href} aria-label={`Call ${entry.label} on ${phone.display}`}>
                      {phone.display}
                    </a>
                  ))}
                </div>
                <p>{entry.note}</p>
                <div className="crisisCallButtons">
                  {entry.phones.map((phone) => (
                    <a className="crisisCallButton btn" key={`button-${phone.href}`} href={phone.href} aria-label={`Call ${entry.label} on ${phone.display}`}>
                      <Phone size={20} />
                      <span>Call {phone.display}</span>
                    </a>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
        <p className="crisisSupportDisclaimer">Counselling is not a substitute for emergency care.</p>
      </div>
    </section>
  );
}

function FaqAccordion({ items }) {
  const [openQuestion, setOpenQuestion] = useState(items[0]?.[0] || '');

  return (
    <div className="faqList reliableFaq">
      {items.map(([question, answer]) => {
        const isOpen = openQuestion === question;
        return (
          <article key={question} className={isOpen ? 'open' : ''}>
            <button type="button" aria-expanded={isOpen} onClick={() => setOpenQuestion(isOpen ? '' : question)}>
              {question}
              <ChevronDown size={16} />
            </button>
            {isOpen && <p>{answer}</p>}
          </article>
        );
      })}
    </div>
  );
}
function FounderProfilesModal({ onClose }) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const bioRef = useRef(null);
  const total = founderProfiles.length;
  const profile = founderProfiles[index];

  const goPrev = () => setIndex((current) => (current - 1 + total) % total);
  const goNext = () => setIndex((current) => (current + 1) % total);

  useEffect(() => {
    function handleKey(event) {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') goPrev();
      if (event.key === 'ArrowRight') goNext();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [total]);

  useEffect(() => {
    setExpanded(false);
  }, [index]);

  useEffect(() => {
    const el = bioRef.current;
    if (!el) return;
    if (expanded) {
      setCanExpand(true);
      return;
    }
    setCanExpand(el.scrollHeight > el.clientHeight + 2);
  }, [index, expanded, profile.bio]);

  return createPortal(
    <div className="founderModalOverlay" role="dialog" aria-modal="true" aria-label="NeuroCogno founders and partners">
      <article className="founderModal founderModalPaged">
        <button className="closeButton" type="button" onClick={onClose} aria-label="Close founder details">
          ×
        </button>
        <div className="founderModalHeader">
          <p className="eyebrow">Founder & co-partners</p>
          <h2>People behind NeuroCogno</h2>
        </div>
        <div className="founderModalPage" key={profile.image}>
          <div className="person-photo founderProfileImage founderModalImage">
            <img src={profile.image} alt={profile.alt || profile.name} />
          </div>
          <div className="founderModalPageBody">
            <span>{profile.designation}</span>
            <h3>{profile.name}</h3>
            {profile.credentials && <p className="founderModalCredentials">{profile.credentials}</p>}
            <div className={`founderModalBio${expanded ? ' isExpanded' : ''}`} ref={bioRef}>
              {profile.bio.split('\n\n').map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {canExpand && (
              <button
                type="button"
                className="founderModalReadMore"
                onClick={() => setExpanded((value) => !value)}
              >
                {expanded ? 'Read less' : 'Read more'}
              </button>
            )}
          </div>
        </div>
        <div className="founderModalNav">
          <button
            type="button"
            className="founderModalArrow"
            onClick={goPrev}
            aria-label="Previous founder"
            disabled={total < 2}
          >
            <ChevronLeft size={20} />
          </button>
          <div className="founderModalDots" role="tablist" aria-label="Founder pages">
            {founderProfiles.map((item, itemIndex) => (
              <button
                key={item.image}
                type="button"
                className={itemIndex === index ? 'active' : ''}
                aria-label={`Show ${item.name}`}
                aria-current={itemIndex === index}
                onClick={() => setIndex(itemIndex)}
              />
            ))}
          </div>
          <button
            type="button"
            className="founderModalArrow"
            onClick={goNext}
            aria-label="Next founder"
            disabled={total < 2}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </article>
    </div>,
    document.body
  );
}

function FounderStory() {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <section className="founderStory section" aria-label="NeuroCogno founder story">
      <div className="person-photo founderPortrait">
        <img src="/images/team/neurocogno-founder-portrait.png" alt="NeuroCogno main CEO" />
      </div>
      <div className="founderCopy">
        <p className="eyebrow">Founder’s note</p>
        <h2>Support designed around the person, not the problem label.</h2>
        <p>
          We believe every individual deserves to be understood beyond their diagnosis, challenges, or circumstances.
          Through personalised psychological and developmental support, we help individuals and families find an
          approach that respects their unique needs, strengths, and experiences.
        </p>
        <button className="outlineButton founderKnowMore" type="button" onClick={() => setDetailsOpen(true)}>
          Know More
        </button>
      </div>
      {detailsOpen && <FounderProfilesModal onClose={() => setDetailsOpen(false)} />}
    </section>
  );
}

const initialLeadForm = {
  name: '',
  organization: '',
  phone: '',
  email: '',
  age: '',
  ageGroup: '',
  reason: '',
  collaborationType: '',
  message: '',
  consentToContact: false
};

function PublicLeadForm({ mode = 'appointment', config, onLeadReady }) {
  const [form, setForm] = useState(initialLeadForm);
  const [status, setStatus] = useState('');
  const draftTimer = useRef(null);
  const isCollaboration = mode === 'collaboration';

  useEffect(() => {
    clearTimeout(draftTimer.current);
    if (isCollaboration || !form.name.trim() || (!form.phone.trim() && !form.email.trim())) return;

    draftTimer.current = setTimeout(() => {
      api.post('/api/public/lead-drafts', {
        visitorId: visitorId(),
        source: 'appointment_form',
        name: form.name,
        phone: form.phone,
        email: form.email,
        age: form.age,
        ageGroup: form.ageGroup,
        reason: form.reason,
        message: form.message
      }).catch(() => {});
    }, 900);

    return () => clearTimeout(draftTimer.current);
  }, [form, isCollaboration]);

  const update = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (['name', 'phone', 'email'].includes(field)) track('form_focus', { section: mode });
  };

  async function submit(event) {
    event.preventDefault();
    setStatus(isCollaboration ? 'Sending collaboration enquiry...' : 'Saving appointment request...');
    try {
      if (isCollaboration) {
        await api.post('/api/public/collaboration-inquiries', {
          visitorId: visitorId(),
          name: form.name,
          organization: form.organization,
          phone: form.phone,
          email: form.email,
          collaborationType: form.collaborationType,
          message: form.message,
          consentToContact: form.consentToContact
        });
        setStatus('Collaboration enquiry saved. Our team will contact you.');
        setForm(initialLeadForm);
        return;
      }

      const data = await api.post('/api/public/appointments', {
        visitorId: visitorId(),
        source: 'appointment_form',
        name: form.name,
        phone: form.phone,
        email: form.email,
        age: form.age,
        ageGroup: form.ageGroup,
        reason: form.reason,
        message: form.message,
        consentToContact: form.consentToContact
      });
      setStatus('Appointment request received. Our team will contact you to discuss the next steps.');
      onLeadReady?.(data.leadId, data.payment || config?.payment);
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <form className="bookingForm" onSubmit={submit}>
      <div className="fieldPair">
        <input required placeholder="Full Name" value={form.name} onChange={(e) => update('name', e.target.value)} />
        {isCollaboration ? (
          <input placeholder="Organization / Institution" value={form.organization} onChange={(e) => update('organization', e.target.value)} />
        ) : (
          <input required placeholder="Phone Number" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
        )}
      </div>
      <div className="fieldPair">
        {isCollaboration && <input required placeholder="Phone Number" value={form.phone} onChange={(e) => update('phone', e.target.value)} />}
        <input placeholder="Email Address" value={form.email} onChange={(e) => update('email', e.target.value)} />
      </div>
      {isCollaboration ? (
        <input required placeholder="Collaboration Type" value={form.collaborationType} onChange={(e) => update('collaborationType', e.target.value)} />
      ) : (
        <>
          <div className="fieldPair">
            <input type="number" min="0" max="120" inputMode="numeric" placeholder="Age" value={form.age} onChange={(e) => update('age', e.target.value)} />
            <select value={form.ageGroup} onChange={(e) => update('ageGroup', e.target.value)}>
              <option value="">Age Group</option>
              <option>Child</option>
              <option>Teenager</option>
              <option>Adult</option>
              <option>Senior</option>
            </select>
          </div>
          <select value={form.reason} onChange={(e) => update('reason', e.target.value)}>
            <option value="">Reason for Consultation</option>
            <option>Anxiety or stress</option>
            <option>Relationship concern</option>
            <option>Parent guidance</option>
            <option>Academic pressure</option>
            <option>Emotional wellbeing</option>
            <option>Others</option>
          </select>
        </>
      )}
      <textarea placeholder="Your Message" value={form.message} onChange={(e) => update('message', e.target.value)} />
      <label className="consent">
        <input
          required
          type="checkbox"
          checked={form.consentToContact}
          onChange={(e) => update('consentToContact', e.target.checked)}
        />
        I consent to NeuroCogno saving my details and contacting me about this request.
      </label>
      <p className="privacyNote">Details typed here may be saved so the care team can follow up if you leave midway.</p>
      <button className="primaryButton fullWidth" type="submit">
        {isCollaboration ? 'Send Collaboration Enquiry' : 'Request Appointment'}
        <Send size={17} />
      </button>
      {status && <p className="formStatus">{status}</p>}
    </form>
  );
}

function AppointmentForm({ config, onLeadReady }) {
  return <PublicLeadForm mode="appointment" config={config} onLeadReady={onLeadReady} />;
}

function AppointmentModal({ config, onLeadReady, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return createPortal(
    <div className="appointmentModalOverlay" role="dialog" aria-modal="true" aria-label="Book an appointment">
      <article className="appointmentModal">
        <button className="closeButton" type="button" onClick={onClose} aria-label="Close appointment form">
          ×
        </button>
        <div className="appointmentModalIntro">
          <p className="eyebrow">Book appointment</p>
          <h2>Share your details and the NeuroCogno team will follow up.</h2>
          <p>Tell us a little about what you need. Our team will follow up to discuss support and a suitable time.</p>
        </div>
        <AppointmentForm
          config={config}
          onLeadReady={(leadId, payment) => {
            onLeadReady?.(leadId, payment);
          }}
        />
        <div className="appointmentQuickContact">
          <a className="outlineButton" href={`tel:${config.contact.ceoPhone}`}>
            <Phone size={17} />
            Call to Book
          </a>
          <a className="outlineButton" href="/api/public/whatsapp-help" target="_blank" rel="noopener noreferrer">
            <Phone size={17} />
            WhatsApp Team
          </a>
        </div>
      </article>
    </div>,
    document.body
  );
}

const appointmentCheckQuestions = [
  [
    'Which emotional pattern feels most present today?',
    ['Anxiety or tension', 'Low mood or emotional fatigue', 'Relationship stress', 'I am not able to name it yet']
  ],
  [
    'What would you want the first session to help clarify?',
    ['My thoughts and triggers', 'A coping plan', 'Family or relationship dynamics', 'Whether counselling is right for me']
  ],
  [
    'How intense has this been over the last few days?',
    ['Mild but repeating', 'Moderate and affecting routine', 'Heavy and difficult to manage', 'It changes throughout the day']
  ],
  [
    'What pace of support would feel comfortable?',
    ['A gentle first conversation', 'Structured psychological assessment', 'Regular counselling support', 'Guidance before deciding']
  ]
];
function AppointmentSelfCheck({ onClose }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const current = appointmentCheckQuestions[step];
  const completed = step >= appointmentCheckQuestions.length;

  function choose(option) {
    const nextAnswers = [...answers, { question: current[0], answer: option }];
    setAnswers(nextAnswers);
    track('appointment_self_check', {
      section: 'booking',
      metadata: { question: current[0], answer: option, step: step + 1 }
    });
    setStep((value) => value + 1);
  }

  function continueToBooking() {
    track('cta_click', { section: 'self_check_continue_to_booking', metadata: { answers } });
    onClose();
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  return (
    <div className="surveyOverlay selfCheckOverlay" role="dialog" aria-modal="true" aria-label="Appointment readiness self-check">
      <div className="surveyModal selfCheckModal">
        <button className="closeButton" onClick={onClose} aria-label="Close self-check">
          ×
        </button>
        <div className="pulseGlow" />
        {!completed ? (
          <>
            <p className="eyebrow">Before booking</p>
            <h2>{current[0]}</h2>
            <p className="selfCheckText">
              This short reflective check can help you approach the appointment with more clarity.
            </p>
            <div className="surveyOptions">
              {current[1].map((option) => (
                <button key={option} onClick={() => choose(option)}>
                  {option}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="surveyContact selfCheckResult">
            <p className="eyebrow">Your starting point</p>
            <h2>A gentle first consultation may be the right next step.</h2>
            <p>
              You do not need to have the perfect words before booking. The first session can help map your concern,
              emotional patterns, and the kind of support that may suit you.
            </p>
            <button className="primaryButton fullWidth" onClick={continueToBooking}>
              Continue to Appointment Form
              <CalendarDays size={17} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Booking({ config }) {
  const [selfCheckOpen, setSelfCheckOpen] = useState(false);

  return (
    <>
      <section className="bookingSection" id="booking">
        <div className="nbh-container">
          <div className="bookingCard">
            <div className="bookingCopy">
              <p className="eyebrow">Start here</p>
              <h2>Book an Appointment</h2>
              <p>Take the first step with a simple appointment request form. Our team will contact you by phone or WhatsApp to understand your needs and guide you towards the next steps.</p>
              <div className="bookingTrustGrid">
                {['100% Confidential', 'Safe and Supportive Environment', 'Professional Guidance', 'Flexible Scheduling'].map(
                  (item) => (
                    <span key={item}>
                      <CheckCircle size={24} />
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>
            <div className="bookingActionCard">
              <button className="primaryButton" type="button" onClick={goToBooking}>
                <CalendarDays size={22} />
                Book Appointment
              </button>
              <div className="bookingContactRow">
                <a className="outlineButton" href={`tel:${config.contact.ceoPhone}`}>
                  <Phone size={22} />
                  Call the Team
                </a>
                <a className="outlineButton" href="/api/public/whatsapp-help" target="_blank" rel="noopener noreferrer">
                  <Phone size={22} />
                  WhatsApp
                </a>
              </div>
              <div className="bookingSelfCheck">
                <i aria-hidden="true">
                  <Sparkles size={22} />
                </i>
                <div>
                  <strong>Not sure what to share first?</strong>
                  <p>A short, private self-check can help.</p>
                </div>
                <button type="button" onClick={() => setSelfCheckOpen(true)}>
                  Start →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {selfCheckOpen && <AppointmentSelfCheck onClose={() => setSelfCheckOpen(false)} />}
    </>
  );
}

const blogItems = [
  {
    title: 'Play-based expression in child sessions',
    tag: 'Child Therapy',
    image: '/insights/creative/creative-01.jpeg',
    alt: 'Block tower activity from child therapy work'
  },
  {
    title: 'Colour as a gentle emotional language',
    tag: 'Art Reflection',
    image: '/insights/creative/creative-02.jpeg',
    alt: 'Colourful child artwork used for emotional expression'
  },
  {
    title: 'Patterns, focus and calm planning',
    tag: 'Attention Skills',
    image: '/insights/creative/creative-03.jpeg',
    alt: 'Child arranging blocks for sequencing and focus'
  },
  {
    title: 'Identity stories through creative art',
    tag: 'Expression',
    image: '/insights/creative/creative-05.jpeg',
    alt: 'Child artwork portrait for expressive work'
  },
  {
    title: 'Clay work for sensory grounding',
    tag: 'Sensory Work',
    image: '/insights/creative/creative-06.jpeg',
    alt: 'Clay craft made during child-safe creative work'
  },
  {
    title: 'Construction play and flexible thinking',
    tag: 'Problem Solving',
    image: '/insights/creative/creative-07.jpeg',
    alt: 'Colourful construction activity for planning skills'
  }
];

function MovingCardStrip({ title, kicker, items, id }) {
  const loopItems = [...items, ...items];
  const [selectedBlog, setSelectedBlog] = useState(null);
  const isBlogStrip = id === 'insight-media';

  useEffect(() => {
    if (!selectedBlog) return undefined;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedBlog]);

  return (
    <section className={`marqueeSection section ${isBlogStrip ? 'insightPhotoWall' : ''}`} id={id}>
      <div className="marqueeHeader">
        <p className="eyebrow">{kicker}</p>
        <h2>{title}</h2>
      </div>
      <div className="marqueeViewport">
        <div className="marqueeTrack">
          {loopItems.map((item, index) => (
            <article className={`marqueeCard ${isBlogStrip ? 'clickableCard' : ''}`} key={`${item.title}-${index}`}>
              <div className="marqueeImage">
                <img
                  src={item.image}
                  alt={item.alt || item.title || 'NeuroCogno media'}
                  loading={index > 1 ? 'lazy' : 'eager'}
                  decoding="async"
                  onError={(event) => event.currentTarget.classList.add('missingMedia')}
                />
              </div>
              <span>{item.tag}</span>
              <h3>{item.title}</h3>
              {isBlogStrip && (
                <button type="button" onClick={() => setSelectedBlog(item)}>
                  Read
                </button>
              )}
            </article>
          ))}
        </div>
      </div>
      {selectedBlog &&
        createPortal(
          <div className="blogModalOverlay" role="dialog" aria-modal="true" aria-label={selectedBlog.title}>
            <article className="blogModal">
              <button className="closeButton" type="button" onClick={() => setSelectedBlog(null)} aria-label="Close blog">
                ×
              </button>
              <img src={selectedBlog.image} alt={selectedBlog.alt || selectedBlog.title || 'NeuroCogno blog visual'} loading="lazy" decoding="async" />
              <span>{selectedBlog.tag}</span>
              <h2>{selectedBlog.title}</h2>
              <p>{selectedBlog.copy || selectedBlog.description || 'Detailed NeuroCogno blog content can be added here when the full article is ready.'}</p>
            </article>
          </div>,
          document.body
        )}
    </section>
  );
}

const insightResources = [
  { title: 'Blogs', id: 'insight-blogs', copy: 'Expert-backed articles on emotional wellness, child development, stress, relationships and parent guidance.' },
  { title: 'Podcasts', id: 'insight-podcasts', copy: 'Space for NeuroCogno audio conversations, expert interviews and educational series.' },
  { title: 'Expert Articles', id: 'insight-expert-articles', copy: 'Long-form explainers, clinical reflections and practical mental wellness resources.' },
  { title: 'Resources', id: 'insight-resources', copy: 'Downloadable guides, checklists and worksheets for practical wellbeing support.' },
  { title: 'Photo Stories', id: 'insight-media', copy: 'Polaroid-style snapshots from awareness programs, shoots and community initiatives.' }
];

function InsightFloatingRail() {
  function jumpTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const visibleResources = insightResources.filter((item) => {
    if (item.id === 'insight-podcasts') return featureFlags.showPodcasts;
    if (item.id === 'insight-expert-articles') return featureFlags.showExpertArticles;
    return true;
  });

  return (
    <nav className="insightFloatingRail" aria-label="NeuroCogno Insight sections">
      {visibleResources.map((item) => (
        <button type="button" key={item.id} onClick={() => jumpTo(item.id)}>
          <span>{item.title}</span>
        </button>
      ))}
    </nav>
  );
}

const insightSectionFallbacks = {
  'insight-blogs': [
    {
      image: '/insights/creative/creative-02.jpeg',
      tag: 'Emotional Wellness',
      title: 'Gentle notes on feelings, growth and care',
      copy: 'Short NeuroCogno blog stories can introduce families to emotional wellness ideas without making the content feel clinical or heavy.',
      alt: 'Colourful child artwork for emotional wellness blog canvas'
    },
    {
      image: '/team/booking-room.png',
      tag: 'Care Notes',
      title: 'Understanding support before a first session',
      copy: 'Use this space for readable guidance, parent-friendly explainers and reflections from the NeuroCogno team.',
      alt: 'Calm counselling room for NeuroCogno blog canvas'
    }
  ],
  'insight-expert-articles': [
    {
      image: '/insights/creative/creative-03.jpeg',
      tag: 'Clinical Reflection',
      title: 'Attention, regulation and everyday patterns',
      copy: 'Long-form articles can explain therapy concepts, coping skills and psychological ideas in practical language.',
      alt: 'Pattern activity representing attention and regulation'
    },
    {
      image: '/insights/creative/creative-07.jpeg',
      tag: 'Applied Psychology',
      title: 'How children build problem-solving confidence',
      copy: 'A space for deeper explainers, professional reflections and evidence-informed wellbeing resources.',
      alt: 'Construction play activity for applied psychology article'
    }
  ],
  'insight-resources': [
    {
      image: '/insights/creative/creative-06.jpeg',
      tag: 'Downloadable Guide',
      title: 'Worksheets, checklists and simple support tools',
      copy: 'Practical guides, self-check sheets, parent prompts and classroom tools for everyday care.',
      alt: 'Clay activity representing hands-on wellbeing resource'
    },
    {
      image: '/insights/creative/creative-01.jpeg',
      tag: 'Family Resource',
      title: 'Small tools for daily emotional support',
      copy: 'Simple resources families can revisit before or after sessions for steady emotional support.',
      alt: 'Block tower activity representing family resource canvas'
    }
  ]
};

function InsightImageFrame({ image, alt, title, badge }) {
  const src = image || '/logo.png';
  const safeAlt = alt || title || 'NeuroCogno insight visual';

  return (
    <div className="referenceInsightImage">
      {badge && <span className="referenceInsightBadge">{badge}</span>}
      <img className="bg" src={src} alt="" aria-hidden="true" loading="lazy" decoding="async" />
      <img className="fg" src={src} alt={safeAlt} loading="lazy" decoding="async" />
    </div>
  );
}

function ReferenceInsightCard({ item, actionLabel = '', badge = '' }) {
  const href = item.href || item.link || item.url || '';
  const content = (
    <>
      <InsightImageFrame image={item.image} alt={item.alt} title={item.title} badge={badge} />
      <div className="referenceInsightBody">
        {item.tag && <span className="referenceInsightTag">{item.tag}</span>}
        <h4>{item.title}</h4>
        {item.copy && <p>{item.copy}</p>}
        {actionLabel && href && <a className="referenceInsightLink" href={href} target="_blank" rel="noopener noreferrer">{actionLabel}</a>}
      </div>
    </>
  );

  return <article className="referenceInsightCard">{content}</article>;
}

function InsightResourceSections({ content = [] }) {
  const blogCards = carouselFromContent(content, insightSectionFallbacks['insight-blogs'], 'insights.blogs')
    .map((item) => ({ ...item, actionLabel: 'Read article →', badge: 'Article' }));
  const expertCards = featureFlags.showExpertArticles
    ? carouselFromContent(content, insightSectionFallbacks['insight-expert-articles'], 'insights.expert')
      .map((item) => ({ ...item, actionLabel: 'Read article →', badge: 'Expert Article' }))
    : [];
  const resourceCards = carouselFromContent(content, insightSectionFallbacks['insight-resources'], 'insights.resources')
    .map((item) => ({ ...item, actionLabel: 'View resource →', badge: 'Resource' }));
  const cards = [...blogCards, ...expertCards, ...resourceCards];

  return (
    <section id="insight-blogs" className="referenceInsightSection blogsResourcesSection" aria-label="Blogs and resources">
      <div className="referenceInsightWrap wrap">
        {featureFlags.showExpertArticles && <span id="insight-expert-articles" className="referenceInsightAnchor" aria-hidden="true" />}
        <span id="insight-resources" className="referenceInsightAnchor" aria-hidden="true" />
        <div className="referenceInsightHeader">
          <div>
            <p className="eyebrow">Readable care tools</p>
            <h3>{featureFlags.showExpertArticles ? 'Blogs, expert articles and resources' : 'Blogs and resources'}</h3>
          </div>
          <p>
            Expert-backed articles, gentle explainers and practical resources for emotional wellness, child development,
            stress, relationships and parent guidance.
          </p>
        </div>
        <div className="referenceInsightGrid grid">
          {cards.map((item, index) => (
            <ReferenceInsightCard
              key={`blogs-resources-${item.title}-${index}`}
              item={item}
              actionLabel={item.actionLabel}
              badge={item.badge}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
const insightCanvasFallback = [
  {
    image: '/logo.png',
    tag: 'Clinical Reflection',
    title: 'A calm space for upcoming insight visuals',
    copy: 'Use the admin visual canvas preset to publish posters, awareness creatives, event moments, or approved media here.',
    alt: 'NeuroCogno visual canvas placeholder'
  },
  {
    image: '/logo.png',
    tag: 'Awareness Creative',
    title: 'Editable visual canvas slot',
    copy: 'This canvas is independent from the Photo Wall and creative therapy section.',
    alt: 'NeuroCogno visual canvas placeholder'
  },
  {
    image: '/logo.png',
    tag: 'Insight Resource',
    title: 'Add a dedicated canvas image',
    copy: 'Upload an image from Website Media & Text using the Insight visual canvas preset.',
    alt: 'NeuroCogno visual canvas placeholder'
  }
];

const defaultWorkshopCards = [
  [
    'Upcoming',
    'School anxiety awareness drive',
    'For students, parents and educators',
    'https://static.wixstatic.com/media/697d34_be8a059be41f4682a32b4c97486d04b7~mv2.png/v1/fill/w_980%2Ch_653%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/697d34_be8a059be41f4682a32b4c97486d04b7~mv2.png',
    'School mental health workshop with students'
  ],
  [
    'Upcoming',
    'Corporate stress management workshop',
    'Workplace emotional resilience program',
    'https://images.squarespace-cdn.com/content/v1/688a04d92f356070a4d41031/d5e25236-3854-4158-92c3-9ecc94c6555e/d68dc833-8f49-4bff-8c77-19040936f46e.jpg',
    'Corporate wellbeing and stress regulation workshop'
  ],
  [
    'Planning',
    'Parent-child communication session',
    'Guided support for family systems',
    'https://speedy.uenicdn.com/6dbf598a-f1a5-4057-9ae5-8d1713958bd3/c680_a/image/upload/v1694452809/business/00a4a85a-2b00-4ad9-a1f9-a3f3616c3ee6.jpg',
    'Family counselling session in a calm room'
  ],
  [
    'Planning',
    'Mental wellbeing awareness camp',
    'Community outreach and screening support',
    '/team/booking-room.png',
    'Community mental health awareness group session'
  ]
];

const creativeTherapyFallback = [
  {
    image: '/insights/creative/creative-01.jpeg',
    tag: 'Play-Based Expression',
    title: 'Stacking feelings into visible form',
    copy: 'Structured play can help children externalise emotions, practise patience, and explore control, balance and frustration safely.',
    alt: 'Child therapy block tower activity'
  },
  {
    image: '/insights/creative/creative-02.jpeg',
    tag: 'Art Reflection',
    title: 'Colour as emotional language',
    copy: 'Creative drawing gives children a softer route to show perception, mood, imagination and inner experience without forcing direct verbal disclosure.',
    alt: 'Child artwork with colourful face and flower'
  },
  {
    image: '/insights/creative/creative-03.jpeg',
    tag: 'Attention & Sequencing',
    title: 'Patterns, focus and planning',
    copy: 'Hands-on pattern work can support observation, sequencing, motor planning and self-paced problem solving in a calm environment.',
    alt: 'Child arranging blue blocks in a pattern activity'
  },
  {
    image: '/insights/creative/creative-04.jpeg',
    tag: 'Seasonal Creativity',
    title: 'Festive imagination and structure',
    copy: 'Theme-based art can blend creativity with instruction following, colour choice, symbolic thinking and completion confidence.',
    alt: 'Child drawing of a decorated Christmas tree'
  },
  {
    image: '/insights/creative/creative-05.jpeg',
    tag: 'Identity Through Art',
    title: 'Stories children choose to tell',
    copy: 'Portrait and character drawings can become gentle windows into identity, attachment, confidence and the symbols children connect with.',
    alt: 'Child artwork of Krishna portrait'
  },
  {
    image: '/insights/creative/creative-06.jpeg',
    tag: 'Clay & Sensory Work',
    title: 'Tactile calm and expression',
    copy: 'Clay activities can support sensory regulation, hand strength, imagination and emotional grounding through touch and form.',
    alt: 'Yellow clay Ganesha made by child'
  },
  {
    image: '/insights/creative/creative-07.jpeg',
    tag: 'Construction Play',
    title: 'Building ideas step by step',
    copy: 'Construction play can reveal planning style, flexibility, persistence and how a child adapts when a design changes.',
    alt: 'Colourful craft-stick construction activity'
  }
];

function CreativeTherapyCanvas({ items = [] }) {
  const highlights = (items.length ? items : creativeTherapyFallback).slice(0, 8);

  return (
    <section className="referenceInsightSection creativeTherapyCanvas" id="insight" aria-label="Child creativity and therapy activity highlights">
      <div className="referenceInsightWrap wrap">
        <span id="insight-photo-stories" className="referenceInsightAnchor" aria-hidden="true" />
        <div className="referenceInsightHeader">
          <div>
            <p className="eyebrow">Child creativity, play and expressive work</p>
            <h3>Therapy moments without exposing identity.</h3>
          </div>
          <p>
            NeuroCogno can highlight child-safe creative work, play-based activities and art expressions while keeping privacy intact.
            These visual stories help families understand how therapeutic activities can support emotion, attention, confidence and communication.
          </p>
        </div>
        <div className="referenceInsightGrid grid">
          {highlights.map((item, index) => (
            <ReferenceInsightCard key={`creative-therapy-${item.title}-${index}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function InsightHub({ content = [] }) {
  const photoWallItems = carouselFromContent(content, blogItems, 'insights.card');
  const canvasItems = carouselFromContent(content, [], 'insights.canvas');
  const videoItems = sortContentItems(
    content.filter((item) => item.isActive !== false && item.type === 'video')
  ).map((item) => ({
    title: item.title || item.label || 'NeuroCogno video',
    tag: item.subtitle || item.placement || 'Video',
    copy: item.description || item.body || 'Approved NeuroCogno video resource.',
    embed: youtubeEmbedUrl(item.url || item.value)
  })).filter((item) => item.embed);
  const videoUrl = videoItems[0]?.embed || youtubeEmbedUrl(videoFromContent(content));

  return (
    <section className="insightHub section" id="insights">
      <InsightFloatingRail />
      <div className="insightIntro">
        <p className="eyebrow">Knowledge, media, updates</p>
        <h2>NeuroCogno Insight Hub</h2>
        <p>
          A dedicated space for blogs, podcasts, expert articles, educational resources, news updates, photos and video-led learning.
        </p>
      </div>
      <MovingCardStrip title="Insight Photo Wall" kicker="Blogs, stories, resources" items={photoWallItems} id="insight-media" />
      <CreativeTherapyCanvas items={carouselFromContent(content, creativeTherapyFallback, 'insights.creative')} />
      {canvasItems.length > 0 && (
        <div className="insightCanvasBoard" aria-label="Insight media canvases">
          {canvasItems.map((item, index) => (
            <article className={`insightCanvas canvasTone${index + 1}`} key={`${item.title}-${index}`}>
              <div className="insightCanvasImage">
                <img
                  src={item.image}
                  alt={item.alt || item.title || 'NeuroCogno visual story'}
                  loading="lazy"
                  decoding="async"
                  onError={(event) => event.currentTarget.classList.add('missingMedia')}
                />
              </div>
              <div>
                <span>{item.tag}</span>
                <h3>{item.title}</h3>
                {item.copy && <p>{item.copy}</p>}
              </div>
            </article>
          ))}
        </div>
      )}
      <InsightResourceSections content={content} />
      {featureFlags.showPodcasts && (
        <div className="videoLearningPanel" id="insight-podcasts">
          <div>
            <p className="eyebrow">Video learning space</p>
            <h3>YouTube education video embed</h3>
            <p>Paste an approved YouTube watch, shorts, embed, playlist, or iframe link in CMS and it can play directly here.</p>
          </div>
          <div className={`videoFrame ${videoUrl ? 'hasVideo' : ''}`} aria-label="YouTube video space">
            {videoUrl ? (
              <iframe src={videoUrl} title="NeuroCogno education video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
            ) : (
              <>
                <Monitor size={42} />
                <strong>Video Embed Space</strong>
                <span>Ready for YouTube, podcast clips, or educational media.</span>
              </>
            )}
          </div>
        </div>
      )}
      {featureFlags.showPodcasts && videoItems.length > 1 && (
        <div className="insightVideoBoard" aria-label="Additional NeuroCogno videos">
          {videoItems.slice(1, 4).map((item) => (
            <article key={item.embed}>
              <iframe src={item.embed} title={item.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
              <span>{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
function WorkshopsEvents({ content = [] }) {
  const cmsCards = carouselFromContent(content, [], 'workshops.event');
  const cards = cmsCards.length ? cmsCards.map((item) => [item.tag, item.title, item.copy, item.image, item.alt]) : defaultWorkshopCards;

  return (
    <section className="workshopSection section" id="workshops">
      <div className="workshopHeader">
        <p className="eyebrow">Upcoming workshops and event calendar</p>
        <h2>Workshops & Events</h2>
        <p>Designed for schools, workplaces, parents, educators and communities, with clear space for upcoming programs and past highlights.</p>
      </div>
      <div className="workshopPolaroids">
        {cards.map(([status, title, copy, image, alt], index) => (
          <article key={title} className={`workshopCard tilt${index + 1}`}>
            <div className={`workshopPhotoSlot ${image ? 'hasCmsImage' : ''}`}>
              {image ? <img src={image} alt={alt || title} /> : <CalendarDays size={34} />}
            </div>
            <span>{status}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
      <NewsUpdates />
    </section>
  );
}

function TestimonialsFaq({ contact }) {
  const faqs = [
    ['How long is a counselling session?', 'Most sessions are planned for 45 to 60 minutes.'],
    ['Is counselling confidential?', 'Yes. At NeuroCogno, we respect your privacy and handle personal information with care. Information shared during counselling is kept confidential, and consent is obtained before sharing information, except where disclosure is required or permitted by applicable law or professional obligations.'],
    ['Are online sessions available?', 'Yes. The team can support online and in-person sessions.'],
    ['How do I book a session?', 'Use the appointment form or connect with the NeuroCogno team directly.']
  ];

  return (
    <section className="feedbackFaq section" id="faqs">
      <div>
        <SectionTitle title="What Our Clients Say" />
        <div className="testimonials">
          {['Very supportive and understanding.', 'Our child has shown so much improvement.', 'Professional, kind and truly caring.'].map(
            (quote, index) => (
              <article key={quote}>
                <div className="stars">★★★★★</div>
                <p>{quote}</p>
                <strong>{index === 1 ? '- Parent' : '- Client'}</strong>
              </article>
            )
          )}
        </div>
      </div>
      <div>
        <SectionTitle title="Frequently Asked Questions" />
        <FaqAccordion items={faqs} />
      </div>
      <a
        className="floatingCall whatsappHelp"
        href="/api/public/whatsapp-help"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('cta_click', { section: 'whatsapp_help' })}
        aria-label="Need help? Connect with team on WhatsApp"
      >
        <svg className="whatsappGlyph" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16.02 3.2c-7.02 0-12.74 5.67-12.74 12.64 0 2.23.6 4.4 1.73 6.3L3.2 28.8l6.86-1.78a12.85 12.85 0 0 0 5.96 1.47c7.02 0 12.74-5.67 12.74-12.65S23.04 3.2 16.02 3.2Zm0 22.99c-1.9 0-3.76-.52-5.38-1.5l-.39-.23-4.06 1.05 1.08-3.93-.26-.4a10.2 10.2 0 0 1-1.56-5.34c0-5.7 4.75-10.34 10.57-10.34s10.57 4.64 10.57 10.34-4.75 10.35-10.57 10.35Z" />
          <path d="M21.86 18.5c-.32-.16-1.9-.93-2.2-1.04-.3-.1-.52-.16-.73.16-.22.32-.84 1.04-1.03 1.25-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.6-1.6-.96-.85-1.6-1.9-1.8-2.23-.18-.32-.02-.5.14-.65.15-.14.32-.38.48-.56.16-.19.22-.32.32-.54.11-.21.06-.4-.03-.56-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.85.4-.3.32-1.12 1.08-1.12 2.64 0 1.55 1.15 3.06 1.31 3.27.16.21 2.26 3.42 5.48 4.8.77.33 1.37.53 1.84.68.77.24 1.47.2 2.02.12.62-.09 1.9-.77 2.17-1.52.27-.74.27-1.38.19-1.52-.08-.13-.3-.21-.62-.37Z" />
        </svg>
        <span>Need help?<br />Connect with team</span>
      </a>
    </section>
  );
}

function Footer({ contact }) {
  return (
    <footer className="footer section" id="contact">
      <div className="footerBrand">
        <Logo />
        <p>Every step towards understanding yourself is a step towards better well-being.</p>
      </div>
      <div>
        <h3>Contact</h3>
        <a href={`tel:${contact.ceoPhone}`}>
          {contact.ceoPhone}
        </a>
        {(contact.emails?.length ? contact.emails : [contact.email]).map((email) => (
          <a href={`mailto:${email}`} key={email}>
            {email}
          </a>
        ))}
        <p>{contact.address}</p>
      </div>
      <div>
        <h3>Quick links</h3>
        <button onClick={goToBooking}>Book appointment</button>
        <a href={`https://wa.me/${contact.ceoPhone.replace(/\D/g, '')}?text=${encodeURIComponent('Hello NeuroCogno team, I need help.')}`} target="_blank" rel="noopener noreferrer">
          WhatsApp the team
        </a>
        <button onClick={() => navigateTo('/about-us', { hash: 'faqs' })}>FAQs</button>
        <button onClick={() => navigateTo('/services')}>Services</button>
      </div>
      <div className="footerEmergency">
        <strong>Need help right now?</strong>
        <a href="tel:14416">Tele-MANAS: 14416</a>
        <p>Free, confidential, 24/7.</p>
      </div>
      <p className="footerCopyright">© 2026 NeuroCogno</p>
      <p className="footerDisclaimer">Counselling is not a substitute for emergency care.</p>
    </footer>
  );
}

const surveyQuestions = [
  {
    question: 'What brings you to NeuroCogno today?',
    options: [
      '😟 Feeling stressed or overwhelmed',
      '😰 Experiencing anxiety or frequent worry',
      '😔 Feeling low, sad, or emotionally drained',
      '💔 Relationship or family concerns',
      '🌱 Looking for personal growth or emotional support',
      '🤔 I am not sure, but I would like to speak with a therapist'
    ]
  },
  {
    question: 'What would you like support with?',
    options: [
      'Managing stress or anxiety',
      'Improving emotional wellbeing',
      'Child or adolescent behavioural concerns',
      'Relationship or family concerns',
      'Academic or career-related challenges',
      'Personal growth and self-development',
      'I am not sure yet'
    ]
  },
  {
    question: 'Who is seeking support?',
    options: ['Myself', 'My child', 'My teenager', 'My partner or spouse', 'A family member', 'I am enquiring for someone else']
  },
  {
    question: 'How long have you been experiencing this?',
    options: ['A few days', 'A few weeks', 'A few months', 'More than 6 months', 'I am not sure']
  },
  {
    question: 'How would you like us to help?',
    options: ['Individual counselling', 'Homecare therapy', 'Child therapy', 'Parent guidance', 'Special education support', 'I am not sure, please guide me']
  },
  {
    question: 'How soon would you like to begin?',
    options: ['As soon as possible', 'Within the next 2-3 days', 'Within this week', 'I am exploring my options']
  },
  {
    question: 'Preferred time for a callback',
    options: ['Morning (9 AM - 12 PM)', 'Afternoon (12 PM - 4 PM)', 'Evening (4 PM - 8 PM)', 'Anytime']
  },
  {
    question: 'Preferred mode of therapy',
    options: ['Online', 'In-person', 'Homecare (if available)', 'I am not sure']
  },
  {
    question: 'Have you received therapy before?',
    options: ['Yes', 'No', 'Prefer not to say']
  },
  {
    question: 'Is there anything you would like us to know before we contact you?',
    type: 'text',
    placeholder: 'You can share a short note here. This is optional.'
  }
];function SurveyPopup({ config, onLeadReady, openSignal = 0 }) {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [contact, setContact] = useState({ name: '', phone: '', email: '', consentToContact: false });
  const [status, setStatus] = useState('');

  useEffect(() => {
    const hiddenUntil = Number(localStorage.getItem('neurocogno_survey_hidden_until') || 0);
    if (Date.now() < hiddenUntil) return;

    const timer = setTimeout(() => setVisible(true), 22000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const close = () => {
    const hideForOneDay = Date.now() + 24 * 60 * 60 * 1000;
    localStorage.setItem('neurocogno_survey_hidden_until', String(hideForOneDay));
    setVisible(false);
  };

  async function submit(event) {
    event.preventDefault();
    setStatus('Saving callback request...');
    try {
      const data = await api.post('/api/public/survey-callbacks', {
        visitorId: visitorId(),
        name: contact.name,
        phone: contact.phone,
        email: contact.email,
        consentToContact: contact.consentToContact,
        answers
      });
      setStatus('Callback request received. Our team can now follow up.');
      const hideForThirtyDays = Date.now() + 30 * 24 * 60 * 60 * 1000;
      localStorage.setItem('neurocogno_survey_hidden_until', String(hideForThirtyDays));
      onLeadReady(data.leadId, data.payment || config.payment);
    } catch (error) {
      setStatus(error.message);
    }
  }

  const current = surveyQuestions[step];
  const isDevSurvey = import.meta.env.DEV;
  const goPreviousStep = () => setStep((value) => Math.max(0, value - 1));
  const goNextStep = () => setStep((value) => Math.min(surveyQuestions.length, value + 1));

  return (
    <div className="surveyOverlay" role="dialog" aria-modal="true" aria-label="Mental health callback survey">
      <div className="surveyModal">
        <button className="closeButton" onClick={close} aria-label="Close survey">
          ×
        </button>
        <div className="pulseGlow" />
        {step < surveyQuestions.length ? (
          <>
            <p className="eyebrow">A gentle check-in</p>
            <h2>{current.question}</h2>
            {current.type === 'text' ? (
              <form
                className="surveyContact surveyNoteStep"
                onSubmit={(event) => {
                  event.preventDefault();
                  const note = event.currentTarget.elements.surveyNote.value.trim();
                  setAnswers((items) => [...items, { question: current.question, answer: note || 'No note shared' }]);
                  setStep((value) => value + 1);
                }}
              >
                <textarea name="surveyNote" placeholder={current.placeholder} rows="4" />
                <div className="surveyStepActions">
                  <button
                    className="outlineButton"
                    type="button"
                    onClick={() => {
                      setAnswers((items) => [...items, { question: current.question, answer: 'No note shared' }]);
                      setStep((value) => value + 1);
                    }}
                  >
                    Skip
                  </button>
                  <button className="primaryButton" type="submit">Continue</button>
                </div>
              </form>
            ) : (
              <div className="surveyOptions">
                {current.options.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setAnswers((items) => [...items, { question: current.question, answer: option }]);
                      setStep((value) => value + 1);
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <form onSubmit={submit} className="surveyContact">
            <p className="eyebrow">Request for a callback</p>
            <h2>Where should we call you?</h2>
            <input
              required
              placeholder="Full Name"
              value={contact.name}
              onChange={(e) => setContact({ ...contact, name: e.target.value })}
            />
            <input
              required
              placeholder="Phone Number"
              value={contact.phone}
              onChange={(e) => setContact({ ...contact, phone: e.target.value })}
            />
            <input
              placeholder="Email Address (optional)"
              value={contact.email}
              onChange={(e) => setContact({ ...contact, email: e.target.value })}
            />
            <label className="consent">
              <input
                required
                type="checkbox"
                checked={contact.consentToContact}
                onChange={(e) => setContact({ ...contact, consentToContact: e.target.checked })}
              />
              I consent to being contacted by NeuroCogno.
            </label>
            <button className="primaryButton fullWidth" type="submit">
              Request Callback
            </button>
            <a className="outlineButton fullWidth" href={`tel:${config.contact.ceoPhone}`}>
              <Phone size={17} />
              Connect with Team Directly
            </a>
            {status && <p className="formStatus">{status}</p>}
          </form>
        )}
      </div>
    </div>
  );
}

function PaymentPanel({ pendingLead, config }) {
  return null;
}

function PublicSite({ theme, onToggleTheme }) {
  useSeo('home');
  const [config, setConfig] = useState({
    payment: { configured: false, amountInr: 499 },
    contact: {
      ceoPhone: '+918851550848',
      email: 'hello@neurocogno.com',
      emails: ['info@neurocogno.com', 'support@neurocogno.com'],
      address: 'Noida, India'
    }
  });
  const [pendingLead, setPendingLead] = useState('');

  useEffect(() => {
    api.get('/api/public/config').then(setConfig).catch(() => {});
    track('page_view');
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) track('section_view', { section: entry.target.id });
        });
      },
      { threshold: 0.45 }
    );
    document.querySelectorAll('.section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header contact={config.contact} theme={theme} onToggleTheme={onToggleTheme} />
      <main>
        <Hero contact={config.contact} content={homepageContent} />
        <About />
        <WhoWeHelp />
        <Booking config={config} onLeadReady={setPendingLead} />
        <PaymentPanel pendingLead={pendingLead} config={config} />
        <TestimonialsFaq contact={config.contact} />
        <InsightHub content={insightContent} />
        <WorkshopsEvents content={workshopContent} />
        </main>
      <Footer contact={config.contact} />
      <SurveyPopup config={config} onLeadReady={setPendingLead} />
    </>
  );
}

const collaborationItems = [
  {
    title: 'School Wellness Awareness Program',
    tag: 'Education Partner',
    image: '/collabs/collab-1.jpg'
  },
  {
    title: 'Corporate Emotional Wellness Workshop',
    tag: 'Workplace Care',
    image: '/collabs/collab-2.jpg'
  },
  {
    title: 'Community Mental Health Camp',
    tag: 'Community Outreach',
    image: '/collabs/collab-3.jpg'
  },
  {
    title: 'Parent Guidance Collaboration',
    tag: 'Family Support',
    image: '/collabs/collab-4.jpg'
  }
];

const upcomingEvents = [
  ['July 2026', 'School anxiety awareness drive'],
  ['August 2026', 'Corporate stress management workshop'],
  ['September 2026', 'Parent-child communication session']
];

function CollaborationPage({ theme, onToggleTheme }) {
  useSeo('collaborations');
  const content = useSiteContent('collaborations');
  const [config, setConfig] = useState({
    contact: {
      ceoPhone: '+918851550848',
      email: 'hello@neurocogno.com',
      emails: ['info@neurocogno.com', 'support@neurocogno.com'],
      address: 'Noida, India'
    }
  });
  useEffect(() => {
    api.get('/api/public/config').then(setConfig).catch(() => {});
    track('page_view', { section: 'collaborations' });
  }, []);

  return (
    <>
      <Header contact={config.contact} theme={theme} onToggleTheme={onToggleTheme} />
      <main>
        <section className="collabHero">
          <p className="eyebrow">Partnerships, workshops, awareness drives</p>
          <h1>Collaborate with NeuroCogno</h1>
          <p>
            Schools, workplaces, communities and care groups can partner with NeuroCogno for mental wellness programs,
            counselling awareness, events and guided support sessions.
          </p>
          <div className="collabHeroActions" aria-label="Collaboration page shortcuts">
            <button className="primaryButton" onClick={() => document.getElementById('collab-enquiry')?.scrollIntoView({ behavior: 'smooth' })}>
              <Send size={18} />
              Send Collaboration Enquiry
            </button>
            <button className="outlineButton" onClick={() => document.getElementById('collab-gallery')?.scrollIntoView({ behavior: 'smooth' })}>
              <Users size={18} />
              View Collaboration Wall
            </button>
            <button className="outlineButton" onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}>
              <CalendarDays size={18} />
              Upcoming Events
            </button>
          </div>
        </section>
        <MovingCardStrip
          title="Recent Collaborations"
          kicker="Live collaboration wall"
          items={carouselFromContent(content, collaborationItems, 'collaborations.card')}
          id="collab-gallery"
        />
        <section className="collabDetails section">
          <div>
            <h2>What We Can Build Together</h2>
            <p>Awareness talks, school programs, workplace wellness sessions, community camps and specialised support circles.</p>
          </div>
          <div className="detailGrid">
            {['School Programs', 'Corporate Workshops', 'Community Camps', 'Parent Guidance', 'Event Partnerships', 'Referral Networks'].map((item) => (
              <article key={item}>{item}</article>
            ))}
          </div>
        </section>
        <section className="eventsSection section" id="events">
          <SectionTitle title="Upcoming Events" />
          <div className="eventGrid">
            {upcomingEvents.map(([date, title]) => (
              <article key={title}>
                <span>{date}</span>
                <h3>{title}</h3>
              </article>
            ))}
          </div>
        </section>
        <section className="collabEnquiry section" id="collab-enquiry">
          <div>
            <h2>Collaboration Enquiry</h2>
            <p>Share the basic details and the team can follow up with the right proposal.</p>
            <a href={`mailto:${config.contact.emails?.[0] || config.contact.email}`}>
              <Mail size={18} />
              {config.contact.emails?.[0] || config.contact.email}
            </a>
          </div>
          <PublicLeadForm mode="collaboration" config={config} />
        </section>
      </main>
      <Footer contact={config.contact} />
    </>
  );
}

function AdminLogin({ onLogin }) {
  const [form, setForm] = useState({ identifier: '', password: '' });
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    setError('');
    try {
      const data = await api.post('/api/auth/login', form);
      if (!window.location.pathname.startsWith('/admin')) {
        window.history.replaceState({}, '', '/admin');
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
      onLogin(data.user);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="adminLogin">
      <form onSubmit={submit}>
        <Logo />
        <h1>Admin Login</h1>
        <input
          required
          type="text"
          placeholder="Admin ID or Email"
          value={form.identifier}
          onChange={(e) => setForm({ ...form, identifier: e.target.value })}
        />
        <input
          required
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button className="primaryButton fullWidth" type="submit">
          <Lock size={17} />
          Login
        </button>
        {error && <p className="formStatus error">{error}</p>}
      </form>
    </main>
  );
}

const adminTabs = [
  ['careers', 'Careers & Applications', ClipboardList],
  ['survey-callbacks', 'Survey Popup Leads', HeartPulse],
  ['submitted-appointments', 'Appointment Form Leads', CalendarDays],
  ['collaboration-inquiries', 'Collaboration Requests', Users],
  ['incomplete-leads', 'Saved Draft Leads', Users],
  ['confirmed-leads', 'Confirmed Clients', CheckCircle],
  ['archived-leads', 'Archived Records', ClipboardList],
  ['site-content', 'Website Media & Text', Monitor],
  ['operations', 'Website Health & Traffic', Wifi],
  ['issues', 'Server Issues', Wrench],
  ['backup', 'Backup & Recovery', Download]
];
const leadAdminTabs = ['survey-callbacks', 'submitted-appointments', 'collaboration-inquiries', 'incomplete-leads', 'confirmed-leads', 'archived-leads'];

const emptyJob = { title: '', type: 'Internship', location: '', stipend: '', description: '', requirements: '', isPublished: true };

function CareerAdminPanel({ showToast }) {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [applicationPage, setApplicationPage] = useState(1);
  const [applicationHasMore, setApplicationHasMore] = useState(false);
  const applicationPageRef = useRef(1);
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function refreshJobs() {
    try {
      const jobData = await api.get('/api/admin/careers/jobs');
      setJobs(jobData.items);
      setError('');
    } catch (err) { setError(err.message); }
  }

  async function refreshApplications(pageToLoad) {
    try {
      const applicationData = await api.get(`/api/admin/careers/applications?page=${pageToLoad}`);
      setApplications(applicationData.items);
      setApplicationHasMore(Boolean(applicationData.hasMore));
      setError('');
    } catch (err) { setError(err.message); }
  }

  useEffect(() => {
    refreshJobs();
    const socket = io('/', { withCredentials: true });
    socket.on('career:jobs', refreshJobs);
    socket.on('career:application', () => refreshApplications(applicationPageRef.current));
    return () => socket.disconnect();
  }, []);

  useEffect(() => {
    applicationPageRef.current = applicationPage;
    refreshApplications(applicationPage);
  }, [applicationPage]);

  async function saveJob(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const { _id } = editing;
      const payload = Object.fromEntries(Object.keys(emptyJob).map((key) => [key, editing[key]]));
      const result = _id
        ? await api.patch(`/api/admin/careers/jobs/${_id}`, payload)
        : await api.post('/api/admin/careers/jobs', payload);
      setJobs((current) => _id
        ? current.map((job) => job._id === _id ? result.item : job)
        : [result.item, ...current]);
      setEditing(null);
      showToast('Opportunity saved');
    } catch (err) { showToast(err.message, 'error'); }
    finally { setBusy(false); }
  }

  async function archiveJob(job) {
    if (!window.confirm(`Remove ${job.title} from the public Careers page?`)) return;
    try {
      await api.delete(`/api/admin/careers/jobs/${job._id}`);
      setJobs((current) => current.filter((entry) => entry._id !== job._id));
      showToast('Opportunity removed');
    } catch (err) { showToast(err.message, 'error'); }
  }

  async function updateStatus(item, status) {
    try {
      const result = await api.patch(`/api/admin/careers/applications/${item._id}`, { status });
      setApplications((current) => current.map((entry) => entry._id === item._id ? result.item : entry));
    } catch (err) { showToast(err.message, 'error'); }
  }

  return (
    <div className="careerAdminPanel">
      <div className="careerAdminTop"><p>Manage published jobs, stipends, and the CVs sent by applicants.</p><button className="primaryButton" onClick={() => setEditing({ ...emptyJob })}>Add job posting</button></div>
      {error && <p role="alert" className="careerStatus">{error}</p>}
      {editing && <form className="careerApplication" onSubmit={saveJob}>
        <div className="careerApplicationTitle"><h2>{editing._id ? 'Edit posting' : 'New posting'}</h2><button type="button" className="outlineButton" onClick={() => setEditing(null)}>Cancel</button></div>
        <div className="careerFormGrid">
          <label>Job title<input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} required minLength="3" maxLength="140" /></label>
          <label>Type<input value={editing.type} onChange={(e) => setEditing({ ...editing, type: e.target.value })} required maxLength="60" placeholder="Internship, full time…" /></label>
          <label>Location<input value={editing.location} onChange={(e) => setEditing({ ...editing, location: e.target.value })} maxLength="140" /></label>
          <label>Stipend / compensation<input value={editing.stipend} onChange={(e) => setEditing({ ...editing, stipend: e.target.value })} maxLength="140" placeholder="e.g. ₹8,000/month" /></label>
          <label className="careerWide">Details<textarea value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} required minLength="10" maxLength="4000" rows="4" /></label>
          <label className="careerWide">Requirements<textarea value={editing.requirements} onChange={(e) => setEditing({ ...editing, requirements: e.target.value })} maxLength="4000" rows="3" /></label>
          <label className="careerCheck"><input type="checkbox" checked={editing.isPublished} onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })} /> Publish on Careers page</label>
        </div>
        <button className="primaryButton" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save posting'}</button>
      </form>}
      <h2>Job postings</h2>
      <div className="careerAdminJobs">{jobs.map((job) => <article className="careerAdminJob" key={job._id}>
        <div><strong>{job.title}</strong><span>{job.type} · {job.location || 'Location not set'} · {job.isPublished ? 'Published' : 'Hidden'}</span>{job.stipend && <span>Stipend: {job.stipend}</span>}</div>
        <div className="careerAdminActions"><button className="outlineButton" onClick={() => setEditing({ ...job })}>Edit</button><button className="outlineButton" onClick={() => archiveJob(job)}>Remove</button></div>
      </article>)}</div>
      <h2>Applications</h2>
      {applications.length === 0 ? <p>No applications yet.</p> : <div className="careerAdminApplications">{applications.map((item) => <article className="careerAdminApplication" key={item._id}>
        <div><strong>{item.name}</strong><span>{item.jobTitle} · {new Date(item.createdAt).toLocaleDateString()}</span><a href={`mailto:${item.email}`}>{item.email}</a><a href={`tel:${item.phone}`}>{item.phone}</a><span>{item.qualification}</span><p>{item.introduction}</p></div>
        <div className="careerAdminActions"><button className="outlineButton" onClick={() => downloadAdminFile(`/api/admin/careers/applications/${item._id}/cv`, item.cvFilename).catch((err) => showToast(err.message, 'error'))}>Download CV</button><label>Status<select value={item.status} onChange={(e) => updateStatus(item, e.target.value)}><option value="new">New</option><option value="reviewing">Reviewing</option><option value="shortlisted">Shortlisted</option><option value="closed">Closed</option></select></label></div>
      </article>)}</div>}
      <nav className="adminPagination leadPageControls" aria-label="Application pages">
        <button type="button" disabled={applicationPage === 1} onClick={() => setApplicationPage((current) => current - 1)}>Previous</button>
        <span>Page {applicationPage}</span>
        <button type="button" disabled={!applicationHasMore} onClick={() => setApplicationPage((current) => current + 1)}>Next</button>
      </nav>
    </div>
  );
}

async function downloadAdminFile(path, fallbackName) {
  const res = await fetch(path, { credentials: 'include' });
  if (!res.ok) {
    const message = await res.json().then((d) => d.message).catch(() => 'Download failed');
    throw new Error(message || 'Download failed');
  }
  const blob = await res.blob();
  const disposition = res.headers.get('Content-Disposition') || '';
  const match = disposition.match(/filename="?([^"]+)"?/);
  const filename = match ? match[1] : fallbackName;
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
}

function BackupPanel({ showToast }) {
  const [busy, setBusy] = useState(null);

  async function handleDownload(kind) {
    setBusy(kind);
    try {
      if (kind === 'json') {
        await downloadAdminFile('/api/admin/backup/json', 'neurocogno-backup.json');
        showToast('JSON backup downloaded');
      } else {
        await downloadAdminFile('/api/admin/backup/excel', 'neurocogno-backup.xlsx');
        showToast('Excel backup downloaded');
      }
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="backupPanel">
      <div className="backupIntro">
        <h2>Keep a copy of your real data</h2>
        <p>
          These downloads capture everything in your database right now &mdash; leads, confirmed clients,
          payments, website content, user accounts (without passwords), and activity logs &mdash; in two
          formats built for two different jobs.
        </p>
      </div>

      <div className="backupOptions">
        <div className="backupOptionCard">
          <ShieldCheck size={26} />
          <h3>JSON backup</h3>
          <p>
            An exact, complete copy of every record. This is the one to keep for real disaster recovery
            &mdash; if the database was ever lost or corrupted, this file has everything needed to restore it.
            Not meant to be opened and read by a person.
          </p>
          <button className="primaryButton" disabled={busy === 'json'} onClick={() => handleDownload('json')}>
            <Download size={16} /> {busy === 'json' ? 'Preparing...' : 'Download JSON backup'}
          </button>
        </div>

        <div className="backupOptionCard">
          <ClipboardList size={26} />
          <h3>Excel backup</h3>
          <p>
            The same data, laid out as a spreadsheet with one tab per section (leads, payments, website
            content, and so on) plus a summary tab. Built for a person to actually open, skim, filter, and
            search &mdash; useful for reviewing records or sharing a snapshot with someone who isn&apos;t
            technical.
          </p>
          <button className="primaryButton" disabled={busy === 'excel'} onClick={() => handleDownload('excel')}>
            <Download size={16} /> {busy === 'excel' ? 'Preparing...' : 'Download Excel backup'}
          </button>
        </div>
      </div>

      <div className="backupAutoNote">
        <Wifi size={18} />
        <p>
          A full backup is also taken automatically every Sunday and stored securely in cloud storage,
          separate from this website&apos;s own database &mdash; so a recent copy always exists even if
          nobody downloads one manually. The last 8 weekly backups are kept.
        </p>
      </div>
    </div>
  );
}

function AdminDashboard({ theme, onToggleTheme }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState('survey-callbacks');
  const [metrics, setMetrics] = useState(null);
  const [data, setData] = useState({});
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const loadSequence = useRef(0);
  const [editingLead, setEditingLead] = useState(null);
  const [actionLead, setActionLead] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [contentEditor, setContentEditor] = useState(null);

  function showToast(message, type = 'success') {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setToasts((items) => [...items, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((items) => items.filter((item) => item.id !== id));
    }, 3600);
  }

  const loadAll = async ({ includeMetrics = true } = {}) => {
    const sequence = ++loadSequence.current;
    setIsFetching(true);
    const query = new URLSearchParams();
    if (leadAdminTabs.includes(active)) {
      query.set('page', String(page));
      if (search.trim()) query.set('q', search.trim());
    }
    const paths = includeMetrics && user?.role !== 'client' ? { metrics: '/api/admin/metrics' } : {};
    if (leadAdminTabs.includes(active)) paths[active] = `/api/admin/${active}?${query}`;
    if (active === 'site-content') paths['site-content'] = '/api/admin/site-content';
    if (active === 'operations') {
      paths.traffic = '/api/admin/traffic';
    }
    if (active === 'issues') paths.issues = '/api/admin/issues';
    const entries = await Promise.all(Object.entries(paths).map(async ([key, path]) => {
      try { return [key, await api.get(path), null]; }
      catch (error) { return [key, null, error]; }
    }));
    if (sequence !== loadSequence.current) return;
    const next = {};
    for (const [key, result, error] of entries) {
      if (error) {
        showToast(`Could not refresh ${key}: ${error.message}`, 'error');
      } else if (key === 'metrics') {
        setMetrics(result);
      } else {
        next[key] = result.items;
        if (leadAdminTabs.includes(key)) setHasMore(Boolean(result.hasMore));
      }
    }
    setData((current) => ({ ...current, ...next }));
    setIsFetching(false);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search), 350);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    api.get('/api/auth/me')
      .then((data) => {
        setUser(data.user);
        if (data.user.role === 'client') setActive('site-content');
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!user) return;
    let refreshTimer;
    loadAll().catch(() => {});
    const socket = io('/', { withCredentials: true });
    const scheduleRefresh = (includeMetrics = true) => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => loadAll({ includeMetrics }).catch(() => {}), 650);
    };
    for (const event of ['lead:created', 'lead:updated', 'lead:deleted', 'lead:draft', 'lead:submitted', 'lead:survey', 'lead:collaboration', 'leads:bulk_updated']) {
      socket.on(event, () => scheduleRefresh(true));
    }
    socket.on('site-content:updated', () => { if (active === 'site-content') scheduleRefresh(false); });
    socket.on('traffic:update', () => { if (active === 'operations') scheduleRefresh(true); });
    socket.on('system:issue', () => scheduleRefresh(true));
    return () => {
      window.clearTimeout(refreshTimer);
      socket.disconnect();
    };
  }, [user, active, debouncedSearch, page]);

  async function saveLead(id, updates) {
    try {
      await api.patch(`/api/admin/leads/${id}`, updates);
      setEditingLead(null);
      showToast('Lead saved successfully');
      await loadAll();
    } catch (error) {
      showToast(error.message, 'error');
      throw error;
    }
  }

  function confirmLead(item) {
    setActionLead({ mode: 'confirm', item });
  }

  function archiveLead(item) {
    setActionLead({ mode: 'archive', item });
  }

  async function submitLeadAction(payload) {
    if (!actionLead) return;
    try {
      await api.post(`/api/admin/leads/${actionLead.item._id}/${actionLead.mode}`, payload);
      showToast(actionLead.mode === 'confirm' ? 'Client confirmed' : 'Lead archived');
      setActionLead(null);
      await loadAll();
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  async function saveContent(payload) {
    try {
      if (contentEditor?._id) {
        await api.patch(`/api/admin/site-content/${contentEditor._id}`, payload);
        showToast('Website item updated and synced');
      } else {
        await api.post('/api/admin/site-content', payload);
        showToast('Website item created and synced');
      }
      setContentEditor(null);
      await loadAll();
    } catch (error) {
      showToast(error.message, 'error');
      throw error;
    }
  }

  async function deleteContent(item) {
    if (!window.confirm(`Permanently delete ${item.label}? Use Hide when you may need it later.`)) return;
    try {
      await api.delete(`/api/admin/site-content/${item._id}`);
      showToast('Website item permanently deleted');
      await loadAll();
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  async function toggleContentVisibility(item) {
    try {
      await api.patch(`/api/admin/site-content/${item._id}`, { isActive: item.isActive === false });
      showToast(item.isActive === false ? 'Website item published' : 'Website item hidden');
      await loadAll();
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  async function toggleIssueResolution(item) {
    try {
      const result = await api.patch(`/api/admin/issues/${item._id}`, { resolved: !item.resolvedAt });
      setData((current) => ({ ...current, issues: (current.issues || []).map((entry) => entry._id === item._id ? result.item : entry) }));
      showToast(item.resolvedAt ? 'Issue reopened' : 'Issue marked resolved');
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  async function uploadSiteMedia(file) {
    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      throw new Error('Use PNG, JPG, or WEBP images only.');
    }
    if (file.size > 12 * 1024 * 1024) {
      throw new Error('Image is too large. Please upload an image below 12MB; the system will compress it automatically.');
    }

    const preparedFile = await compressImageForCms(file);
    const dataUrl = await blobToDataUrl(preparedFile);
    const data = await api.post('/api/admin/site-media', {
      filename: preparedFile.name,
      mimeType: preparedFile.type,
      dataUrl
    });
    return data.url;
  }

  async function logout() {
    await api.post('/api/auth/logout', {});
    adminCsrfToken = '';
    setUser(null);
  }

  if (loading) return <main className="adminLogin">Loading...</main>;
  if (!user) return <AdminLogin onLogin={setUser} />;

  return (
    <main className="adminShell">
      <aside className="adminSidebar">
        <Logo subtitle="Admin Console" />
        <div className="adminUser">
          <strong>{user.name}</strong>
          <span>{user.role.toUpperCase()}</span>
        </div>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        {(user.role === 'client' ? adminTabs.filter(([id]) => id === 'site-content') : adminTabs).map(([id, label, Icon]) => (
          <button className={active === id ? 'active' : ''} key={id} onClick={() => { setActive(id); setPage(1); setSearch(''); setHasMore(false); }}>
            <Icon size={18} />
            {label}
          </button>
        ))}
        <button onClick={logout}>
          <LogOut size={18} />
          Logout
        </button>
      </aside>
      <section className="adminContent">
        <h1>{adminTabs.find(([id]) => id === active)?.[1]}</h1>
        {leadAdminTabs.includes(active) && <div className="adminToolbar">
          <input
            type="search"
            placeholder="Search by name, number, email, reason, or remarks"
            value={search}
            onChange={(event) => { setSearch(event.target.value); setPage(1); }}
          />
          <button className="outlineButton" onClick={() => loadAll()}>
            Search
          </button>
        </div>}
        <Metrics metrics={metrics} />
        {active === 'careers' ? (
          <CareerAdminPanel showToast={showToast} />
        ) : active === 'site-content' ? (
          <ContentManager
            items={data['site-content'] || []}
            onNew={() => setContentEditor({})}
            onEdit={setContentEditor}
            onDelete={deleteContent}
            onToggleVisibility={toggleContentVisibility}
          />
        ) : active === 'operations' ? (
          <Operations metrics={metrics} traffic={data.traffic || []} />
        ) : active === 'issues' ? (
          <IssueTable items={data.issues || []} onToggleResolution={toggleIssueResolution} />
        ) : active === 'backup' ? (
          <BackupPanel showToast={showToast} />
        ) : (
          <>
            <LeadTable
              items={data[active] || []}
              onEdit={setEditingLead}
              onConfirm={confirmLead}
              onArchive={archiveLead}
            />
            <nav className="adminPagination leadPageControls" aria-label="Lead pages">
              <button className="outlineButton" type="button" disabled={page === 1 || isFetching} onClick={() => setPage((current) => current - 1)}>Previous</button>
              <span>Page {page}{isFetching ? ' · Refreshing…' : ''}</span>
              <button className="outlineButton" type="button" disabled={!hasMore || isFetching || search !== debouncedSearch} onClick={() => setPage((current) => current + 1)}>Next</button>
            </nav>
          </>
        )}
      </section>
      {editingLead && (
        <LeadEditor item={editingLead} onClose={() => setEditingLead(null)} onSave={saveLead} />
      )}
      {contentEditor && (
        <ContentEditor
          key={contentEditor._id || 'new'}
          item={contentEditor}
          items={data['site-content'] || []}
          onSelectExisting={setContentEditor}
          onClose={() => setContentEditor(null)}
          onSave={saveContent}
          onUpload={uploadSiteMedia}
        />
      )}
      {actionLead && (
        <LeadActionModal
          mode={actionLead.mode}
          item={actionLead.item}
          onClose={() => setActionLead(null)}
          onSubmit={submitLeadAction}
        />
      )}
      <ToastStack items={toasts} />
    </main>
  );
}


function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read selected file'));
    reader.readAsDataURL(blob);
  });
}

function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const url = URL.createObjectURL(file);
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not process selected image'));
    };
    image.src = url;
  });
}

async function compressImageForCms(file, maxBytes = 2 * 1024 * 1024) {
  if (file.size <= maxBytes && file.type === 'image/webp') return file;

  const image = await loadImageFromFile(file);
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const maxDimension = 1800;
  const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  context.drawImage(image, 0, 0, canvas.width, canvas.height);

  let quality = 0.9;
  let blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', quality));
  while (blob && blob.size > maxBytes && quality > 0.58) {
    quality -= 0.08;
    blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', quality));
  }

  if (!blob) throw new Error('Could not compress selected image');
  return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.webp', { type: 'image/webp' });
}


const contentPresets = [
  {
    name: 'Homepage hero image',
    helper: 'Main image area on the right side of the About Us homepage hero.',
    values: {
      key: 'homepage.hero.image',
      section: 'homepage',
      type: 'image',
      label: 'Homepage hero image',
      placement: 'Hero right visual area',
      order: 0,
      isActive: true
    }
  },
  {
    name: 'Insight photo wall card',
    helper: 'One moving card inside the NeuroCogno Insight photo wall. Set Order 0, 1, 2, 3 etc. to replace that exact wall position. Title is the card headline, Subtitle / Tag is the small label, Description is the editable caption.',
    values: {
      key: 'insights.card.',
      section: 'insights',
      type: 'carousel_item',
      label: 'Insight photo wall card',
      placement: 'Insight photo wall',
      subtitle: 'Mental Wellness',
      title: 'New insight photo story',
      description: 'Short caption shown with this Insight Photo Wall card.',
      order: 0,
      isActive: true
    }
  },
  {
    name: 'Insight YouTube video',
    helper: 'A YouTube embed/link shown inside the Insight Hub video learning space.',
    values: {
      key: 'insights.video.featured',
      section: 'insights',
      type: 'video',
      label: 'Featured insight video',
      placement: 'Insight video learning space',
      title: 'YouTube education video embed',
      order: 0,
      isActive: true
    }
  },
  {
    name: 'Insight blog canvas card',
    helper: 'Image card shown in the Blogs section of NeuroCogno Insight. Order controls card position only inside Blogs.',
    values: {
      key: 'insights.blogs.',
      section: 'insights',
      type: 'image',
      label: 'Insight blog canvas card',
      placement: 'insights.blogs',
      subtitle: 'Blog',
      title: 'New blog highlight',
      description: 'Short blog summary shown on this card.',
      order: 0,
      isActive: true
    }
  },
  {
    name: 'Insight expert article canvas card',
    helper: 'Image card shown in the Expert Articles section. Order controls card position only inside Expert Articles.',
    values: {
      key: 'insights.expert.',
      section: 'insights',
      type: 'image',
      label: 'Insight expert article canvas card',
      placement: 'insights.expert',
      subtitle: 'Expert Article',
      title: 'New expert article',
      description: 'Short expert article summary shown on this card.',
      order: 0,
      isActive: true
    }
  },
  {
    name: 'Insight resource canvas card',
    helper: 'Image card shown in the Resources section. Order controls card position only inside Resources.',
    values: {
      key: 'insights.resources.',
      section: 'insights',
      type: 'image',
      label: 'Insight resource canvas card',
      placement: 'insights.resources',
      subtitle: 'Resource',
      title: 'New downloadable resource',
      description: 'Short resource summary shown on this card.',
      order: 0,
      isActive: true
    }
  },
  {
    name: 'Insight visual canvas',
    helper: 'A larger image canvas inside the NeuroCogno Insight Hub for photos, posters, event moments, or awareness creatives.',
    values: {
      key: 'insights.canvas.',
      section: 'insights',
      type: 'image',
      label: 'Insight visual canvas',
      placement: 'Insight visual canvas board',
      subtitle: 'Visual Story',
      title: 'New visual highlight',
      description: 'Short context for this photo or visual.',
      order: 20,
      isActive: true
    }
  },
  {
    name: 'Insight video library item',
    helper: 'Additional YouTube video card inside the NeuroCogno Insight Hub video board.',
    values: {
      key: 'insights.video.',
      section: 'insights',
      type: 'video',
      label: 'Insight video library item',
      placement: 'Insight video board',
      subtitle: 'Video Resource',
      title: 'New NeuroCogno video',
      description: 'Short context for this video.',
      order: 20,
      isActive: true
    }
  },
  {
    name: 'Insight creative therapy highlight',
    helper: 'Photo plus caption shown in the child-safe creative therapy canvas on the NeuroCogno Insight Hub. Use this for child artwork, play activities, craft work, and therapy-safe visual stories.',
    values: {
      key: 'insights.creative.',
      section: 'insights',
      type: 'image',
      label: 'Creative therapy highlight',
      placement: 'Insight creative therapy canvas',
      subtitle: 'Creative Work',
      title: 'New creative therapy highlight',
      description: 'Short child-safe context for this artwork, play activity, or therapy moment.',
      alt: 'Child-safe NeuroCogno creative therapy highlight',
      order: 30,
      isActive: true
    }
  },
  {
    name: 'Workshop or event card',
    helper: 'A workshop/event card shown on the Workshops & Events page.',
    values: {
      key: 'workshops.event.',
      section: 'workshops',
      type: 'carousel_item',
      label: 'Workshop event card',
      placement: 'Workshops & Events cards',
      subtitle: 'Upcoming',
      title: 'New workshop or event',
      order: 10,
      isActive: true
    }
  },
  {
    name: 'Collaboration wall card',
    helper: 'One moving card inside the Collaboration page wall.',
    values: {
      key: 'collaborations.card.',
      section: 'collaborations',
      type: 'carousel_item',
      label: 'Collaboration wall card',
      placement: 'Recent collaborations wall',
      subtitle: 'Collaboration',
      title: 'New collaboration highlight',
      order: 10,
      isActive: true
    }
  },
  {
    name: 'Homepage short text',
    helper: 'Editable headline support text such as eyebrow or subtitle.',
    values: {
      key: 'homepage.hero.subtitle',
      section: 'homepage',
      type: 'text',
      label: 'Homepage hero subtitle',
      placement: 'Hero copy below headline',
      value: 'Professional counselling and psychological support for children, teens, adults and seniors.',
      order: 0,
      isActive: true
    }
  },
  {
    name: 'WhatsApp help number',
    helper: 'Update the WhatsApp number used by the floating Need Help button. Enter country code plus number, for example 918851550848.',
    values: {
      key: 'global.whatsapp.help',
      section: 'global',
      type: 'contact',
      label: 'WhatsApp help number',
      placement: 'Floating help button',
      value: '918851550848',
      order: 0,
      isActive: true
    }
  }
];
const availableContentPresets = contentPresets.filter((preset) => {
  if (preset.values.section === 'collaborations') return false;
  if (preset.name === 'Insight expert article canvas card') return featureFlags.showExpertArticles;
  if (preset.values.type === 'video') return featureFlags.showPodcasts;
  return true;
});
const contentFieldSchemas = {
  'Homepage hero image': {
    intro: 'Replace the main visual shown on the right side of the About Us hero.',
    fields: ['imageUpload', 'imageUrl', 'alt', 'isActive'],
    required: ['imageUrl'],
    labels: { imageUpload: 'Upload hero image *', imageUrl: 'Image URL *', alt: 'Image description for accessibility' }
  },
  'Insight photo wall card': {
    intro: 'Create or replace one moving card in the Insight Photo Wall. Order 0, 1, 2, 3 controls the exact card slot.',
    fields: ['order', 'imageUpload', 'imageUrl', 'subtitle', 'title', 'description', 'alt', 'isActive'],
    required: ['imageUrl', 'title'],
    labels: { order: 'Photo wall position *', imageUpload: 'Upload card photo *', imageUrl: 'Image URL *', subtitle: 'Small label / category', title: 'Card headline *', description: 'Caption shown below image', alt: 'Image description for accessibility' }
  },
  'Insight blog canvas card': {
    intro: 'Add or replace a visual card inside the Blogs section. This affects only Blogs, not Photo Wall or Resources.',
    fields: ['order', 'imageUpload', 'imageUrl', 'subtitle', 'title', 'description', 'url', 'alt', 'isActive'],
    required: ['imageUrl', 'title'],
    labels: { order: 'Blog card position', imageUpload: 'Upload blog image *', imageUrl: 'Image URL *', subtitle: 'Small blog label', title: 'Blog headline *', description: 'Blog summary / caption', url: 'Article link (optional)', alt: 'Image description for accessibility' }
  },
  'Insight expert article canvas card': {
    intro: 'Add or replace a visual card inside Expert Articles. This affects only Expert Articles.',
    fields: ['order', 'imageUpload', 'imageUrl', 'subtitle', 'title', 'description', 'alt', 'isActive'],
    required: ['imageUrl', 'title'],
    labels: { order: 'Expert article position', imageUpload: 'Upload article image *', imageUrl: 'Image URL *', subtitle: 'Small article label', title: 'Article headline *', description: 'Article summary / caption', alt: 'Image description for accessibility' }
  },
  'Insight resource canvas card': {
    intro: 'Add or replace a visual card inside Resources. This affects only Resources.',
    fields: ['order', 'imageUpload', 'imageUrl', 'subtitle', 'title', 'description', 'url', 'alt', 'isActive'],
    required: ['imageUrl', 'title'],
    labels: { order: 'Resource card position', imageUpload: 'Upload resource image *', imageUrl: 'Image URL *', subtitle: 'Small resource label', title: 'Resource headline *', description: 'Resource summary / caption', url: 'Resource link (optional)', alt: 'Image description for accessibility' }
  },  'Insight visual canvas': {
    intro: 'Publish an independent large visual canvas in the Insight Hub. This never borrows Photo Wall or child creative images.',
    fields: ['order', 'imageUpload', 'imageUrl', 'subtitle', 'title', 'description', 'alt', 'isActive'],
    required: ['imageUrl'],
    labels: { order: 'Canvas order', imageUpload: 'Upload canvas image *', imageUrl: 'Image URL *', subtitle: 'Small label above title', title: 'Canvas title', description: 'Short explanation / caption', alt: 'Image description for accessibility' }
  },
  'Insight creative therapy highlight': {
    intro: 'Add a child-safe therapy artwork, activity, or craft highlight. Use only approved non-identifying photos.',
    fields: ['order', 'imageUpload', 'imageUrl', 'subtitle', 'title', 'description', 'alt', 'isActive'],
    required: ['imageUrl', 'title'],
    labels: { order: 'Creative card position', imageUpload: 'Upload creative photo *', imageUrl: 'Image URL *', subtitle: 'Activity label', title: 'Highlight title *', description: 'Therapy-safe context / caption', alt: 'Image description for accessibility' }
  },
  'Workshop or event card': {
    intro: 'Create or replace one Workshops & Events card. Order controls the card position.',
    fields: ['order', 'imageUpload', 'imageUrl', 'subtitle', 'title', 'description', 'alt', 'isActive'],
    required: ['title'],
    labels: { order: 'Event card position', imageUpload: 'Upload event image', imageUrl: 'Image URL', subtitle: 'Status label', title: 'Event title *', description: 'Audience / short details', alt: 'Image description for accessibility' }
  },
  'Collaboration wall card': {
    intro: 'Create or replace one moving collaboration card.',
    fields: ['order', 'imageUpload', 'imageUrl', 'subtitle', 'title', 'description', 'alt', 'isActive'],
    required: ['title'],
    labels: { order: 'Collaboration card position', imageUpload: 'Upload collaboration image', imageUrl: 'Image URL', subtitle: 'Partner / category label', title: 'Collaboration title *', description: 'Short collaboration caption', alt: 'Image description for accessibility' }
  },
  'Insight YouTube video': {
    intro: 'Update the featured YouTube embed in the Insight Hub video learning space.',
    fields: ['url', 'title', 'description', 'isActive'],
    required: ['url'],
    labels: { url: 'YouTube link *', title: 'Video title', description: 'Short video context' }
  },
  'Insight video library item': {
    intro: 'Add a YouTube card to the Insight video board.',
    fields: ['order', 'url', 'subtitle', 'title', 'description', 'isActive'],
    required: ['url', 'title'],
    labels: { order: 'Video card position', url: 'YouTube link *', subtitle: 'Video category', title: 'Video title *', description: 'Short video context' }
  },
  'Homepage short text': {
    intro: 'Update a short public text line on the homepage.',
    fields: ['value', 'isActive'],
    required: ['value'],
    labels: { value: 'Text shown on website *' }
  },
  'WhatsApp help number': {
    intro: 'Update the WhatsApp number used by the floating Need Help button. The website still redirects through the backend route, so this number is not hardcoded into the frontend button.',
    fields: ['value', 'isActive'],
    required: ['value'],
    labels: { value: 'WhatsApp number with country code *' }
  }
};

function getPresetForContent(item, selectedName) {
  if (selectedName) return contentPresets.find((preset) => preset.name === selectedName);
  if (!item) return null;
  return contentPresets.find((preset) => {
    const keyBase = preset.values.key.endsWith('.') ? preset.values.key : `${preset.values.key}.`;
    return item.key === preset.values.key || item.key?.startsWith(keyBase) || item.placement === preset.values.placement;
  }) || null;
}

function getFieldSchema(preset) {
  return contentFieldSchemas[preset?.name] || {
    intro: 'Update this website item. Only edit fields that are needed for where this content appears.',
    fields: ['order', 'label', 'placement', 'title', 'subtitle', 'description', 'url', 'value', 'imageUpload', 'imageUrl', 'alt', 'isActive'],
    required: ['label'],
    labels: {}
  };
}
function ContentManager({ items, onNew, onEdit, onDelete, onToggleVisibility }) {
  const [expandedId, setExpandedId] = useState(null);
  const [filterText, setFilterText] = useState('');
  const [visibility, setVisibility] = useState('all');
  const filteredItems = items.filter((item) => {
    const matchesText = !filterText.trim() || `${item.label} ${item.key} ${item.placement} ${item.title}`.toLowerCase().includes(filterText.trim().toLowerCase());
    const matchesVisibility = visibility === 'all' || (visibility === 'published' ? item.isActive !== false : item.isActive === false);
    return matchesText && matchesVisibility;
  });
  const grouped = filteredItems.reduce((acc, item) => {
    acc[item.section] = acc[item.section] || [];
    acc[item.section].push(item);
    return acc;
  }, {});
  const sectionOrder = ['homepage', 'insights', 'workshops', 'collaborations', 'services', 'contact', 'global'];
  const groupedEntries = Object.entries(grouped).sort(([a], [b]) => {
    const ai = sectionOrder.indexOf(a);
    const bi = sectionOrder.indexOf(b);
    if (ai === -1 && bi === -1) return a.localeCompare(b);
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });
  const totalImages = items.filter((item) => item.imageUrl).length;
  const activeItems = items.filter((item) => item.isActive !== false).length;

  return (
    <div className="contentManager compactContentManager">
      <div className="contentManagerHeader">
        <div>
          <h2>Website Content Library</h2>
          <p>Compact by default. Click any card to view details, replace media, hide, or delete.</p>
        </div>
        <button className="primaryButton" onClick={onNew}>Add Website Item</button>
      </div>
      <div className="cmsGuidanceBox">
        <ShieldCheck size={18} />
        <p>
          Choose a website area to add the next available card. For a fixed position, the editor opens
          its existing item. To change any existing card, open it below. Each position can hold one item.
        </p>
      </div>
      <div className="contentFilters">
        <label>Find an item<input type="search" value={filterText} onChange={(event) => setFilterText(event.target.value)} placeholder="Title, key, or website area" /></label>
        <label>Visibility<select value={visibility} onChange={(event) => setVisibility(event.target.value)}><option value="all">All items</option><option value="published">Published</option><option value="hidden">Hidden</option></select></label>
        <span>{filteredItems.length} of {items.length} shown</span>
      </div>
      <div className="contentStats">
        <article><span>Total Items</span><strong>{items.length}</strong></article>
        <article><span>Published</span><strong>{activeItems}</strong></article>
        <article><span>Images</span><strong>{totalImages}</strong></article>
      </div>
      {groupedEntries.map(([section, records]) => (
        <section className="contentGroup" key={section}>
          <div className="contentGroupTitle">
            <h3>{section.replace('-', ' ')}</h3>
            <span>{records.length} item{records.length === 1 ? '' : 's'}</span>
          </div>
          <div className="contentCards compactContentCards">
            {records.map((item) => {
              const id = item._id || item.key;
              const expanded = expandedId === id;
              return (
                <article
                  key={id}
                  className={`${!item.isActive ? 'inactiveContent' : ''} ${expanded ? 'expandedContentCard' : ''}`}
                >
                  <button className="contentCardExpand" type="button" aria-expanded={expanded} onClick={() => setExpandedId((current) => (current === id ? null : id))}>
                  <div className="contentThumb">
                    {item.imageUrl ? <img src={item.imageUrl} alt={item.alt || item.label} /> : <Monitor size={28} />}
                  </div>
                  <div className="contentCardBody">
                    <div className="contentCardMeta">
                      <span>{item.type.replace('_', ' ')}</span>
                      <span>{item.isActive === false ? 'Hidden' : 'Live'}</span>
                      <span>Order {item.order ?? 0}</span>
                    </div>
                    <h4>{item.label}</h4>
                    {expanded && (
                      <>
                        <p>{item.placement || item.description || 'No placement note added.'}</p>
                        <small>{item.key}</small>
                      </>
                    )}
                  </div>
                  </button>
                  {expanded && (
                    <div className="rowActions contentActions">
                      <button onClick={() => onEdit(item)}>{item.imageUrl ? 'Replace Media' : 'Update Details'}</button>
                      <button onClick={() => onToggleVisibility(item)}>{item.isActive === false ? 'Publish' : 'Hide'}</button>
                      <button className="dangerAction" onClick={() => onDelete(item)}>Delete Permanently</button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ))}
      {!items.length && <p className="emptyState">No website content has been added yet.</p>}
      {items.length > 0 && !filteredItems.length && <p className="emptyState">No items match these filters.</p>}
    </div>
  );
}
function ContentEditor({ item, items, onSelectExisting, onClose, onSave, onUpload }) {
  const [form, setForm] = useState({
    key: item.key || '',
    section: item.section || 'homepage',
    type: item.type || 'carousel_item',
    label: item.label || '',
    description: item.description || '',
    placement: item.placement || '',
    title: item.title || '',
    subtitle: item.subtitle || '',
    body: item.body || '',
    value: item.value || '',
    url: item.url || '',
    imageUrl: item.imageUrl || '',
    alt: item.alt || '',
    order: item.order ?? 0,
    isActive: item.isActive ?? true
  });
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);
  const [pendingImage, setPendingImage] = useState(null);
  const [selectedPreset, setSelectedPreset] = useState('');
  const activePreset = getPresetForContent(item, selectedPreset);
  const fieldSchema = getFieldSchema(activePreset);
  const visibleFields = fieldSchema.fields;
  const fieldLabels = fieldSchema.labels || {};
  const requiredFields = new Set(fieldSchema.required || []);

  useEffect(() => () => {
    if (pendingImage?.previewUrl) URL.revokeObjectURL(pendingImage.previewUrl);
  }, [pendingImage]);

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const sameSlot = (record, candidate) => record.section === candidate.section
    && record.type === candidate.type
    && (record.placement || '').trim().toLowerCase() === (candidate.placement || '').trim().toLowerCase()
    && Number(record.order || 0) === Number(candidate.order || 0);
  const occupiedItem = items.find((record) => record._id !== item._id && sameSlot(record, form));

  function applyPreset(name) {
    setSelectedPreset(name);
    const preset = contentPresets.find((entry) => entry.name === name);
    if (!preset) return;
    const isRepeatable = preset.values.key.endsWith('.');
    if (!isRepeatable) {
      const existing = items.find((record) => sameSlot(record, preset.values));
      if (existing) {
        onSelectExisting(existing);
        return;
      }
    }
    let order = preset.values.order || 0;
    if (isRepeatable) {
      while (order < 10000 && items.some((record) => sameSlot(record, { ...preset.values, order }))) order += 1;
    }
    setForm((current) => ({
      ...current,
      ...preset.values,
      order,
      key: isRepeatable ? `${preset.values.key}${Date.now()}` : preset.values.key
    }));
    setStatus('');
  }

  function upload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPendingImage({ file, previewUrl: URL.createObjectURL(file) });
    setStatus('Image selected. It will upload when you save.');
  }

  async function submit(event) {
    event.preventDefault();
    if (saving) return;
    if (!item._id && !activePreset) {
      setStatus('Choose a website area first.');
      return;
    }
    if (occupiedItem) {
      setStatus('This position already has an item. Change the order or edit the existing item.');
      return;
    }
    setSaving(true);
    try {
      let imageUrl = form.imageUrl;
      if (pendingImage) {
        setStatus('Uploading image...');
        imageUrl = await onUpload(pendingImage.file);
        setForm((current) => ({ ...current, imageUrl }));
        setPendingImage(null);
      }
      setStatus('Saving website item...');
      await onSave({ ...form, imageUrl, order: Number(form.order), isActive: Boolean(form.isActive) });
    } catch (error) {
      setStatus(error.message || 'Could not save the website item.');
      setSaving(false);
    }
  }

  function renderContentField(field) {
    const label = fieldLabels[field] || field;
    const required = requiredFields.has(field);
    const requiredText = required && !label.includes('*') ? ' *' : '';
    if (field === 'isActive') {
      return (
        <label className="consent contentPublishToggle" key={field}>
          <input type="checkbox" checked={form.isActive} onChange={(event) => update('isActive', event.target.checked)} />
          Publish this item on the website
        </label>
      );
    }
    if (field === 'imageUpload') {
      return <label key={field}>{label}<input type="file" accept="image/png,image/jpeg,image/webp" onChange={upload} disabled={saving} /></label>;
    }
    if (field === 'order') {
      return <label key={field}>{label}{requiredText}<input type="number" min="0" value={form.order} onChange={(event) => update('order', event.target.value)} required={required} /></label>;
    }
    if (field === 'description' || field === 'body') {
      return <label className="wideField" key={field}>{label}{requiredText}<textarea value={form[field]} onChange={(event) => update(field, event.target.value)} required={required} /></label>;
    }
    return (
      <label key={field}>
        {label}{requiredText}
        <input
          required={required && !(field === 'imageUrl' && pendingImage)}
          value={form[field] || ''}
          onChange={(event) => update(field, field === 'key' ? event.target.value.toLowerCase() : event.target.value)}
          placeholder={field === 'imageUrl' ? 'Upload an image or paste a URL' : ''}
        />
      </label>
    );
  }

  return createPortal(
    <div className="editorOverlay" role="dialog" aria-modal="true">
      <form className="leadEditor contentEditor" onSubmit={submit}>
        <div className="editorHeader">
          <h2>{item._id ? 'Update Website Item' : 'Add Website Item'}</h2>
          <button type="button" onClick={onClose} aria-label="Close editor"><X size={18} strokeWidth={2.4} /></button>
        </div>
        {!item._id && (
          <label className="presetPicker">
            Where should this appear?
            <select value={selectedPreset} onChange={(event) => applyPreset(event.target.value)}>
              <option value="">Choose website area</option>
              {availableContentPresets.map((preset) => (
                <option key={preset.name} value={preset.name}>{preset.name}</option>
              ))}
            </select>
            {selectedPreset && <span>{contentPresets.find((preset) => preset.name === selectedPreset)?.helper}</span>}
          </label>
        )}
        {activePreset && (
          <div className="contentEditorGuide">
            <strong>{activePreset.name}</strong>
            <p>{fieldSchema.intro}</p>
            <small>Website area: {form.section} · Placement: {form.placement} · Key: {form.key}</small>
            {!availableContentPresets.includes(activePreset) && <p role="status">This website area is currently hidden from public pages. Changes here will not appear until it is enabled.</p>}
          </div>
        )}
        {occupiedItem && (
          <div className="contentEditorGuide" role="alert">
            <strong>Position already in use: {occupiedItem.label}</strong>
            <p>Choose another order to add a card, or open the existing item to update it.</p>
            <button type="button" className="outlineButton" onClick={() => onSelectExisting(occupiedItem)}>Edit existing item</button>
          </div>
        )}
        <div className="editorGrid dynamicContentGrid">
          {visibleFields.map(renderContentField)}
        </div>
        {(pendingImage || form.imageUrl) && <img className="contentPreview" src={pendingImage?.previewUrl || form.imageUrl} alt={form.alt || form.label} />}
        <div className="editorActions">
          <button type="button" className="outlineButton" onClick={onClose}>Cancel</button>
          <button type="submit" className="primaryButton" disabled={saving || Boolean(occupiedItem)}>{saving ? 'Saving...' : item._id ? 'Save Update' : 'Create Item'}</button>
        </div>
        {status && <p className="formStatus" role="status">{status}</p>}
      </form>
    </div>,
    document.body
  );
}
function Metrics({ metrics }) {
  if (!metrics) return null;
  const cards = [
    ['Survey', metrics.surveyCallbacks],
    ['Direct', metrics.submittedAppointments],
    ['Collab', metrics.collaborationInquiries],
    ['Incomplete', metrics.incompleteLeads],
    ['Confirmed', metrics.confirmedClients],
    ['Issues', metrics.activeIssues]
  ];
  return (
    <div className="metricGrid">
      {cards.map(([label, value]) => (
        <article key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </article>
      ))}
    </div>
  );
}

function LeadTable({ items, onEdit, onConfirm, onArchive }) {
  return (
    <div className="adminTable">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Alt Phone</th>
            <th>Email</th>
            <th>Age</th>
            <th>Age Group</th>
            <th>Reason</th>
            <th>Message / Survey</th>
            <th>Status</th>
            <th>Lead State</th>
            <th>Remarks</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item._id}>
              <td>{item.name}</td>
              <td>{item.phone || '-'}</td>
              <td>{item.alternatePhone || '-'}</td>
              <td>{item.email || '-'}</td>
              <td>{item.age || '-'}</td>
              <td>{item.ageGroup || '-'}</td>
              <td>{item.reason || '-'}</td>
              <td className="wideCell">
                {item.message || '-'}
                {!!item.answers?.length && (
                  <div className="answerList">
                    {item.answers.map((answer) => (
                      <span key={`${answer.question}-${answer.answer}`}>
                        {answer.question}: {answer.answer}
                      </span>
                    ))}
                  </div>
                )}
              </td>
              <td>{item.status}</td>
              <td>{item.lifecycleStatus || 'active'}</td>
              <td className="wideCell">
                {item.manualStatusNote || item.archiveReason || item.internalRemarks || '-'}
              </td>
              <td>{new Date(item.createdAt).toLocaleString()}</td>
              <td>
                <div className="rowActions">
                  <button onClick={() => onEdit(item)}>Edit</button>
                  <button onClick={() => onConfirm(item)}>Confirm</button>
                  <button onClick={() => onArchive(item)}>Archive</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!items.length && <p className="emptyState">No records yet.</p>}
    </div>
  );
}

function LeadActionModal({ mode, item, onClose, onSubmit }) {
  const isArchive = mode === 'archive';
  const [archiveReason, setArchiveReason] = useState(item.archiveReason || 'Not continuing session');
  const [remarks, setRemarks] = useState(
    item.internalRemarks || item.manualStatusNote || (isArchive ? '' : 'Confirmed client')
  );

  function submit(event) {
    event.preventDefault();
    onSubmit(isArchive ? { archiveReason, remarks } : { remarks });
  }

  return (
    <div className="editorOverlay" role="dialog" aria-modal="true">
      <form className="leadActionModal" onSubmit={submit}>
        <div className="editorHeader">
          <h2>{isArchive ? 'Archive Lead' : 'Confirm Client'}</h2>
          <button type="button" onClick={onClose} aria-label="Close action">
            ×
          </button>
        </div>
        <p>
          {item.name} · {item.phone || item.email || 'No contact detail'}
        </p>
        {isArchive && (
          <label>
            Archive Reason
            <input value={archiveReason} onChange={(event) => setArchiveReason(event.target.value)} required />
          </label>
        )}
        <label>
          Remarks
          <textarea value={remarks} onChange={(event) => setRemarks(event.target.value)} />
        </label>
        <div className="editorActions">
          <button type="button" className="outlineButton" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className={isArchive ? 'dangerButton' : 'primaryButton'}>
            {isArchive ? 'Archive Lead' : 'Confirm Client'}
          </button>
        </div>
      </form>
    </div>
  );
}

function ToastStack({ items }) {
  return (
    <div className="toastStack" aria-live="polite" aria-atomic="true">
      {items.map((item) => (
        <div className={`toast ${item.type}`} key={item.id}>
          {item.message}
        </div>
      ))}
    </div>
  );
}

function LeadEditor({ item, onClose, onSave }) {
  const [form, setForm] = useState({
    name: item.name || '',
    phone: item.phone || '',
    alternatePhone: item.alternatePhone || '',
    email: item.email || '',
    alternateEmail: item.alternateEmail || '',
    age: item.age || '',
    ageGroup: item.ageGroup || '',
    reason: item.reason || '',
    message: item.message || '',
    lifecycleStatus: item.lifecycleStatus || 'active',
    manualStatusNote: item.manualStatusNote || '',
    archiveReason: item.archiveReason || '',
    internalRemarks: item.internalRemarks || ''
  });
  const [status, setStatus] = useState('');

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  async function submit(event) {
    event.preventDefault();
    setStatus('Saving...');
    try {
      await onSave(item._id, form);
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <div className="editorOverlay" role="dialog" aria-modal="true">
      <form className="leadEditor" onSubmit={submit}>
        <div className="editorHeader">
          <h2>Edit Lead</h2>
          <button type="button" onClick={onClose} aria-label="Close editor">
            ×
          </button>
        </div>
        <div className="editorGrid">
          <label>
            Full Name
            <input value={form.name} onChange={(event) => update('name', event.target.value)} />
          </label>
          <label>
            Phone
            <input value={form.phone} onChange={(event) => update('phone', event.target.value)} />
          </label>
          <label>
            Alternate Phone
            <input value={form.alternatePhone} onChange={(event) => update('alternatePhone', event.target.value)} />
          </label>
          <label>
            Age
            <input value={form.age} onChange={(event) => update('age', event.target.value)} />
          </label>
          <label>
            Email
            <input value={form.email} onChange={(event) => update('email', event.target.value)} />
          </label>
          <label>
            Alternate Email
            <input value={form.alternateEmail} onChange={(event) => update('alternateEmail', event.target.value)} />
          </label>
          <label>
            Age Group
            <input value={form.ageGroup} onChange={(event) => update('ageGroup', event.target.value)} />
          </label>
          <label>
            Reason
            <input value={form.reason} onChange={(event) => update('reason', event.target.value)} />
          </label>
          <label>
            Lead State
            <select value={form.lifecycleStatus} onChange={(event) => update('lifecycleStatus', event.target.value)}>
              <option value="active">Active</option>
              <option value="confirmed">Confirmed</option>
              <option value="archived">Archived</option>
            </select>
          </label>
        </div>
        <label>
          Message
          <textarea value={form.message} onChange={(event) => update('message', event.target.value)} />
        </label>
        {!!item.answers?.length && (
          <div className="surveyReadout">
            <strong>Survey Answers</strong>
            {item.answers.map((answer) => (
              <p key={`${answer.question}-${answer.answer}`}>
                {answer.question}: {answer.answer}
              </p>
            ))}
          </div>
        )}
        <label>
          Manual Status Note
          <input value={form.manualStatusNote} onChange={(event) => update('manualStatusNote', event.target.value)} />
        </label>
        <label>
          Archive Reason
          <input value={form.archiveReason} onChange={(event) => update('archiveReason', event.target.value)} />
        </label>
        <label>
          Internal Remarks
          <textarea value={form.internalRemarks} onChange={(event) => update('internalRemarks', event.target.value)} />
        </label>
        <div className="editorActions">
          <button type="button" className="outlineButton" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="primaryButton">
            Save Lead
          </button>
        </div>
        {status && <p className="formStatus">{status}</p>}
      </form>
    </div>
  );
}

function PaginatedAdminTable({ items, pageSize = 12, emptyMessage, children }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil((items?.length || 0) / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  const visibleItems = (items || []).slice(start, start + pageSize);

  useEffect(() => {
    setPage(1);
  }, [items, pageSize]);

  return (
    <div className="adminDataPanel">
      <div className="adminDataPanelHeader">
        <div>
          <strong>{items?.length || 0} record{items?.length === 1 ? '' : 's'}</strong>
          <span>Showing {items?.length ? start + 1 : 0}-{Math.min(start + pageSize, items?.length || 0)} of {items?.length || 0}</span>
        </div>
        <div className="adminPagination" aria-label="Table pagination">
          <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={safePage === 1}>Previous</button>
          <span>Page {safePage} / {totalPages}</span>
          <button type="button" onClick={() => setPage((current) => Math.min(totalPages, current + 1))} disabled={safePage === totalPages}>Next</button>
        </div>
      </div>
      <div className="adminTable adminScrollableTable">
        {children(visibleItems)}
        {!items?.length && <p className="emptyState">{emptyMessage}</p>}
      </div>
    </div>
  );
}

function IssueTable({ items, onToggleResolution }) {
  return (
    <PaginatedAdminTable items={items} pageSize={14} emptyMessage="No server issues recorded.">
      {(visibleItems) => (
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Severity</th>
              <th>Problem</th>
              <th>Path</th>
              <th>Time</th>
              <th>State</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {visibleItems.map((item) => (
              <tr key={item._id}>
                <td>{item.type}</td>
                <td><span className={`severityPill ${item.severity || 'neutral'}`}>{item.severity}</span></td>
                <td>{item.title}</td>
                <td>{item.path || '-'}</td>
                <td>{new Date(item.createdAt).toLocaleString()}</td>
                <td>{item.resolvedAt ? 'Resolved' : 'Open'}</td>
                <td><button type="button" onClick={() => onToggleResolution(item)}>{item.resolvedAt ? 'Reopen' : 'Resolve'}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </PaginatedAdminTable>
  );
}
function Operations({ metrics, traffic }) {
  return (
    <div className="operationsGrid">
      <article>
        <h2>Server Health</h2>
        <p>Database: {metrics?.database?.status || 'unknown'}</p>
        <p>Traffic events in 24h: {metrics?.traffic24h || 0}</p>
        <p>Unique visitors in 24h: {metrics?.uniqueVisitors || 0}</p>
      </article>
      <article>
        <h2>Recent Traffic</h2>
        {(traffic || []).slice(0, 8).map((event) => (
          <p key={event._id}>
            {event.type} {event.section ? `· ${event.section}` : ''}
          </p>
        ))}
      </article>
    </div>
  );
}

function usePublicConfig(section = 'public') {
  const [config, setConfig] = useState({
    payment: { configured: false, amountInr: 499 },
    contact: {
      ceoPhone: '+918851550848',
      email: 'hello@neurocogno.com',
      emails: ['info@neurocogno.com', 'support@neurocogno.com'],
      address: 'Noida, India'
    }
  });

  useEffect(() => {
    api.get('/api/public/config').then(setConfig).catch(() => {});
    track('page_view', { section });
  }, [section]);

  return config;
}

function useSectionTracking(scope) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) track('section_view', { section: entry.target.id, metadata: { page: scope } });
        });
      },
      { threshold: 0.45 }
    );
    document.querySelectorAll('.section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [scope]);
}

function useHashScroll() {
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    const pending = sessionStorage.getItem('neurocogno_pending_hash_scroll');
    window.setTimeout(() => {
      if (id && pending === id) {
        sessionStorage.removeItem('neurocogno_pending_hash_scroll');
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0 });
      }
    }, 80);
  }, [window.location.pathname, window.location.hash]);
}

function SiteLayout({ config, theme, onToggleTheme, children, onSurveyLeadReady, footerSlot, surveyOpenSignal, showFloatingBubbles = false }) {
  const [appointmentOpen, setAppointmentOpen] = useState(false);

  useEffect(() => {
    const openAppointment = () => setAppointmentOpen(true);
    window.addEventListener('neurocogno:open-appointment', openAppointment);
    return () => window.removeEventListener('neurocogno:open-appointment', openAppointment);
  }, []);

  return (
    <>
      <Header contact={config.contact} theme={theme} onToggleTheme={onToggleTheme} />
      <main>{children}</main>
      {showFloatingBubbles && (
        <>
          <AnnouncementPanel />
        </>
      )}
      {footerSlot}
      <Footer contact={config.contact} />
      {onSurveyLeadReady && <SurveyPopup config={config} onLeadReady={onSurveyLeadReady} openSignal={surveyOpenSignal} />}
      {appointmentOpen && (
        <AppointmentModal
          config={config}
          onLeadReady={onSurveyLeadReady}
          onClose={() => setAppointmentOpen(false)}
        />
      )}
    </>
  );
}

function AboutUsPage({ theme, onToggleTheme }) {
  useSeo(window.location.pathname.startsWith('/about-us') ? 'about' : 'home');
  useSectionTracking('about-us');
  useHashScroll();
  const config = usePublicConfig('about-us');
  const homepageContent = useSiteContent('homepage');
  const [pendingLead, setPendingLead] = useState('');

  return (
    <SiteLayout
      config={config}
      theme={theme}
      onToggleTheme={onToggleTheme}
      onSurveyLeadReady={setPendingLead}
      footerSlot={<FounderStory />}
      showFloatingBubbles
    >
      <HomeSectionRail />
      <Hero contact={config.contact} content={homepageContent} />
      <About />
      <WhoWeHelp />
      <IssuesWeAssist />
      <HowItWorksHome />
      <CrisisSupportSection contact={config.contact} />
      <Booking config={config} onLeadReady={setPendingLead} />
      <TestimonialsFaq contact={config.contact} />
    </SiteLayout>
  );
}

function InsightPage({ theme, onToggleTheme }) {
  useSeo('insights');
  useSectionTracking('neurocogno-insight');
  useHashScroll();
  const config = usePublicConfig('neurocogno-insight');
  const insightContent = useSiteContent('insights');

  return (
    <SiteLayout config={config} theme={theme} onToggleTheme={onToggleTheme}>
      <InsightHub content={insightContent} />
    </SiteLayout>
  );
}

function WorkshopsPage({ theme, onToggleTheme }) {
  useSeo('workshops');
  useSectionTracking('workshops-events');
  useHashScroll();
  const config = usePublicConfig('workshops-events');
  const workshopContent = useSiteContent('workshops');

  return (
    <SiteLayout config={config} theme={theme} onToggleTheme={onToggleTheme}>
      <WorkshopsEvents content={workshopContent} />
    </SiteLayout>
  );
}

function ServicesPage({ theme, onToggleTheme }) {
  useSeo('services');
  useSectionTracking('services');
  useHashScroll();
  const config = usePublicConfig('services');

  return (
    <SiteLayout config={config} theme={theme} onToggleTheme={onToggleTheme}>
      <ServicesDocumentation />
    </SiteLayout>
  );
}

function CareersPage({ theme, onToggleTheme }) {
  useSeo('careers');
  useSectionTracking('careers');
  const config = usePublicConfig('careers');
  const [jobs, setJobs] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [submitStatus, setSubmitStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [cv, setCv] = useState(null);

  function loadCareerJobs() {
    setLoadError('');
    api.get('/api/public/careers/jobs')
      .then(({ items }) => setJobs(items))
      .catch(() => setLoadError('Opportunities could not be loaded. Please try again shortly.'));
  }

  useEffect(() => {
    loadCareerJobs();
  }, []);

  async function submitApplication(event) {
    event.preventDefault();
    if (!selectedJob || !cv) return;
    const formElement = event.currentTarget;
    if (cv.size > 4 * 1024 * 1024 || (cv.type && cv.type !== 'application/pdf')) {
      setSubmitStatus('Please choose a PDF CV smaller than 4 MB.');
      return;
    }
    setSubmitting(true);
    setSubmitStatus('');
    try {
      const form = new FormData(formElement);
      const cvBase64 = String(await blobToDataUrl(cv)).split(',')[1];
      await api.post('/api/public/careers/applications', {
        jobId: selectedJob._id,
        name: form.get('name'),
        email: form.get('email'),
        phone: form.get('phone'),
        qualification: form.get('qualification'),
        introduction: form.get('introduction'),
        cvFilename: cv.name,
        cvBase64
      });
      formElement.reset();
      setCv(null);
      setSelectedJob(null);
      setSubmitStatus('Thank you. Your application has reached the NeuroCogno team.');
    } catch (error) {
      setSubmitStatus(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SiteLayout config={config} theme={theme} onToggleTheme={onToggleTheme}>
      <section className="careersPage section" aria-labelledby="careers-title">
        <div className="careersPageCopy">
          <p className="eyebrow">Work with us</p>
          <h1 id="careers-title">Careers at NeuroCogno</h1>
          <p>We believe thoughtful mental healthcare starts with people who listen, learn, and care. If you are interested in working with NeuroCogno, we would like to hear about your experience and the kind of work you hope to do.</p>
          <p>Explore current internship and career opportunities below. Apply with your details and a PDF CV, and our team will review your application.</p>
          <a className="primaryButton" href="#career-openings">View opportunities</a>
        </div>
        <div className="careersPortraitFrame">
          <div className="careersPortraitMedia">
            <img className="careersPageImage" src="/images/team/neurocogno-founder-portrait.png" alt="NeuroCogno founder" loading="eager" />
          </div>
        </div>
      </section>
      <section className="careerOpenings section" id="career-openings" aria-labelledby="career-openings-title">
        <p className="eyebrow">Join the team</p>
        <h2 id="career-openings-title">Internships &amp; openings</h2>
        <p>Choose an opportunity to see its details and apply.</p>
        {loadError && <div className="careerLoadError" role="alert"><p className="careerStatus">{loadError}</p><button type="button" className="outlineButton" onClick={loadCareerJobs}>Try again</button></div>}
        {!loadError && jobs.length === 0 && <p>There are no open positions right now. Please check back soon.</p>}
        <div className="careerJobList">
          {jobs.map((job) => (
            <article className="careerJob" key={job._id}>
              <div>
                <span className="careerJobType">{job.type}</span>
                <h3>{job.title}</h3>
                {job.location && <p><strong>Location:</strong> {job.location}</p>}
                {job.stipend && <p><strong>Stipend:</strong> {job.stipend}</p>}
                <p>{job.description}</p>
                {job.requirements && <p><strong>What we are looking for:</strong> {job.requirements}</p>}
              </div>
              <button className="primaryButton" type="button" onClick={() => { setSelectedJob(job); setSubmitStatus(''); window.setTimeout(() => document.getElementById('career-application')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0); }}>Apply here</button>
            </article>
          ))}
        </div>
        {selectedJob && (
          <form className="careerApplication" id="career-application" onSubmit={submitApplication}>
            <div className="careerApplicationTitle">
              <div><p className="eyebrow">Application</p><h3>Apply for {selectedJob.title}</h3></div>
              <button type="button" className="outlineButton" onClick={() => setSelectedJob(null)} aria-label="Close application form"><X size={18} /></button>
            </div>
            <div className="careerFormGrid">
              <label>Full name<input name="name" autoComplete="name" required minLength="2" maxLength="120" /></label>
              <label>Email<input name="email" type="email" autoComplete="email" required maxLength="254" /></label>
              <label>Phone number<input name="phone" type="tel" autoComplete="tel" required minLength="7" maxLength="30" /></label>
              <label>Qualification / current course<input name="qualification" required minLength="2" maxLength="240" /></label>
              <label className="careerWide">Short introduction<textarea name="introduction" required minLength="10" maxLength="2000" rows="4" placeholder="Tell us about your interest and experience" /></label>
              <label className="careerWide">Upload your CV (PDF, up to 4 MB)<input type="file" accept=".pdf,application/pdf" required onChange={(event) => setCv(event.target.files?.[0] || null)} /></label>
            </div>
            <button className="primaryButton" type="submit" disabled={submitting || !cv}>{submitting ? 'Sending application…' : 'Submit application'}</button>
          </form>
        )}
        {submitStatus && <p className="careerStatus" role="status">{submitStatus}</p>}
      </section>
    </SiteLayout>
  );
}

function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [theme, toggleTheme] = useThemeMode();

  useEffect(() => {
    const syncPath = () => setPath(window.location.pathname);
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, []);

  if (path.startsWith('/admin')) return <AdminDashboard theme={theme} onToggleTheme={toggleTheme} />;
  if (path === '/' || path.startsWith('/about-us')) return <AboutUsPage theme={theme} onToggleTheme={toggleTheme} />;
  if (path.startsWith('/neurocogno-insight')) return <InsightPage theme={theme} onToggleTheme={toggleTheme} />;
  if (path.startsWith('/workshops-events')) return <WorkshopsPage theme={theme} onToggleTheme={toggleTheme} />;
  if (path.startsWith('/founders') || path.startsWith('/collaborations')) return <AboutUsPage theme={theme} onToggleTheme={toggleTheme} />;
  if (path.startsWith('/services')) return <ServicesPage theme={theme} onToggleTheme={toggleTheme} />;
  if (path.startsWith('/careers')) return <CareersPage theme={theme} onToggleTheme={toggleTheme} />;
  return <AboutUsPage theme={theme} onToggleTheme={toggleTheme} />;
}

createRoot(document.getElementById('root')).render(<App />);
