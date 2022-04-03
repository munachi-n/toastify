class Toastify {
  constructor(options = {}) {
    this.text = options.text || 'Hello!';
    this.duration = options.duration || 3000;
    this.selector = options.selector || document.body;
  }
  showToast() {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = this.text;
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #333;
      color: #fff;
      padding: 16px 24px;
      border-radius: 4px;
      z-index: 9999;
    `;
    this.selector.appendChild(toast);
    setTimeout(() => toast.remove(), this.duration);
  }
}
export default Toastify;
