import { $ } from './dom';

export function openModal(title: string, html: string) {
  const modal = $('#modal') as HTMLElement;
  const t = modal.querySelector('.modal__title') as HTMLElement;
  const b = modal.querySelector('.modal__body') as HTMLElement;
  t.textContent = title;
  b.innerHTML = html;
  modal.hidden = false;
  document.body.classList.add('scroll-lock');
  (modal.querySelector('.modal__close') as HTMLElement)?.focus();
  // 模态内的锚点用新标签打开，避免离开当前长页
  b.querySelectorAll('a[href^="http"]').forEach((a) => {
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener');
  });
}

export function closeModal() {
  const modal = $('#modal') as HTMLElement;
  modal.hidden = true;
  document.body.classList.remove('scroll-lock');
}

export function initModal() {
  const modal = $('#modal') as HTMLElement;
  if (!modal) return;
  modal.querySelector('.modal__backdrop')?.addEventListener('click', closeModal);
  modal.querySelector('.modal__close')?.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}
