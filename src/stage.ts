// Keep viewport units, media queries and scroll animations in one desktop coordinate system.
const url = new URL(location.href);
if (url.searchParams.has('flat') || (window !== window.parent && url.searchParams.has('desktop-frame'))) {
  void import('./main');
} else {
  const width = 1600, height = 900;
  const frame = document.createElement('iframe');
  frame.title = document.title;
  frame.width = String(width);
  frame.height = String(height);
  frame.style.cssText = 'position:absolute;left:50%;top:50%;border:0;transform-origin:center';
  document.documentElement.style.cssText = 'height:100%;overflow:hidden;background:#19251e';
  document.body.style.cssText = 'position:fixed;inset:0;margin:0;overflow:hidden';
  function fit() {
    const scale = Math.min(document.body.clientWidth / width, document.body.clientHeight / height);
    frame.style.transform = 'translate(-50%, -50%) scale(' + scale + ')';
  }
  fit();
  new ResizeObserver(fit).observe(document.body);
  url.searchParams.set('desktop-frame','1');
  frame.src = url.href;
  document.body.replaceChildren(frame);
  // Let the letterbox margins scroll the same story as the visible frame.
  window.addEventListener('wheel', e => {
    if (e.ctrlKey || !e.deltaY || !frame.contentWindow) return;
    const wheel = new WheelEvent('wheel', {
      deltaY: e.deltaY, deltaMode: e.deltaMode, cancelable: true, bubbles: true
    });
    if (frame.contentWindow.dispatchEvent(wheel)) {
      frame.contentWindow.scrollBy(0, e.deltaY * [1, 16, height][e.deltaMode]);
    }
  }, { passive:true });
  window.addEventListener('hashchange', () => {
    if (frame.contentWindow) frame.contentWindow.location.hash = location.hash;
  });
}
export {};
