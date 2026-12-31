// Marks the in-game overlay popups (Settings, Clock, Notes, Game Overview, Game Servers, the web browser, Recordings & Screenshots) so overlaywin2010.css can style them.
// The style sheet used to find them with html:has(.PopupFullWindow...), but because that sheet is loaded into every window, every web page paid for it: on community lists with
// hundreds of tiles each added tile took tens of milliseconds to restyle. A class on <html> costs nothing.
(function () {
  if (window.__stpop) return; window.__stpop = 1;
  if (!/(^|\.)steamloopback\.host$/.test(location.hostname)) return;
  var A = '.PopupFullWindow:is(.Settings, .OverlayTimer, .GameNotes, .GameOverview, .OverlayServerBrowser, [class*="OverlayBrowser"])',
      B = '.PopupFullWindow:is(.Settings, .OverlayTimer, .GameNotes, .GameOverview, .OverlayServerBrowser, .ScreenshotManager, [class*="OverlayBrowser"])',
      C = '.PopupFullWindow.ScreenshotManager', pending = 0;
  function mark() {
    pending = 0;
    var d = document.documentElement, a = !!document.querySelector(A), b = !!document.querySelector(B), c = !!document.querySelector(C);
    if (d.classList.contains('stpopA') !== a) d.classList.toggle('stpopA', a);
    if (d.classList.contains('stpopB') !== b) d.classList.toggle('stpopB', b);
    if (d.classList.contains('stpopC') !== c) { d.classList.toggle('stpopC', c); d.classList.toggle('stpop2', c); }
    var any = a || b || c; if (d.classList.contains('stpop') !== any) d.classList.toggle('stpop', any);
  }
  function soon() { if (!pending) { pending = 1; requestAnimationFrame(mark); } }
  new MutationObserver(soon).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  mark();
})();
