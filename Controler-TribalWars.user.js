// ==UserScript==
// @name         Controler - Tribal Wars
// @namespace    https://controler.tw/
// @version      4.6.3
// @updateURL    https://raw.githubusercontent.com/lcscfc-dot/controller-tw/main/Controler-TribalWars.user.js
// @downloadURL  https://raw.githubusercontent.com/lcscfc-dot/controller-tw/main/Controler-TribalWars.user.js
// @description  Utilitários para o Tribal Wars: torres, igreja, simulador, tag e mais
// @author       Lucas
// @icon         data:image/png;base64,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
// @icon64       data:image/png;base64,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
// @match        https://*.tribalwars.com.br/game.php*
// @match        https://*.tribalwars.com.pt/game.php*
// @match        https://*.tribalwars.net/game.php*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  if (window.__CONTROLER_TW__) return;
  if (typeof window.game_data === 'undefined') return;
  window.__CONTROLER_TW__ = true;

  const GD = window.game_data;
  const VERSION = '4.6.3';

  /* ======================================================================
   *  Utilitários
   * ==================================================================== */
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };

  function h(tag, props, kids) {
    const e = document.createElement(tag);
    if (tag === 'button' && !(props && props.type)) e.type = 'button';   // dentro de <form> do jogo não pode enviar o formulário (recarregava a página)
    if (props) {
      for (const k in props) {
        const v = props[k];
        if (v == null || v === false) continue;
        if (k === 'class') e.className = v;
        else if (k === 'style') { if (typeof v === 'string') e.style.cssText = v; else Object.assign(e.style, v); }
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') e.addEventListener(k.slice(2), v);
        else if (k === 'html') e.innerHTML = v;
        else if (k === 'text') e.textContent = v;
        else if (k === 'value') e.value = v;
        else if (k === 'checked') e.checked = !!v;
        else e.setAttribute(k, v === true ? '' : v);
      }
    }
    const flat = [];
    (function walk(a) { (Array.isArray(a) ? a : [a]).forEach(c => { if (Array.isArray(c)) walk(c); else flat.push(c); }); })(kids == null ? [] : kids);
    flat.forEach(c => {
      if (c == null || c === false) return;
      e.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c)));
    });
    return e;
  }

  const fmt = n => Number(n).toLocaleString('pt-BR');
  const uid = () => Math.random().toString(36).slice(2, 9);
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const debounce = (fn, ms) => { let t; return function () { clearTimeout(t); t = setTimeout(() => fn.apply(this, arguments), ms); }; };
  const hexA = (hex, a) => {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
    if (!m) return 'rgba(192,21,47,' + a + ')';
    const n = parseInt(m[1], 16);
    return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  };

  function toast(msg, type) {
    const t = h('div', { class: 'ctl-toast ' + (type || '') }, msg);
    document.body.appendChild(t);
    setTimeout(() => t.classList.add('show'), 10);
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 3400);
  }

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      const ta = h('textarea', { style: 'position:fixed;left:-9999px;top:0' });
      ta.value = text; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (_) { /* ignore */ }
      ta.remove(); return ok;
    }
  }

  // Arrastar janelas/ícone: um único par de listeners globais
  const DRAG = { cur: null };
  window.addEventListener('mousemove', e => {
    const d = DRAG.cur; if (!d) return;
    const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
    if (!d.moved && Math.abs(dx) + Math.abs(dy) < 4) return;
    d.moved = true;
    const t = d.target;
    const maxW = d.abs ? document.documentElement.scrollWidth : window.innerWidth;
    const maxH = d.abs ? document.documentElement.scrollHeight : window.innerHeight;
    const left = Math.max(0, Math.min(maxW - t.offsetWidth, d.ox + dx));
    const top = Math.max(0, Math.min(maxH - t.offsetHeight, d.oy + dy));
    t.style.left = left + 'px'; t.style.top = top + 'px'; t.style.right = 'auto'; t.style.bottom = 'auto';
  });
  window.addEventListener('mouseup', () => {
    const d = DRAG.cur; if (!d) return;
    DRAG.cur = null;
    if (d.moved) { if (d.onEnd) d.onEnd(parseInt(d.target.style.left, 10), parseInt(d.target.style.top, 10)); }
    else if (d.onClick) d.onClick();
  });
  function makeDraggable(handle, target, onEnd, onClickNoDrag, abs) {
    handle.addEventListener('mousedown', e => {
      if (e.button !== 0) return;
      if (e.target.closest && e.target.closest('button,input,textarea,select,a,label')) return;
      const r = target.getBoundingClientRect();
      DRAG.cur = { target, onEnd, onClick: onClickNoDrag, abs, sx: e.clientX, sy: e.clientY, ox: r.left + (abs ? window.pageXOffset : 0), oy: r.top + (abs ? window.pageYOffset : 0), moved: false };
      e.preventDefault();
    });
  }

  function whenTWMap(cb, tries) {
    tries = tries == null ? 60 : tries;
    if (window.TWMap && (TWMap.mapHandler || (TWMap.map && TWMap.map.handler))) return cb();
    if (tries <= 0) return;
    setTimeout(() => whenTWMap(cb, tries - 1), 300);
  }

  const linkBase = () => GD.link_base_pure || ('/game.php?village=' + (GD.village && GD.village.id) + '&screen=');

  /* Dados públicos do mundo (aldeias/jogadores) — carregados só quando preciso */
  const WORLD = {
    d: null, p: null,
    async get(u) { const r = await fetch(u, { credentials: 'same-origin' }); if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); },
    load() {
      if (this.d && Date.now() - this.d.t < 20 * 60 * 1000) return Promise.resolve(this.d);
      if (this.p) return this.p;
      this.p = (async () => {
        const w = { t: Date.now(), villages: new Map(), byId: new Map(), players: new Map(), ok: false };
        try {
          const [vt, pt] = await Promise.all([this.get(location.origin + '/map/village.txt'), this.get(location.origin + '/map/player.txt')]);
          vt.split('\n').forEach(l => { const p = l.split(','); if (p.length >= 5) { const o = { id: p[0], player: p[4], xy: p[2] + '|' + p[3] }; w.villages.set(o.xy, o); w.byId.set(p[0], o); } });
          pt.split('\n').forEach(l => { const p = l.split(','); if (p.length >= 3) w.players.set(p[0], { ally: p[2] }); });
          w.ok = w.villages.size > 0;
        } catch (e) { console.warn('[Controler] world data', e); }
        this.d = w; this.p = null;
        return w;
      })();
      return this.p;
    }
  };

  /* ======================================================================
   *  Estado persistente
   * ==================================================================== */
  const UNITS = [
    ['spear', 'Lanceiro'], ['sword', 'Espadachim'], ['axe', 'Bárbaro'], ['archer', 'Arqueiro'],
    ['spy', 'Explorador'], ['light', 'Cav. leve'], ['marcher', 'Arq. a cavalo'], ['heavy', 'Cav. pesada'],
    ['ram', 'Aríete'], ['catapult', 'Catapulta'], ['knight', 'Paladino'], ['snob', 'Nobre'], ['militia', 'Milícia']
  ];
  // Tabela oficial InnoGames (fixa). ODA = pontos do ATACANTE por tropa do defensor morta; ODD = do DEFENSOR por tropa do atacante morta.
  const OD = {
    oda: { spear: 4, sword: 5, axe: 1, archer: 5, spy: 1, light: 5, marcher: 6, heavy: 23, ram: 4, catapult: 12, knight: 40, snob: 200, militia: 4 },
    odd: { spear: 1, sword: 2, axe: 4, archer: 2, spy: 2, light: 13, marcher: 12, heavy: 15, ram: 8, catapult: 10, knight: 20, snob: 200, militia: 0 }
  };
  // minutos por campo (base) de cada unidade
  const UNIT_MIN = { spear: 18, sword: 22, axe: 18, archer: 18, spy: 9, light: 10, marcher: 10, heavy: 11, ram: 30, catapult: 30, knight: 10, snob: 35 };

  const MOD_IDS = ['reservas', 'coords', 'visao', 'od', 'igreja', 'torre', 'sim', 'tags'];
  const MOD_DEFAULT_ON = { visao: true, od: true };
  const STATE_KEY = 'ctl_state_v3';
  const state = (() => {
    const saved = LS.get(STATE_KEY, {}) || {};
    const sm = saved.mods || {};
    const mods = {};
    MOD_IDS.forEach(id => { mods[id] = { on: sm[id] ? !!sm[id].on : !!MOD_DEFAULT_ON[id] }; });
    return { win: saved.win || null, mods, theme: saved.theme || 'claude', iconSize: +saved.iconSize || 0 };
  })();
  const THEMES = {
    claude: { n: 'Salmão Claude', main: '#c6613f', dark: '#a14a2d', g1: '#d97757', ink: '#3b2a22', t1: '#f7e9e1', t2: '#ecd3c6', mute: '#8f7366', b1: '#fdf8f4', b2: '#faf0ea', rgb: '198,97,63' },
    vinho: { n: 'Vinho suave', main: '#8b3a4a', dark: '#6b2a38', g1: '#a8505f', ink: '#3a1c23', t1: '#f3e4e7', t2: '#e8d0d5', mute: '#8a6a72', b1: '#fdf8f8', b2: '#faf1f2', rgb: '139,58,74' },
    salmao: { n: 'Salmão', main: '#c8604d', dark: '#a24636', g1: '#e07a65', ink: '#4a2218', t1: '#fbe9e4', t2: '#f3d3ca', mute: '#94705f', b1: '#fffaf8', b2: '#fdf1ed', rgb: '200,96,77' },
    laranja: { n: 'Laranja', main: '#cf6a1c', dark: '#a65210', g1: '#e8843a', ink: '#3f2410', t1: '#fbeedc', t2: '#f2dcc0', mute: '#8d7352', b1: '#fffbf5', b2: '#fdf4e6', rgb: '207,106,28' },
    classico: { n: 'Vinho clássico', main: '#6d0f20', dark: '#5a0c1b', g1: '#8e1a2f', ink: '#3b0a14', t1: '#efdadf', t2: '#e3c6cd', mute: '#86606a', b1: '#fcf6f7', b2: '#f8eef0', rgb: '109,15,32' }
  };
  function applyTheme() {
    const t = THEMES[state.theme] || THEMES.claude;
    let s = document.getElementById('ctl-theme');
    if (!s) { s = document.createElement('style'); s.id = 'ctl-theme'; (document.head || document.documentElement).appendChild(s); }
    s.textContent = ':root{--c-main:' + t.main + ';--c-dark:' + t.dark + ';--c-g1:' + t.g1 + ';--c-ink:' + t.ink + ';--c-t1:' + t.t1 + ';--c-t2:' + t.t2 + ';--c-mute:' + t.mute + ';--c-b1:' + t.b1 + ';--c-b2:' + t.b2 + ';--rgb:' + t.rgb + '}';
  }
  const saveState = () => LS.set(STATE_KEY, state);

  /* ======================================================================
   *  CSS  (vinho e branco — contornos sutis, cantos arredondados)
   * ==================================================================== */
  const CSS = `
  #ctl-icon{position:fixed;z-index:5;width:28px;height:28px;border-radius:7px;background:linear-gradient(var(--c-g1),var(--c-dark));border:1px solid rgba(255,255,255,.45);box-shadow:0 1px 4px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;cursor:pointer;user-select:none;-webkit-user-select:none;box-sizing:border-box;padding:0}
  #ctl-icon:hover{filter:brightness(1.2)}
  #ctl-icon svg{width:84%;height:84%;pointer-events:none}
  #ctl-icon .ctl-dot{position:absolute;right:-3px;top:-3px;width:8px;height:8px;border-radius:50%;background:#fff;border:1px solid var(--c-main);display:none;box-sizing:border-box}
  #ctl-icon.on .ctl-dot{display:block}
  .ctl-win{position:fixed;z-index:99991;background:#fff;border:1px solid rgba(var(--rgb),.55);border-radius:14px;box-shadow:0 10px 30px rgba(40,0,10,.45);font:13px/1.35 Verdana,Arial,sans-serif;color:var(--c-ink);box-sizing:border-box;overflow:hidden}
  .ctl-win *{box-sizing:border-box}
  .ctl-theme-sel{border:1px solid rgba(var(--rgb),.4);border-radius:7px;background:#fff;color:var(--c-main);font:11px Verdana,Arial,sans-serif;padding:3px 4px}
  .ctl-head{display:flex;align-items:center;gap:8px;padding:10px 12px;background:linear-gradient(var(--c-g1),var(--c-dark));cursor:move;font-weight:bold;letter-spacing:.7px;text-transform:uppercase;color:#fff;user-select:none;-webkit-user-select:none}
  .ctl-head .ctl-t{flex:1}
  .ctl-head svg{width:20px;height:20px}
  .ctl-x{cursor:pointer;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.08);color:#fff;width:24px;height:24px;border-radius:7px;font-size:16px;line-height:20px;padding:0}
  .ctl-x:hover{background:#fff;color:var(--c-main)}
  .ctl-body{padding:10px 12px}
  .ctl-btn{cursor:pointer;border:1px solid rgba(var(--rgb),.6);background:linear-gradient(var(--c-g1),var(--c-dark));color:#fff;border-radius:8px;padding:5px 11px;font:bold 12px Verdana,Arial,sans-serif}
  .ctl-btn:hover{filter:brightness(1.15)}
  .ctl-btn:disabled{opacity:.4;cursor:not-allowed;filter:none}
  .ctl-btn.alt{background:#fff;color:var(--c-main);border:1px solid rgba(var(--rgb),.55)}
  .ctl-btn.alt:hover{background:var(--c-b2);filter:none}
  .ctl-btn.dark{background:linear-gradient(var(--c-dark),var(--c-dark));border-color:rgba(53,7,26,.7)}
  .ctl-btn.sm{padding:3px 8px;font-size:11px}
  .ctl-sw{position:relative;display:inline-block;width:38px;height:20px;flex:0 0 auto}
  .ctl-sw input{opacity:0;width:0;height:0;position:absolute}
  .ctl-sw .s{position:absolute;inset:0;background:var(--c-t2);border-radius:20px;cursor:pointer;transition:.15s}
  .ctl-sw .s:before{content:"";position:absolute;width:14px;height:14px;left:3px;top:3px;background:#fff;border-radius:50%;transition:.15s;box-shadow:0 1px 2px rgba(0,0,0,.35)}
  .ctl-sw input:checked+.s{background:var(--c-g1)}
  .ctl-sw input:checked+.s:before{transform:translateX(18px)}
  .ctl-row{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--c-t1)}
  .ctl-row:last-child{border-bottom:0}
  .ctl-row .ico{width:28px;height:28px;border-radius:9px;background:var(--c-main);color:#fff;display:flex;align-items:center;justify-content:center;flex:0 0 auto}
  .ctl-row .ico svg{width:16px;height:16px}
  .ctl-row .inf{flex:1;min-width:0}
  .ctl-row .inf b{display:block;color:var(--c-dark);font-size:12.5px}
  .ctl-row .inf span{font-size:10.5px;color:var(--c-mute)}
  .ctl-col{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:10px;color:var(--c-mute)}
  .ctl-foot{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:8px 12px;border-top:1px solid var(--c-t1);background:var(--c-b1);font-size:11px;color:var(--c-mute)}
  .ctl-foot .sp{flex:1}
  .ctl-toast{position:fixed;left:50%;bottom:60px;transform:translate(-50%,20px);opacity:0;transition:.25s;z-index:100000;background:var(--c-main);color:#fff;border-radius:10px;padding:8px 14px;font:12px Verdana,Arial,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.4);max-width:80vw}
  .ctl-toast.show{opacity:1;transform:translate(-50%,0)}
  .ctl-gdot{display:inline-block;box-sizing:border-box;width:13px;height:13px;border-radius:50%;margin-left:8px;vertical-align:middle;cursor:pointer;background:var(--c-main);border:2px solid rgba(255,255,255,.96);box-shadow:0 0 0 1px rgba(var(--rgb),.7),0 1px 3px rgba(0,0,0,.35)}
  .ctl-gdot.off{background:#fff}
  .ctl-gbtn{display:inline-flex;align-items:center;gap:6px;vertical-align:middle;margin-left:8px;padding:4px 11px;background:linear-gradient(var(--c-g1),var(--c-dark));color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:8px;box-shadow:0 1px 3px rgba(0,0,0,.35);font:bold 12px Verdana,Arial,sans-serif;cursor:pointer;user-select:none;-webkit-user-select:none;text-shadow:none}
  .ctl-gbtn:hover{filter:brightness(1.15)}
  .ctl-gbtn svg{width:14px;height:14px}
  .ctl-gbtn.act{background:#fff;color:var(--c-main);border-color:rgba(var(--rgb),.6)}
  #ctl-coords,#ctl-igreja,#ctl-torre{width:330px;height:min(610px,calc(100vh - 30px));display:flex;flex-direction:column}
  #ctl-igreja,#ctl-torre{height:auto;max-height:min(610px,calc(100vh - 30px))}
  .ctl-win.flex .ctl-body{flex:1;overflow:auto;min-height:0}
  .ctl-box{border:1px solid var(--c-t1);border-radius:10px;background:var(--c-b1);padding:8px;margin-bottom:8px}
  .ctl-box h4{margin:0 0 6px 0;font-size:12px;color:var(--c-main)}
  .ctl-line{display:flex;align-items:center;gap:6px}
  .ctl-line .sp{flex:1}
  .ctl-grp{display:flex;align-items:center;gap:5px;padding:4px 5px;border:1px solid var(--c-t1);border-radius:8px;margin-top:4px;background:#fff;cursor:pointer}
  .ctl-grp.act{border-color:rgba(var(--rgb),.6);box-shadow:inset 3px 0 0 var(--c-main);background:var(--c-b2)}
  .ctl-grp .nm{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .ctl-grp input[type=color],.ctl-colorin{width:22px;height:20px;padding:0;border:1px solid rgba(var(--rgb),.5);border-radius:5px;background:none;cursor:pointer}
  .ctl-ib{cursor:pointer;border:1px solid var(--c-t2);background:#fff;color:var(--c-main);border-radius:6px;width:24px;height:22px;padding:0;font-size:12px;line-height:20px}
  .ctl-ib:hover{background:var(--c-b2)}
  .ctl-ib.off{opacity:.4}
  .ctl-input{width:100%;border:1px solid var(--c-t2);border-radius:7px;padding:4px 6px;background:#fff;font:12px Verdana,Arial,sans-serif;color:var(--c-ink)}
  .ctl-ta{width:100%;border:1px solid var(--c-t2);border-radius:7px;padding:5px 6px;background:#fff;font:11px Consolas,monospace;color:var(--c-ink);resize:none}
  .ctl-plist{max-height:215px;overflow:auto;padding-right:4px}
  .ctl-pl{padding:5px 0 7px;border-bottom:1px solid var(--c-t1)}
  .ctl-pl:last-child{border-bottom:0}
  .ctl-pl .nm{display:block;font-weight:bold;color:var(--c-dark);margin-bottom:4px;word-break:break-all}
  .ctl-pl .nm small{font-weight:normal;color:var(--c-mute)}
  .ctl-pl .bt{display:flex;gap:6px}
  .ctl-pl .bt .ctl-btn{flex:1}
  .ctl-rect{position:fixed;z-index:99980;border:1px dashed #c0152f;border-radius:4px;background:rgba(192,21,47,.16);pointer-events:none}
  .ctl-rect.del{border-color:#fff;background:rgba(0,0,0,.3)}
  .ctl-selbox{position:absolute;z-index:1000;pointer-events:none;box-sizing:border-box;border:2px solid #c0152f;border-radius:3px}
  body.ctl-selecting #map_container,body.ctl-selecting #map_container *,body.ctl-selecting #map,body.ctl-selecting #map *{cursor:crosshair!important}
  #ctl-res-overlay{position:fixed;inset:0;z-index:99992;background:rgba(30,0,8,.5);display:flex;align-items:center;justify-content:center}
  #ctl-res{position:relative;width:min(720px,94vw);max-height:92vh;overflow:auto}
  #ctl-res .ctl-head{cursor:default}
  .ctl-sec{border:1px solid var(--c-t1);border-radius:10px;background:#fff;padding:10px 12px;margin-bottom:10px}
  .ctl-sec h4{margin:0 0 8px 0;color:var(--c-main);font-size:13px;text-transform:uppercase;letter-spacing:.4px}
  .ctl-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
  .ctl-grid3 label{display:block;font-weight:bold;font-size:12px;margin-bottom:3px;color:var(--c-dark)}
  .ctl-stat{border:1px solid var(--c-t1);border-radius:10px;padding:8px;text-align:center;background:var(--c-b1)}
  .ctl-stat small{display:block;font-size:10px;letter-spacing:.5px;color:var(--c-mute);font-weight:bold}
  .ctl-stat b{font-size:18px;color:var(--c-main)}
  .ctl-info{border:1px solid var(--c-t2);background:var(--c-b2);color:var(--c-dark);border-radius:10px;padding:7px 10px;font-size:12px;margin:8px 0 0 0}
  .ctl-info.err{background:var(--c-main);border-color:var(--c-main);color:#fff}
  .ctl-info.ok{background:#fff;border:1px solid rgba(var(--rgb),.6);color:var(--c-main);font-weight:bold}
  .ctl-ovr{display:flex;align-items:center;gap:10px;border:1px solid var(--c-t1);border-radius:10px;padding:8px 10px;margin:8px 0;background:var(--c-b1)}
  .ctl-ovr .tx{flex:1;font-size:12px}
  .ctl-ovr .tx b{display:block;color:var(--c-dark)}
  .ctl-log{max-height:190px;overflow:auto;font:11px Consolas,monospace;background:#fff;border:1px solid var(--c-t1);border-radius:8px;padding:5px 7px;margin-top:8px;white-space:pre-wrap}
  .ctl-log .ok{color:var(--c-main);font-weight:bold}.ctl-log .no{color:#8a8a8a}.ctl-log .wr{color:#b0546a}
  .ctl-swap{position:fixed;z-index:99985;width:24px;height:24px;border-radius:50%;background:radial-gradient(#a82038,var(--c-dark));border:1px solid rgba(255,255,255,.55);box-shadow:0 1px 4px rgba(0,0,0,.55);cursor:pointer;display:none;align-items:center;justify-content:center;transition:transform .08s}
  .ctl-swap:hover{filter:brightness(1.2);transform:scale(1.08)}
  .ctl-swap.busy{opacity:.7;pointer-events:none}
  .ctl-swap.busy svg{animation:ctlspin .6s linear infinite}
  @keyframes ctlspin{to{transform:rotate(360deg)}}
  .ctl-swap svg{width:14px;height:14px;pointer-events:none}
  .ctl-swap .tip{position:absolute;left:29px;top:2px;white-space:nowrap;background:var(--c-main);color:#fff;border-radius:6px;padding:2px 7px;font:11px Verdana,Arial,sans-serif;display:none}
  .ctl-swap:hover .tip{display:block}
  table.ctl-tg-t input[type=checkbox]:not(.tg-chk){display:none!important}
  .ctl-rad-canvas{position:fixed;left:0;top:0;pointer-events:none;z-index:60}
  .ctl-lvl{display:flex;gap:6px;align-items:center}
  .ctl-lvl select{border:1px solid var(--c-t2);border-radius:7px;padding:3px 4px;background:#fff;color:var(--c-ink);font:12px Verdana,Arial,sans-serif}
  .ctl-chip{display:inline-flex;align-items:center;gap:4px;margin:2px 3px 0 0;padding:2px 4px 2px 7px;border:1px solid var(--c-t1);border-radius:8px;background:#fff;font-size:11px}
  .ctl-chip i{display:inline-block;width:9px;height:9px;border-radius:50%}
  .ctl-chip button{border:0;background:none;color:var(--c-main);cursor:pointer;font-size:13px;line-height:1;padding:0 2px}

  .ctl-body.fx{display:flex;flex-direction:column;overflow:hidden!important}
  .ctl-body.fx>.ctl-box{flex:none}
  .ctl-body.fx>.ctl-box.grow{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
  .ctl-body.fx .ctl-plist{flex:1;min-height:0;max-height:none}
  .ctl-glist{max-height:104px;overflow:auto;padding-right:3px}
  .ctl-odbar{display:flex;gap:8px;margin:4px 0 8px 0;flex-wrap:nowrap;max-width:100%}
  .ctl-odc{flex:1 1 0;min-width:0;display:flex;align-items:center;gap:7px;padding:3px 9px;border-radius:6px;background:#fbf6ea;border:1px solid rgba(160,120,60,.3);font:12px Verdana,Arial,sans-serif;white-space:nowrap}
  .ctl-odc .ic{width:18px;height:18px;display:flex;align-items:center;justify-content:center;flex:none}
  .ctl-odc .ic img,.ctl-odc .ic svg{width:16px;height:16px}
  .ctl-odc small{display:inline;font-size:11px;color:#6b5a3e;font-weight:normal;text-transform:none;letter-spacing:0}
  .ctl-odc small:after{content:":"}
  .ctl-odc b{font-size:13px;margin-left:auto}
  .ctl-odc .tx{display:flex;align-items:baseline;gap:6px;flex:1;justify-content:space-between}
  .ctl-odc.oda{color:#b81818}.ctl-odc.odd{color:#1f56c8}
  #ctl-sim{font:12px Verdana,Arial,sans-serif;color:var(--c-ink);background:#fff;border:1px solid rgba(var(--rgb),.45);border-radius:14px;margin:0 0 14px 0;box-shadow:0 2px 8px rgba(40,0,10,.15);overflow:hidden}
  #ctl-sim *{box-sizing:border-box}
  #ctl-sim .sm-head{display:flex;align-items:center;gap:8px;padding:9px 14px;background:linear-gradient(var(--c-g1),var(--c-dark));color:#fff;font-weight:bold;font-size:14px}
  #ctl-sim .sm-head svg{width:18px;height:18px}
  #ctl-sim .sm-head .sp{flex:1}
  #ctl-sim .sm-head a{color:#fff;font-weight:normal;font-size:11.5px;opacity:.85;cursor:pointer;text-decoration:underline}
  #ctl-sim .sm-body{padding:12px 14px;background:var(--c-b1)}
  #ctl-sim.col .sm-body{display:none}
  #ctl-sim select,#ctl-sim input{font-family:Verdana,Arial,sans-serif}
  .sm-bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px;border:1px solid var(--c-t1);border-radius:10px;background:#fff;margin-bottom:10px}
  .sm-bar .sp{flex:1}
  .sm-bar select{border:1px solid var(--c-t2);border-radius:7px;padding:3px 4px;background:#fff;color:var(--c-ink);font-size:12px}
  .sm-cols{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .sm-card{background:#fff;border:1px solid var(--c-t1);border-radius:10px;overflow:hidden}
  .sm-card.att{border-top:3px solid #c01818}.sm-card.def{border-top:3px solid #1f56c8}
  .sm-ch{display:flex;align-items:center;gap:8px;padding:8px 10px 2px 10px}
  .sm-ch b{font-size:14px}
  .sm-card.att .sm-ch b{color:#c01818}.sm-card.def .sm-ch b{color:#1f56c8}
  .sm-pop{font-size:11px;border-radius:10px;padding:1px 8px;background:var(--c-b2);border:1px solid var(--c-t2);color:var(--c-main)}
  .sm-sec{padding:6px 10px}
  .sm-sec h5{margin:0 0 5px 0;font-size:10.5px;letter-spacing:.6px;color:var(--c-mute);text-transform:uppercase;display:flex;align-items:center;gap:8px}
  .sm-sec h5 .sp{flex:1}
  .sm-pills{display:flex;flex-wrap:wrap;gap:5px;align-items:center}
  .sm-pill{cursor:pointer;border:1px solid var(--c-t2);background:#fff;color:var(--c-main);border-radius:7px;padding:2px 8px;font:11.5px Verdana,Arial,sans-serif;user-select:none;display:inline-flex;align-items:center;gap:4px}
  .sm-pill:hover{background:var(--c-b2)}
  .sm-pill.on{background:var(--c-main);color:#fff;border-color:var(--c-main)}
  .sm-pill .pl{border-left:1px solid var(--c-t2);margin-left:3px;padding-left:5px;font-weight:bold}
  .sm-units{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}
  .sm-u{display:flex;align-items:center;border:1px solid var(--c-t1);border-radius:8px;background:#fff;overflow:hidden;height:28px}
  .sm-u button{width:20px;height:100%;border:0;background:var(--c-b1);color:var(--c-main);cursor:pointer;font-size:14px;line-height:1;padding:0}
  .sm-u button:hover{background:var(--c-t1)}
  .sm-u .ui{width:20px;height:20px;margin:0 2px 0 4px;flex:none;object-fit:contain;font-size:9px;color:var(--c-mute);display:flex;align-items:center;justify-content:center}
  .sm-u input{flex:1;min-width:0;width:100%;border:0;text-align:center;font-size:12px;color:var(--c-ink);background:transparent;padding:0;outline:0}
  .sm-opts{margin-top:10px;background:#fff;border:1px solid var(--c-t1);border-radius:10px;padding:8px 10px;display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center}
  .sm-opts .g{display:flex;align-items:center;gap:6px}
  .sm-opts input.n{width:56px;border:1px solid var(--c-t2);border-radius:7px;padding:3px 5px;font-size:12px}
  .sm-res{margin-top:10px;background:#fff;border:1px solid var(--c-t1);border-radius:10px;padding:10px 12px}
  .sm-banner{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  .sm-banner .sp{flex:1}
  .sm-badge{padding:3px 12px;border-radius:12px;font-weight:bold;font-size:12px}
  .sm-badge{display:inline-flex;align-items:center;gap:5px}
  .sm-badge.ok{background:#e7f5ec;color:#1f7a45;border:1px solid #b9dfc8}
  .sm-badge.bad{background:#e6efff;color:#1f56c8;border:1px solid #b8cdf0}
  .sm-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0}
  .sm-st{border:1px solid var(--c-t1);border-radius:10px;padding:8px;text-align:center;background:var(--c-b1)}
  .sm-st small{display:block;font-size:10.5px;color:var(--c-mute)}
  .sm-st b{font-size:15px}
  .sm-tbl{width:100%;border-collapse:collapse;font-size:11px;margin-top:6px}
  .sm-tbl th,.sm-tbl td{border:1px solid var(--c-t1);padding:2px 4px;text-align:center}
  .sm-tbl th{background:var(--c-b2);color:var(--c-main)}
  .sm-tbl td.z{color:#c9b5b9}
  .sm-tbl td.rl{font-weight:bold;text-align:left;color:var(--c-dark)}
  .sm-note{font-size:11.5px;color:var(--c-dark);margin:6px 0;font-style:italic}

  #ctl-sim .ico{display:inline-flex;width:14px;height:14px;flex:none}
  #ctl-sim .ico svg{width:100%;height:100%}
  #ctl-sim .ico.big{width:20px;height:20px}
  .sm-card.att .ico.big{color:#c01818}.sm-card.def .ico.big{color:#1f56c8}
  #ctl-sim .ctl-btn{display:inline-flex;align-items:center;gap:6px}
  #ctl-sim img.ui{width:18px;height:18px;object-fit:contain;flex:none}
  .sm-opts .g img.ui{width:20px;height:20px}
  .sm-opts .g>b{font-size:12px}
  .sm-opts .g>.ico{color:var(--c-mute)}
  .sm-fulls{display:inline-flex;align-items:center;border:1px solid rgba(var(--rgb),.4);border-radius:9px;background:#fff;overflow:hidden}
  .sm-fulls .ctl-btn{border:0;border-radius:0;background:transparent}
  .sm-fulls select{border:0;border-left:1px solid var(--c-t2);padding:6px 4px;background:var(--c-b2);color:var(--c-main)}
  .sm-flags{display:flex;flex-wrap:wrap;gap:4px}
  .sm-flag{width:26px;height:26px;border:1px solid var(--c-t2);border-radius:7px;display:flex;align-items:center;justify-content:center;cursor:pointer;background:#fff;color:var(--c-mute)}
  .sm-flag img{width:20px;height:20px;object-fit:contain}
  .sm-flag.on{border-color:var(--c-main);box-shadow:0 0 0 1px var(--c-main)}
  .sm-flag:hover{background:var(--c-b2)}
  .sm-bpanel{margin-top:8px;border:1px solid var(--c-t1);border-radius:10px;background:var(--c-b1);padding:8px}
  .sm-bgrid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0}
  .sm-bc{display:flex;align-items:center;gap:4px;border:1px solid var(--c-t2);border-radius:8px;background:#fff;padding:2px 6px;min-width:0}
  .sm-bc.on{border-color:var(--c-main)}
  .sm-bc .nm{flex:1;min-width:0;display:flex;align-items:center;gap:5px;cursor:pointer;font-size:11.5px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
  .sm-bc input{width:42px;border:1px solid var(--c-t2);border-radius:6px;text-align:center;font-size:12px;padding:2px}
  .sm-bc i{font-style:normal;color:var(--c-mute);font-size:11px}
  .sm-other{border-top:1px solid var(--c-t1);padding-top:6px}
  .sm-other .cap{font-size:10.5px;color:var(--c-mute);margin-bottom:4px}
  .sm-other select,.sm-other input{border:1px solid var(--c-t2);border-radius:7px;padding:3px 5px;font-size:12px;background:#fff;color:var(--c-ink);max-width:100%}
  .sm-other .ln{display:flex;gap:5px;margin-top:5px;align-items:center;flex-wrap:wrap}
  .sm-chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;align-items:center}
  .sm-chip{display:inline-flex;align-items:center;gap:5px;border-radius:12px;background:var(--c-t1);border:1px solid var(--c-t2);padding:2px 8px;font-size:11px}
  .sm-chip b{cursor:pointer;background:#fff;border-radius:8px;padding:0 5px;font-size:10.5px}
  .sm-chip i{cursor:pointer;font-style:normal;color:#c01818;font-weight:bold}
  .sm-clear{cursor:pointer;font-size:11px;color:var(--c-main);text-decoration:underline;margin-left:4px}
  .sm-sub{font-size:11.5px;color:var(--c-mute)}
  .sm-ftbl{width:100%;border-collapse:collapse;font-size:12px;margin-top:6px}
  .sm-ftbl th{background:#c9a24a22;color:var(--c-main);padding:6px;font-size:11.5px}
  .sm-ftbl td{border-top:1px solid var(--c-t1);padding:6px;text-align:center;vertical-align:middle}
  .sm-ftbl td:nth-child(2) img{vertical-align:middle;margin-right:4px}
  .sm-num{display:inline-block;border:1px solid var(--c-t2);border-radius:12px;padding:1px 9px;font-weight:bold;background:#fff}
  .sm-num.ok{background:#2e9b57;color:#fff;border-color:#2e9b57}
  .sm-dlt{margin-left:6px;background:#fde8e8;color:#c01818;border-radius:6px;padding:0 5px;font-size:10.5px}
  .sm-limpa{display:inline-flex;align-items:center;gap:4px;background:#2e9b57;color:#fff;border-radius:12px;padding:2px 10px;font-weight:bold;font-size:11px}
  .sm-limpa .ico{width:13px;height:13px}
  .sm-rest{display:inline-block;min-width:130px;text-align:left}
  .sm-rest small{margin-left:6px;color:var(--c-mute)}
  .sm-rest .bar{height:5px;border-radius:3px;background:var(--c-t1);margin-top:3px;overflow:hidden}
  .sm-rest .bar i{display:block;height:100%}
  .ctl-cgrid{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}
  .ctl-cs{display:flex;align-items:center;gap:4px;font-size:10.5px;color:var(--c-mute)}
  .ctl-cs input{width:30px;height:20px;padding:0;border:1px solid var(--c-t2);border-radius:5px;background:#fff;cursor:pointer}
  .sm-fpct{display:inline-flex;align-items:center;gap:3px;font-size:11px;color:var(--c-mute)}
  .sm-fpct input{width:42px;border:1px solid var(--c-t2);border-radius:7px;padding:2px 4px;text-align:center;font-size:12px;background:#fff}
  .ctl-isz{font-size:11px;color:var(--c-mute);display:inline-flex;align-items:center;gap:3px}
  .ctl-isz input{width:44px;border:1px solid var(--c-t2);border-radius:7px;padding:2px 4px;font-size:12px;background:#fff;text-align:center}
  #ctl-upd{position:fixed;inset:0;z-index:2147483000;background:rgba(40,25,18,.45);display:flex;align-items:center;justify-content:center;font-family:Verdana,Arial,sans-serif}
  .ctl-upd-card{width:340px;max-width:92vw;background:var(--c-b1);border-radius:14px;border:1px solid rgba(var(--rgb),.5);box-shadow:0 10px 36px rgba(0,0,0,.4);overflow:hidden}
  .ctl-upd-h{background:linear-gradient(var(--c-g1),var(--c-dark));color:#fff;font-weight:700;font-size:14px;padding:10px 14px;display:flex;align-items:center;gap:8px}
  .ctl-upd-h .ico svg{width:18px;height:18px;stroke:#fff;fill:none;stroke-width:2}
  .ctl-upd-b{padding:12px 14px;font-size:12.5px;color:var(--c-ink)}.ctl-upd-b p{margin:0 0 8px}.ctl-upd-b .mut{color:var(--c-mute);font-size:11.5px}
  .ctl-upd-f{display:flex;justify-content:flex-end;gap:8px;padding:0 14px 12px}
  .sm-bt{grid-column:1/-1;font-size:10.5px;letter-spacing:.5px;text-transform:uppercase;color:var(--c-mute);margin-top:2px}
  .sm-spin{width:14px;height:14px;border:2px solid var(--c-t2);border-top-color:var(--c-main);border-radius:50%;animation:smspin .7s linear infinite;display:inline-block}
  @keyframes smspin{to{transform:rotate(360deg)}}
  @keyframes smin{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
  .sm-ftbl tr.in{animation:smin .35s ease-out}
  .sm-est{font-size:10.5px;color:var(--c-mute)}
  .sm-extra{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin-top:6px}
  .sm-extra label{display:flex;flex-direction:column;font-size:10.5px;color:var(--c-mute);gap:2px}
  .sm-extra input,.sm-extra select{border:1px solid var(--c-t2);border-radius:7px;padding:3px 5px;font-size:11.5px;color:var(--c-ink);background:#fff}
  #ctl-tg{margin:8px 0;padding:8px;border:1px solid rgba(var(--rgb),.4);border-radius:12px;background:#fff;font:12px Verdana,Arial,sans-serif;color:var(--c-ink);box-shadow:0 1px 4px rgba(40,0,10,.12);text-align:left}
  #ctl-tg *{box-sizing:border-box}
  .tg-top{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:4px}
  .tg-top .sp{flex:1}
  .tg-pill{padding:2px 10px;border-radius:12px;background:var(--c-b2);border:1px solid var(--c-t2);color:var(--c-main);font-weight:bold}
  .tg-btn{cursor:pointer;border:1px solid var(--c-t2);background:#fff;color:var(--c-dark);border-radius:7px;padding:3px 9px;font:11.5px Verdana}
  .tg-btn:hover{background:var(--c-b2)}
  .tg-seg{display:inline-flex;border:1px solid rgba(var(--rgb),.5);border-radius:8px;overflow:hidden}
  .tg-seg span{padding:3px 10px;cursor:pointer;font-size:11.5px;color:var(--c-main);background:#fff}
  .tg-seg span.on{background:var(--c-main);color:#fff}
  .tg-grp{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:5px 8px;margin-top:5px;border-radius:8px;background:var(--c-b1);border-left:4px solid var(--c,var(--c-main))}
  .tg-grp>b{font-size:11px;min-width:84px;color:var(--c,var(--c-main))}
  .tg-tag{cursor:pointer;border:1px solid var(--c,var(--c-main));color:var(--c,var(--c-main));background:#fff;border-radius:6px;padding:2px 8px;font:11.5px Verdana;user-select:none}
  .tg-tag:hover,.tg-tag.on{background:var(--c,var(--c-main));color:#fff}
  .tg-chk{margin-right:6px;vertical-align:middle}
  tr.ctl-tg-sel>td{background:rgba(192,21,47,.10)!important}
  #ctl-tgcfg{width:420px;max-height:min(620px,calc(100vh - 30px));display:flex;flex-direction:column}
  #ctl-tgcfg .ctl-body{flex:1;overflow:auto;min-height:0}
  .tgc-g{border:1px solid var(--c-t1);border-radius:10px;background:var(--c-b1);padding:8px;margin-bottom:8px;border-left:4px solid var(--c,var(--c-main))}
  .tgc-t{display:flex;gap:5px;align-items:center;margin-top:4px}
  `;

  /* ======================================================================
   *  Ícones SVG
   * ==================================================================== */
  const SVG_EMBLEM = '<svg viewBox="0 0 64 64"><path d="M32 4 L56 12 V30 C56 45 46 55 32 61 C18 55 8 45 8 30 V12 Z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><g stroke="#fff" stroke-linecap="round" fill="#fff"><line x1="19" y1="19" x2="45" y2="45" stroke-width="4.5"/><line x1="45" y1="19" x2="19" y2="45" stroke-width="4.5"/><line x1="36" y1="49" x2="49" y2="36" stroke-width="3.5"/><line x1="15" y1="36" x2="28" y2="49" stroke-width="3.5"/><circle cx="47" cy="47" r="3" stroke="none"/><circle cx="17" cy="47" r="3" stroke="none"/></g></svg>';
  const SVG_SWAP = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a8 8 0 0 1 14-4l2 2"/><path d="M20 4v5h-5"/><path d="M20 13a8 8 0 0 1-14 4l-2-2"/><path d="M4 20v-5h5"/></svg>';
  const st = 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
  const IC = {
    lock: `<svg viewBox="0 0 24 24" ${st}><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" ${st}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
    swap: `<svg viewBox="0 0 24 24" ${st}><path d="M4 11a8 8 0 0 1 14-4l2 2"/><path d="M20 4v5h-5"/><path d="M20 13a8 8 0 0 1-14 4l-2-2"/><path d="M4 20v-5h5"/></svg>`,
    swords: `<svg viewBox="0 0 24 24" ${st}><path d="M5 5l14 14M19 5L5 19M15 19l4-4M5 15l4 4"/></svg>`,
    church: `<svg viewBox="0 0 24 24" ${st}><path d="M12 2v5M10 4h4M6 21V11l6-4 6 4v10M3 21h18M10 21v-5h4v5"/></svg>`,
    tower: `<svg viewBox="0 0 24 24" ${st}><path d="M8 21V9l-2-2V3h3v2h2V3h2v2h2V3h3v4l-2 2v12M3 21h18M11 21v-4h2v4"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" ${st}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>`,
    sim: `<svg viewBox="0 0 24 24" ${st}><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>`,
    tag: `<svg viewBox="0 0 24 24" ${st}><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/></svg>`,
    no: `<svg viewBox="0 0 24 24" ${st}><circle cx="12" cy="12" r="8"/><path d="M6.5 6.5l11 11"/></svg>`,
    home: `<svg viewBox="0 0 24 24" ${st}><path d="M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10"/></svg>`,
    reset: `<svg viewBox="0 0 24 24" ${st}><path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" ${st}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`,
    calc: `<svg viewBox="0 0 24 24" ${st}><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" ${st}><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/></svg>`,
    dice: `<svg viewBox="0 0 24 24" ${st}><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/></svg>`,
    medal: `<svg viewBox="0 0 24 24" ${st}><circle cx="12" cy="9" r="5"/><path d="M8.5 13.5L7 21l5-3 5 3-1.5-7.5"/></svg>`,
    check: `<svg viewBox="0 0 24 24" ${st}><circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" ${st}><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>`,
    axe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21L15 8"/><path d="M13 5c3-2 6-1 7 1-1 3-3 5-6 5z" fill="currentColor"/></svg>',
    sword: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L18 6l1-3-3 1L3 17z" fill="currentColor"/><path d="M7 14l3 3M4 20l2-2"/></svg>'
  };

  /* ======================================================================
   *  MÓDULO: Calculadora ODA/ODD (relatórios)
   * ==================================================================== */
  const od = {
    on: false, obs: null,
    parseSide(tableId, root) {
      const table = typeof tableId === 'string' ? (root || document).querySelector('#' + tableId) : tableId;
      if (!table) return null;
      const rows = Array.from(table.querySelectorAll('tr'));
      const order = [];
      const head = rows.find(r => r.querySelector('[data-unit], img[src*="unit_"]'));
      if (head) {
        Array.from(head.children).forEach(c => {
          let u = null;
          const a = c.querySelector('[data-unit]');
          if (a) u = a.getAttribute('data-unit');
          if (!u) {
            const img = c.querySelector('img');
            const m = img && (img.getAttribute('src') || '').match(/unit_([a-z_]+)\.(?:png|webp|gif)/i);
            if (m) u = m[1];
          }
          order.push(u);
        });
      }
      const first = r => (r.cells && r.cells[0] ? r.cells[0].textContent : '');
      const qtyRow = rows.find(r => /quant|quantity|anzahl/i.test(first(r))) || rows[1];
      const lossRow = rows.find(r => /perd|loss|verlust/i.test(first(r))) || rows[2];
      const read = row => {
        const out = {};
        if (!row) return out;
        Array.from(row.cells).forEach((c, i) => {
          const m = (c.className || '').match(/unit-item-([a-z_]+)/);
          let u = m ? m[1] : null;
          if (!u) { if (i === 0) return; u = order[i]; }
          if (!u) return;
          const n = parseInt((c.textContent || '').replace(/[^\d]/g, ''), 10);
          if (!isNaN(n)) out[u] = n;
        });
        return out;
      };
      return { qty: read(qtyRow), loss: read(lossRow) };
    },
    total(loss, table) {
      let tot = 0;
      UNITS.forEach(([u]) => { tot += (loss[u] || 0) * (table[u] || 0); });
      return tot;
    },
    icon(unit, fallback) {
      const img = document.querySelector('img[src*="unit_' + unit + '."]');
      if (img) return h('img', { src: img.getAttribute('src') });
      return h('span', { html: fallback, style: 'display:inline-flex;width:18px;height:18px' });
    },
    card(cls, label, value, unit, fb) {
      return h('div', { class: 'ctl-odc ' + cls }, [h('span', { class: 'ic' }, [this.icon(unit, fb)]), h('div', { class: 'tx' }, [h('small', null, label), h('b', null, fmt(value))])]);
    },
    render() {
      document.querySelectorAll('.ctl-odbar').forEach(e => e.remove());
      if (!this.on) return;
      const att = this.parseSide('attack_info_att_units');
      const def = this.parseSide('attack_info_def_units');
      const attTbl = document.getElementById('attack_info_att');
      if (!attTbl || !att || !def) return;
      // um só bloco, lado a lado, acima do atacante: ODA (machado, vermelho) e ODD (espada, azul)
      const bar = h('div', { class: 'ctl-odbar' }, [
        this.card('oda', 'ODA do Atacante', this.total(def.loss, OD.oda), 'axe', IC.axe),
        this.card('odd', 'ODD do Defensor', this.total(att.loss, OD.odd), 'sword', IC.sword)
      ]);
      attTbl.parentNode.insertBefore(bar, attTbl);
    },
    tick() {
      if (!this.on) return;
      if (document.getElementById('attack_info_att_units') && !document.querySelector('.ctl-odbar')) this.render();
    },
    enable() {
      this.on = true;
      if (GD.screen !== 'report') return;
      this.render();
      if (!this.obs) {
        this.obs = new MutationObserver(debounce(() => this.tick(), 250));
        this.obs.observe(document.body, { childList: true, subtree: true });
      }
    },
    disable() {
      this.on = false;
      document.querySelectorAll('.ctl-odbar').forEach(e => e.remove());
      if (this.obs) { this.obs.disconnect(); this.obs = null; }
    }
  };

  /* ---- helpers de mapa (compartilhados) ---- */
  function twVillageAt(x, y) {
    if (!window.TWMap || !TWMap.villages) return null;
    return TWMap.villages[parseInt('' + x + y, 10)] || TWMap.villages[x * 1000 + y] || null;
  }
  function keyToXY(key) {
    key = parseInt(key, 10);
    if (window.TWMap && typeof TWMap.CoordByXY === 'function') {
      try { const c = TWMap.CoordByXY(key); if (c && c.length === 2) return [parseInt(c[0], 10), parseInt(c[1], 10)]; } catch (e) { /* ignore */ }
    }
    return [Math.floor(key / 1000), key % 1000];
  }
  function villageById(id) {
    if (!window.TWMap || !TWMap.villages) return null;
    id = String(id);
    if (TWMap.villageKey && TWMap.villageKey[id] != null) {
      const v = TWMap.villages[TWMap.villageKey[id]];
      if (v) return v;
    }
    for (const k in TWMap.villages) { if (String(TWMap.villages[k].id) === id) return TWMap.villages[k]; }
    return null;
  }
  function ownerInfo(v) {
    if (!v || !v.owner || String(v.owner) === '0') return { id: '0', name: 'Bárbaros' };
    const id = String(v.owner);
    const p = window.TWMap && TWMap.players && TWMap.players[id];
    return { id, name: (p && p.name) || ('Jogador #' + id) };
  }
  function villageFromEvent(e) {
    const stack = document.elementsFromPoint ? document.elementsFromPoint(e.clientX, e.clientY) : [e.target];
    for (const n of stack) {
      const m = n.id && n.id.match(/^map_village_(\d+)$/);
      if (m) return villageById(m[1]);
    }
    return null;
  }

  /* ======================================================================
   *  MÓDULO: Trocar visão da aldeia (sem recarregar; com pré-carregamento)
   * ==================================================================== */
  function extractJSON(text, marker) {
    const i = text.indexOf(marker);
    if (i < 0) return null;
    const s = text.indexOf('{', i + marker.length);
    if (s < 0) return null;
    let depth = 0, str = false, esc = false;
    for (let k = s; k < text.length; k++) {
      const c = text[k];
      if (str) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') str = false; continue; }
      if (c === '"') str = true;
      else if (c === '{') depth++;
      else if (c === '}') { depth--; if (depth === 0) { try { return JSON.parse(text.slice(s, k + 1)); } catch (e) { return null; } } }
    }
    return null;
  }
  function swapVillageParam(obj, oldId, newId, depth) {
    depth = depth || 0;
    if (!obj || typeof obj !== 'object' || depth > 4) return;
    Object.keys(obj).forEach(k => {
      const v = obj[k];
      if (typeof v === 'string') { if (v.indexOf('village=' + oldId) !== -1) obj[k] = v.split('village=' + oldId).join('village=' + newId); }
      else if (v && typeof v === 'object') swapVillageParam(v, oldId, newId, depth + 1);
    });
  }

  const visao = {
    on: false, btn: null, cur: null, hooked: false, switching: false, cache: {},
    hardSwitch(id) {
      try { const u = new URL(location.href); u.searchParams.set('village', id); location.href = u.toString(); }
      catch (e) { location.href = location.href.replace(/village=\d+/, 'village=' + id); }
    },
    url(id) { return location.origin + linkBase().replace(/village=\d+/, 'village=' + id) + 'overview'; },
    prefetch(id) {
      const c = this.cache[id];
      if (c && Date.now() - c.t < 30000) return c.p;
      const p = fetch(this.url(id), { credentials: 'same-origin' }).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); });
      this.cache[id] = { t: Date.now(), p };
      p.catch(() => { delete this.cache[id]; });
      return p;
    },
    // troca "village=<antigo>" por "village=<novo>" em todos os links/forms da página (inclusive setas n/p)
    rewriteLinks(oldId, newId) {
      const re = new RegExp('(village=[np]?)' + oldId + '(?!\\d)', 'g');
      document.querySelectorAll('a[href*="village="],form[action*="village="],area[href*="village="]').forEach(e => {
        if (e.closest && e.closest('.ctl-win,#ctl-icon,.ctl-gbtn')) return;
        const att = e.tagName === 'FORM' ? 'action' : 'href';
        const v = e.getAttribute(att);
        if (v && re.test(v)) { re.lastIndex = 0; e.setAttribute(att, v.replace(re, '$1' + newId)); }
        re.lastIndex = 0;
      });
    },
    // atualiza nome/coordenadas e recursos NO LUGAR (não substitui o cabeçalho: outros scripts guardam elementos nele)
    patchHeader(doc, oldDisp, newDisp) {
      const root = document.getElementById('header_info') || document.getElementById('menu_row2');
      if (root && oldDisp && newDisp && oldDisp !== newDisp) {
        const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let n; while ((n = w.nextNode())) { if (n.nodeValue.indexOf(oldDisp) !== -1) n.nodeValue = n.nodeValue.split(oldDisp).join(newDisp); }
      }
      ['wood', 'stone', 'iron', 'storage', 'pop_current_label', 'pop_max_label'].forEach(i => {
        const a = document.getElementById(i), b = doc.getElementById(i);
        if (a && b && a.textContent !== b.textContent) a.textContent = b.textContent;
      });
      if (oldDisp && newDisp) document.title = document.title.split(oldDisp).join(newDisp);
    },
    async switchTo(id) {
      if (this.switching) return;
      this.hideBtn();                       // some na hora
      this.switching = true;
      try {
        const html = await this.prefetch(id);
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const oldId = String(GD.village.id);
        const dispOf = v => v && (v.display_name || (v.name != null ? v.name + ' (' + v.x + '|' + v.y + ') K' + (v.continent != null ? v.continent : '') : ''));
        const oldDisp = dispOf(GD.village), oldName = GD.village.name;
        const ngd = extractJSON(html, 'TribalWars.updateGameData(') || extractJSON(html, 'game_data = ');
        if (ngd && ngd.village && String(ngd.village.id) === String(id)) { const keep = { screen: GD.screen, mode: GD.mode }; Object.assign(GD, ngd, keep); if (keep.mode === undefined) delete GD.mode; }
        else {
          GD.village = Object.assign({}, GD.village, { id: String(id) });
          ['link_base', 'link_base_pure'].forEach(k => { if (typeof GD[k] === 'string') GD[k] = GD[k].split('village=' + oldId).join('village=' + id); });
        }
        this.rewriteLinks(oldId, String(id));
        let newDisp = dispOf(GD.village);
        // se o nome completo não existir na página, tenta pelo nome simples
        const hi = document.getElementById('header_info');
        if (hi && oldDisp && hi.textContent.indexOf(oldDisp) === -1 && oldName && GD.village.name) { this.patchHeader(doc, oldName, GD.village.name); }
        else this.patchHeader(doc, oldDisp, newDisp);
        if (window.TWMap) {
          swapVillageParam(TWMap.urls, oldId, String(id));
          try { if (TWMap.map && TWMap.map.handler && typeof TWMap.reload === 'function') TWMap.reload(); } catch (e) { /* ignore */ }
        }
        try { const u = new URL(location.href); u.searchParams.set('village', id); history.replaceState(null, '', u.toString()); } catch (e) { /* ignore */ }
        toast('Visão trocada para ' + ((GD.village && GD.village.name) || id));
      } catch (e) {
        console.warn('[Controler] troca sem recarregar falhou, recarregando:', e);
        this.hardSwitch(id);
      } finally { this.switching = false; }
    },
    ensureBtn() {
      if (this.btn) return;
      this.btn = h('div', {
        class: 'ctl-swap',
        html: SVG_SWAP + '<span class="tip">Trocar visão para esta aldeia</span>',
        onclick: e => { e.stopPropagation(); e.preventDefault(); const id = this.cur; this.hideBtn(); if (id) this.switchTo(id); },
        onmousedown: e => e.stopPropagation()
      });
      document.body.appendChild(this.btn);
    },
    hideBtn() { if (this.btn) this.btn.style.display = 'none'; this.cur = null; },
    isMine(v) { return v && String(v.owner) === String(GD.player.id); },
    onSpawn(village) {
      if (!this.on) return;
      if (!this.isMine(village) || String(village.id) === String(GD.village.id)) { this.hideBtn(); return; }
      this.ensureBtn();
      this.cur = village.id;
      this.prefetch(village.id).catch(() => { /* tenta de novo no clique */ });
      let cx, cy;
      const el = document.getElementById('map_village_' + village.id);
      if (el) { const r = el.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; }
      else {
        const mp = document.getElementById('mp_info');
        if (mp) { const r = mp.getBoundingClientRect(); cx = r.left + 40; cy = r.top + 10; }
      }
      if (cx == null) { this.hideBtn(); return; }
      this.btn.style.left = Math.round(cx - 31 - 12) + 'px';
      this.btn.style.top = Math.round(cy + 39 - 12) + 'px';
      this.btn.style.display = 'flex';
    },
    hook() {
      if (this.hooked) return;
      whenTWMap(() => {
        if (this.hooked || !TWMap.context || typeof TWMap.context.spawn !== 'function') return;
        this.hooked = true;
        const ps = TWMap.context.spawn.bind(TWMap.context);
        TWMap.context.spawn = (village, x, y) => {
          const r = ps(village, x, y);
          try { this.onSpawn(village, x, y); } catch (e) { console.warn('[Controler] visão', e); }
          return r;
        };
        if (typeof TWMap.context.hide === 'function') {
          const ph = TWMap.context.hide.bind(TWMap.context);
          TWMap.context.hide = function () { const r = ph.apply(null, arguments); try { visao.hideBtn(); } catch (e) { /* ignore */ } return r; };
        }
      });
    },
    enable() { this.on = true; this.hook(); },
    disable() { this.on = false; this.hideBtn(); }
  };
  // qualquer clique/arrasto/roda fora do botão esconde o botão na hora (selecionar outra aldeia ou desmarcar)
  ['mousedown', 'wheel', 'keydown'].forEach(ev => window.addEventListener(ev, e => {
    if (!visao.btn || visao.btn.style.display === 'none') return;
    if (ev === 'mousedown' && e.target && e.target.closest && e.target.closest('.ctl-swap')) return;
    if (ev === 'keydown' && e.key !== 'Escape') return;
    visao.hideBtn();
  }, true));
  window.addEventListener('click', e => {
    if (!visao.on || !e.ctrlKey || e.button !== 0 || !window.TWMap) return;
    const v = villageFromEvent(e);
    if (v && visao.isMine(v)) {
      e.preventDefault(); e.stopPropagation();
      if (String(v.id) !== String(GD.village.id)) visao.switchTo(v.id);
    }
  }, true);

  /* ======================================================================
   *  Seleção no mapa (clique / arrastar / Shift apaga) — compartilhada
   *  por: Obter coordenadas, Raio de igreja e Raio de torre
   * ==================================================================== */
  const PICK = {
    cur: null, st: null, rectEl: null, swallow: false, hooked: false, paints: [],
    set(mod) {
      if (this.cur && this.cur !== mod && this.cur.stopPick) this.cur.stopPick();
      this.cur = mod; this.st = null;
      document.body.classList.toggle('ctl-selecting', !!(mod && mod.pickDrag));
      this.hook();
    },
    clear(mod) {
      if (this.cur !== mod) return;
      this.cur = null; this.st = null;
      if (this.rectEl) { this.rectEl.remove(); this.rectEl = null; }
      document.body.classList.remove('ctl-selecting');
    },
    repaint() { this.paints.forEach(f => { try { f(); } catch (e) { /* ignore */ } }); },
    hook() {
      if (this.hooked) return;
      whenTWMap(() => {
        if (this.hooked) return;
        this.hooked = true;
        const mh = TWMap.mapHandler || TWMap.map.handler;
        if (typeof mh.spawnSector === 'function') {
          const os = mh.spawnSector;
          mh.spawnSector = function () { const r = os.apply(this, arguments); PICK.repaint(); return r; };
        }
        if (typeof mh.onClick === 'function') {
          const oc = mh.onClick;
          mh.onClick = function (x, y, e) {
            const p = PICK.cur;
            if (p) { if (e && e.preventDefault) e.preventDefault(); if (!p.pickDrag) p.pickToggle(x, y); return false; }
            return oc.apply(this, arguments);
          };
        }
        this.repaint();
      });
    },
    inMap(t) {
      if (!t || !t.closest) return false;
      if (t.closest('.ctl-win,#ctl-icon,#ctl-res-overlay,.ctl-swap,#minimap_container,#minimap')) return false;
      return !!t.closest('#map_container,#map_wrap,#map,#mapContainer');
    },
    down(e) {
      const p = this.cur;
      if (!p || !p.pickDrag || e.button !== 0 || !this.inMap(e.target)) return;
      e.preventDefault(); e.stopPropagation();
      this.st = { x: e.clientX, y: e.clientY, moved: false };
    },
    move(e) {
      if (!this.st) return;
      const s = this.st;
      if (!s.moved && Math.abs(e.clientX - s.x) + Math.abs(e.clientY - s.y) < 5) return;
      s.moved = true;
      if (!this.rectEl) { this.rectEl = h('div', { class: 'ctl-rect' }); document.body.appendChild(this.rectEl); }
      this.rectEl.classList.toggle('del', !!e.shiftKey);
      const l = Math.min(s.x, e.clientX), t = Math.min(s.y, e.clientY);
      Object.assign(this.rectEl.style, { left: l + 'px', top: t + 'px', width: Math.abs(e.clientX - s.x) + 'px', height: Math.abs(e.clientY - s.y) + 'px' });
      e.preventDefault(); e.stopPropagation();
    },
    up(e) {
      if (!this.st) return;
      const s = this.st, p = this.cur; this.st = null;
      e.preventDefault(); e.stopPropagation();
      this.swallow = true; setTimeout(() => { this.swallow = false; }, 60);
      if (this.rectEl) { this.rectEl.remove(); this.rectEl = null; }
      if (!p) return;
      if (!s.moved) {
        const v = villageFromEvent(e);
        if (v) { const xy = keyToXY(v.xy != null ? v.xy : (window.TWMap && TWMap.villageKey && TWMap.villageKey[v.id])); p.pickToggle(xy[0], xy[1]); }
        return;
      }
      const del = e.shiftKey || e.altKey;
      const l = Math.min(s.x, e.clientX), r = Math.max(s.x, e.clientX), t = Math.min(s.y, e.clientY), b = Math.max(s.y, e.clientY);
      const list = [];
      for (const k in TWMap.villages) {
        const v = TWMap.villages[k];
        const el = document.getElementById('map_village_' + v.id);
        if (!el) continue;
        const q = el.getBoundingClientRect();
        const cx = q.left + q.width / 2, cy = q.top + q.height / 2;
        if (cx < l || cx > r || cy < t || cy > b) continue;
        list.push(keyToXY(k));
      }
      p.pickBox(list, del);
    }
  };
  window.addEventListener('mousedown', e => PICK.down(e), true);
  window.addEventListener('mousemove', e => PICK.move(e), true);
  window.addEventListener('mouseup', e => PICK.up(e), true);
  window.addEventListener('click', e => { if (PICK.swallow) { e.preventDefault(); e.stopPropagation(); PICK.swallow = false; } }, true);

  /* ======================================================================
   *  MÓDULO: Obter coordenadas
   * ==================================================================== */
  const coords = {
    enabled: false, on: false, cfg: null, panel: null, rafId: 0,
    key: 'ctl_coords_' + (GD.world || location.hostname),
    get pickDrag() { return this.on && !!this.cfg.drag; },
    load() {
      if (this.cfg) return;
      this.cfg = LS.get(this.key, null);
      if (!this.cfg || !Array.isArray(this.cfg.groups) || !this.cfg.groups.length) {
        this.cfg = { groups: [{ id: uid(), name: 'Geral', color: '#c0152f', hidden: false, villages: [] }], active: null, drag: true };
      }
      if (!this.group()) this.cfg.active = this.cfg.groups[0].id;
    },
    save() { LS.set(this.key, this.cfg); },
    group(id) { return this.cfg.groups.find(g => g.id === (id || this.cfg.active)); },
    has(g, x, y) { return g.villages.some(v => v.x === x && v.y === y); },
    add(x, y) {
      const v = twVillageAt(x, y);
      if (!v) return false;
      const g = this.group();
      this.cfg.groups.forEach(o => { if (o !== g) o.villages = o.villages.filter(q => !(q.x === x && q.y === y)); });
      if (!this.has(g, x, y)) { const o = ownerInfo(v); g.villages.push({ x, y, owner: o.id, ownerName: o.name }); }
      return true;
    },
    remove(x, y) { const g = this.group(); g.villages = g.villages.filter(q => !(q.x === x && q.y === y)); },
    pickToggle(x, y) {
      const g = this.group();
      if (this.has(g, x, y)) this.remove(x, y); else if (!this.add(x, y)) return;
      this.changed();
    },
    pickBox(list, del) {
      let n = 0;
      list.forEach(xy => {
        if (del) this.cfg.groups.forEach(g => { g.villages = g.villages.filter(o => !(o.x === xy[0] && o.y === xy[1])); });
        else if (this.add(xy[0], xy[1])) n++;
      });
      this.changed();
      if (n) toast(n + ' aldeia(s) no grupo "' + this.group().name + '"');
    },
    stopPick() { this.setActive(false); },
    changed() { this.save(); this.paint(); this.render(); },
    paint() {
      cancelAnimationFrame(this.rafId);
      this.rafId = requestAnimationFrame(() => {
        document.querySelectorAll('.ctl-selbox').forEach(e => e.remove());
        if (!this.on || !this.cfg || !window.TWMap || !TWMap.villages) return;
        this.cfg.groups.forEach(g => {
          if (g.hidden) return;
          g.villages.forEach(q => {
            const v = twVillageAt(q.x, q.y);
            const e = v && document.getElementById('map_village_' + v.id);
            if (!e || !e.parentNode) return;
            e.parentNode.appendChild(h('div', {
              class: 'ctl-selbox',
              style: {
                left: e.style.left || (e.offsetLeft + 'px'), top: e.style.top || (e.offsetTop + 'px'),
                width: e.style.width || (e.offsetWidth + 'px'), height: e.style.height || (e.offsetHeight + 'px'),
                borderColor: g.color, background: hexA(g.color, 0.38)
              }
            }));
          });
        });
      });
    },
    text(g) { return g.villages.map(v => v.x + '|' + v.y).join(' '); },
    setActive(b) {
      if (b === this.on) { if (b) this.open(); return; }
      this.on = b;
      if (b) {
        this.load(); PICK.set(this); this.open();
        if (!PICK.paints.includes(this.paintBound)) { this.paintBound = () => this.paint(); PICK.paints.push(this.paintBound); }
        if (!window.TWMap) toast('Abra o Mapa para marcar aldeias. As coordenadas salvas já aparecem no painel.');
      } else {
        PICK.clear(this);
        this.closePanel();
      }
      this.paint(); syncTabs();
    },
    open() {
      this.load();
      if (this.panel) { this.render(); return; }
      this.panel = h('div', { class: 'ctl-win flex', id: 'ctl-coords', style: { left: '36px', top: '120px' } });
      document.body.appendChild(this.panel);
      const pos = LS.get('ctl_coords_pos', null);
      if (pos) { this.panel.style.left = pos.left + 'px'; this.panel.style.top = pos.top + 'px'; }
      this.render();
    },
    closePanel() { if (this.panel) { this.panel.remove(); this.panel = null; } },
    render() {
      if (!this.panel) return;
      const c = this.cfg, g = this.group();
      const sw = (checked, on) => h('label', { class: 'ctl-sw' }, [h('input', { type: 'checkbox', checked, onchange: e => on(e.target.checked) }), h('span', { class: 's' })]);
      const head = h('div', { class: 'ctl-head' }, [
        h('span', { html: IC.pin, style: 'display:flex' }), h('span', { class: 'ctl-t' }, 'Obter coordenadas'),
        h('button', { class: 'ctl-x', title: 'Fechar e desligar a seleção', onclick: () => this.setActive(false) }, '×')
      ]);
      const grpList = h('div', { class: 'ctl-glist' }, c.groups.map(gr => h('div', {
        class: 'ctl-grp' + (gr.id === c.active ? ' act' : ''),
        onclick: ev => { if (ev.target.closest('button,input')) return; c.active = gr.id; this.save(); this.render(); }
      }, [
        h('input', { type: 'color', value: gr.color, title: 'Cor do grupo', onchange: ev => { gr.color = ev.target.value; this.save(); this.paint(); } }),
        h('span', { class: 'nm' }, [gr.name, h('small', { style: 'color:var(--c-mute)' }, ` (${gr.villages.length})`)]),
        h('button', { class: 'ctl-ib' + (gr.hidden ? ' off' : ''), title: gr.hidden ? 'Mostrar no mapa' : 'Ocultar no mapa', onclick: () => { gr.hidden = !gr.hidden; this.save(); this.paint(); this.render(); } }, '👁'),
        h('button', { class: 'ctl-ib', title: 'Renomear', onclick: () => { const n = prompt('Nome do grupo:', gr.name); if (n && n.trim()) { gr.name = n.trim().slice(0, 30); this.save(); this.render(); } } }, '✎'),
        h('button', { class: 'ctl-ib', title: 'Copiar coordenadas do grupo', onclick: async () => { toast((await copyText(this.text(gr))) ? 'Coordenadas copiadas' : 'Não consegui copiar'); } }, '⧉'),
        h('button', { class: 'ctl-ib', title: 'Excluir grupo', onclick: () => {
          if (c.groups.length === 1) gr.villages = []; else { c.groups = c.groups.filter(o => o !== gr); if (c.active === gr.id) c.active = c.groups[0].id; }
          this.save(); this.paint(); this.render();
        } }, '🗑')
      ])));
      const newName = h('input', { class: 'ctl-input', placeholder: 'Novo grupo (ex: fake, atack)', maxlength: 30 });
      const newColor = h('input', { type: 'color', value: '#2d6fd6', class: 'ctl-colorin', style: 'width:26px;height:24px' });
      const addG = () => {
        const n = newName.value.trim(); if (!n) return;
        const ng = { id: uid(), name: n, color: newColor.value, hidden: false, villages: [] };
        c.groups.push(ng); c.active = ng.id; this.save(); this.render();
      };
      newName.addEventListener('keydown', ev => { if (ev.key === 'Enter') addG(); });
      const byP = {};
      g.villages.forEach(v => { (byP[v.ownerName || '?'] = byP[v.ownerName || '?'] || []).push(v); });
      const players = Object.keys(byP).sort((a, b) => byP[b].length - byP[a].length);
      const plBox = h('div', { class: 'ctl-box grow' }, [
        h('h4', null, [h('span', { style: `display:inline-block;width:10px;height:10px;border-radius:50%;background:${g.color};margin-right:5px` }), `${g.name}: ${g.villages.length}`]),
        players.length
          ? h('div', { class: 'ctl-plist' }, players.map(p => h('div', { class: 'ctl-pl' }, [
            h('span', { class: 'nm' }, [p, h('small', null, ` (${byP[p].length})`)]),
            h('div', { class: 'bt' }, [
              h('button', { class: 'ctl-btn alt sm', onclick: async () => { toast((await copyText(byP[p].map(v => v.x + '|' + v.y).join(' '))) ? 'Copiado: ' + p : 'Não consegui copiar'); } }, '⧉ Copiar'),
              h('button', { class: 'ctl-btn dark sm', onclick: () => { g.villages = g.villages.filter(v => (v.ownerName || '?') !== p); this.changed(); } }, '🗑 Descartar')
            ])
          ])))
          : h('div', { style: 'color:var(--c-mute);font-size:11px' }, 'Nenhuma aldeia selecionada. Clique ou arraste sobre o mapa.')
      ]);
      const ta = h('textarea', { class: 'ctl-ta', rows: 4, readonly: true, style: 'height:78px', value: this.text(g) });
      const body = h('div', { class: 'ctl-body fx' }, [
        h('div', { class: 'ctl-box' }, [
          h('div', { class: 'ctl-line' }, [
            h('span', null, 'Arrastar para selecionar'), h('span', { class: 'sp' }),
            sw(c.drag, v => { c.drag = v; this.save(); document.body.classList.toggle('ctl-selecting', !!(this.on && v)); toast(v ? 'Arraste no mapa para selecionar (Shift = apagar)' : 'Clique nas aldeias para marcar/desmarcar'); })
          ]),
          h('div', { style: 'font-size:10.5px;color:var(--c-mute);margin-top:5px' }, 'Arrastando: seleciona • Shift + arrastar: apaga')
        ]),
        h('div', { class: 'ctl-box' }, [
          h('div', { class: 'ctl-line' }, [h('h4', { style: 'margin:0' }, `Grupos (${c.groups.length})`), h('span', { class: 'sp' }),
            h('button', { class: 'ctl-btn alt sm', onclick: () => this.exportAll() }, 'Exportar')]),
          h('div', { class: 'ctl-line', style: 'margin-top:6px' }, [newColor, newName, h('button', { class: 'ctl-btn sm', onclick: addG }, '+')]),
          grpList
        ]),
        plBox,
        h('div', { class: 'ctl-box' }, [
          h('h4', null, `COORDENADAS ( ${g.name.toUpperCase()} )`), ta,
          h('div', { class: 'ctl-line', style: 'margin-top:6px' }, [
            h('button', { class: 'ctl-btn alt', style: 'flex:1', onclick: async () => { toast((await copyText(ta.value)) ? 'Coordenadas copiadas' : 'Não consegui copiar'); } }, '⧉ Copiar grupo'),
            h('button', { class: 'ctl-btn dark', style: 'flex:1', onclick: () => { g.villages = []; this.changed(); } }, '🗑 Limpar grupo')
          ])
        ])
      ]);
      const keepL = this.panel.querySelector('.ctl-plist'); const scroll = keepL ? keepL.scrollTop : 0;
      const keepG = this.panel.querySelector('.ctl-glist'); const scrollG = keepG ? keepG.scrollTop : 0;
      this.panel.innerHTML = '';
      this.panel.appendChild(head); this.panel.appendChild(body);
      const nl = body.querySelector('.ctl-plist'); if (nl) nl.scrollTop = scroll;
      const ng = body.querySelector('.ctl-glist'); if (ng) ng.scrollTop = scrollG;
      makeDraggable(head, this.panel, (l, t) => LS.set('ctl_coords_pos', { left: l, top: t }));
    },
    exportAll() {
      const ov = h('div', { id: 'ctl-res-overlay', style: 'z-index:99995', onclick: ev => { if (ev.target === ov) ov.remove(); } });
      const all = this.cfg.groups.map(g => `# ${g.name} (${g.villages.length})\n${this.text(g)}`).join('\n\n');
      const box = h('div', { class: 'ctl-win', style: 'position:relative;width:min(520px,92vw)' }, [
        h('div', { class: 'ctl-head', style: 'cursor:default' }, [h('span', { class: 'ctl-t' }, 'Exportar grupos'), h('button', { class: 'ctl-x', onclick: () => ov.remove() }, '×')]),
        h('div', { class: 'ctl-body' }, [
          h('textarea', { class: 'ctl-ta', rows: 12, readonly: true, value: all }),
          h('div', { style: 'margin-top:8px;text-align:right' }, h('button', { class: 'ctl-btn', onclick: async () => { toast((await copyText(all)) ? 'Tudo copiado' : 'Não consegui copiar'); } }, '⧉ Copiar tudo'))
        ])
      ]);
      ov.appendChild(box); document.body.appendChild(ov);
    },
    enable() { this.enabled = true; syncTabs(); },
    disable() { this.enabled = false; this.setActive(false); syncTabs(); }
  };

  /* ======================================================================
   *  MÓDULO: Auxiliador de reservas da tribo (rápido, sem pop-ups)
   * ==================================================================== */
  const res = {
    on: false, overlay: null, data: null, dataT: 0, loading: null, mine: null, mineT: 0,
    settings: null, busy: false, ui: {}, cfgFilled: false,
    parseList(text) {
      const seen = new Set(), list = [], invalid = [], dups = [];
      (text || '').split(/[\s,;]+/).filter(Boolean).forEach(tok => {
        const m = tok.match(/^(\d{1,4})\|(\d{1,4})$/);
        if (!m) { invalid.push(tok); return; }
        const k = parseInt(m[1], 10) + '|' + parseInt(m[2], 10);
        if (seen.has(k)) { dups.push(k); return; }
        seen.add(k); list.push(k);
      });
      return { list, invalid, dups };
    },
    async get(url) {
      const r = await fetch(url, { credentials: 'same-origin' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    },
    parseRow(row) {
      const anchor = row.querySelector('.village_anchor');
      const link = anchor && anchor.querySelector('a');
      const m = link && link.textContent.match(/\((\d{1,4}\|\d{1,4})\)/);
      if (!anchor || !m) return null;
      const who = row.cells[3] && row.cells[3].querySelector('a[href*="screen=info_player"]');
      const idm = who && (who.getAttribute('href') || '').match(/[?&]id=(\d+)/);
      return {
        reservationId: row.id.replace('reservation_', ''),
        villageId: anchor.getAttribute('data-id'),
        coords: m[1],
        playerId: idm ? idm[1] : null,
        playerName: who ? who.textContent.trim() : '?',
        expires: row.cells[4] ? row.cells[4].textContent.trim() : ''
      };
    },
    url(extra) { return location.origin + linkBase() + 'ally&mode=reservations&' + extra; },
    async pool(items, n, fn) {
      let i = 0;
      const out = [];
      await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
        while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); }
      }));
      return out;
    },
    /* Lê todas as páginas: 1ª página -> descobre o total -> o resto em paralelo (6 por vez) */
    async fetchPages(base, onDoc, progress) {
      const parse = html => new DOMParser().parseFromString(html, 'text/html');
      const doc0 = parse(await this.get(base));
      onDoc(doc0);
      const navs = Array.from(doc0.querySelectorAll('a.paged-nav-item[href]')).map(a => a.getAttribute('href'));
      let maxP = 0;
      navs.forEach(hr => { const m = hr.match(/[?&]page=(\d+)/); if (m) maxP = Math.max(maxP, parseInt(m[1], 10)); });
      let pages = 1;
      if (maxP > 0) {
        const urls = []; for (let p = 1; p <= Math.min(maxP, 80); p++) urls.push(base + '&page=' + p);
        await this.pool(urls, 6, async u => { onDoc(parse(await this.get(u))); pages++; if (progress) progress(pages); });
      }
      return { doc: doc0, pages };
    },
    async fetchMine() {
      const mine = new Map();
      const r = await this.fetchPages(this.url('group_id=creator_id&filter=' + GD.player.id), doc => {
        doc.querySelectorAll('tr[id^="reservation_"]').forEach(tr => { const rec = this.parseRow(tr); if (rec && String(rec.playerId) === String(GD.player.id)) mine.set(rec.coords, rec); });
      });
      return { mine, doc: r.doc };
    },
    async fetchAll() {
      const out = new Map();
      const r = await this.fetchPages(this.url('group_id=all&filter=&sort=expires_at&order=ASC'), doc => {
        doc.querySelectorAll('tr[id^="reservation_"]').forEach(tr => { const rec = this.parseRow(tr); if (rec) out.set(rec.coords, rec); });
      }, n => this.setStatus('Carregando reservas da tribo... ' + n + ' página(s)'));
      return { map: out, doc: r.doc, pages: r.pages };
    },
    loadAll() {
      if (this.loading) return this.loading;
      this.loading = this.fetchAll().then(r => {
        this.data = r; this.dataT = Date.now();
        const s = this.findSettings(r.doc); if (s) this.settings = s;
        this.syncSettingsUI(); this.updateSummary();
        return r;
      }).finally(() => { this.loading = null; });
      return this.loading;
    },
    async ensureData(maxAge) {
      if (this.loading) return this.loading;
      if (!this.data || Date.now() - this.dataT > maxAge) return this.loadAll();
      return this.data;
    },
    async ensureMine(maxAge) {
      if (this.mine && Date.now() - this.mineT < maxAge) return this.mine;
      const r = await this.fetchMine();
      this.mine = r.mine; this.mineT = Date.now();
      const s = this.findSettings(r.doc); if (s) this.settings = s;
      this.syncSettingsUI(); this.updateSummary();
      return this.mine;
    },
    loadWorld() { return WORLD.load(); },
    get world() { return WORLD.d; },
    labelOf(inp) {
      let t = '';
      try { if (inp.labels && inp.labels[0]) t += ' ' + inp.labels[0].textContent; } catch (e) { /* ignore */ }
      const tr = inp.closest && inp.closest('tr');
      if (tr && tr.cells && tr.cells[0] && !tr.cells[0].contains(inp)) t += ' ' + tr.cells[0].textContent;
      const td = inp.closest && inp.closest('td');
      if (td && td.previousElementSibling) t += ' ' + td.previousElementSibling.textContent;
      const par = inp.parentElement; if (par) t += ' ' + par.textContent.slice(0, 80);
      return (t + ' ' + (inp.name || '') + ' ' + (inp.id || '')).toLowerCase();
    },
    findSettings(doc) {
      if (!doc) return null;
      for (const f of Array.from(doc.querySelectorAll('form'))) {
        const inputs = Array.from(f.querySelectorAll('input')).filter(i => !/^(hidden|submit|button|checkbox|radio|image)$/i.test(i.type || 'text'));
        if (inputs.length < 3) continue;
        const found = {};
        inputs.forEach(i => {
          const lab = this.labelOf(i);
          if (!found.limit && /limit|máxim|maxim/.test(lab)) found.limit = i;
          else if (!found.wait && /espera|cooldown|aguard|intervalo/.test(lab)) found.wait = i;
          else if (!found.duration && /dura|tempo|dias|validade|expir/.test(lab)) found.duration = i;
        });
        if (found.limit && found.duration && found.wait) return { form: f, found };
      }
      return null;
    },
    syncSettingsUI() {
      const u = this.ui; if (!u.limit) return;
      const s = this.settings;
      if (s && !this.cfgFilled) { u.limit.value = s.found.limit.value || ''; u.dur.value = s.found.duration.value || ''; u.wait.value = s.found.wait.value || ''; this.cfgFilled = true; }
      [u.limit, u.dur, u.wait].forEach(i => { i.disabled = !s; });
      u.saveCfg.disabled = !s;
    },
    setStatus(msg, type) {
      const s = this.ui.status; if (!s) return;
      s.className = 'ctl-info' + (type ? ' ' + type : ''); s.textContent = msg;
    },
    log(msg, cls) { const l = this.ui.log; if (!l) return; l.style.display = 'block'; l.appendChild(h('div', { class: cls || '' }, msg)); l.scrollTop = l.scrollHeight; },
    myCount() {
      if (this.mine) return this.mine.size;
      let n = 0; if (this.data) this.data.map.forEach(r => { if (String(r.playerId) === String(GD.player.id)) n++; });
      return n;
    },
    limit() { const s = this.settings; if (!s) return null; const n = parseInt(s.found.limit.value, 10); return isNaN(n) || n <= 0 ? null : n; },
    updateSummary() {
      const u = this.ui; if (!u.stMine) return;
      if (!GD.player.ally) { u.stMine.textContent = '--'; u.stAvail.textContent = '--'; u.stPerm.textContent = 'Sem tribo'; return; }
      const known = !!(this.mine || this.data), lim = this.limit(), mine = this.myCount();
      u.stMine.textContent = known ? mine : '--';
      u.stAvail.textContent = lim != null && known ? Math.max(0, lim - mine) : '—';
      u.stPerm.textContent = known ? (this.settings ? 'Líder' : 'Membro') : '--';
    },
    async refresh() {
      if (!GD.player.ally) { this.setStatus('Você não está em uma tribo — as reservas são da tribo.', 'err'); this.updateSummary(); return; }
      this.dataT = 0; this.mineT = 0;
      this.setStatus('Carregando suas reservas...');
      try {
        await this.ensureMine(0);
        this.setStatus('Suas reservas carregadas. Lendo as da tribo em segundo plano...');
      } catch (e) {
        console.error('[Controler] reservas', e);
        this.setStatus('Não consegui carregar a página de reservas da tribo: ' + e.message, 'err');
      }
      this.loadAll().then(r => {
        this.setStatus(`Pronto: ${r.map.size} reserva(s) da tribo/parceiros lidas em ${r.pages} página(s).`, 'ok');
      }).catch(e => this.setStatus('Erro ao ler as reservas da tribo: ' + e.message, 'err'));
    },
    validate(list) {
      const w = this.world && this.world.ok ? this.world : null, myAlly = String(GD.player.ally || '');
      const myId = String(GD.player.id);
      const mapRes = this.data ? this.data.map : new Map();
      return list.map(c => {
        const rec = mapRes.get(c);
        const wv = w ? w.villages.get(c) : null;
        if (w && !wv) return { c, st: 'none', note: 'não existe aldeia nessa coordenada' };
        if (wv && String(wv.player) === myId) return { c, st: 'mine', note: 'é uma aldeia sua' };
        if (rec) {
          if (String(rec.playerId) === myId) return { c, st: 'me', note: 'já reservada por você', rec };
          const pl = w && w.players.get(String(rec.playerId));
          const sameTribe = !!(pl && String(pl.ally) === myAlly && myAlly !== '');
          const who = w ? (sameTribe ? ' (sua tribo)' : ' (outra tribo)') : '';
          return { c, st: sameTribe ? 'tribe' : 'other', note: `reservada por ${rec.playerName}${who}${rec.expires ? ' até ' + rec.expires : ''}`, rec };
        }
        return { c, st: 'free', note: 'livre' };
      });
    },
    async preValidate() {
      const p = this.parseList(this.ui.ta.value);
      if (!p.list.length) { this.setStatus('Cole ao menos uma coordenada no formato 123|456.', 'err'); return null; }
      this.setStatus('Validando lista...');
      await Promise.all([this.ensureData(60000), this.loadWorld()]);
      const out = this.validate(p.list);
      const cnt = k => out.filter(o => o.st === k).length;
      const lim = this.limit(), mine = this.myCount();
      this.ui.log.innerHTML = '';
      out.forEach(o => this.log(`${o.st === 'free' ? '✔' : o.st === 'me' ? '•' : '✖'} ${o.c} — ${o.note}`, o.st === 'free' ? 'ok' : (o.st === 'me' ? 'wr' : 'no')));
      p.invalid.forEach(t => this.log(`✖ "${t}" — formato inválido`, 'no'));
      if (p.dups.length) this.log(`• ${p.dups.length} coordenada(s) repetida(s) ignorada(s): vale a primeira ocorrência`, 'wr');
      const free = cnt('free');
      let msg = `Pré-validação: ${free} livre(s), ${cnt('me')} já sua(s), ${cnt('tribe')} de colega(s) da tribo, ${cnt('other')} de outra tribo, ${cnt('mine')} aldeia(s) própria(s), ${cnt('none')} inexistente(s), ${p.invalid.length} inválida(s).`;
      if (lim != null) msg += ` Limite: ${lim} (você tem ${mine}; restam ${Math.max(0, lim - mine)}).`;
      this.setStatus(msg, free ? 'ok' : 'err');
      return { out, p };
    },
    async post(action, body) {
      const url = this.url('action=' + action + '&group_id=all&filter=');
      body.append('h', GD.csrf);
      const r = await fetch(url, { method: 'POST', body, credentials: 'same-origin' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const html = await r.text();
      const err = new DOMParser().parseFromString(html, 'text/html').querySelector('.error_box .content');
      return err ? err.textContent.trim() : null;
    },
    async deleteIds(ids) {
      const b = new URLSearchParams();
      ids.forEach(i => b.append('ids[]', i));
      b.append('delete_claims', '1');
      return this.post('submit', b);
    },
    isLimitErr: err => /limit|cooldown|não pode fazer outra|máxim|maxim|espera/i.test(err || ''),
    /* Reserva: tenta em LOTE (1 requisição por até 25 coords), confere o resultado
       e só repete individualmente (3 em paralelo) o que não entrou. */
    async reserveList(todo) {
      let stop = false;
      for (let i = 0; i < todo.length && !stop; i += 25) {
        const chunk = todo.slice(i, i + 25);
        const b = new URLSearchParams();
        chunk.forEach(c => { const xy = c.split('|'); b.append('x[]', xy[0]); b.append('y[]', xy[1]); });
        b.append('target_type', 'coord'); b.append('input', chunk[0]);
        let err = null; try { err = await this.post('new_reservation', b); } catch (e) { err = e.message; }
        if (err) { this.log(`⚠ lote: ${err}`, 'wr'); if (this.isLimitErr(err)) stop = true; }
      }
      this.setStatus('Conferindo o que foi reservado...');
      this.mine = null; await this.ensureMine(0);
      const have = c => this.mine.has(c);
      let okN = 0;
      todo.filter(have).forEach(c => { okN++; this.log(`✔ ${c} reservada`, 'ok'); });
      const missing = todo.filter(c => !have(c));
      let done = 0;
      if (missing.length && !stop) {
        await this.pool(missing, 3, async c => {
          if (stop) return;
          const xy = c.split('|');
          const b = new URLSearchParams();
          b.append('x[]', xy[0]); b.append('y[]', xy[1]); b.append('target_type', 'coord'); b.append('input', c);
          let err = null; try { err = await this.post('new_reservation', b); } catch (e) { err = e.message; }
          if (err) { this.log(`✖ ${c}: ${err}`, 'no'); if (this.isLimitErr(err)) stop = true; }
          else { okN++; this.log(`✔ ${c} reservada`, 'ok'); }
          this.setStatus(`Reservando... ${++done}/${missing.length}`);
        });
        this.mine = null; await this.ensureMine(0);
      } else missing.forEach(c => this.log(`✖ ${c}: não reservada`, 'no'));
      if (stop) this.log('⏹ O jogo bloqueou novas reservas (limite/tempo de espera).', 'wr');
      this.updateSummary();
      return okN;
    },
    async reserveNow() {
      if (this.busy) return;
      const p = this.parseList(this.ui.ta.value);
      if (!p.list.length) { this.setStatus('Cole ao menos uma coordenada no formato 123|456.', 'err'); return; }
      this.busy = true; this.lock(true);
      try {
        const override = this.ui.ovr.checked;
        this.ui.log.innerHTML = '';
        this.setStatus('Reservando...');
        let todo = p.list.slice();
        const toDelete = [];
        if (override) {
          await Promise.all([this.ensureData(90000), this.loadWorld()]);
          const out = this.validate(p.list);
          todo = [];
          out.forEach(o => {
            if (o.st === 'free' || o.st === 'me') { if (o.st === 'free') todo.push(o.c); }
            else if (o.st === 'tribe') { toDelete.push(o.rec.reservationId); todo.push(o.c); }
            else this.log(`✖ ${o.c} — ${o.note}`, 'no');
          });
        } else {
          const mine = await this.ensureMine(15000);
          todo = todo.filter(c => !mine.has(c));
        }
        const lim = this.limit();
        if (lim != null) {
          const avail = Math.max(0, lim - this.myCount());
          if (todo.length > avail) { this.log(`• Limite: só ${avail} vaga(s) — as ${todo.length - avail} últimas da lista ficaram de fora`, 'wr'); todo = todo.slice(0, avail); }
        }
        if (!todo.length) { this.setStatus('Nada para reservar (já reservadas por você, sem vagas ou bloqueadas).', 'err'); return; }
        if (toDelete.length) {
          const err = await this.deleteIds(toDelete);
          this.log(err ? `✖ remover reservas de colegas: ${err}` : `✔ ${toDelete.length} reserva(s) de colegas removida(s)`, err ? 'no' : 'ok');
          if (err) { this.setStatus('Não consegui remover as reservas dos colegas (sem permissão?). Nada foi reservado.', 'err'); return; }
        }
        const okN = await this.reserveList(todo);
        this.setStatus(`Concluído: ${okN} de ${todo.length} reservada(s).`, okN ? 'ok' : 'err');
        this.dataT = 0; this.loadAll().catch(() => { /* ignore */ });
      } catch (e) { console.error(e); this.setStatus('Erro: ' + e.message, 'err'); }
      finally { this.busy = false; this.lock(false); }
    },
    async removeNow() {
      if (this.busy) return;
      this.busy = true; this.lock(true);
      try {
        const override = this.ui.ovr.checked, myId = String(GD.player.id), myAlly = String(GD.player.ally || '');
        this.setStatus('Preparando...');
        const p = this.parseList(this.ui.ta.value);
        this.ui.log.innerHTML = '';
        let all;
        if (override) { await Promise.all([this.ensureData(90000), this.loadWorld()]); all = this.data.map; }
        else all = await this.ensureMine(15000);
        const recs = [];
        if (!p.list.length) {
          all.forEach(r => { if (String(r.playerId) === myId) recs.push(r); });
          if (!recs.length) { this.setStatus('Você não tem reservas para remover.', 'err'); return; }
          if (!confirm(`A lista está vazia. Remover TODAS as suas ${recs.length} reserva(s)?`)) { this.setStatus('Cancelado.'); return; }
        } else {
          p.list.forEach(c => {
            const r = all.get(c);
            if (!r) { this.log(`• ${c}: sem reserva`, 'wr'); return; }
            const mine = String(r.playerId) === myId;
            const pl = this.world && this.world.players.get(String(r.playerId));
            const tribe = pl && String(pl.ally) === myAlly && myAlly !== '';
            if (mine || (override && tribe)) recs.push(r); else this.log(`✖ ${c}: reservada por ${r.playerName} — não é sua${override ? ' e nem da sua tribo' : ' (ative "Sobrescrever" para remover de colegas)'}`, 'no');
          });
          if (!recs.length) { this.setStatus('Nenhuma reserva removível na lista.', 'err'); return; }
        }
        const err = await this.deleteIds(recs.map(r => r.reservationId));
        if (err) { this.log('✖ ' + err, 'no'); this.setStatus('O jogo recusou a remoção: ' + err, 'err'); }
        else {
          recs.forEach(r => { this.log(`✔ ${r.coords} removida`, 'ok'); if (this.mine) this.mine.delete(r.coords); if (this.data) this.data.map.delete(r.coords); });
          this.updateSummary();
          this.setStatus(`${recs.length} reserva(s) removida(s).`, 'ok');
        }
      } catch (e) { console.error(e); this.setStatus('Erro: ' + e.message, 'err'); }
      finally { this.busy = false; this.lock(false); }
    },
    async saveSettings() {
      const s = this.settings; if (!s) return;
      const u = this.ui;
      const lim = parseInt(u.limit.value, 10), dur = parseInt(u.dur.value, 10), wt = parseInt(u.wait.value, 10);
      if ([lim, dur, wt].some(n => isNaN(n) || n < 0)) { this.setStatus('Preencha os três campos com números (0 ou maior).', 'err'); return; }
      try {
        s.found.limit.value = lim; s.found.duration.value = dur; s.found.wait.value = wt;
        const fd = new FormData(s.form);
        const sub = s.form.querySelector('[type=submit][name]'); if (sub && !fd.has(sub.name)) fd.append(sub.name, sub.value || '1');
        const act = new URL(s.form.getAttribute('action') || location.href, location.href).toString();
        const r = await fetch(act, { method: 'POST', body: fd, credentials: 'same-origin' });
        const html = await r.text();
        const err = new DOMParser().parseFromString(html, 'text/html').querySelector('.error_box .content');
        if (err) this.setStatus('O jogo recusou: ' + err.textContent.trim(), 'err'); else this.setStatus('Configurações salvas.', 'ok');
        this.cfgFilled = false;
        await this.ensureMine(0);
      } catch (e) { this.setStatus('Erro ao salvar: ' + e.message, 'err'); }
    },
    lock(b) { ['ta', 'ovr', 'btnVal', 'btnRem', 'btnRes', 'btnRef'].forEach(k => { if (this.ui[k]) this.ui[k].disabled = b; }); },
    open() {
      if (this.overlay) return;
      this.cfgFilled = false;
      const u = this.ui = {};
      u.limit = h('input', { class: 'ctl-input', type: 'number', min: 0, placeholder: 'Ex.: 25' });
      u.dur = h('input', { class: 'ctl-input', type: 'number', min: 0, placeholder: 'Ex.: 7' });
      u.wait = h('input', { class: 'ctl-input', type: 'number', min: 0, placeholder: 'Ex.: 0' });
      u.saveCfg = h('button', { class: 'ctl-btn', disabled: true, onclick: () => this.saveSettings() }, 'Salvar configurações');
      u.stMine = h('b', null, '--'); u.stAvail = h('b', null, '--'); u.stPerm = h('b', null, '--');
      u.ta = h('textarea', { class: 'ctl-ta', rows: 4, style: 'font-size:12px', placeholder: 'Ex.: 466|681\n467|680\nou separadas por espaço' });
      u.ovr = h('input', { type: 'checkbox' });
      u.btnVal = h('button', { class: 'ctl-btn alt', onclick: () => this.preValidate() }, 'Pré-validar lista');
      u.btnRem = h('button', { class: 'ctl-btn dark', onclick: () => this.removeNow() }, 'Remover reservas');
      u.btnRes = h('button', { class: 'ctl-btn', onclick: () => this.reserveNow() }, 'Reservar agora');
      u.btnRef = h('button', { class: 'ctl-btn alt', onclick: () => this.refresh() }, 'Atualizar dados');
      u.status = h('div', { class: 'ctl-info' }, 'Carregando suas reservas...');
      u.log = h('div', { class: 'ctl-log', style: 'display:none' });
      const stat = (t, b) => h('div', { class: 'ctl-stat' }, [h('small', null, t), b]);
      const close = () => this.close();
      const box = h('div', { class: 'ctl-win', id: 'ctl-res', style: 'position:relative' }, [
        h('div', { class: 'ctl-head' }, [h('span', { html: IC.lock, style: 'display:flex' }), h('span', { class: 'ctl-t' }, 'Auxiliar de reservas da tribo'), h('button', { class: 'ctl-x', onclick: close }, '×')]),
        h('div', { class: 'ctl-body' }, [
          h('div', { class: 'ctl-sec' }, [h('h4', null, 'Configurações da tribo'),
            h('div', { class: 'ctl-grid3' }, [h('div', null, [h('label', null, 'Limite de reservas'), u.limit]), h('div', null, [h('label', null, 'Tempo da reserva (dias)'), u.dur]), h('div', null, [h('label', null, 'Tempo de espera (dias)'), u.wait])]),
            h('div', { style: 'margin-top:8px' }, u.saveCfg)]),
          h('div', { class: 'ctl-sec' }, [h('h4', null, 'Resumo das suas reservas'),
            h('div', { class: 'ctl-grid3' }, [stat('JÁ RESERVADAS POR VOCÊ', u.stMine), stat('DISPONÍVEIS AGORA', u.stAvail), stat('PERMISSÃO', u.stPerm)])]),
          h('div', { class: 'ctl-sec' }, [h('h4', null, 'Reservar por coordenadas'), u.ta,
            h('div', { style: 'font-size:11px;color:var(--c-mute);margin:5px 0' }, 'Cole as coordenadas no formato 123|456, uma por linha ou separadas por espaço. Coordenadas repetidas são ignoradas, mantendo a prioridade da primeira ocorrência.'),
            h('div', { class: 'ctl-ovr' }, [h('div', { class: 'tx' }, [h('b', null, 'Sobrescrever reservas da tribo nesta execução'), 'Use esta opção apenas se quiser substituir reservas feitas por outro membro da tribo. Reservas de outra tribo nunca são sobrescritas.']),
              h('label', { class: 'ctl-sw' }, [u.ovr, h('span', { class: 's' })])]),
            h('div', { class: 'ctl-line' }, [u.btnVal, u.btnRem, u.btnRes]), u.status, u.log])
        ]),
        h('div', { class: 'ctl-foot' }, [h('span', { class: 'sp' }), u.btnRef, h('button', { class: 'ctl-btn dark', onclick: close }, 'Fechar')])
      ]);
      this.overlay = h('div', { id: 'ctl-res-overlay', onmousedown: ev => { if (ev.target === this.overlay) close(); } }, box);
      document.body.appendChild(this.overlay);
      this.updateSummary();
      this.refresh();
    },
    close() { if (this.overlay) { this.overlay.remove(); this.overlay = null; this.ui = {}; } },
    enable() { this.on = true; syncTabs(); },
    disable() { this.on = false; this.close(); syncTabs(); }
  };

  /* ======================================================================
   *  MÓDULOS: Raio de igreja e Raio de torre de vigia (desenhados no mapa)
   * ==================================================================== */
  const CHURCH_R = { 1: 4, 2: 6, 3: 8 };
  const CHURCH_COL = { 1: '#fff4cf', 2: '#ffd23c', 3: '#ff8a1f' };
  const TOWER_R = [1.1, 1.3, 1.5, 1.7, 2, 2.3, 2.6, 3, 3.4, 3.9, 4.4, 5.1, 5.8, 6.7, 7.6, 8.7, 10, 11.5, 13.1, 15];

  // Geometria do mapa: usa várias aldeias já presentes na tela como referência (mediana) — não depende de API interna do mapa.
  const MAPGEO = {
    _rev: null, _top: null,
    keyOf(id) {
      id = String(id);
      let key = TWMap.villageKey && TWMap.villageKey[id];
      if (key == null) {
        if (!this._rev || this._rev[id] == null) {
          this._rev = this._rev || {};
          for (const k in TWMap.villages) { const v = TWMap.villages[k]; const vid = this.idOf(v); if (vid != null) this._rev[String(vid)] = k; }
        }
        key = this._rev[id];
      }
      return key;
    },
    topFixed() {   // base de uma barra fixa no topo (menu), para o desenho não passar por cima dela
      if (this._top != null) return this._top;
      let b = 0;
      Array.from(document.body.children).forEach(e => {
        if (e.id === 'ctl-icon' || (e.className + '').indexOf('ctl-') !== -1) return;
        const cs = getComputedStyle(e);
        if (cs.position !== 'fixed') return;
        const r = e.getBoundingClientRect();
        if (r.top <= 2 && r.width > window.innerWidth * 0.5 && r.height < 220) b = Math.max(b, r.bottom);
      });
      this._top = b; setTimeout(() => { this._top = null; }, 4000);
      return b;
    },
    why: '',
    idOf(v) { return v == null ? null : (v.id != null ? v.id : (Array.isArray(v) ? v[0] : null)); },
    get() {
      this.why = '';
      if (!window.TWMap) { this.why = 'TWMap ausente'; return null; }
      const sc0 = TWMap.map && TWMap.map.scale && TWMap.map.scale.length >= 2 ? TWMap.map.scale : [53, 38];
      const big = e => { if (!e) return null; const r = e.getBoundingClientRect(); return r.width >= 80 && r.height >= 80 ? r : null; };
      let cont = null, cr0 = null;
      ['map', 'map_container', 'map_wrap', 'mapContainer', 'map_canvas'].some(id => { const e = document.getElementById(id), r = big(e); if (r) { cont = e; cr0 = r; return true; } return false; });
      if (!cont) {   // plano: caixa que envolve as aldeias desenhadas (o contêiner pode ter altura 0)
        const vs = Array.from(document.querySelectorAll('[id^="map_village_"]')).map(e => e.getBoundingClientRect()).filter(r => r.width > 4 && r.right > 0 && r.left < window.innerWidth && r.bottom > 0 && r.top < window.innerHeight);
        if (vs.length < 3) { this.why = 'mapa não carregou'; return null; }
        const L = Math.max(0, Math.min(...vs.map(r => r.left))), T = Math.max(0, Math.min(...vs.map(r => r.top))), R = Math.min(window.innerWidth, Math.max(...vs.map(r => r.right))), B = Math.min(window.innerHeight, Math.max(...vs.map(r => r.bottom)));
        cont = document.body; cr0 = { left: L, top: T, right: R, bottom: B, width: R - L, height: B - T };
      }
      const cr = cr0;
      const sc = sc0.slice();
      const oxs = [], oys = [];
      const els = document.querySelectorAll('[id^="map_village_"]');
      for (let i = 0; i < els.length && oxs.length < 24; i++) {
        const el = els[i], r = el.getBoundingClientRect();
        if (r.width < 4 || r.height < 4 || r.width > sc[0] * 2.2 || r.height > sc[1] * 2.2) continue;
        const cxm = r.left + r.width / 2, cym = r.top + r.height / 2;
        if (cxm < cr.left || cxm > cr.right || cym < cr.top || cym > cr.bottom) continue;
        const m = el.id.match(/^map_village_(\d+)$/); if (!m) continue;
        const key = this.keyOf(m[1]); if (key == null) continue;
        const xy = keyToXY(key);
        oxs.push(cxm - (xy[0] + 0.5) * sc[0]); oys.push(cym - (xy[1] + 0.5) * sc[1]);
      }
      const med = a => { a = a.slice().sort((x, y) => x - y); return a[a.length >> 1]; };
      let ox, oy, approx = false;
      if (oxs.length) { ox = med(oxs); oy = med(oys); }
      else if (TWMap.map && typeof TWMap.map.pixelByCoord === 'function') {   // plano B: API do próprio mapa
        try {
          const p0 = TWMap.map.pixelByCoord(0, 0), p1 = TWMap.map.pixelByCoord(1, 1);
          if (p0 && p1 && p1[0] - p0[0] > 10) { approx = true; sc[0] = p1[0] - p0[0]; sc[1] = p1[1] - p0[1]; ox = cr0.left + p0[0]; oy = cr0.top + p0[1]; }
        } catch (e) { /* ignore */ }
      }
      if (ox == null && TWMap.pos && TWMap.size) {   // plano C: centro do mapa
        approx = true;
        ox = cr.left + cr.width / 2 - (TWMap.pos[0] + 0.5) * sc[0]; oy = cr.top + cr.height / 2 - (TWMap.pos[1] + 0.5) * sc[1];
      }
      if (ox == null) { this.why = els.length ? 'não achei coordenadas das aldeias da tela' : 'nenhuma aldeia desenhada ainda'; return null; }
      return { cont, cr, tw: sc[0], th: sc[1], ox, oy, approx, clipTop: Math.max(cr.top, this.topFixed()) };
    }
  };

  // Mini mapa: o jogo desenha o mini mapa num canvas; calibramos pela caixa branca que mostra a área visível do mapa grande
  // botão-bolinha ao lado do "Raio de torre": oculta/mostra os raios de igreja e torre sem mexer nas marcações
  const RADHIDE = { on: !!LS.get('ctl_rad_hidden', false), toggle() { this.on = !this.on; LS.set('ctl_rad_hidden', this.on); } };
  const MINIGEO = {
    why: '', cache: null, t: 0,
    find() {
      let best = null, ba = 0;
      document.querySelectorAll('[id*="minimap" i],[class*="minimap" i]').forEach(e => {
        if (e.closest('#ctl-icon,.ctl-win')) return;
        const r = e.getBoundingClientRect(); if (r.width < 60 || r.height < 60) return;
        const a = r.width * r.height; if (a > ba) { ba = a; best = { mc: e, mr: r }; }
      });
      return best;
    },
    // A) moldura branca como elemento (borda/contorno claro ou nome com view/frame/rect)
    byElement(f, want) {
      let best = null, bs = 1e9;
      const light = c => { const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c || ''); return !!m && +m[1] > 200 && +m[2] > 200 && +m[3] > 200; };
      const scan = f.mc.parentElement ? f.mc.parentElement.querySelectorAll('*') : f.mc.querySelectorAll('*');
      scan.forEach(e => {
        if (e.closest('#ctl-icon,.ctl-win') || e.tagName === 'CANVAS' || e.tagName === 'IMG' && e.src && !/blank|pix/i.test(e.src)) return;
        const r = e.getBoundingClientRect();
        if (r.width < 8 || r.height < 8 || r.width > f.mr.width * 0.95 || r.height > f.mr.height * 0.95) return;
        if (r.left < f.mr.left - 3 || r.right > f.mr.right + 3 || r.top < f.mr.top - 3 || r.bottom > f.mr.bottom + 3) return;
        const cs = getComputedStyle(e);
        const bord = (parseFloat(cs.borderTopWidth) > 0 && light(cs.borderTopColor)) || (parseFloat(cs.outlineWidth) > 0 && light(cs.outlineColor));
        const named = /view|frame|rect|box|focus|cursor|window/i.test((e.id || '') + ' ' + (e.className && e.className.baseVal === undefined ? e.className : ''));
        if (!bord && !(named && parseFloat(cs.borderTopWidth) > 0)) return;
        const sc = Math.abs(r.width / r.height - want) + (bord ? 0 : 0.1);
        if (sc < bs) { bs = sc; best = r; }
      });
      return best;
    },
    // B) moldura desenhada dentro do canvas do mini mapa: procura um retângulo de pixels claros
    byPixels(f, want) {
      const cvs = f.mc.tagName === 'CANVAS' ? [f.mc] : Array.from(f.mc.querySelectorAll('canvas'));
      for (const cv of cvs) {
        const cr = cv.getBoundingClientRect(); if (cr.width < 60 || !cv.width) continue;
        let data; try { data = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; } catch (e) { this.why = 'canvas do mini mapa bloqueado'; continue; }
        const W = cv.width, H = cv.height, k = W / cr.width, runs = [], minRun = Math.max(10, 12 * k);
        for (let y = 0; y < H; y++) {
          let x = 0;
          while (x < W) {
            const i = (y * W + x) * 4;
            if (data[i + 3] > 200 && data[i] > 225 && data[i + 1] > 225 && data[i + 2] > 225) {
              let x1 = x; while (x1 + 1 < W) { const j = (y * W + x1 + 1) * 4; if (data[j + 3] > 200 && data[j] > 225 && data[j + 1] > 225 && data[j + 2] > 225) x1++; else break; }
              if (x1 - x + 1 >= minRun) runs.push({ y, x0: x, x1 });
              x = x1 + 1;
            } else x++;
          }
        }
        let best = null, bs = 1e9;
        for (let a = 0; a < runs.length; a++) for (let b = a + 1; b < runs.length; b++) {
          const A = runs[a], B = runs[b], dy = B.y - A.y;
          if (dy < 8 * k || Math.abs(A.x0 - B.x0) > 2 || Math.abs(A.x1 - B.x1) > 2) continue;
          const w = A.x1 - A.x0, sc = Math.abs(w / dy - want);
          if (sc < bs && sc < 0.25) { bs = sc; best = { left: cr.left + A.x0 / k, top: cr.top + A.y / k, width: w / k, height: dy / k }; }
        }
        if (best) return best;
      }
      return null;
    },
    get(g) {
      const now = performance.now();
      const key = [Math.round(g.ox), Math.round(g.oy), g.cr.width, g.tw].join(',');
      if (this.cache && this.cache.key === key && now - this.t < 400) return this.cache.v;
      this.t = now;
      const f = this.find(); let v = null;
      if (!f) this.why = 'mini mapa não encontrado';
      else {
        const want = (g.cr.width / g.tw) / (g.cr.height / g.th);   // campos visíveis na horizontal / vertical (os campos do mapa grande não são quadrados)
        const b = this.byElement(f, want) || this.byPixels(f, want);
        if (b) {
          const bw = b.width, bh = b.height, tilesW = g.cr.width / g.tw, tilesH = g.cr.height / g.th;
          let sx = bw / tilesW, sy = bh / tilesH;
          // o mini mapa usa um número inteiro de pixels por campo: trava a escala (evita 'escorregar' longe da moldura)
          const sq = Math.round((sx + sy) / 2); if (sq >= 1 && Math.abs(sx - sq) / sq < 0.15 && Math.abs(sy - sq) / sq < 0.15) { sx = sq; sy = sq; }
          const xl = (g.cr.left - g.ox) / g.tw, yt = (g.cr.top - g.oy) / g.th;
          // g.ox é a origem do mapa grande: o canto superior-esquerdo da moldura corresponde ao canto da área visível
          v = { r: f.mr, sx, sy, ox: b.left - xl * sx, oy: b.top - yt * sy };
        } else if (!this.why) this.why = 'moldura do mini mapa não encontrada';
      }
      this.cache = { key, v };
      return v;
    }
  };
  function miniIcon(ctx, cx, cy, rad, col) {
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = '#fff'; ctx.stroke();
    const k = rad / 8;   // igrejinha branca: casa + cruz
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(1, k * 1.3);
    ctx.beginPath(); ctx.moveTo(cx - 4 * k, cy + 4 * k); ctx.lineTo(cx - 4 * k, cy - 0.5 * k); ctx.lineTo(cx, cy - 3.2 * k); ctx.lineTo(cx + 4 * k, cy - 0.5 * k); ctx.lineTo(cx + 4 * k, cy + 4 * k); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx, cy - 3.2 * k); ctx.lineTo(cx, cy - 6.4 * k); ctx.moveTo(cx - 1.6 * k, cy - 5 * k); ctx.lineTo(cx + 1.6 * k, cy - 5 * k); ctx.stroke();
  }

  function towerIcon(ctx, cx, cy, rad, col) {
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = '#fff'; ctx.stroke();
    const k = rad / 8; ctx.fillStyle = '#fff';
    ctx.fillRect(cx - 2.2 * k, cy - 1 * k, 4.4 * k, 5.4 * k);                       // corpo da torre
    ctx.fillRect(cx - 3.4 * k, cy - 4.2 * k, 1.8 * k, 3.4 * k); ctx.fillRect(cx - 0.9 * k, cy - 4.2 * k, 1.8 * k, 3.4 * k); ctx.fillRect(cx + 1.6 * k, cy - 4.2 * k, 1.8 * k, 3.4 * k);   // ameias
  }

  function makeRadius(cfg) {
    const R = {
      id: cfg.id, enabled: false, on: false, panel: null, canvas: null, cfg: null, raf: 0, sig: '', picking: true, pickLevel: cfg.defLevel,
      key: 'ctl_' + cfg.id + '_' + (GD.world || location.hostname),
      get pickDrag() { return false; },   // só clique (sem arrastar)
      colorOf(l) { const cs = (this.cfg && this.cfg.colors) || {}; return (cfg.single ? cs.all : cs[l]) || cfg.color(l); },
      load() {
        if (this.cfg) return;
        this.cfg = LS.get(this.key, null) || { items: [], drag: true };
        if (!Array.isArray(this.cfg.items)) this.cfg.items = [];
      },
      save() { LS.set(this.key, this.cfg); },
      addItem(x, y, lvl) {
        const it = this.cfg.items.find(i => i.x === x && i.y === y);
        if (it) it.lvl = lvl; else this.cfg.items.push({ x, y, lvl });
      },
      pickToggle(x, y) {
        const i = this.cfg.items.findIndex(o => o.x === x && o.y === y);
        if (i >= 0) this.cfg.items.splice(i, 1); else this.addItem(x, y, this.pickLevel);
        this.changed();
      },
      pickBox(list, del) {
        list.forEach(xy => {
          if (del) this.cfg.items = this.cfg.items.filter(o => !(o.x === xy[0] && o.y === xy[1]));
          else this.addItem(xy[0], xy[1], this.pickLevel);
        });
        this.changed();
      },
      stopPick() { this.picking = false; },
      parseCoords(text) {
        const out = []; const re = /(\d{1,4})\|(\d{1,4})/g; let m;
        while ((m = re.exec(text || ''))) out.push([parseInt(m[1], 10), parseInt(m[2], 10)]);
        return out;
      },
      changed() { this.save(); this.draw(true); this.render(); },
      clearAll() { this.cfg.items = []; this.changed(); },
      /* ---- desenho ---- */
      place() {
        // canvas fixo na viewport (independe de rolagem/posição do contêiner); só desenha dentro da área do mapa (clip)
        if (!this.canvas) {
          this.canvas = h('canvas', { class: 'ctl-rad-canvas' });
          document.body.appendChild(this.canvas); this.sig = '';
        }
        const w = window.innerWidth, hh = window.innerHeight;
        if (this.canvas.width !== w || this.canvas.height !== hh) { this.canvas.width = w; this.canvas.height = hh; this.sig = ''; }
        this.canvas.style.display = 'block';
        return this.canvas.getContext('2d');
      },
      draw(force) {
        if (!this.enabled || !this.cfg) return;
        const g = MAPGEO.get();
        if (!g) {
          if (this.canvas) this.canvas.style.display = 'none';
          this.fails = (this.fails || 0) + 1;
          if (this.fails === 90 && this.cfg.items.length && GD.screen === 'map') toast('Raios: não consegui ler o mapa (' + MAPGEO.why + ').');
          return;
        }
        this.fails = 0;
        const ctx = this.place();
        const mg0 = MINIGEO.get(g), mkey = mg0 ? [mg0.r.left, mg0.r.top, mg0.r.width, mg0.r.height, mg0.ox, mg0.oy, mg0.sx, mg0.sy].map(v => Math.round(v * 10)).join(',') : '';
        const sig = [mkey, JSON.stringify(this.cfg.colors || {}), (this.cfg.hidden || RADHIDE.on) ? 'H' : 'V', Math.round(g.ox), Math.round(g.oy), g.tw, g.th, Math.round(g.cr.left), Math.round(g.cr.top), Math.round(g.cr.width), Math.round(g.cr.height), g.clipTop, window.innerWidth, window.innerHeight, JSON.stringify(this.cfg.items)].join('|');
        if (!force && sig === this.sig) return;
        this.sig = sig;
        if (!mg0 && this.cfg.items.length && !MINIGEO.warned && MINIGEO.find()) { MINIGEO.warned = 1; toast('Raios: mini mapa não calibrado (' + MINIGEO.why + ').'); }
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.save(); ctx.beginPath(); ctx.rect(g.cr.left, g.clipTop, g.cr.width, Math.max(0, g.cr.bottom - g.clipTop)); ctx.clip();
        const hid = this.cfg.hidden || RADHIDE.on;
        if (!hid) this.paintItems(ctx, g);
        ctx.restore();
        const mg = MINIGEO.get(g);
        if (mg && this.paintMini && !hid) {
          ctx.save(); ctx.beginPath(); ctx.rect(mg.r.left, mg.r.top, mg.r.width, mg.r.height); ctx.clip();
          this.paintMini(ctx, mg); ctx.restore();
        }
      },
      loop() {
        cancelAnimationFrame(this.raf);
        const tick = () => { if (!this.enabled) return; try { this.draw(false); } catch (e) { /* ignore */ } this.raf = requestAnimationFrame(tick); };
        this.raf = requestAnimationFrame(tick);
      },
      /* ---- painel ---- */
      open() {
        this.load();
        if (this.panel) { this.render(); return; }
        this.panel = h('div', { class: 'ctl-win flex', id: 'ctl-' + this.id, style: { left: '36px', top: '120px' } });
        document.body.appendChild(this.panel);
        const pos = LS.get('ctl_' + this.id + '_pos', null);
        if (pos) { this.panel.style.left = pos.left + 'px'; this.panel.style.top = pos.top + 'px'; }
        this.render();
      },
      closePanel() { if (this.panel) { this.panel.remove(); this.panel = null; } },
      setPanel(b) {
        this.load();
        this.on = !!b;
        if (b) { this.open(); this.picking = true; PICK.set(this); if (!PICK.paints.includes(this.paintBound)) { this.paintBound = () => this.draw(true); PICK.paints.push(this.paintBound); } }
        else { this.closePanel(); PICK.clear(this); }
        syncTabs();
      },
      render() {
        if (!this.panel) return;
        const c = this.cfg;
        const lvlSel = (val, onch) => h('select', { onchange: ev => onch(parseInt(ev.target.value, 10)) }, cfg.levels.map(l => h('option', { value: l, selected: l === val }, 'Nível ' + l)));
        const head = h('div', { class: 'ctl-head' }, [
          h('span', { html: cfg.icon, style: 'display:flex' }), h('span', { class: 'ctl-t' }, cfg.title),
          h('button', { class: 'ctl-x', title: 'Fechar', onclick: () => this.setPanel(false) }, '×')
        ]);
        const ta = h('textarea', { class: 'ctl-ta', rows: 3, style: 'height:60px', placeholder: 'Coordenadas: 123|456 124|457 ...' });
        const manLvl = h('select', null, cfg.levels.map(l => h('option', { value: l, selected: l === this.pickLevel }, 'Nível ' + l)));
        const add = () => {
          const list = this.parseCoords(ta.value);
          if (!list.length) { toast('Digite coordenadas no formato 123|456'); return; }
          const lv = parseInt(manLvl.value, 10);
          list.forEach(xy => this.addItem(xy[0], xy[1], lv));
          ta.value = ''; this.changed();
        };
        const chips = c.items.length ? c.items.map(it => h('span', { class: 'ctl-chip' }, [
          h('i', { style: 'background:' + this.colorOf(it.lvl) }), it.x + '|' + it.y + ' · N' + it.lvl,
          h('button', { title: 'Remover', onclick: () => { this.cfg.items = this.cfg.items.filter(o => o !== it); this.changed(); } }, '×')
        ])) : h('div', { style: 'color:var(--c-mute);font-size:11px' }, 'Nenhum marcado ainda.');
        const body = h('div', { class: 'ctl-body' }, [
          h('div', { class: 'ctl-box' }, [h('h4', null, 'Adicionar por coordenadas'), ta,
            h('div', { class: 'ctl-line', style: 'margin-top:6px' }, [h('div', { class: 'ctl-lvl' }, [manLvl]), h('span', { class: 'sp' }), h('button', { class: 'ctl-btn sm', onclick: add }, 'Adicionar')])]),
          h('div', { class: 'ctl-box' }, [
            h('div', { class: 'ctl-line' }, [h('span', null, 'Marcar no mapa (clique/arraste)'), h('span', { class: 'sp' }),
              h('label', { class: 'ctl-sw' }, [h('input', { type: 'checkbox', checked: this.picking, onchange: ev => { this.picking = ev.target.checked; if (this.picking) PICK.set(this); else PICK.clear(this); } }), h('span', { class: 's' })])]),
            h('div', { class: 'ctl-line', style: 'margin-top:6px' }, [h('span', { style: 'font-size:11px;color:var(--c-mute)' }, 'Nível ao marcar:'), h('div', { class: 'ctl-lvl' }, [lvlSel(this.pickLevel, v => { this.pickLevel = v; })])]),
            h('div', { style: 'font-size:10.5px;color:var(--c-mute);margin-top:5px' }, 'Clique numa aldeia do mapa para marcar/desmarcar')]),
          h('div', { class: 'ctl-box' }, [h('h4', null, 'Cores dos níveis'), this.colorsBox(cfg)]),
          h('div', { class: 'ctl-box' }, [h('h4', null, `Marcados (${c.items.length})`), h('div', null, chips)]),
          h('div', { class: 'ctl-line' }, [
            h('button', { class: 'ctl-btn alt', style: 'flex:1', title: 'Esconde os raios do mapa e do mini mapa sem apagar as aldeias marcadas', onclick: () => { this.cfg.hidden = !this.cfg.hidden; this.save(); this.draw(true); this.render(); } }, this.cfg.hidden ? '👁 Mostrar marcadas' : '🙈 Ocultar marcadas'),
            h('button', { class: 'ctl-btn dark', style: 'flex:1', onclick: () => this.clearAll() }, '🗑 Apagar tudo')])
        ]);
        const keep = this.panel.querySelector('.ctl-body'); const sc = keep ? keep.scrollTop : 0;
        this.panel.innerHTML = ''; this.panel.appendChild(head); this.panel.appendChild(body); body.scrollTop = sc;
        makeDraggable(head, this.panel, (l, t) => LS.set('ctl_' + this.id + '_pos', { left: l, top: t }));
      },
      colorsBox() {
        const c = this.cfg; c.colors = c.colors || {};
        if (cfg.single) {   // um único campo de cor para todos os níveis
          const one = h('input', { type: 'color', class: 'ctl-colorin', oninput: e => { c.colors.all = e.target.value; this.save(); this.draw(true); }, onchange: () => this.render() });
          one.value = this.colorOf(1);
          return h('div', { class: 'ctl-line' }, [h('span', { style: 'font-size:11px;color:var(--c-mute)' }, 'Cor do raio (todos os níveis):'), one, h('span', { class: 'sp' }),
            h('button', { class: 'ctl-btn alt sm', onclick: () => { c.colors = {}; this.save(); this.draw(true); this.render(); } }, 'Padrão')]);
        }
        const apply = (l, v) => { c.colors[l] = v; this.save(); this.draw(true); };
        const sw = cfg.levels.map(l => h('label', { class: 'ctl-cs', title: 'Nível ' + l }, [h('span', null, 'N' + l), h('input', { type: 'color', value: this.colorOf(l), oninput: e => apply(l, e.target.value), onchange: e => { apply(l, e.target.value); this.render(); } })]));
        const all = h('input', { type: 'color', value: this.colorOf(cfg.levels[0]), class: 'ctl-colorin' });
        const bar = h('div', { class: 'ctl-line', style: 'margin-top:6px' }, [h('span', { style: 'font-size:11px;color:var(--c-mute)' }, 'Todos:'), all,
          h('button', { class: 'ctl-btn alt sm', onclick: () => { cfg.levels.forEach(l => { c.colors[l] = all.value; }); this.save(); this.draw(true); this.render(); } }, 'Aplicar a todos'),
          h('span', { class: 'sp' }), h('button', { class: 'ctl-btn alt sm', onclick: () => { c.colors = {}; this.save(); this.draw(true); this.render(); } }, 'Padrão')]);
        return h('div', null, [h('div', { class: 'ctl-cgrid' }, sw), bar]);
      },
      paintItems: cfg.paint, paintMini: cfg.paintMini,
      enable() { this.enabled = true; this.load(); this.loop(); syncTabs(); },
      disable() { this.enabled = false; cancelAnimationFrame(this.raf); if (this.canvas) this.canvas.remove(); this.canvas = null; this.setPanel(false); syncTabs(); }
    };
    return R;
  }

  // Igreja: tiles (campos) dentro do raio, contorno contínuo ao redor — 3 cores (níveis 1, 2 e 3)
  const igreja = makeRadius({
    id: 'igreja', title: 'Raio de igreja', icon: IC.church, levels: [1, 2, 3], defLevel: 3, color: l => CHURCH_COL[l] || '#ff8a1f',
    paint(ctx, g, mini) {
      const items = this.cfg.items.slice().sort((a, b) => b.lvl - a.lvl);   // maior primeiro; menores por cima
      items.forEach(it => {
        const r = CHURCH_R[it.lvl] || 4, col = this.colorOf(it.lvl);
        const set = new Set();
        for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) if (dx * dx + dy * dy <= r * r) set.add(dx + ',' + dy);
        const px = dx => g.ox + (it.x + dx) * g.tw, py = dy => g.oy + (it.y + dy) * g.th;
        ctx.fillStyle = hexA(col, 0.2);
        set.forEach(k => { const [dx, dy] = k.split(',').map(Number); ctx.fillRect(px(dx), py(dy), g.tw, g.th); });
        ctx.strokeStyle = col; ctx.lineWidth = mini ? 1.4 : 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        ctx.shadowColor = col; ctx.shadowBlur = mini ? 0 : 8;
        ctx.beginPath();
        set.forEach(k => {
          const [dx, dy] = k.split(',').map(Number), x0 = px(dx), y0 = py(dy);
          if (!set.has(dx + ',' + (dy - 1))) { ctx.moveTo(x0, y0); ctx.lineTo(x0 + g.tw, y0); }
          if (!set.has(dx + ',' + (dy + 1))) { ctx.moveTo(x0, y0 + g.th); ctx.lineTo(x0 + g.tw, y0 + g.th); }
          if (!set.has((dx - 1) + ',' + dy)) { ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 + g.th); }
          if (!set.has((dx + 1) + ',' + dy)) { ctx.moveTo(x0 + g.tw, y0); ctx.lineTo(x0 + g.tw, y0 + g.th); }
        });
        ctx.stroke(); ctx.shadowBlur = 0;
      });
      if (!mini) this.cfg.items.forEach(it => miniIcon(ctx, g.ox + (it.x + 0.5) * g.tw, g.oy + (it.y + 0.5) * g.th, Math.max(7, Math.min(13, g.tw * 0.32)), this.colorOf(it.lvl)));   // ícone só no mapa grande
    },
    paintMini(ctx, mg) {   // mesmo raio no mini mapa: borda na cor do nível + ícone de igreja no centro
      const g = { ox: mg.ox, oy: mg.oy, tw: mg.sx, th: mg.sy };
      this.paintItems(ctx, g, true);   // mini mapa: apenas o raio
    }
  });

  // Torre de vigia: círculo perfeito (em campos), preto com baixa opacidade
  const torre = makeRadius({
    id: 'torre', title: 'Raio de torre de vigia', icon: IC.tower, levels: TOWER_R.map((_, i) => i + 1), defLevel: 20, single: true, color: () => '#1b1b1b',
    paint(ctx, g, mini) {
      this.cfg.items.forEach(it => {
        const r = TOWER_R[it.lvl - 1] || 1.1, col = this.colorOf(it.lvl);
        const cx = g.ox + (it.x + 0.5) * g.tw, cy = g.oy + (it.y + 0.5) * g.th;
        ctx.beginPath(); ctx.ellipse(cx, cy, r * g.tw, r * g.th, 0, 0, Math.PI * 2);
        ctx.fillStyle = hexA(col, mini ? 0.22 : 0.18); ctx.fill();
        ctx.strokeStyle = hexA(col, 0.7); ctx.lineWidth = mini ? 1.2 : 1.5; ctx.stroke();
      });
      if (!mini) this.cfg.items.forEach(it => towerIcon(ctx, g.ox + (it.x + 0.5) * g.tw, g.oy + (it.y + 0.5) * g.th, Math.max(7, Math.min(13, g.tw * 0.32)), this.colorOf(it.lvl)));
    },
    paintMini(ctx, mg) {
      this.paintItems(ctx, { ox: mg.ox, oy: mg.oy, tw: mg.sx, th: mg.sy }, true);   // mini mapa: apenas o raio
    }
  });

  /* ======================================================================
   *  MÓDULO: Simulador avançado (Praça → Simulador)
   *  Usa o simulador do próprio jogo para calcular (resultado exato); se não der, usa um motor local (estimativa).
   * ==================================================================== */
  const SIM_U = UNITS.map(u => u[0]);
  const SIM_NAME = {}; UNITS.forEach(u => { SIM_NAME[u[0]] = u[1]; });
  const SIM_COST = { spear: [50, 30, 10], sword: [30, 30, 70], axe: [60, 30, 40], archer: [100, 30, 60], spy: [50, 50, 20], light: [125, 100, 250], marcher: [250, 100, 150], heavy: [200, 150, 600], ram: [300, 200, 200], catapult: [320, 400, 100], knight: [20, 20, 40], snob: [40000, 50000, 50000], militia: [0, 0, 0] };
  const SIM_POP = { spear: 1, sword: 1, axe: 1, archer: 1, spy: 2, light: 4, marcher: 5, heavy: 6, ram: 5, catapult: 8, knight: 10, snob: 100, militia: 0 };
  // ataque, defesa vs infantaria / cavalaria / arqueiros, categoria de ataque
  const SIM_ST = { spear: [10, 15, 45, 20, 'i'], sword: [25, 50, 15, 40, 'i'], axe: [40, 10, 5, 10, 'i'], archer: [15, 50, 40, 5, 'a'], spy: [0, 2, 1, 2, 'c'], light: [130, 30, 40, 30, 'c'], marcher: [120, 40, 30, 50, 'a'], heavy: [150, 200, 80, 180, 'c'], ram: [2, 20, 50, 20, 'i'], catapult: [100, 100, 50, 100, 'i'], knight: [150, 250, 400, 150, 'c'], snob: [30, 100, 50, 100, 'i'], militia: [0, 15, 45, 25, 'i'] };
  const SIM_MODELS_DEF = {
    att: [{ n: 'Full OFF', u: { axe: 6500, light: 2800, ram: 200, catapult: 50 } }, { n: 'Full Ariete', u: { axe: 5000, light: 2000, ram: 700 } }, { n: 'Full Catapulta', u: { axe: 5000, light: 2000, ram: 300, catapult: 100 } }],
    def: [{ n: 'Full DEF', u: { spear: 8000, sword: 8000, heavy: 500 } }, { n: 'Full CP', u: { spear: 2000, sword: 2000, heavy: 2500 } }, { n: 'Bunker 50k', u: { spear: 25000, sword: 25000 } }]
  };
  const popOf = u => SIM_U.reduce((s, k) => s + (u[k] || 0) * SIM_POP[k], 0);
  const num = v => { const n = parseInt(String(v == null ? '' : v).replace(/[^\d-]/g, ''), 10); return isNaN(n) ? 0 : n; };

  // ---- motor local (estimativa) ----
  function simLocal(att, def, o, bon) {
    bon = bon || {};
    const bA = (bon.a && bon.a.u) || {}, bD = (bon.d && bon.d.u) || {};
    const siegeK = 1 + ((bA.ram || 0)) / 100, antiK = 1 + ((bon.d && bon.d.anti) || 0) / 100, wallK = 1;
    const s = { i: 0, c: 0, a: 0 }; let A = 0;
    SIM_U.forEach(u => { const n = att[u] || 0; if (n) { const v = n * SIM_ST[u][0] * (1 + (((u === 'ram' || u === 'catapult') ? 0 : (bA[u] || 0)) + ((bon.a && bon.a.all) || 0)) / 100); s[SIM_ST[u][4]] += v; A += v; } });
    const D = [0, 0, 0]; SIM_U.forEach(u => { const n = def[u] || 0; if (n) for (let k = 0; k < 3; k++) D[k] += n * SIM_ST[u][k + 1] * (1 + ((bD[u] || 0) + ((bon.d && bon.d.all) || 0)) / 100); });
    const luck = 1 + (o.luck || 0) / 100, moral = (o.moral == null ? 100 : o.moral) / 100, night = o.night ? 2 : 1;
    const rams = (att.ram || 0) * siegeK / antiK, W = o.wall || 0;
    const defAt = w => A ? (s.i * D[0] + s.c * D[1] + s.a * D[2]) / A * (1 + (Math.pow(1.037, w) - 1) * wallK) * night : 0;
    const Aeff = A * luck * moral;
    let We = W;
    if (rams && W) { for (let k = 0; k < 60; k++) { const d = defAt(We); const r = d > 0 ? Math.min(Aeff / d, 1) : 1; We = Math.max(0, W - rams * r / (4 * Math.pow(1.09, W))); } }
    const Deff = Math.max(defAt(We), 0.0001);
    const won = Aeff > Deff;
    const ratio = Aeff > 0 ? Math.min(Aeff / Deff, 1e9) : 0;
    const attFrac = won ? Math.pow(Deff / Aeff, 1.5) : 1, defFrac = won ? 1 : (Aeff > 0 ? Math.pow(Aeff / Deff, 1.5) : 0);
    const ql = (side, f) => { const q = {}, l = {}; SIM_U.forEach(u => { const n = side[u] || 0; q[u] = n; l[u] = Math.round(n * f); }); return { qty: q, loss: l }; };
    const pre = W - We;
    const after = Math.max(0, W - Math.round(pre * (won ? 1 : defFrac)));
    return { src: 'local', bonus: !!(Object.keys(bA).length || Object.keys(bD).length || (bon.a && bon.a.all) || (bon.d && (bon.d.all || bon.d.anti))), att: ql(att, attFrac), def: ql(def, defFrac), win: won ? 'att' : 'def', wall: [W, (att.ram || 0) ? after : W], bld: null, ratio };
  }

  const SIMN = {
    form() {
      const fs = Array.from(document.forms).filter(f => !f.closest('#ctl-sim,.ctl-win'));
      return fs.find(f => f.querySelector('[name^="att_"],[name^="def_"],[name^="att["],[name^="def["]')) || fs.find(f => /mode=sim/.test(f.getAttribute('action') || '')) || null;
    },
    map(f) {
      const m = { att: {}, def: {}, wall: null, luck: null, moral: null, night: null, faithA: null, faithD: null, flagA: null, flagD: null, building: null, other: [] };
      const used = new Set();
      ['att', 'def'].forEach(side => SIM_U.forEach(u => {
        const el = f.querySelector('[name="' + side + '_' + u + '"],[name="' + side + '[' + u + ']"]');
        if (el) { m[side][u] = el; used.add(el); }
      }));
      f.querySelectorAll('input[name],select[name],textarea[name]').forEach(el => {
        if (used.has(el)) return;
        const n = el.name.toLowerCase(), t = (el.type || '').toLowerCase();
        if (t === 'submit' || t === 'button' || t === 'image' || t === 'reset') return;
        if (t === 'hidden' && !/flag|bandeira|faith|church|igreja|night|moral|luck|sorte|wall|muralha|building/.test(n)) return;
        const side = /^att|att/.test(n) && !/^def/.test(n) ? 'A' : (/def/.test(n) ? 'D' : '');
        if (/wall|muralha/.test(n) && !m.wall) m.wall = el;
        else if (/luck|sorte/.test(n) && !m.luck) m.luck = el;
        else if (/moral/.test(n) && !m.moral) m.moral = el;
        else if (/night|noturn/.test(n) && !m.night) m.night = el;
        else if (/flag|bandeira/.test(n) && side) { if (!m['flag' + side]) m['flag' + side] = el; else m.other.push(el); }
        else if (/faith|church|igreja/.test(n) && side) { if (!m['faith' + side]) m['faith' + side] = el; else m.other.push(el); }
        else if (/building|edif/.test(n) && !m.building) m.building = el;
        else { m.other.push(el); return; }
        used.add(el);
      });
      // bandeiras sem nome óbvio: select cujas opções falam de "%" e de ataque/defesa
      if (!m.flagA || !m.flagD) m.other.slice().forEach(el => {
        if (el.tagName !== 'SELECT') return;
        const tx = Array.from(el.options).map(o => o.text).join(' ').toLowerCase();
        if (!/%/.test(tx)) return;
        if (!m.flagA && /ataque|attack/.test(tx) && !/defes|defen[cs]e/.test(tx)) { m.flagA = el; m.other.splice(m.other.indexOf(el), 1); }
        else if (!m.flagD && /defes|defen[cs]e/.test(tx) && !/ataque|attack/.test(tx)) { m.flagD = el; m.other.splice(m.other.indexOf(el), 1); }
      });
      return m;
    },
    label(el) {
      const id = el.id && document.querySelector('label[for="' + el.id + '"]');
      if (id) return id.textContent.trim();
      if (el.title) return el.title;
      const td = el.closest('td,th,label'); const prev = td && td.previousElementSibling;
      let t = prev ? prev.textContent.trim() : (td ? td.textContent.trim() : '');
      t = t.replace(/\s+/g, ' ').slice(0, 40);
      return t || el.name;
    }
  };

  /* ---- imagens do jogo (bandeiras, muralha...) — usa o mesmo CDN da página; se não achar, o endereço padrão ---- */
  const SIMA = {
    base() {
      if (this._b) return this._b;
      const im = document.querySelector('img[src*="/graphic/"]');
      const m = im && /^(.*?)\/graphic\//.exec(im.src || '');
      this._b = m ? m[1] : 'https://dsbr.innogamescdn.com/asset/be1696a9';
      return this._b;
    },
    flag(side, i) { return this.base() + '/graphic/flags/medium/' + (side === 'att' ? 3 : 4) + '_' + i + '.png'; },
    wall() { return this.base() + '/graphic/buildings/wall.webp'; },
    flag2() { return this.base() + '/graphic/icons/benefit_flag.webp'; },
    anti() { return this.base() + '/graphic/icons/benefit_resist_demolition.webp'; }
  };
  const BON_ATT = ['axe', 'light', 'marcher'], BON_SIEGE = ['ram', 'catapult'];
  const BON_DEF = ['spear', 'sword', 'archer', 'heavy'];

  const sim = {
    on: false, el: null, S: null, res: null, busy: false, timer: 0, f: null, m: null, extraOpen: false, chain: null, bonOpen: { att: false, def: false },
    key() { return 'ctl_sim_' + (GD.world || location.hostname); },
    isPage() { return GD.screen === 'place' && GD.mode === 'sim'; },
    models() { const m = LS.get('ctl_sim_models', null); return m && m.att && m.def ? m : JSON.parse(JSON.stringify(SIM_MODELS_DEF)); },
    saveModels(m) { LS.set('ctl_sim_models', m); },
    loadState() {
      const d = { att: {}, def: {}, wall: 0, luck: 0, moral: 100, night: false, faithA: false, faithD: false, flagA: '', flagD: '', flagA2: false, flagD2: false, flagPA: '', flagPD: '', bonA: { u: {} }, bonD: { u: {}, anti: 0 }, preset: 20, extras: {}, stepA: 1000, stepD: 1000, max: 20, catWall: false, bld: '', col: false };
      const S = Object.assign(d, LS.get(this.key(), {}));
      if (!S.bonA || !S.bonA.u) S.bonA = { u: {} };
      if (!S.bonD || !S.bonD.u) S.bonD = { u: {}, anti: 0 };
      const mh = /#ctlsim=([^&]+)/.exec(location.hash);
      if (mh) { try { Object.assign(S, JSON.parse(decodeURIComponent(escape(atob(mh[1]))))); } catch (e) { /* ignore */ } }
      return S;
    },
    save() { LS.set(this.key(), this.S); },
    flagAuto(kind) {   // % da bandeira escolhida lido do texto da opção do jogo ("+10% de ataque"); 0 se não der para ler
      const S = this.S, A = kind === 'att', el = this.m && (A ? this.m.flagA : this.m.flagD), v = A ? S.flagA : S.flagD;
      if (!el || !v || v === '0') return 0;
      const o = el.tagName === 'SELECT' ? Array.from(el.options).find(x => x.value === String(v)) : null; if (!o) return 0;
      const mm = /([+-]?\d+(?:[.,]\d+)?)\s*%/.exec(o.text); if (!mm) return 0;
      const txt = o.text.toLowerCase();
      if (A ? /defes|defen[cs]e/.test(txt) && !/ataque|attack/.test(txt) : /ataque|attack/.test(txt) && !/defes|defen[cs]e/.test(txt)) return 0;
      return parseFloat(mm[1].replace(',', '.')) || 0;
    },
    flagPct(kind) {   // manual (se preenchido) ou automático
      const S = this.S, man = kind === 'att' ? S.flagPA : S.flagPD;
      return man !== '' && man != null && !isNaN(parseFloat(man)) ? parseFloat(man) : this.flagAuto(kind);
    },
    bonus() {   // bônus ativos (qualquer valor diferente de zero)
      const S = this.S, nz = o => Object.keys(o).filter(k => o[k]);
      const fa = this.flagPct('att'), fd = this.flagPct('def');
      const a = Object.assign({}, S.bonA, { all: fa * (S.flagA2 ? 2 : 1) }), d = Object.assign({}, S.bonD, { all: fd * (S.flagD2 ? 2 : 1) });
      return { a, d, any: !!(nz(S.bonA.u).length || nz(S.bonD.u).length || S.bonD.anti || a.all || d.all) };
    },
    /* --------- cálculo --------- */
    applyNative(att, def, wall) {
      const f = this.f, m = this.m, S = this.S;
      SIM_U.forEach(u => { if (m.att[u]) m.att[u].value = att[u] ? att[u] : ''; if (m.def[u]) m.def[u].value = def[u] ? def[u] : ''; });
      const setv = (el, v) => { if (!el) return; if (el.type === 'checkbox') el.checked = !!v; else el.value = v; };
      setv(m.wall, wall); setv(m.luck, S.luck); setv(m.moral, S.moral); setv(m.night, S.night);
      if (m.faithA && m.faithA.type === 'checkbox') m.faithA.checked = !!S.faithA;
      if (m.faithD && m.faithD.type === 'checkbox') m.faithD.checked = !!S.faithD;
      if (m.flagA && S.flagA !== '') m.flagA.value = S.flagA; if (m.flagD && S.flagD !== '') m.flagD.value = S.flagD;
      if (m.building && S.bld !== '') m.building.value = S.bld;
    },
    parseResult(html) {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      let a = doc.querySelector('#attack_info_att_units'), d = doc.querySelector('#attack_info_def_units');
      if (!a || !d) {
        const tbs = Array.from(doc.querySelectorAll('table')).filter(t => /perd|loss/i.test(t.textContent) && t.querySelector('[class*="unit-item"],img[src*="unit_"]') && !t.querySelector('table'));
        a = tbs[0]; d = tbs[1];
      }
      if (!a || !d) return null;
      const A = od.parseSide(a), D = od.parseSide(d);
      if (!A || !D) return null;
      const fix = side => { const q = {}, l = {}; SIM_U.forEach(u => { q[u] = side.qty[u] || 0; l[u] = side.loss[u] || 0; }); return { qty: q, loss: l }; };
      const r = { src: 'jogo', att: fix(A), def: fix(D), wall: null, bld: null };
      const txt = (doc.body && doc.body.textContent || '').replace(/\s+/g, ' ');
      const re = /n[ií]vel\s+(\d+)\s+(?:ao|para o|para|a)\s+(?:o\s+)?n[ií]vel\s+(\d+)|from level (\d+) to level (\d+)/gi; let mm;
      while ((mm = re.exec(txt))) {
        const before = txt.slice(Math.max(0, mm.index - 70), mm.index), pair = [num(mm[1] || mm[3]), num(mm[2] || mm[4])];
        if (/muralha|wall/i.test(before)) r.wall = pair; else if (!r.bld) r.bld = pair;
      }
      const attAlive = SIM_U.some(u => r.att.qty[u] > r.att.loss[u]), defAlive = SIM_U.some(u => r.def.qty[u] > r.def.loss[u]);
      r.win = attAlive && !defAlive ? 'att' : 'def';
      return r;
    },
    async runOnce(att, def, wall) {
      const bon = this.bonus();
      if (this.f && this.m && !this.nativeFail && !bon.any) {   // com bônus por unidade o jogo não calcula: usa o motor local
        try {
          this.applyNative(att, def, wall);
          const fd = new FormData(this.f);
          const sb = this.f.querySelector('[type=submit][name],input[type=image][name]');
          if (sb && !fd.has(sb.name)) fd.append(sb.name, sb.value || '1');
          const url = this.f.getAttribute('action') ? new URL(this.f.getAttribute('action'), location.href).toString() : location.href;
          const resp = await fetch(url, { method: 'POST', body: new URLSearchParams(fd), credentials: 'same-origin', headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
          if (!resp.ok) throw new Error('HTTP ' + resp.status);
          const r = this.parseResult(await resp.text());
          if (r) { if (!r.wall) r.wall = [wall, wall]; return r; }
          throw new Error('resultado não reconhecido');
        } catch (e) { console.warn('[Controler] simulador do jogo falhou, usando motor local:', e); this.nativeFail = true; }
      }
      return simLocal(att, def, { wall, luck: this.S.luck, moral: this.S.moral, night: this.S.night }, bon);
    },
    survivors(side) { const o = {}; SIM_U.forEach(u => { const n = side.qty[u] - side.loss[u]; if (n > 0) o[u] = n; }); return o; },
    async seq(att, def, wall, max, onStep) {   // ataques sucessivos com o MESMO exército contra os sobreviventes
      const steps = []; let d = def, w = wall;
      for (let i = 0; i < max; i++) {
        const r = await this.runOnce(att, d, w); steps.push(r);
        if (onStep) await onStep(steps);
        if (r.win === 'att') return { n: steps.length, ok: true, steps };
        d = this.survivors(r.def); w = r.wall ? r.wall[1] : w;
        if (!popOf(d)) return { n: steps.length, ok: true, steps };
        if (i < max - 1) await sleep(40);
      }
      return { n: max, ok: false, steps };
    },
    async simulate() {
      if (this.busy) return;
      const S = this.S;
      if (!popOf(S.att)) { toast('Coloque tropas no atacante.'); return; }
      this.busy = true; this.chain = null; this.res = null; this.paintRes('Simulando...');
      try {
        const r = await this.runOnce(S.att, S.def, S.wall);
        this.res = r; this.paintRes();
        if (r.win === 'def') {
          const c = await this.seq(S.att, this.survivors(r.def), r.wall ? r.wall[1] : S.wall, 5);
          this.chain = { more: c.ok ? c.n : null, over: !c.ok }; this.paintRes();
        }
      } catch (e) { this.paintRes('Erro: ' + e.message); }
      this.busy = false;
    },
    async fulls() {
      if (this.busy) return;
      const S = this.S;
      if (!popOf(S.att)) { toast('Coloque tropas no atacante.'); return; }
      if (!popOf(S.def)) { toast('Coloque tropas no defensor.'); return; }
      this.busy = true; this.res = null; this.chain = null;
      try {
        const c = await this.seq(S.att, S.def, S.wall, S.max, async st => {   // mostra um ataque de cada vez
          this.chain = { list: true, running: true, steps: st.slice(), max: S.max, wall0: S.wall, def0: popOf(S.def), fulls: null };
          this.paintRes(); await sleep(380);
        });
        this.chain = { fulls: c.ok ? c.n : null, over: !c.ok, steps: c.steps, max: S.max, wall0: S.wall, def0: popOf(S.def), list: true };
        this.paintRes();
      } catch (e) { this.paintRes('Erro: ' + e.message); }
      this.busy = false;
    },
    /* --------- interface --------- */
    uIcon(u) {
      const img = document.querySelector('form img[src*="unit_' + u + '."],img[src*="unit_' + u + '."]');
      if (img) return h('img', { class: 'ui', src: img.getAttribute('src'), title: SIM_NAME[u] });
      return h('span', { class: 'ui', title: SIM_NAME[u] }, SIM_NAME[u].slice(0, 2));
    },
    ic(name, cls) { return h('span', { class: 'ico ' + (cls || ''), html: IC[name] || '' }); },
    pill(ico, text, on, fn, title) { return h('span', { class: 'sm-pill' + (on ? ' on' : ''), title: title || '', onclick: fn }, [ico ? this.ic(ico) : null, text]); },
    async fillHere(side) {
      try {
        const html = await (await fetch(location.origin + linkBase() + 'place', { credentials: 'same-origin' })).text();
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const o = {};
        doc.querySelectorAll('[id^="unit_input_"]').forEach(i => { const u = i.id.replace('unit_input_', ''); const n = num(i.getAttribute('data-all-count')); if (n && SIM_U.indexOf(u) !== -1) o[u] = n; });
        if (!Object.keys(o).length) { toast('Não encontrei as tropas desta aldeia.'); return; }
        this.S[side] = o; this.save(); this.render();
      } catch (e) { toast('Erro ao ler as tropas da aldeia.'); }
    },
    moralCalc() {   // abre a calculadora de moral do próprio jogo e traz o valor para cá
      const cand = Array.from(document.querySelectorAll('a,button,img,span,input[type=button]')).filter(e => !e.closest('#ctl-sim,.ctl-win') && /moral/i.test((e.getAttribute('onclick') || '') + (e.getAttribute('href') || '') + (e.getAttribute('title') || '') + (e.id || '') + (e.className || '') + (e.getAttribute('alt') || '') + (e.textContent.length < 40 ? e.textContent : '')) && !/^(input|select)$/i.test(e.tagName) || false);
      const t = cand.find(e => e.tagName === 'A' || e.tagName === 'BUTTON' || e.getAttribute('onclick')) || cand[0];
      if (!t) { toast('Não achei a calculadora de moral do jogo nesta página.'); return; }
      (t.closest('a,button') || t).click();
      const mo = this.m && this.m.moral; let n = 0; const v0 = mo ? mo.value : null;
      clearInterval(this.mt);
      this.mt = setInterval(() => { n++; if (mo && mo.value !== v0 && num(mo.value)) { this.S.moral = num(mo.value); this.save(); this.render(); clearInterval(this.mt); } if (n > 120) clearInterval(this.mt); }, 500);
    },
    manage() {
      const ov = h('div', { id: 'ctl-res-overlay', style: 'z-index:99995', onclick: ev => { if (ev.target === ov) { ov.remove(); this.render(); } } });
      const draw = () => {
        const M = this.models(); box.querySelector('.ctl-body').innerHTML = '';
        ['att', 'def'].forEach(side => {
          const sec = h('div', { class: 'ctl-box' }, [h('h4', null, side === 'att' ? 'Modelos do atacante' : 'Modelos do defensor')]);
          if (!M[side].length) sec.appendChild(h('div', { style: 'font-size:11px;color:var(--c-mute)' }, 'Nenhum modelo.'));
          M[side].forEach((mo, i) => sec.appendChild(h('div', { class: 'ctl-line', style: 'margin-top:4px' }, [h('span', { style: 'flex:1' }, mo.n + ' (' + fmt(popOf(mo.u)) + ' pop)'),
            h('button', { class: 'ctl-ib', title: 'Renomear', onclick: () => { const n = prompt('Nome do modelo:', mo.n); if (n && n.trim()) { mo.n = n.trim().slice(0, 24); this.saveModels(M); draw(); } } }, '✎'),
            h('button', { class: 'ctl-ib', title: 'Excluir', onclick: () => { M[side].splice(i, 1); this.saveModels(M); draw(); } }, '🗑')])));
          box.querySelector('.ctl-body').appendChild(sec);
        });
        box.querySelector('.ctl-body').appendChild(h('button', { class: 'ctl-btn alt sm', onclick: () => { this.saveModels(JSON.parse(JSON.stringify(SIM_MODELS_DEF))); draw(); } }, 'Restaurar modelos padrão'));
      };
      const box = h('div', { class: 'ctl-win', style: 'position:relative;width:min(420px,92vw)' }, [
        h('div', { class: 'ctl-head', style: 'cursor:default' }, [h('span', { class: 'ctl-t' }, 'Gerenciar modelos'), h('button', { class: 'ctl-x', onclick: () => { ov.remove(); this.render(); } }, '×')]), h('div', { class: 'ctl-body' })]);
      ov.appendChild(box); document.body.appendChild(ov); draw();
    },
    /* ---- bandeiras e bônus (como no Nexus) ---- */
    flagsRow(kind) {
      const S = this.S, A = kind === 'att', fk = A ? 'flagA' : 'flagD', m = this.m, el = m && (A ? m.flagA : m.flagD);
      let opts = [];
      if (el && el.tagName === 'SELECT') opts = Array.from(el.options).filter(o => o.value !== '' && o.value !== '0').map(o => ({ v: o.value, t: o.text.trim() }));
      if (!opts.length) opts = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => ({ v: String(i), t: 'Bandeira ' + i }));
      const none = h('span', { class: 'sm-flag none' + (!S[fk] || S[fk] === '0' ? ' on' : ''), title: 'Nenhuma', onclick: () => { S[fk] = '0'; this.save(); this.render(); } }, this.ic('no'));
      const list = opts.slice(0, 9).map((o, i) => h('span', { class: 'sm-flag' + (String(S[fk]) === o.v ? ' on' : ''), title: o.t, onclick: () => { S[fk] = o.v; this.save(); this.render(); } }, h('img', { src: SIMA.flag(kind, i + 1) })));
      return h('div', { class: 'sm-flags' }, [none].concat(list));
    },
    bonusPanel(kind) {
      const S = this.S, A = kind === 'att', B = A ? S.bonA : S.bonD, P = S.preset || 20;
      const upd = () => { this.save(); this.render(); };
      const cell = (get, set, icon, label) => {
        const v = get() || 0;
        return h('div', { class: 'sm-bc' + (v ? ' on' : '') }, [h('span', { class: 'nm', title: 'Clique: aplica/remove +' + P + '%', onclick: () => { set(v === P ? 0 : P); upd(); } }, [icon, label]),
          h('input', { type: 'text', value: v, inputmode: 'numeric', onfocus: e => e.target.select(), onchange: e => { set(num(e.target.value)); upd(); } }), h('i', null, '%')]);
      };
      const uc = u => cell(() => B.u[u], v => { if (v) B.u[u] = v; else delete B.u[u]; }, this.uIcon(u), SIM_NAME[u]);
      const cells = [];
      const groupT = t => h('div', { class: 'sm-bt' }, t);
      if (A) {
        cells.push(groupT('Ataque'), ...BON_ATT.map(uc), groupT('Cerco (contra edifícios)'), ...BON_SIEGE.map(uc));
      } else {
        cells.push(groupT('Defesa'), ...BON_DEF.map(uc), groupT('Cerco inimigo'),
          cell(() => B.anti, v => { B.anti = v; }, h('img', { class: 'ui', src: SIMA.anti() }), 'Defesa vs cerco'));
      }
      const presets = h('div', { class: 'sm-pills' }, [5, 10, 15, 20, 30].map(v => h('span', { class: 'sm-pill' + (P === v ? ' on' : ''), onclick: () => { S.preset = v; upd(); } }, '+' + v + '%')).concat(
        A ? [this.pill('', '+' + P + '% Ataque', false, () => { BON_ATT.forEach(u => { B.u[u] = P; }); upd(); }), this.pill('', '+' + P + '% Cerco', false, () => { BON_SIEGE.forEach(u => { B.u[u] = P; }); upd(); })]
          : [this.pill('', '+' + P + '% Defesa', false, () => { BON_DEF.forEach(u => { B.u[u] = P; }); upd(); }), this.pill('', '+' + P + '% Anti-cerco', false, () => { B.anti = P; upd(); })]));
      const list = A ? BON_ATT.concat(BON_SIEGE) : BON_DEF;
      const unitSel = h('select', null, list.map(u => h('option', { value: u }, SIM_NAME[u])));
      const valIn = h('input', { type: 'text', value: '10', inputmode: 'numeric', style: 'width:54px' });
      const other = h('div', { class: 'sm-other' }, [h('div', { class: 'cap' }, 'Outro bônus'), h('div', { class: 'ln' }, [unitSel, valIn, h('span', { class: 'sm-pill', onclick: () => { const v = num(valIn.value); if (v) { B.u[unitSel.value] = (B.u[unitSel.value] || 0) + v; upd(); } } }, '+ Adicionar')])]);
      const chips = [];
      Object.keys(B.u).filter(u => B.u[u]).forEach(u => chips.push(h('span', { class: 'sm-chip' }, [this.uIcon(u), SIM_NAME[u] + ' ' + (B.u[u] > 0 ? '+' : '') + B.u[u] + '%',
        h('b', { onclick: () => { B.u[u] -= 5; if (!B.u[u]) delete B.u[u]; upd(); } }, '-5%'), h('b', { onclick: () => { B.u[u] += 5; upd(); } }, '+5%'), h('i', { onclick: () => { delete B.u[u]; upd(); } }, '×')])));
      if (!A && B.anti) chips.push(h('span', { class: 'sm-chip' }, ['Defesa vs cerco +' + B.anti + '%', h('i', { onclick: () => { B.anti = 0; upd(); } }, '×')]));
      const clear = chips.length ? h('a', { class: 'sm-clear', onclick: () => { if (A) S.bonA = { u: {} }; else S.bonD = { u: {}, anti: 0 }; upd(); } }, 'Limpar') : null;
      return h('div', { class: 'sm-bpanel' }, [presets, h('div', { class: 'sm-bgrid' }, cells), other, chips.length ? h('div', { class: 'sm-chips' }, chips.concat(clear)) : null]);
    },
    side(kind) {
      const S = this.S, A = kind === 'att', U = A ? S.att : S.def, units = SIM_U.filter(u => A ? u !== 'militia' : true);
      const stepK = A ? 'stepA' : 'stepD', M = this.models()[kind];
      const upd = () => { this.save(); this.render(); };
      const pills = (arr, on, cur) => arr.map(v => h('span', { class: 'sm-pill' + (v === cur ? ' on' : ''), onclick: () => on(v) }, v >= 1000 ? '±' + (v / 1000) + 'k' : '±' + v));
      const grid = h('div', { class: 'sm-units' }, units.map(u => {
        const inp = h('input', { type: 'text', value: U[u] || 0, inputmode: 'numeric', onfocus: e => e.target.select(), onchange: e => { const n = Math.max(0, num(e.target.value)); if (n) U[u] = n; else delete U[u]; upd(); } });
        return h('div', { class: 'sm-u' }, [h('button', { title: '-' + S[stepK], onclick: () => { const n = Math.max(0, (U[u] || 0) - S[stepK]); if (n) U[u] = n; else delete U[u]; upd(); } }, '−'), this.uIcon(u), inp, h('button', { title: '+' + S[stepK], onclick: () => { U[u] = (U[u] || 0) + S[stepK]; upd(); } }, '+')]);
      }));
      const setU = o => { if (A) S.att = o; else S.def = o; upd(); };
      const models = h('div', { class: 'sm-pills' }, M.map(mo => h('span', { class: 'sm-pill sm-model', title: 'Clique: carregar • "+": somar ao atual', onclick: () => setU(Object.assign({}, mo.u)) }, [mo.n, h('span', { class: 'pl', onclick: ev => { ev.stopPropagation(); const o = Object.assign({}, U); Object.keys(mo.u).forEach(k => { o[k] = (o[k] || 0) + mo.u[k]; }); setU(o); } }, '+')])));
      const B = A ? S.bonA : S.bonD, nb = Object.keys(B.u).filter(u => B.u[u]).length + (!A && B.anti ? 1 : 0);
      const f2 = A ? 'flagA2' : 'flagD2';
      return h('div', { class: 'sm-card ' + kind }, [
        h('div', { class: 'sm-ch' }, [this.ic(A ? 'swords' : 'shield', 'big'), h('b', null, A ? 'Atacante' : 'Defensor'), h('span', { class: 'sm-pop' }, fmt(popOf(U)) + ' pop')]),
        h('div', { class: 'sm-sec' }, [h('div', { class: 'sm-pills' }, [
          h('span', { class: 'sm-pill', onclick: () => { const o = {}; Object.keys(U).forEach(k => { const n = Math.round(U[k] / 2); if (n) o[k] = n; }); setU(o); } }, '÷2'),
          h('span', { class: 'sm-pill', onclick: () => { const o = {}; Object.keys(U).forEach(k => { o[k] = U[k] * 2; }); setU(o); } }, '×2'),
          this.pill('home', 'Esta aldeia', false, () => this.fillHere(kind)),
          this.pill('reset', 'Zerar', false, () => setU({}))])]),
        h('div', { class: 'sm-sec' }, [h('h5', null, ['Modelos', h('span', { class: 'sp' }),
          h('a', { onclick: () => { const n = prompt('Nome do modelo:'); if (n && n.trim()) { const all = this.models(); all[kind].push({ n: n.trim().slice(0, 24), u: Object.assign({}, U) }); this.saveModels(all); this.render(); } } }, '+ Salvar'),
          h('a', { onclick: () => this.manage() }, 'Gerenciar')]), models]),
        h('div', { class: 'sm-sec' }, [h('h5', null, ['Tropas', h('span', { class: 'sp' }), ...pills([100, 500, 1000, 5000], v => { S[stepK] = v; upd(); }, S[stepK])]), grid]),
        h('div', { class: 'sm-sec' }, [h('h5', null, 'Bandeira e bônus'), this.flagsRow(kind),
          h('div', { class: 'sm-pills', style: 'margin-top:6px' }, [
            h('span', { class: 'sm-pill' + (S[f2] ? ' on' : ''), title: 'Duplicar o efeito da bandeira', onclick: () => { S[f2] = !S[f2]; upd(); } }, [h('img', { class: 'ui', src: SIMA.flag2() }), '2× Bandeira']),
            h('span', { class: 'sm-fpct', title: 'Bônus da bandeira em % (vem do jogo; edite se estiver vazio ou errado)' }, [h('input', { type: 'text', inputmode: 'decimal', value: (A ? S.flagPA : S.flagPD), placeholder: String(this.flagAuto(kind) || 0), onfocus: e => e.target.select(), onchange: e => { const v = e.target.value.trim().replace(',', '.'); S[A ? 'flagPA' : 'flagPD'] = v === '' || isNaN(parseFloat(v)) ? '' : String(parseFloat(v)); upd(); } }), '%']),
            h('span', { class: 'sm-pill' + (this.bonOpen[kind] || nb ? ' on' : ''), onclick: () => { this.bonOpen[kind] = !this.bonOpen[kind]; this.render(); } }, nb ? '+ Bônus (' + nb + ')' : '+ Bônus')]),
          this.bonOpen[kind] ? this.bonusPanel(kind) : null])
      ]);
    },
    /* ---- resultados ---- */
    paintFulls(box) {
      const c = this.chain, S = this.S, steps = c.steps, popL = s => popOf(s.loss);
      const aLoss = steps.reduce((s, r) => s + popL(r.att), 0), dLoss = steps.reduce((s, r) => s + popL(r.def), 0);
      const w1 = steps[steps.length - 1].wall ? steps[steps.length - 1].wall[1] : c.wall0;
      const ok = c.fulls != null;
      if (c.running) {
        box.appendChild(h('div', { class: 'sm-banner' }, [h('span', { class: 'sm-spin' }), h('span', { class: 'sm-badge bad' }, 'Simulando ataque ' + steps.length + ' de até ' + c.max + '...'), h('span', { class: 'sm-sub' }, fmt(aLoss) + ' pop perdidos até agora')]));
      } else box.appendChild(h('div', { class: 'sm-banner' }, [
        h('span', { class: 'sm-badge ' + (ok ? 'ok' : 'bad') }, [this.ic(ok ? 'check' : 'no'), ok ? 'Aldeia limpa com ' + c.fulls + (c.fulls === 1 ? ' full!' : ' fulls!') : 'Não limpa com ' + c.max + ' fulls']),
        h('span', { class: 'sm-sub' }, fmt(aLoss) + ' pop perdidos · Muralha ' + c.wall0 + ' → ' + w1),
        steps[0].src === 'local' ? h('span', { class: 'sm-est' }, steps[0].bonus ? 'cálculo local com bônus' : '≈ estimativa') : null,
        h('span', { class: 'sp' }), h('span', { class: 'sm-pill', onclick: () => { this.chain = null; this.paintRes(); } }, '×')]));
      const st = (t, v, col) => h('div', { class: 'sm-st' }, [h('small', null, t), h('b', { style: col ? 'color:' + col : '' }, v)]);
      if (!c.running) box.appendChild(h('div', { class: 'sm-stats' }, [st('Ataques', c.fulls != null ? c.fulls + ' fulls' : c.max + '+ fulls'), st('Perdas Atq', fmt(aLoss) + ' pop', '#c01818'), st('Perdas Def', fmt(dLoss) + ' pop', '#1f56c8'), st('Muralha', c.wall0 + ' → ' + w1 + (w1 !== c.wall0 ? ' (' + (w1 - c.wall0) + ')' : ''))]));
      const rows = steps.map((r, i) => {
        const w = r.wall || [c.wall0, c.wall0], left = popOf(r.def.qty) - popOf(r.def.loss), pct = c.def0 ? Math.round(left / c.def0 * 100) : 0;
        const clean = i === steps.length - 1 && ok;
        const col = pct >= 65 ? '#2a68c8' : pct >= 30 ? '#e0701c' : '#2e9b57';
        return h('tr', { class: (c.running && i === steps.length - 1) ? 'in' : '' }, [
          h('td', null, h('span', { class: 'sm-num' + (clean ? ' ok' : '') }, '#' + (i + 1))),
          h('td', null, [h('img', { class: 'ui', src: SIMA.wall() }), w[0] + ' → ' + w[1], w[1] !== w[0] ? h('span', { class: 'sm-dlt' }, String(w[1] - w[0])) : null]),
          h('td', { style: 'color:#c01818;font-weight:bold' }, fmt(popL(r.att))),
          h('td', { style: 'color:#1f56c8;font-weight:bold' }, fmt(popL(r.def))),
          h('td', null, clean ? h('span', { class: 'sm-limpa' }, [this.ic('check'), 'LIMPA']) : h('div', { class: 'sm-rest' }, [h('b', null, fmt(left)), h('small', null, pct + '%'), h('div', { class: 'bar' }, h('i', { style: 'width:' + Math.max(2, pct) + '%;background:' + col }))])),
          h('td', null, h('span', { class: 'sm-pill', onclick: () => { S.def = this.survivors(r.def); S.wall = w[1]; this.res = null; this.chain = null; this.save(); this.render(); } }, [this.ic('reset'), 'Aplicar']))]);
      });
      box.appendChild(h('div', { style: 'overflow-x:auto' }, h('table', { class: 'sm-ftbl' }, [h('tr', null, ['#', 'Muralha', 'Perdas Atq', 'Perdas Def', 'Def restante', 'Ação'].map(t => h('th', null, t)))].concat(rows))));
    },
    paintRes(msg) {
      const box = this.el && this.el.querySelector('.sm-res'); if (!box) return;
      box.innerHTML = '';
      if (msg) { box.appendChild(h('div', { class: 'sm-note' }, msg)); box.style.display = ''; return; }
      if (this.chain && this.chain.list) { box.style.display = ''; this.paintFulls(box); return; }
      const r = this.res; if (!r) { box.style.display = 'none'; return; }
      box.style.display = '';
      const S = this.S, popQ = s => popOf(s.qty), popL = s => popOf(s.loss);
      const aL = popL(r.att), dL = popL(r.def), dQ = popQ(r.def), aQ = popQ(r.att);
      const pct = r.win === 'def' ? Math.round(dQ ? dL / dQ * 100 : 0) : Math.round(aQ ? aL / aQ * 100 : 0);
      const wall = r.wall || [S.wall, S.wall];
      const banner = h('div', { class: 'sm-banner' }, [
        h('span', { class: 'sm-badge ' + (r.win === 'att' ? 'ok' : 'bad') }, r.win === 'att' ? 'Ataque venceu (' + pct + '% do ataque perdido)' : 'Defesa resistiu (' + pct + '% eliminada)'),
        r.src === 'local' ? h('span', { class: 'sm-est', title: 'Cálculo feito aqui (o simulador do jogo não é usado com bônus ou se não respondeu).' }, r.bonus ? 'cálculo local com bônus' : '≈ estimativa') : null,
        h('span', { class: 'sp' }),
        h('span', { class: 'sm-pill', onclick: () => { S.att = this.survivors(r.att); S.def = this.survivors(r.def); S.wall = wall[1]; this.res = null; this.chain = null; this.save(); this.render(); } }, 'Usar sobreviventes'),
        h('span', { class: 'sm-pill', onclick: async () => { const keep = { att: S.att, def: S.def, wall: S.wall, luck: S.luck, moral: S.moral, night: S.night, faithA: S.faithA, faithD: S.faithD, flagA: S.flagA, flagD: S.flagD, bonA: S.bonA, bonD: S.bonD, bld: S.bld, catWall: S.catWall }; const link = location.href.split('#')[0] + '#ctlsim=' + btoa(unescape(encodeURIComponent(JSON.stringify(keep)))); toast((await copyText(link)) ? 'Link copiado' : 'Não consegui copiar'); } }, 'Copiar link'),
        h('span', { class: 'sm-pill', onclick: () => { this.res = null; this.chain = null; this.paintRes(); } }, '×')]);
      const st = (t, v, c) => h('div', { class: 'sm-st' }, [h('small', null, t), h('b', { style: c ? 'color:' + c : '' }, v)]);
      const stats = h('div', { class: 'sm-stats' }, [
        st('Perdas Atq', fmt(aL) + ' pop', '#c01818'), st('Perdas Def', fmt(dL) + ' pop', '#1f56c8'), st('Defesa restante', fmt(dQ - dL) + ' pop'),
        st('Muralha', wall[0] + ' → ' + wall[1] + (wall[1] !== wall[0] ? ' (' + (wall[1] - wall[0]) + ')' : ''))]);
      const kids = [banner, stats];
      const c = this.chain;
      if (c && c.more != null) kids.push(h('div', { class: 'sm-note' }, 'Será necessário mais ' + c.more + (c.more === 1 ? ' ataque' : ' ataques') + ' para derrotar todas as tropas.'));
      else if (c && c.over) kids.push(h('div', { class: 'sm-note' }, 'Serão necessários mais de 5 ataques para derrotar todas as tropas.'));
      const cols = SIM_U;
      const sum = (side, f) => [0, 1, 2].map(k => cols.reduce((s, u) => s + (side[f][u] || 0) * SIM_COST[u][k], 0));
      const cellsOf = (side, f) => cols.map(u => h('td', { class: side[f][u] ? '' : 'z' }, fmt(side[f][u] || 0))).concat(sum(side, f).map(v => h('td', null, fmt(v))), [h('td', null, fmt(popOf(side[f])))]);
      const tr = (lab, side, f) => h('tr', null, [h('td', { class: 'rl' }, lab)].concat(cellsOf(side, f)));
      const head = h('tr', null, [h('th')].concat(cols.map(u => h('th', null, this.uIcon(u))), ['Madeira', 'Argila', 'Ferro', 'Pop'].map(t => h('th', null, t))));
      const tbl = h('table', { class: 'sm-tbl' }, [head, tr('Atq • unidades', r.att, 'qty'), tr('Atq • perdas', r.att, 'loss'), tr('Def • unidades', r.def, 'qty'), tr('Def • perdas', r.def, 'loss')]);
      kids.push(h('div', { style: 'overflow-x:auto' }, tbl));
      if (wall[1] !== wall[0]) kids.push(h('div', { class: 'sm-note' }, 'Dano - aríetes: Muralha danificada do nível ' + wall[0] + ' ao nível ' + wall[1]));
      if (r.bld) kids.push(h('div', { class: 'sm-note' }, 'Dano - catapultas: edifício danificado do nível ' + r.bld[0] + ' ao nível ' + r.bld[1]));
      kids.forEach(k => box.appendChild(k));
    },
    render() {
      if (!this.el) return;
      const S = this.S, m = this.m;
      const body = this.el.querySelector('.sm-body'); const sc = body ? body.scrollTop : 0;
      this.el.classList.toggle('col', !!S.col);
      const numIn = key => h('input', { class: 'n', type: 'text', value: S[key], inputmode: 'numeric', onfocus: e => e.target.select(), onchange: e => { S[key] = parseInt(e.target.value, 10) || 0; this.save(); this.render(); } });
      const preset = (key, vals, fm) => vals.map(v => h('span', { class: 'sm-pill' + (S[key] === v ? ' on' : ''), onclick: () => { S[key] = v; this.save(); this.render(); } }, fm ? fm(v) : v));
      const tog = (ico, lab, key) => this.pill(ico, lab, S[key], () => { S[key] = !S[key]; this.save(); this.render(); });
      const bar = h('div', { class: 'sm-bar' }, [
        h('button', { class: 'ctl-btn', onclick: () => this.simulate() }, [this.ic('swords'), 'Simular']),
        h('div', { class: 'sm-fulls' }, [h('button', { class: 'ctl-btn alt', title: 'Ataques seguidos com o exército atual até a defesa cair', onclick: () => this.fulls() }, [this.ic('layers'), 'Quantos fulls?']),
          h('select', { onchange: e => { S.max = parseInt(e.target.value, 10); this.save(); } }, [5, 10, 15, 20, 30, 50, 100].map(v => h('option', { value: v, selected: v === S.max }, 'Até ' + v)))]),
        h('span', { class: 'sp' }),
        h('button', { class: 'ctl-btn alt sm', onclick: () => { S.att = {}; S.def = {}; this.res = null; this.chain = null; this.save(); this.render(); } }, [this.ic('trash'), 'Limpar tudo'])]);
      const opts = h('div', { class: 'sm-opts' }, [
        h('div', { class: 'g' }, [h('img', { class: 'ui', src: SIMA.wall() }), h('b', null, 'Muralha'), numIn('wall')].concat(preset('wall', [0, 10, 15, 20]))),
        h('div', { class: 'g' }, [this.ic('dice'), h('b', null, 'Sorte'), numIn('luck')].concat(preset('luck', [-25, -15, 0, 15, 25], v => (v > 0 ? '+' : '') + v + '%'))),
        h('div', { class: 'g' }, [this.ic('medal'), h('b', null, 'Moral'), numIn('moral')].concat(preset('moral', [100, 80, 60, 50], v => v + '%'), [h('span', { class: 'sm-pill', title: 'Calculadora de moral', onclick: () => this.moralCalc() }, this.ic('calc'))])),
        h('div', { class: 'g' }, [tog('moon', 'Bônus noturno', 'night'), tog('church', 'Igreja (Atq)', 'faithA'), tog('church', 'Igreja (Def)', 'faithD')]),
        h('div', { class: 'g' }, [this.pill('', 'Catapultas na muralha', S.catWall, () => { S.catWall = !S.catWall; this.save(); this.render(); }), h('b', null, 'Nível do edifício alvo'), h('input', { class: 'n', type: 'text', value: S.bld, onchange: e => { S.bld = e.target.value.replace(/[^\d]/g, ''); this.save(); } })]),
      ]);
      const res = h('div', { class: 'sm-res', style: 'display:none' });
      const newBody = h('div', { class: 'sm-body' }, [bar, h('div', { class: 'sm-cols' }, [this.side('att'), this.side('def')]), opts, res]);
      const old = this.el.querySelector('.sm-body'); if (old) old.replaceWith(newBody); else this.el.appendChild(newBody);
      newBody.scrollTop = sc;
      this.paintRes();
    },
    mount() {
      if (this.el || !this.isPage()) return true;
      const cv = document.getElementById('content_value');
      const f = SIMN.form();
      if (!cv || !f) return false;
      this.f = f; this.m = SIMN.map(f); this.nativeFail = false;
      this.S = this.loadState();
      const S = this.S, m = this.m;
      if (m.wall && !S._init) { const w = num(m.wall.value); if (w) S.wall = w; }
      S._init = true;
      let top = f; while (top.parentElement && top.parentElement !== cv) top = top.parentElement;
      this.nativeBox = top.parentElement === cv ? top : null;
      this.el = h('div', { id: 'ctl-sim' }, [h('div', { class: 'sm-head' }, [h('span', { html: IC.sim, style: 'display:flex' }), 'Simulador avançado', h('span', { class: 'sp' }),
        h('a', { onclick: () => { if (this.nativeBox) this.nativeBox.style.display = this.nativeBox.style.display === 'none' ? '' : 'none'; } }, 'Formulário clássico'),
        h('a', { onclick: () => { S.col = !S.col; this.save(); this.render(); } }, 'Recolher')])]);
      cv.insertBefore(this.el, cv.firstChild);
      if (this.nativeBox) this.nativeBox.style.display = 'none';
      this.render();
      return true;
    },
    unmount() {
      if (this.el) { this.el.remove(); this.el = null; }
      if (this.nativeBox) this.nativeBox.style.display = '';
    },
    enable() {
      this.on = true;
      if (!this.isPage()) return;
      let n = 0; clearInterval(this.timer);
      if (this.mount()) return;
      this.timer = setInterval(() => { n++; if (this.mount() || n > 25) clearInterval(this.timer); }, 400);
    },
    disable() { this.on = false; clearInterval(this.timer); clearInterval(this.mt); this.unmount(); }
  };

  /* ======================================================================
   *  MÓDULO: Etiquetador de comandos (Visão geral e Comandos a caminho)
   *  Mantém o nome dado pelo jogo e acrescenta " | etiqueta". Se já houver etiqueta, não muda.
   * ==================================================================== */
  const TAGS_DEF = [
    { id: 'g1', name: 'Concluído', color: '#2e8b57', tags: ['Morto', 'Desviado', 'Renoblado', 'Snipado', 'Fake', 'Fubado', 'Perdida'] },
    { id: 'g2', name: 'A Vigiar', color: '#2f6fd6', tags: ['Full', 'Possível Full', 'Possível Fake', 'Esperar Torre', 'Acompanhar'] },
    { id: 'g3', name: 'A Fazer', color: '#d9531e', tags: ['Desviar', 'Renoblar', 'Snipar', 'Fubar', 'Reforçar', 'Snip Cancel'] }
  ];
  const TAG_SEP = ' | ';
  const tags = {
    on: false, bar: null, mode: 'apply', ft: new Set(), ftime: new Set(), obs: null, busy: false, win: null,
    pages: ['overview', 'overview_villages'], sel: new Set(), barSig: '',
    okPage() { return GD.screen === 'overview' || (GD.screen === 'overview_villages' && /incomings/.test(location.search + (GD.mode || ''))); },
    keyOf(tr) { const q = tr.querySelector('.quickedit[data-id]'); if (q) return 'q' + q.getAttribute('data-id'); if (tr.id) return 't' + tr.id; const a = tr.querySelector('a[href*="id="]'); return 'h' + (a ? a.getAttribute('href') : tr.textContent.slice(0, 60)); },
    cfg() { const c = LS.get('ctl_tags_cfg', null); return c && Array.isArray(c.groups) ? c : { groups: JSON.parse(JSON.stringify(TAGS_DEF)) }; },
    saveCfg(c) { LS.set('ctl_tags_cfg', c); },
    rows() { return Array.from(document.querySelectorAll('tr')).filter(tr => tr.querySelector('.quickedit-label') && !tr.closest('#ctl-tg') && !tr.querySelector('tr')); },
    labelOf(tr) { const l = tr.querySelector('.quickedit-label'); return l ? l.textContent.replace(/\s+/g, ' ').trim() : ''; },
    tagOf(label) { const i = label.indexOf(TAG_SEP); return i >= 0 ? label.slice(i + TAG_SEP.length).trim() : ''; },
    baseOf(label) { const i = label.indexOf(TAG_SEP); return i >= 0 ? label.slice(0, i).trim() : label; },
    selected() { return this.rows().filter(tr => this.sel.has(this.keyOf(tr))); },
    setSel(tr, on) { const k = this.keyOf(tr); on ? this.sel.add(k) : this.sel.delete(k); tr.classList.toggle('ctl-tg-sel', on); const c = tr.querySelector('.tg-chk'); if (c) c.checked = on; },
    async rename(tr, name) {
      const qe = tr.querySelector('.quickedit'); if (!qe) return false;
      const lab = qe.querySelector('.quickedit-label');
      const icon = qe.querySelector('.rename-icon'); if (icon) icon.click();
      const inp = qe.querySelector('.quickedit-edit input[type="text"],input[type="text"]'); if (!inp) return false;
      inp.value = name;
      const ok = qe.querySelector('.quickedit-edit input[type="button"],.quickedit-edit input[type="submit"],.quickedit-edit .btn,input[type="button"]');
      if (ok) ok.click(); else inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, which: 13, bubbles: true }));
      for (let i = 0; i < 40; i++) { await sleep(100); if (lab && lab.textContent.replace(/\s+/g, ' ').trim() === name.trim()) return true; }
      return !!lab && lab.textContent.replace(/\s+/g, ' ').trim() === name.trim();
    },
    async applyTag(tag) {
      if (this.busy) return;
      const rows = this.selected();
      if (!rows.length) { toast('Selecione comandos (caixinha à esquerda).'); return; }
      this.busy = true; let done = 0, skip = 0, fail = 0;
      for (let i = 0; i < rows.length; i++) {
        const tr = rows[i], label = this.labelOf(tr);
        if (this.tagOf(label)) { skip++; continue; }          // já etiquetado: mantém a etiqueta anterior
        this.status('Etiquetando ' + (i + 1) + '/' + rows.length + '...');
        (await this.rename(tr, label + TAG_SEP + tag)) ? done++ : fail++;
        await sleep(120);
      }
      this.busy = false; this.status('');
      toast(done + ' etiquetado(s)' + (skip ? ' • ' + skip + ' já tinha(m) etiqueta (mantida)' : '') + (fail ? ' • ' + fail + ' falhou' : ''));
      this.refresh();
    },
    async clearTags() {
      if (this.busy) return;
      const rows = this.selected().filter(tr => this.tagOf(this.labelOf(tr)));
      if (!rows.length) { toast('Nenhum selecionado com etiqueta.'); return; }
      this.busy = true; let done = 0;
      for (let i = 0; i < rows.length; i++) { this.status('Limpando ' + (i + 1) + '/' + rows.length + '...'); if (await this.rename(rows[i], this.baseOf(this.labelOf(rows[i])))) done++; await sleep(120); }
      this.busy = false; this.status(''); toast(done + ' etiqueta(s) removida(s)'); this.refresh();
    },
    status(t) { const s = this.bar && this.bar.querySelector('.tg-st'); if (s) s.textContent = t; },
    matches(tr) {
      const label = this.labelOf(tr), tag = this.tagOf(label), txt = tr.textContent.toLowerCase();
      if (this.ftime.size) {
        const hit = (this.ftime.has('hoje') && /hoje|today/.test(txt)) || (this.ftime.has('amanha') && /amanh[ãa]|tomorrow/.test(txt));
        if (!hit) return false;
      }
      if (this.ft.size) {
        const cfg = this.cfg(); let hit = false;
        this.ft.forEach(k => {
          if (k === 'sem') { if (!tag) hit = true; }
          else if (k === 'com') { if (tag) hit = true; }
          else if (k.indexOf('g:') === 0) { const g = cfg.groups.find(x => x.id === k.slice(2)); if (g && tag && g.tags.some(t => t.toLowerCase() === tag.toLowerCase())) hit = true; }
          else if (k.indexOf('t:') === 0) { if (tag.toLowerCase() === k.slice(2).toLowerCase()) hit = true; }
        });
        if (!hit) return false;
      }
      return true;
    },
    refresh() {
      if (!this.on || !this.okPage()) return;
      const rows = this.rows();
      if (!rows.length) { if (this.bar) { this.bar.remove(); this.bar = null; } return; }
      rows.forEach(tr => {
        const tb = tr.closest('table'); if (tb && !tb.classList.contains('ctl-tg-t')) tb.classList.add('ctl-tg-t');
        const k = this.keyOf(tr);
        let chk = tr.querySelector('.tg-chk');
        if (!chk) {
          const c = tr.cells && tr.cells[0]; if (!c) return;
          chk = h('input', { type: 'checkbox', class: 'tg-chk', title: 'Selecionar para etiquetar', onclick: e => e.stopPropagation(), onmousedown: e => e.stopPropagation(), onchange: e => { this.setSel(tr, e.target.checked); this.paintCount(); } });
          c.insertBefore(chk, c.firstChild);
        }
        const isSel = this.sel.has(k);
        if (chk.checked !== isSel) chk.checked = isSel;
        tr.classList.toggle('ctl-tg-sel', isSel);
        const vis = this.matches(tr);
        const want = vis ? '' : 'none';
        if (tr.style.display !== want) tr.style.display = want;
        if (!vis && isSel) this.setSel(tr, false);
      });
      if (!this.bar || !this.bar.isConnected) {
        this.bar = h('div', { id: 'ctl-tg' }); const t = rows[0].closest('table'); t.parentNode.insertBefore(this.bar, t); this.barSig = '';
      }
      const sig = JSON.stringify([this.cfg(), Array.from(this.ft), Array.from(this.ftime), this.mode]);
      if (sig !== this.barSig) { this.barSig = sig; this.paintBar(); } else this.paintCount();
    },
    paintCount() { const p = this.bar && this.bar.querySelector('.tg-pill'); if (p) { const n = this.selected().length; p.textContent = n + (n === 1 ? ' selecionado' : ' selecionados'); } },
    dirty() { this.barSig = ''; this.refresh(); },
    paintBar() {
      const cfg = this.cfg(), b = this.bar; if (!b) return;
      const fk = (k, lab, kind) => h('span', { class: 'tg-tag' + (this.ft.has(k) || this.ftime.has(k) ? ' on' : ''), style: '--c:var(--c-main)', onclick: () => { const s = kind === 'time' ? this.ftime : this.ft; s.has(k) ? s.delete(k) : s.add(k); this.dirty(); } }, lab);
      const filt = h('div', { class: 'tg-grp', style: '--c:var(--c-main)' }, [h('b', null, 'Filtrar'), fk('hoje', 'Hoje', 'time'), fk('amanha', 'Amanhã', 'time'), fk('sem', 'Sem etiqueta'), fk('com', 'Com etiqueta')]
        .concat(cfg.groups.map(g => h('span', { class: 'tg-tag' + (this.ft.has('g:' + g.id) ? ' on' : ''), style: '--c:' + g.color, onclick: () => { const k = 'g:' + g.id; this.ft.has(k) ? this.ft.delete(k) : this.ft.add(k); this.dirty(); } }, g.name))));
      const groups = cfg.groups.map(g => h('div', { class: 'tg-grp', style: '--c:' + g.color }, [h('b', null, g.name)].concat(g.tags.map(t => h('span', {
        class: 'tg-tag' + (this.mode === 'filter' && this.ft.has('t:' + t) ? ' on' : ''),
        onclick: () => { if (this.mode === 'filter') { const k = 't:' + t; this.ft.has(k) ? this.ft.delete(k) : this.ft.add(k); this.dirty(); } else this.applyTag(t); }
      }, t)))));
      const top = h('div', { class: 'tg-top' }, [
        h('span', { class: 'tg-pill' }, '0 selecionados'),
        h('button', { class: 'tg-btn', onclick: () => { this.rows().forEach(tr => { if (tr.style.display !== 'none') this.setSel(tr, true); }); this.paintCount(); } }, 'Selecionar visíveis'),
        h('button', { class: 'tg-btn', onclick: () => { this.sel.clear(); this.rows().forEach(tr => this.setSel(tr, false)); this.paintCount(); } }, 'Desmarcar'),
        h('button', { class: 'tg-btn', onclick: () => this.clearTags() }, 'Limpar etiqueta'),
        h('button', { class: 'tg-btn', onclick: () => { this.ft.clear(); this.ftime.clear(); this.dirty(); } }, 'Limpar filtros'),
        h('span', { class: 'tg-st', style: 'font-size:11px;color:var(--c-mute)' }),
        h('span', { class: 'sp' }),
        h('span', { class: 'tg-seg', title: 'Clique numa etiqueta: aplica nos selecionados ou filtra a lista' }, [
          h('span', { class: this.mode === 'apply' ? 'on' : '', onclick: () => { this.mode = 'apply'; this.dirty(); } }, 'Aplicar'),
          h('span', { class: this.mode === 'filter' ? 'on' : '', onclick: () => { this.mode = 'filter'; this.dirty(); } }, 'Filtrar')]),
        h('button', { class: 'tg-btn', onclick: () => this.openCfg() }, '⚙ Configurar')]);
      b.innerHTML = ''; b.appendChild(top); b.appendChild(filt); groups.forEach(g => b.appendChild(g));
      this.paintCount();
    },
    openCfg() {
      if (this.win) { this.win.remove(); this.win = null; return; }
      const c = this.cfg();
      this.win = h('div', { class: 'ctl-win', id: 'ctl-tgcfg', style: { left: Math.max(10, window.innerWidth / 2 - 210) + 'px', top: '80px' } });
      document.body.appendChild(this.win);
      const draw = () => {
        const head = h('div', { class: 'ctl-head' }, [h('span', { html: IC.tag, style: 'display:flex' }), h('span', { class: 'ctl-t' }, 'Etiquetas dos comandos'), h('button', { class: 'ctl-x', onclick: () => { this.win.remove(); this.win = null; } }, '×')]);
        const body = h('div', { class: 'ctl-body' }, [h('div', { style: 'font-size:11px;color:var(--c-mute);margin-bottom:8px' }, 'Renomeie, crie ou apague etiquetas e grupos. Comandos já etiquetados no jogo não mudam.')]);
        c.groups.forEach((g, gi) => {
          const box = h('div', { class: 'tgc-g', style: '--c:' + g.color }, [
            h('div', { class: 'ctl-line' }, [
              h('input', { type: 'color', value: g.color, class: 'ctl-colorin', onchange: e => { g.color = e.target.value; this.saveCfg(c); draw(); this.dirty(); } }),
              h('input', { class: 'ctl-input', value: g.name, maxlength: 24, onchange: e => { g.name = e.target.value.trim() || g.name; this.saveCfg(c); this.dirty(); } }),
              h('button', { class: 'ctl-ib', title: 'Excluir grupo', onclick: () => { if (confirm('Excluir o grupo "' + g.name + '"?')) { c.groups.splice(gi, 1); this.saveCfg(c); draw(); this.dirty(); } } }, '🗑')])]);
          g.tags.forEach((t, ti) => box.appendChild(h('div', { class: 'tgc-t' }, [
            h('input', { class: 'ctl-input', value: t, maxlength: 24, onchange: e => { const v = e.target.value.trim().replace(/\|/g, ''); if (v) g.tags[ti] = v; else g.tags.splice(ti, 1); this.saveCfg(c); draw(); this.dirty(); } }),
            h('button', { class: 'ctl-ib', title: 'Excluir', onclick: () => { g.tags.splice(ti, 1); this.saveCfg(c); draw(); this.dirty(); } }, '×')])));
          const ni = h('input', { class: 'ctl-input', placeholder: '+ nova etiqueta (Enter)', maxlength: 24 });
          ni.addEventListener('keydown', e => { if (e.key === 'Enter') { const v = ni.value.trim().replace(/\|/g, ''); if (v) { g.tags.push(v); this.saveCfg(c); draw(); this.dirty(); } } });
          box.appendChild(h('div', { class: 'tgc-t' }, ni));
          body.appendChild(box);
        });
        const ng = h('input', { class: 'ctl-input', placeholder: 'Novo grupo (Enter)', maxlength: 24 });
        ng.addEventListener('keydown', e => { if (e.key === 'Enter' && ng.value.trim()) { c.groups.push({ id: uid(), name: ng.value.trim(), color: 'var(--c-g1)', tags: [] }); this.saveCfg(c); draw(); this.dirty(); } });
        body.appendChild(h('div', { class: 'ctl-line' }, [ng, h('button', { class: 'ctl-btn alt sm', onclick: () => { if (confirm('Restaurar as etiquetas padrão?')) { c.groups = JSON.parse(JSON.stringify(TAGS_DEF)); this.saveCfg(c); draw(); this.dirty(); } } }, 'Restaurar padrão')]));
        this.win.innerHTML = ''; this.win.appendChild(head); this.win.appendChild(body);
        makeDraggable(head, this.win, () => { /* posição não salva */ });
      };
      draw();
    },
    enable() {
      this.on = true;
      if (!this.okPage()) return;
      this.refresh();
      if (!this.obs) {
        const root = document.getElementById('content_value') || document.body;
        const deb = debounce(() => { if (!this.busy) this.refresh(); }, 400);
        // só reage quando o jogo troca linhas/tabelas (ignora o tique do relógio e o que o próprio Controler muda)
        this.obs = new MutationObserver(recs => {
          const real = recs.some(r => {
            if (r.target.nodeType === 1 && r.target.closest && r.target.closest('#ctl-tg')) return false;
            return Array.from(r.addedNodes).some(n => n.nodeType === 1 && !(n.classList && (n.classList.contains('tg-chk') || n.id === 'ctl-tg')) && (n.tagName === 'TR' || n.tagName === 'TABLE' || n.tagName === 'TBODY' || (n.querySelector && n.querySelector('.quickedit-label'))));
          });
          if (real) deb();
        });
        this.obs.observe(root, { childList: true, subtree: true });
      }
    },
    disable() {
      this.on = false;
      if (this.obs) { this.obs.disconnect(); this.obs = null; }
      if (this.bar) { this.bar.remove(); this.bar = null; }
      if (this.win) { this.win.remove(); this.win = null; }
      document.querySelectorAll('.tg-chk').forEach(e => e.remove());
      document.querySelectorAll('tr.ctl-tg-sel').forEach(e => e.classList.remove('ctl-tg-sel'));
      document.querySelectorAll('table.ctl-tg-t').forEach(e => e.classList.remove('ctl-tg-t'));
      document.querySelectorAll('tr').forEach(tr => { if (tr.style.display === 'none' && tr.querySelector('.quickedit-label')) tr.style.display = ''; });
    }
  };

  /* ======================================================================
   *  Sub-abas dentro do jogo (botões ao lado do título do mapa)
   * ==================================================================== */
  const TABS = [
    { id: 'reservas', mod: res, ico: IC.lock, label: 'Reservas', act: () => res.open(), isAct: () => !!res.overlay },
    { id: 'coords', mod: coords, ico: IC.pin, label: () => 'Obter coordenadas ' + (coords.on ? 'ligado' : 'desligado'), act: () => coords.setActive(!coords.on), isAct: () => coords.on },
    { id: 'igreja', mod: igreja, ico: IC.church, label: 'Raio de igreja', act: () => igreja.setPanel(!igreja.on), isAct: () => igreja.on },
    { id: 'torre', mod: torre, ico: IC.tower, label: 'Raio de torre', act: () => torre.setPanel(!torre.on), isAct: () => torre.on }
  ];
  function syncTabs() {
    const h2 = GD.screen === 'map' ? document.querySelector('#content_value > h2') : null;
    document.querySelectorAll('.ctl-gbtn').forEach(b => { if (!h2 || !state.mods[b.getAttribute('data-m')].on) b.remove(); });
    if (!h2) return;
    TABS.forEach(t => {
      if (!state.mods[t.id].on) return;
      let b = h2.querySelector('[data-m=' + t.id + ']');
      if (!b) { b = h('span', { class: 'ctl-gbtn', 'data-m': t.id, onclick: t.act }); h2.appendChild(b); }
      const lab = typeof t.label === 'function' ? t.label() : t.label;
      if (b.getAttribute('data-l') !== lab) { b.setAttribute('data-l', lab); b.innerHTML = t.ico + '<span>' + lab + '</span>'; }
      b.classList.toggle('act', !!t.isAct());
    });
    // bolinha: oculta/mostra os raios de igreja e torre
    let dot = h2.querySelector('.ctl-gdot');
    if (!state.mods.igreja.on && !state.mods.torre.on) { if (dot) dot.remove(); return; }
    if (!dot) dot = h('span', { class: 'ctl-gdot', onclick: () => { RADHIDE.toggle(); igreja.draw(true); torre.draw(true); syncTabs(); } });
    dot.classList.toggle('off', RADHIDE.on);
    dot.title = RADHIDE.on ? 'Raios ocultos — clique para mostrar os raios de igreja e torre' : 'Raios visíveis — clique para ocultar os raios de igreja e torre';
    if (h2.lastElementChild !== dot) h2.appendChild(dot);
  }
  // o jogo pode refazer o título do mapa (troca de visão, recarga do mapa): recoloca os botões
  setInterval(() => { try { if (GD.screen === 'map') syncTabs(); } catch (e) { /* ignore */ } }, 700);

  /* ======================================================================
   *  Controler (ícone + janela)
   * ==================================================================== */
  const MODS = [
    { id: 'reservas', mod: res, ico: IC.lock, name: 'Auxiliador de reservas da tribo', desc: 'Reserva/remove aldeias da tribo por lista. Botão "Reservas" no Mapa.', open: () => res.open() },
    { id: 'coords', mod: coords, ico: IC.pin, name: 'Obter coordenadas', desc: 'Marque aldeias no mapa e copie as coordenadas.', open: () => coords.setActive(true) },
    { id: 'visao', mod: visao, ico: IC.swap, name: 'Trocar visão da aldeia', desc: 'No mapa, clique numa aldeia sua e troque a visão (ou Ctrl+clique).' },
    { id: 'od', mod: od, ico: IC.swords, name: 'Calculadora ODA/ODD', desc: 'Mostra no relatório o ODA do atacante e o ODD do defensor.' },
    { id: 'igreja', mod: igreja, ico: IC.church, name: 'Raio de igreja', desc: 'Desenha o raio (níveis 1 a 3) das igrejas no mapa.', open: () => igreja.setPanel(true) },
    { id: 'torre', mod: torre, ico: IC.tower, name: 'Raio de torre de vigia', desc: 'Desenha o círculo de visão (níveis 1 a 20) no mapa.', open: () => torre.setPanel(true) },
    { id: 'sim', mod: sim, ico: IC.sim, name: 'Simulador avançado', desc: 'Praça → Simulador: tropas, modelos, bônus e "quantos fulls?".', open: () => { if (sim.isPage()) { sim.enable(); } else location.href = location.origin + linkBase() + 'place&mode=sim'; } },
    { id: 'tags', mod: tags, ico: IC.tag, name: 'Etiquetador de comandos', desc: 'Nomeia comandos como "Aríete | Snipado". Filtros na Visão geral e em Comandos a caminho.', openLabel: 'Configurar', open: () => tags.openCfg() }
  ];

  // Âncora: logo abaixo dos ícones fixos de missão/recompensa (o ícone é "fixed": não rola nem arrasta)
  function findQuestSlot() {
    // 1) ícones nativos de missão/recompensa (id/classe com quest|reward|daily); 2) plano B: outros ícones fixos pequenos
    const strict = new Set(document.querySelectorAll('[id*="quest"],[class*="quest"],[id*="reward"],[class*="reward"],[id*="daily"],[class*="daily"]'));
    const loose = new Set(); document.querySelectorAll('body > div, body > a, #ds_body > div, #ds_body > a, #ds_body > span').forEach(e => loose.add(e));
    const collect = set => {
      const out = [];
      set.forEach(e => {
        if (e.closest && e.closest('.ctl-win,#ctl-icon,.ctl-gbtn,#ctl-res-overlay,.ctl-toast,.ctl-swap,#ctl-tg,#ctl-sim')) return;
        let cs; try { cs = getComputedStyle(e); } catch (x) { return; }
        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return;
        let fixed = false, pos = false, z = 'auto';
        for (let n = e; n && n !== document.body && n !== document.documentElement; n = n.parentElement) { const c2 = getComputedStyle(n); if (c2.position === 'fixed') { fixed = true; pos = true; z = c2.zIndex; break; } if (c2.position === 'absolute' && !pos) { pos = true; z = c2.zIndex; } }
        if (!pos) return;
        const r = e.getBoundingClientRect();
        if (r.width < 16 || r.width > 70 || r.height < 16 || r.height > 70 || Math.abs(r.width - r.height) > 18) return;
        if (r.left < 0 || r.left > window.innerWidth * 0.8 || r.top < 40 || r.top > window.innerHeight + window.scrollY) return;
        const im = e.tagName === 'IMG' ? e : e.querySelector('img');
        let vr = r;   // tamanho visível do ícone (a imagem), não o da caixa em volta
        if (im) { const ir = im.getBoundingClientRect(); if (ir.width >= 14 && ir.width <= 48 && ir.height >= 14) vr = ir; }
        out.push({ r: vr, fixed, z });
      });
      return out;
    };
    let items = collect(strict);
    if (!items.length) items = collect(loose).filter(i => i.fixed);
    if (!items.length) return null;
    const cols = [];
    items.forEach(it => { const c = cols.find(k => Math.abs(k.left - it.r.left) <= 6); if (c) c.items.push(it); else cols.push({ left: it.r.left, items: [it] }); });
    cols.sort((a, b) => b.items.length - a.items.length || a.left - b.left);
    const col = cols[0].items.sort((a, b) => a.r.top - b.r.top);
    const last = col[col.length - 1], size = Math.min(34, Math.round(Math.min(last.r.width, last.r.height)));
    return { left: last.r.left, w: last.r.width, top: last.r.bottom + 10, size, z: last.z, fixed: last.fixed };   // colado logo abaixo, como os nativos
  }

  const ctl = {
    icon: null, win: null, timer: 0,
    anchorIcon() {
      if (!this.icon) return;
      const s = findQuestSlot();
      let left, top, size = 0, z = '5', fixed = true;
      if (s) { size = state.iconSize || Math.min(s.size, 28); left = s.left + (s.w - size) / 2; top = s.top; fixed = s.fixed; if (/^-?\d+$/.test(s.z || '')) z = s.z; }
      else {
        const cont = document.getElementById('contentContainer') || document.getElementById('content_value');
        const r = cont && cont.getBoundingClientRect();
        left = r && r.left > 70 ? r.left - 52 : 14; top = 270;
      }
      this.icon.style.zIndex = z;   // mesma camada dos ícones de missão do jogo (não fica por cima de tudo)
      if (size) this.icon.style.width = this.icon.style.height = size + 'px';
      // se o ícone nativo é fixo, o nosso também; se rola com a página, o nosso rola junto
      this.icon.style.position = fixed ? 'fixed' : 'absolute';
      this.icon.style.left = Math.round(left + (fixed ? 0 : window.scrollX)) + 'px';
      this.icon.style.top = Math.round(fixed ? Math.min(top, window.innerHeight - 40) : top + window.scrollY) + 'px';
    },
    refreshIconDot() { if (this.icon) this.icon.classList.toggle('on', MODS.some(m => state.mods[m.id].on)); },
    setOn(id, on) {
      const m = MODS.find(x => x.id === id);
      state.mods[id].on = on;
      saveState();
      try { on ? m.mod.enable() : m.mod.disable(); } catch (e) { console.error('[Controler]', id, e); toast('Erro ao iniciar módulo: ' + e.message); }
      syncTabs(); this.refreshIconDot();
    },
    setAll(on) {
      MODS.forEach(m => { if (state.mods[m.id].on !== on) { state.mods[m.id].on = on; try { on ? m.mod.enable() : m.mod.disable(); } catch (e) { console.error('[Controler]', m.id, e); } } });
      saveState(); syncTabs(); this.refreshIconDot(); this.renderWin();
    },
    openPanel(id) {
      const m = MODS.find(x => x.id === id);
      if (m && m.open) m.open();
      syncTabs();
    },
    toggleWin() { if (this.win) this.closeWin(); else this.openWin(); },
    openWin() {
      if (this.win) return;
      const r = this.icon.getBoundingClientRect();
      const left = state.win ? state.win.left : Math.max(8, Math.min(window.innerWidth - 420, r.right + 12));
      const top = state.win ? state.win.top : Math.max(8, Math.min(window.innerHeight - 200, r.top - 10));
      this.win = h('div', { class: 'ctl-win', id: 'ctl-win', style: { width: '404px', left: left + 'px', top: top + 'px' } });
      document.body.appendChild(this.win); this.renderWin();
    },
    closeWin() { if (this.win) { this.win.remove(); this.win = null; } },
    renderWin() {
      if (!this.win) return;
      const head = h('div', { class: 'ctl-head' }, [h('span', { html: SVG_EMBLEM, style: 'display:flex' }), h('span', { class: 'ctl-t' }, 'Controler'), h('small', { style: 'font-weight:normal;opacity:.7' }, 'v' + VERSION), h('button', { class: 'ctl-x', title: 'Fechar', onclick: () => this.closeWin() }, '×')]);
      const rows = MODS.map(m => {
        const s = state.mods[m.id];
        return h('div', { class: 'ctl-row' }, [
          h('div', { class: 'ico', html: m.ico }),
          h('div', { class: 'inf' }, [h('b', null, m.name), h('span', null, m.desc)]),
          m.open ? h('button', { class: 'ctl-btn alt sm', title: s.on ? (m.openLabel || 'Abrir') : 'Ligue o módulo primeiro', disabled: !s.on, onclick: () => this.openPanel(m.id) }, m.openLabel || 'Abrir') : null,
          h('div', { class: 'ctl-col' }, [h('label', { class: 'ctl-sw' }, [h('input', { type: 'checkbox', checked: s.on, onchange: e => this.setOn(m.id, e.target.checked) }), h('span', { class: 's' })]), s.on ? 'ligado' : 'desligado'])
        ]);
      });
      const allOn = MODS.every(m => state.mods[m.id].on);
      const foot = h('div', { class: 'ctl-foot' }, [
        h('button', { class: 'ctl-btn sm', disabled: allOn, onclick: () => this.setAll(true) }, 'Ativar todos'),
        h('button', { class: 'ctl-btn alt sm', disabled: MODS.every(m => !state.mods[m.id].on), onclick: () => this.setAll(false) }, 'Desativar todos'),
        h('button', { class: 'ctl-btn alt sm', title: 'Verifica no GitHub se existe versão nova', onclick: () => upd.check(true) }, '⟳ Atualização'),
        h('span', { class: 'sp' }),
        h('label', { class: 'ctl-isz', title: 'Tamanho do ícone do Controler em pixels (0 = automático, igual ao nativo)' }, ['Ícone ', h('input', { type: 'number', min: 0, max: 60, value: state.iconSize || 0, onchange: e => { state.iconSize = Math.max(0, Math.min(60, +e.target.value || 0)); saveState(); this.anchorIcon(); } }), 'px']),
        h('select', { class: 'ctl-theme-sel', title: 'Cor do Controler', onchange: e => { state.theme = e.target.value; saveState(); applyTheme(); } }, Object.keys(THEMES).map(k => h('option', { value: k, selected: k === state.theme }, THEMES[k].n)))
      ]);
      this.win.innerHTML = '';
      const body = h('div', { class: 'ctl-body', style: 'max-height:calc(100vh - 150px);overflow:auto' }, rows);
      [head, body, foot].forEach(n => this.win.appendChild(n));
      makeDraggable(head, this.win, (l, t) => { state.win = { left: l, top: t }; saveState(); });
    },
    init() {
      const stl = document.createElement('style'); stl.id = 'ctl-style'; stl.textContent = CSS; document.head.appendChild(stl); applyTheme();
      this.icon = h('div', { id: 'ctl-icon', title: 'Controler', html: SVG_EMBLEM + '<span class="ctl-dot"></span>', onclick: () => this.toggleWin() });
      document.body.appendChild(this.icon);
      this.anchorIcon();
      // reancora enquanto a página termina de montar e quando o layout muda (o ícone é fixo, não rola)
      let n = 0;
      this.timer = setInterval(() => { this.anchorIcon(); n++; if (n === 25) { clearInterval(this.timer); this.timer = setInterval(() => this.anchorIcon(), 4000); } }, 600);
      ['load', 'resize', 'pageshow'].forEach(ev => window.addEventListener(ev, debounce(() => this.anchorIcon(), 150)));
      MODS.forEach(m => { if (state.mods[m.id].on) { try { m.mod.enable(); } catch (e) { console.error('[Controler]', m.id, e); } } });
      syncTabs(); this.refreshIconDot();
    }
  };

  // ---- Atualização automática: compara o @version do arquivo no GitHub com a versão instalada e avisa com um pop-up ----
  const UPD_URL = 'https://raw.githubusercontent.com/lcscfc-dot/controller-tw/main/Controler-TribalWars.user.js';
  const verCmp = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d > 0 ? 1 : -1; } return 0; };
  const upd = {
    async latest() {
      const r = await fetch(UPD_URL + '?t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const m = /@version\s+([\d.]+)/.exec(await r.text());
      if (!m) throw new Error('versão não encontrada');
      return m[1];
    },
    popup(nv) {
      if (document.getElementById('ctl-upd')) return;
      const close = () => { const e = document.getElementById('ctl-upd'); if (e) e.remove(); };
      const box = h('div', { id: 'ctl-upd' }, [h('div', { class: 'ctl-upd-card' }, [
        h('div', { class: 'ctl-upd-h' }, [h('span', { class: 'ico', html: IC.shield || '' }), 'Atualização pendente']),
        h('div', { class: 'ctl-upd-b' }, [
          h('p', null, ['Há uma versão nova do Controler: ', h('b', null, 'v' + nv), ' (você está na v' + VERSION + ').']),
          h('p', { class: 'mut' }, 'Clique em "Atualizar agora": o Tampermonkey abre a tela de instalação, é só confirmar e recarregar o jogo.')]),
        h('div', { class: 'ctl-upd-f' }, [
          h('button', { class: 'ctl-btn alt sm', onclick: () => { LS.set('ctl_upd', { t: Date.now(), snooze: Date.now() + 6 * 3600e3, v: nv }); close(); } }, 'Depois'),
          h('button', { class: 'ctl-btn sm', onclick: () => { window.open(UPD_URL, '_blank'); close(); } }, 'Atualizar agora')])])]);
      document.body.appendChild(box);
    },
    async check(manual) {
      try {
        const st = LS.get('ctl_upd', {}) || {};
        if (!manual && st.t && Date.now() - st.t < 30 * 60e3 && !(st.v && verCmp(st.v, VERSION) > 0 && (!st.snooze || Date.now() > st.snooze))) return;
        const nv = await this.latest();
        const newer = verCmp(nv, VERSION) > 0;
        if (newer && (manual || !st.snooze || Date.now() > st.snooze || st.v !== nv)) { LS.set('ctl_upd', { t: Date.now(), v: nv, snooze: manual ? 0 : (st.v === nv ? st.snooze : 0) }); this.popup(nv); }
        else { LS.set('ctl_upd', { t: Date.now(), v: newer ? nv : '', snooze: st.snooze || 0 }); if (manual) toast(newer ? 'Atualização v' + nv + ' disponível.' : 'Você já está na versão mais recente (v' + VERSION + ').'); }
      } catch (e) { if (manual) toast('Não consegui verificar atualização (' + e.message + ').'); }
    }
  };

  if (window.__CTL_EXPOSE__) window.__CTL_TEST__ = { upd, verCmp, od, coords, res, visao, ctl, state, OD, UNITS, syncTabs, findQuestSlot, igreja, torre, sim, tags, simLocal, SIMN, popOf, PICK, MAPGEO, MINIGEO, extractJSON, WORLD };

  function boot() {
    if (!document.body) return setTimeout(boot, 100);
    try { ctl.init(); console.log('[Controler] v' + VERSION + ' carregado'); setTimeout(() => upd.check(false), 3000); } catch (e) { console.error('[Controler] falha ao iniciar', e); }
  }
  boot();
})();
