class A11yManager {
  constructor() {
    this.themeToggle = document.querySelectorAll('[data-a11y-theme]');
    this.fontDec = document.querySelectorAll('[data-a11y-font-dec]');
    this.fontInc = document.querySelectorAll('[data-a11y-font-inc]');
    this.motionToggle = document.querySelectorAll('[data-a11y-motion]');
    
    this.fontSteps = ['100', '133', '166', '200'];
    
    this.init();
  }

  init() {
    this.loadPreferences();
    this.bindEvents();
  }

  loadPreferences() {
    const theme = localStorage.getItem('lw-theme') || 'dark';
    const font = localStorage.getItem('lw-font') || '100';
    const motion = localStorage.getItem('lw-motion') ||
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'reduce' : 'allow');

    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-font', font);
    document.documentElement.setAttribute('data-motion', motion);
    
    this.updateStates(theme, font, motion);
    window.dispatchEvent(new CustomEvent('themeChanged'));
  }

  bindEvents() {
    this.themeToggle.forEach(b => b.addEventListener('click', () => this.toggleTheme()));
    this.fontDec.forEach(b => b.addEventListener('click', () => this.changeFont(-1)));
    this.fontInc.forEach(b => b.addEventListener('click', () => this.changeFont(1)));
    this.motionToggle.forEach(b => b.addEventListener('click', () => this.toggleMotion()));
  }

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('lw-theme', next);
    window.dispatchEvent(new CustomEvent('themeChanged'));
    this.updateStates(next, null, null);
  }

  changeFont(direction) {
    let current = document.documentElement.getAttribute('data-font') || '100';
    let index = this.fontSteps.indexOf(current);
    
    if (index === -1) index = 0;
    
    index += direction;
    
    if (index < 0) index = 0;
    if (index > this.fontSteps.length - 1) index = this.fontSteps.length - 1;

    const next = this.fontSteps[index];
    document.documentElement.setAttribute('data-font', next);
    localStorage.setItem('lw-font', next);
    this.updateStates(null, next, null);
  }

  toggleMotion() {
    const current = document.documentElement.getAttribute('data-motion');
    const next = current === 'allow' ? 'reduce' : 'allow';
    document.documentElement.setAttribute('data-motion', next);
    localStorage.setItem('lw-motion', next);
    window.dispatchEvent(new CustomEvent('motionPreferenceChanged', { detail: { state: next } }));
    this.updateStates(null, null, next);
  }

  updateStates(theme, font, motion) {
    if (theme) {
      this.themeToggle.forEach(b => b.setAttribute('aria-pressed', theme === 'light'));
    }

    if (font) {
      const index = this.fontSteps.indexOf(font);
      const setDisabled = (b, off) => {
        b.disabled = off;
        b.style.opacity = off ? '0.3' : '1';
        b.style.cursor = off ? 'not-allowed' : 'pointer';
      };
      this.fontDec.forEach(b => setDisabled(b, index === 0));
      this.fontInc.forEach(b => setDisabled(b, index === this.fontSteps.length - 1));
    }

    if (motion) {
      this.motionToggle.forEach(b => b.setAttribute('aria-pressed', motion === 'reduce'));
    }
  }
}

document.addEventListener('DOMContentLoaded', () => { new A11yManager(); });
