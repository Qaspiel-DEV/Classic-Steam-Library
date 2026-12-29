/* Game page "already owned" bar in the 2010 style: a 72px light-green gradient bar, "You already own <game>" at the left and a grey PLAY NOW button at the right.
   Layout and colours are taken from a 2010 capture of the Left 4 Dead 2 store page (bar 940x72, button about 122x34, grey gradient with a green rim).
   Today's page only gives "<game> is already in your Steam library", so the text is rewritten and the button (steam://run/<appid>) is added. Other languages keep their own text. */
(function () {
  if (window.__so10 || !/(^|\.)store\.steampowered\.com$/.test(location.hostname)) return; window.__so10 = 1;
  var M = /^\/app\/(\d+)/.exec(location.pathname);
  var CSS =
    '.game_area_already_owned.page_content{position:relative!important;box-sizing:border-box!important;height:72px!important;min-height:72px!important;padding:0 16px!important;margin:-1px 0 1px!important;border:0!important;border-radius:0!important;' +
    'background:linear-gradient(#384126 0,#384126 1px,#2a340f 1px,#2a340f 2px,#5b6e36 2px,#5b6e36 3px,rgb(81,130,28) 5.3%,rgb(100,150,39) 10.5%,rgb(110,161,43) 15.8%,rgb(114,165,46) 21.1%,rgb(118,168,51) 26.3%,rgb(120,172,49) 31.6%,rgb(123,174,52) 36.8%,rgb(126,177,57) 42.1%,rgb(130,181,63) 47.4%,rgb(132,183,66) 52.6%,rgb(133,185,69) 57.9%,rgb(136,189,73) 63.2%,rgb(140,193,77) 68.4%,rgb(143,196,80) 73.7%,rgb(147,200,84) 78.9%,rgb(152,203,89) 84.2%,rgb(158,201,97) 89.5%,rgb(163,200,96) 94.7%,rgb(166,199,100) 98.2%)!important;box-shadow:none!important;overflow:hidden}' +
    '.game_area_already_owned .game_area_already_owned_ctn{display:block!important;height:72px!important;margin:0!important;padding:0!important;background:none!important}' +
    '.game_area_already_owned .ds_owned_flag,.game_area_already_owned .ds_flag{display:none!important}' +
    '.game_area_already_owned .already_in_library{display:block!important;float:none!important;margin:0!important;padding:0!important;height:72px!important;background:none!important;' +
    'font:14px/72px Arial,Helvetica,sans-serif!important;color:#eef5e0!important;text-transform:none!important;text-align:left!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:760px}' +
    '.so10_play{position:absolute;right:16px;top:19px;width:122px;height:34px;box-sizing:border-box;display:block;text-align:center;' +
    'font:bold 11px/32px Arial,Helvetica,sans-serif;color:#fff!important;text-transform:uppercase;text-decoration:none!important;text-shadow:0 1px 1px rgba(0,0,0,.55);' +
    'background:linear-gradient(#b1b3a5 0,#a8a698 25%,#9a9585 50%,#868278 75%,#787d72 100%);border:1px solid #6f9a3a;border-top-color:#c4eb9a;border-left-color:#b2de86;border-right-color:#b2de86;' +
    'box-shadow:0 0 0 1px #5a8527,0 2px 4px 1px rgba(60,100,20,.4)}' +
    '.so10_play:hover{background:linear-gradient(#c3c5b7 0,#b9b7a9 25%,#aaa597 50%,#97938a 75%,#898f83 100%);color:#fff!important}' +
    '.so10_play:active{background:linear-gradient(#787d72,#9a9585);line-height:34px}';
  CSS += '.platform_img.linux{background-image:url(https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/rec2014/img/images/v5/platforms/platform_linux.png)!important;background-repeat:no-repeat!important;background-size:22px 22px!important}.game_area_purchase_platform{display:flex!important;align-items:center;gap:0!important;column-gap:0!important}.game_area_purchase_platform .platform_img{margin:0 1px 0 0!important;flex:none}.game_area_purchase_platform:has(.platform_img.win):has(.platform_img.mac)::before,.game_area_purchase_platform:has(.platform_img.win):has(.platform_img.linux)::before,.game_area_purchase_platform:has(.platform_img.mac):has(.platform_img.linux)::before{content:"";display:block;flex:none;width:72px;height:22px;margin-right:1px;background:url(https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/platform_steamplay.png) no-repeat}';
  var st = document.createElement('style'); st.id = 'so10css'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st);
  function fix() {
    var bar = M && document.querySelector('.game_area_already_owned.page_content'); if (!bar || bar.getAttribute('data-so10')) return;
    var t = bar.querySelector('.already_in_library'); if (!t) return;
    bar.setAttribute('data-so10', '1');
    var m = /^(.*?)\s+is already in your Steam library\s*$/i.exec(t.textContent.trim());
    if (m) t.textContent = 'You already own ' + m[1];
    var noPlay = document.querySelector('.game_area_dlc_bubble,.game_area_soundtrack_bubble,.game_area_downloadable_content_bubble');
    if (!noPlay && !bar.querySelector('.so10_play')) {
      var a = document.createElement('a'); a.className = 'so10_play'; a.href = 'steam://run/' + M[1]; a.textContent = 'Play Now'; bar.appendChild(a);
    }
    // 2010: the green bar sits directly under the grey box, above the Follow / Ignore / View Your Queue row
    var qo = document.querySelector('.queue_overflow_ctn');
    if (qo && qo.parentElement && bar.parentElement === qo.parentElement && bar.nextElementSibling !== qo && qo.previousElementSibling !== bar) qo.parentElement.insertBefore(bar, qo);
    setBtn();
    moveActivity();
  }
  // 2010: "My Activity" was a panel at the top of the right column, not a full-width row under the buttons
  function moveActivity() {
    var my = document.getElementById('my_activity'), rc = document.querySelector('.rightcol.game_meta_data');
    if (!my || !rc || my.parentElement === rc) return;
    var old = my.parentElement, first = null;
    for (var i = 0; i < rc.children.length; i++) { if (rc.children[i].classList.contains('block')) { first = rc.children[i]; break; } }
    if (!first) return;
    rc.insertBefore(my, first); if (old) old.classList.add('so10_oldrow');
    // the same hours are in the panel now: drop the modern "6.8 hours played" line from the relevance box
    [].forEach.call(rc.querySelectorAll('.reason.info'), function (p) { if (/hours? played/i.test(p.textContent)) { p.classList.add('so10_hide'); var h = p.nextElementSibling; if (h && h.tagName === 'HR') h.classList.add('so10_hide'); } });
  }
  // PLAY NOW or INSTALL: the store page cannot see what is installed, so the Library window sends the list of installed app ids (see libraryroot.custom.js)
  function setBtn() {
    var a = document.querySelector('.so10_play'); if (!a || !M) return;
    var inst = window.__st11inst, yes = !inst || inst.indexOf(+M[1]) >= 0;   // unknown yet: Play Now
    var t = yes ? 'Play Now' : 'Install', h = (yes ? 'steam://run/' : 'steam://install/') + M[1];
    if (a.textContent !== t) a.textContent = t;
    if (a.getAttribute('href') !== h) a.setAttribute('href', h);
  }
  window.__st11setinst = function (list) { window.__st11inst = list; setBtn(); };
  if (window.__st11pend) window.__st11setinst(window.__st11pend);
  fix(); document.addEventListener('DOMContentLoaded', fix); new MutationObserver(fix).observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(function () { try { fix(); } catch (e) {} }, 1500);
})();
