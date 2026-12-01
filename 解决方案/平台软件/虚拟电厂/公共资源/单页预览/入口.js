// 单页交付时也支持把整站公共资源放在当前业务文件夹旁。
(() => {
  const local = new URL('./页头.js', document.currentScript.src);
  const adjacent = new URL('../../公共资源/site.js', document.baseURI);
  const original = new URL(document.getElementById('site-layout').src);
  function showPreview() {
    if (/^Win/i.test(navigator.userAgentData?.platform || navigator.platform)) {
      document.documentElement.dataset.previewOs = 'windows';
    }
    const script = document.createElement('script');
    script.src = local;
    document.head.append(script);
  }
  function start() {
    if (original.pathname === adjacent.pathname) return showPreview();
    const script = document.createElement('script');
    script.src = adjacent;
    script.onerror = showPreview;
    document.head.append(script);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
})();
