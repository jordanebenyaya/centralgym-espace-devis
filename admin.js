(function () {
  var root = document.getElementById('cg-devis-admin');
  if (!root) return;
  var API = 'https://fnxefmhytnmjbabaamto.supabase.co/functions/v1/devis-admin';
  var PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  var KEY = 'cg-devis-code';
  var SOCIETES = ['CENTRAL GYM', 'FIT DEPOT', 'FIT LOISIRS', 'SPORT LOISIRS'];
  var DAY = 864e5;

  var I = function (p) { return '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var IC = {
    voir: I('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    dl: I('<path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/>'),
    print: I('<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>'),
    del: I('<path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13"/><path d="M9 7V4h6v3"/>'),
    more: I('<circle cx="5" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="19" cy="12" r="1.2" fill="currentColor"/>'),
    zoom: I('<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>'),
    close: I('<path d="M6 6l12 12M18 6L6 18"/>'),
    bell: I('<path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 003.4 0"/>'),
    check: I('<path d="M20 6L9 17l-5-5"/>'),
    euro: I('<path d="M17.5 6.5a7 7 0 100 11"/><path d="M4 10h9M4 14h9"/>'),
    wallet: I('<path d="M20 7V5a1 1 0 00-1-1H5a2 2 0 000 4h15a1 1 0 011 1v10a1 1 0 01-1 1H5a2 2 0 01-2-2V6"/><circle cx="16.5" cy="13.5" r="1" fill="currentColor"/>'),
    link: I('<path d="M10 13a5 5 0 007.5.5l3-3a5 5 0 00-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 00-7.5-.5l-3 3a5 5 0 007 7l1.7-1.7"/>'),
    wa: '<svg class="waic" viewBox="0 0 32 32" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.96 12.96 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.8c-1.98 0-3.92-.53-5.62-1.54l-.4-.24-3.96 1.04 1.06-3.86-.26-.4A10.77 10.77 0 0 1 5.2 16c0-5.97 4.86-10.83 10.84-10.83 5.96 0 10.8 4.86 10.8 10.83 0 5.98-4.84 10.8-10.8 10.8Zm5.93-8.1c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.73.17-.22.32-.84 1.05-1.03 1.27-.19.22-.38.24-.7.08-.33-.16-1.37-.5-2.6-1.6-.96-.86-1.61-1.92-1.8-2.24-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.54.1-.22.05-.41-.03-.57-.08-.16-.73-1.77-1-2.42-.27-.64-.54-.55-.73-.56h-.63c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.72 0 1.6 1.17 3.15 1.33 3.37.16.22 2.3 3.5 5.56 4.91.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.1 1.93-.79 2.2-1.55.27-.76.27-1.42.19-1.55-.08-.14-.3-.22-.62-.38Z"/></svg>',
    chev: I('<path d="M9 6l6 6-6 6"/>'),
    pen: I('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>'),
    card: I('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>'),
    bank: I('<path d="M3 10l9-6 9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20h18"/>'),
    archive: I('<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 001 1h12a1 1 0 001-1V8"/><path d="M10 12h4"/>'),
    clock: I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    file: I('<path d="M14 3H6a1 1 0 00-1 1v16a1 1 0 001 1h12a1 1 0 001-1V8z"/><path d="M14 3v5h5"/>'),
    plus: I('<path d="M12 5v14M5 12h14"/>'),
    shield: I('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>'),
    refresh: I('<path d="M21 12a9 9 0 11-3-6.7L21 8"/><path d="M21 3v5h-5"/>'),
    unlock: I('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 017.5-2"/>'),
    phone: I('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/>'),
    mail: I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
    user: I('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>'),
    ucheck: I('<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0114 0"/><path d="M16 11l2 2 4-4"/>'),
    uplus: I('<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0114 0"/><path d="M19 8v6M16 11h6"/>'),
    pin: I('<path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
    mob: I('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
    dev: I('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
    box: I('<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>'),
    gear: I('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 01-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 010-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 014 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 010 4h-.1a1.7 1.7 0 00-1.5 1z"/>'),
    out: I('<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>'),
    copy: I('<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 017.5 4H15"/>'),
    up: '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M4 20h16"/></svg>'
  };

  var css = [
    '.page>h1.h1{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    '.cgd{font-family:inherit;color:#4a4a4a;line-height:1.6;font-size:15px;width:min(1280px,calc(100vw - 48px));position:relative;left:50%;transform:translateX(-50%);text-align:left}',
    '.cgd *{box-sizing:border-box}.cgd [hidden]{display:none!important}',
    '.cgd h2,.cgd h3,.cgd h4,.cgd p,.cgd ul{margin:0!important}',
    '.cgd div,.cgd ol,.cgd label,.cgd form{margin-top:0}',
    '.cgd .eb{color:#8a5a35;font-size:12px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;margin:0 0 14px!important}',
    '.cgd .h{color:#111;font-size:clamp(30px,4vw,46px)!important;font-weight:700;letter-spacing:-.025em;line-height:1.06!important;margin:0 0 16px!important}',
    '.cgd h3{color:#111;font-size:22px!important;font-weight:700;letter-spacing:-.015em;line-height:1.25!important}',
    '.cgd .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#fff;color:#111!important;text-decoration:none!important;background-image:none!important;font:inherit;font-weight:700;font-size:15px;padding:14px 28px;border-radius:60px;border:1px solid #d9d9d9;cursor:pointer;white-space:nowrap}',
    '.cgd .btn.d{background:#1a1a1a;border-color:#1a1a1a;color:#fff!important}',
    '.cgd .btn[disabled]{opacity:.5;cursor:wait}',
    '.cgd .lk{background:none;border:0;padding:0;font:inherit;font-size:14px;font-weight:600;color:#111;text-decoration:none;border-bottom:1px solid #c9c9c9;cursor:pointer}',
    '.cgd .lk:hover{border-color:#111}',
    '.cgd .lk.warn{color:#b3261e!important;border-color:#e8b4b0}',
    /* Navigation */
    '.cgd .tb{display:inline-flex;background:#e6e6e6;border-radius:60px;padding:4px}',
    '.cgd .tb button{border:0;background:none;font:inherit;font-size:14.5px;font-weight:600;color:#5c5c5c;padding:10px 26px;border-radius:60px;cursor:pointer}',
    '.cgd .tb button.on{background:#fff;color:#111;box-shadow:0 1px 3px rgba(0,0,0,.08)}',
    /* Indicateurs */
    '.cgd .kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}',
    '.cgd .kpi{background:#fff;border-radius:20px;padding:22px 26px 20px}',
    '.cgd .kpi span{display:block;font-size:13px;font-weight:600;color:#7a7a7a}',
    '.cgd .kpi b{display:block;color:#111;font-size:32px;font-weight:700;letter-spacing:-.02em;line-height:1.15;margin-top:6px;font-variant-numeric:tabular-nums}',
    '.cgd .kpi.hl b{color:#8a5a35}',
    /* Barre d’outils */
    '.cgd .bar2{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin:30px 0 14px}',
    '.cgd .chips{display:flex;gap:6px;flex-wrap:wrap}',
    '.cgd .chip{font:inherit;font-size:14px;font-weight:600;color:#4a4a4a;background:transparent;border:1px solid #d4d4d4;border-radius:60px;padding:7px 15px;cursor:pointer}',
    '.cgd .chip b{font-weight:600;color:#9a9a9a;margin-left:6px}',
    '.cgd .chip.on{background:#1a1a1a;border-color:#1a1a1a;color:#fff}.cgd .chip.on b{color:#bdbdbd}',
    '.cgd .q{font:inherit;font-size:14px;color:#111;border:1px solid #d4d4d4;border-radius:60px;padding:8px 18px;background:#fff;outline:none;width:260px;max-width:100%}',
    '.cgd .q:focus{border-color:#111}',
    /* Tableau */
    '.cgd .tbl{background:#fff;border-radius:24px;padding:6px 28px}',
    '.cgd .lst{list-style:none;padding:0;margin:0!important}',
    '.cgd .lst>li{border-top:1px solid #efefef}',
    '.cgd .c1 .dtm{display:none;font-style:normal}',
    '.cgd .lst>li.grp{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:26px 0 6px;border-top:0}',
    '.cgd .lst>li.grp:first-child{padding-top:12px}',
    '.cgd .grp b{color:#8a5a35;font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase}',
    '.cgd .grp span{font-size:13px;color:#9a9a9a}',
    '.cgd .lst>li.grp+li{border-top:1px solid #e4e4e4}',
    '.cgd .tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center}',
    '.cgd .sel{font:inherit;font-size:14px;color:#111;border:1px solid #d4d4d4;border-radius:60px;padding:8px 32px 8px 16px;background:#fff url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2710%27 height=%276%27%3E%3Cpath d=%27M1 1l4 4 4-4%27 fill=%27none%27 stroke=%27%23111%27 stroke-width=%271.5%27/%3E%3C/svg%3E") no-repeat right 13px center;-webkit-appearance:none;appearance:none;cursor:pointer;outline:none;max-width:100%}',
    '.cgd .sel:focus{border-color:#111}',
    '.cgd .tools .lk{margin-left:6px;font-size:13.5px}',
    '.cgd .kpi{cursor:pointer;transition:box-shadow .2s}.cgd .kpi:hover{box-shadow:inset 0 0 0 1px #d4d4d4}.cgd .kpi.on{box-shadow:inset 0 0 0 1.5px #111}',
    '.cgd .kpi small{display:block;font-size:12.5px;color:#9a9a9a;margin-top:2px}',
    '.cgd .th{padding:14px 0 12px}',
    '.cgd .th span{color:#9a9a9a;font-size:11.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}',
    '.cgd .num{text-align:right}',
    '.cgd .c1 b{display:block;color:#111;font-size:15.5px;font-weight:600;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.cgd .c1 span{display:block;font-size:13px;color:#8a8a8a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.cgd .c2{font-size:14px;color:#4a4a4a;font-variant-numeric:tabular-nums}',
    '.cgd .c3{font-size:15.5px;color:#111;font-weight:600;font-variant-numeric:tabular-nums}',
    '.cgd .ac{display:flex;justify-content:flex-end;align-items:center;gap:6px}',
    '.cgd .empty{padding:34px 0;color:#8a8a8a;font-size:15px;text-align:center}',
    /* Nouveau devis */
    '.cgd .nw{background:#fff;border-radius:28px;padding:44px;max-width:1040px;margin:0 auto}',
    '.cgd .drop{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:300px;border:1.5px dashed #d2d2d2;border-radius:22px;text-align:center;cursor:pointer;transition:border-color .2s,background .2s;color:#111;margin:0}',
    '.cgd .drop:hover,.cgd .drop.on{border-color:#111;background:#fafafa}',
    '.cgd .drop b{font-size:20px;font-weight:700;letter-spacing:-.01em;margin-top:8px}',
    '.cgd .drop span{font-size:14px;color:#8a8a8a}',
    '.cgd .work{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:48px;align-items:start}',
    '.cgd .pv{background:#f2f2f2;border-radius:18px;padding:16px;text-align:center}',
    '.cgd .pv canvas{width:100%;height:auto;display:block;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.1);border-radius:2px}',
    '.cgd .pv .lk{display:inline-block;margin-top:14px;font-size:13.5px}',
    '.cgd .pv{position:relative}.cgd .pv canvas{cursor:zoom-in}',
    '.cgd .zb{position:absolute;top:26px;right:26px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(26,26,26,.82);color:#fff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;transition:background .2s}',
    '.cgd .zb:hover{background:#1a1a1a}',
    '.cgd-zoom{position:fixed;inset:0;z-index:9998;background:rgba(17,17,17,.94);overflow:auto;-webkit-overflow-scrolling:touch;padding:72px 20px 48px;animation:cgdz .2s ease}',
    '@keyframes cgdz{from{opacity:0}to{opacity:1}}',
    '.cgd-zoom canvas{display:block;width:min(1000px,100%);height:auto;margin:0 auto 20px;background:#fff;border-radius:3px;box-shadow:0 10px 40px rgba(0,0,0,.45)}',
    '.cgd-zoom .zx{position:fixed;top:16px;right:18px;width:46px;height:46px;border-radius:50%;border:0;background:#fff;color:#111;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;z-index:1}',
    'html.cgd-zoom-on,html.cgd-zoom-on body{overflow:hidden!important}',
    '.cgd .r{border-top:1px solid #e8e8e8;padding:12px 0;display:block}',
    '.cgd .r small{display:block;color:#8a5a35;font-size:11.5px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;margin-bottom:2px}',
    '.cgd .r input,.cgd .r select{display:block;width:100%;border:0;background:transparent;padding:2px 0;font:inherit;font-size:17px;color:#111;outline:none;border-radius:0;-webkit-appearance:none;appearance:none}',
    '.cgd .r select{cursor:pointer}',
    '.cgd .r:focus-within{border-top-color:#111}',
    '.cgd .r .note{display:block;font-size:13px;color:#8a8a8a;margin-top:2px}',
    '.cgd .two2{display:grid;grid-template-columns:1fr 1fr;column-gap:28px}',
    '.cgd .fend{border-top:1px solid #e8e8e8;padding-top:14px}',
    '.cgd .acts{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-top:26px}',
    '.cgd .err{color:#b3261e;font-size:14px;margin-top:14px!important}',
    '.cgd .ok h3{margin:0 0 4px!important}',
    '.cgd .ok p{color:#7a7a7a}',
    '.cgd .url{width:100%;font:inherit;font-size:14.5px;color:#111;border:1px solid #e2e2e2;border-radius:60px;padding:13px 20px;background:#fafafa;margin-top:22px}',
    /* Réglages */
    '.cgd .sub{color:#7a7a7a;margin-top:6px!important}',
    '.cgd .ribs{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:28px}',
    '.cgd .rc{border:1px solid #e8e8e8;border-radius:20px;padding:22px 24px}',
    '.cgd .rc h4{margin:0!important;color:#111;font-size:16px;font-weight:700;letter-spacing:-.01em}',
    '.cgd .rc .sr{font-size:12.5px;color:#9a9a9a}',
    '.cgd .rc dl{margin:14px 0 0!important}',
    '.cgd .rc dl div{display:flex;justify-content:space-between;gap:14px;padding:7px 0;border-top:1px solid #f0f0f0;font-size:14px}',
    '.cgd .rc dt{color:#8a5a35;font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;padding-top:2px}',
    '.cgd .rc dd{margin:0;color:#111;font-weight:600;font-variant-numeric:tabular-nums;text-align:right;overflow-wrap:anywhere}',
    '.cgd .rc .none{margin:14px 0 4px!important;color:#9a9a9a;font-size:14px}',
    '.cgd .rc .acts{margin-top:16px}',
    '.cgd .ribnote{display:block;font-size:13px;color:#8a8a8a;margin-top:2px}',
    '.cgd .vbar{background:#f6efe9;color:#6b4429;border-radius:14px;padding:12px 16px;font-size:14px;margin:0 0 14px!important}',
    '.cgd .vbar .lk{margin-left:8px;font-size:13.5px}',
    '.cgd .c2 small{color:#9a9a9a;font-size:12.5px}',
    '.cgd .ribnote.warn{color:#b3261e}',
    '.cgd .tg{font:inherit;font-size:10.5px;font-weight:700;letter-spacing:.14em;color:#8a5a35;background:#f3e9e0;border:0;border-radius:20px;padding:1px 9px;margin-left:6px;cursor:pointer;vertical-align:1px}',
    '.cgd .tg:hover{background:#ead9ca}',
    '.cgd .ck{display:flex;align-items:center;gap:10px;font-size:16px;color:#111;cursor:pointer;padding:2px 0}',
    '.cgd .ck input{width:18px;height:18px;margin:0;accent-color:#1a1a1a;flex:none}',
    '.cgd .c3 small{display:block;font-size:11px;font-weight:600;color:#9a9a9a;letter-spacing:.1em}',
    /* Connexion */
    '.cgd .login{max-width:480px;margin:12px auto 24px;background:#fff;border-radius:28px;padding:56px 52px 48px;text-align:center}',
    '.cgd .login form{display:grid;gap:14px;margin-top:30px;text-align:left}',
    '.cgd .login input[type=password]{width:100%;font:inherit;font-size:16px;color:#111;border:1px solid #d9d9d9;border-radius:60px;padding:15px 24px;background:#fafafa;outline:none;transition:border-color .2s,background .2s}',
    '.cgd .login input[type=password]:focus{border-color:#111;background:#fff}',
    '.cgd .login .btn{width:100%}',
    '.cgd .rem{display:flex;align-items:center;gap:10px;font-size:14px;color:#5c5c5c;cursor:pointer;padding:2px 6px;user-select:none}',
    '.cgd .rem input{width:17px;height:17px;margin:0;accent-color:#1a1a1a}',
    '.cgd .login .err{text-align:center}',
    /* Divers */
    '.cgd [data-pane]{animation:cgdf .3s ease}',
    '@keyframes cgdf{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}',
    '@media(prefers-reduced-motion:reduce){.cgd [data-pane]{animation:none}}',
    '.cgd-pm{position:fixed;inset:0;z-index:9997;background:rgba(20,16,10,.36);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:20px;font-family:inherit;animation:cgdz .15s ease}',
    '.cgd-pm *{box-sizing:border-box}',
    '.cgd-pm .pmc{position:relative;width:min(420px,100%);background:#fff;border-radius:26px;padding:34px 30px 26px;box-shadow:0 30px 80px rgba(0,0,0,.22);color:#4a4a4a;font-size:15px;line-height:1.5;text-align:center}',
    '.cgd-pm .pmk{margin:0 0 6px!important;font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#8a5a35}',
    '.cgd-pm h3{margin:0!important;font-size:21px;font-weight:700;color:#111;letter-spacing:-.01em;line-height:1.25}.cgd-pm .pms{margin:4px 0 0!important;color:#8a8a8a;font-size:13.5px}',
    '.cgd-pm .pmi{display:flex;align-items:baseline;justify-content:center;gap:6px;margin:26px auto 0;padding:0 0 10px;border-bottom:2px solid #ece9e4;max-width:280px}.cgd-pm .pmi:focus-within{border-bottom-color:#111}',
    '.cgd-pm .pmi input{width:3em;max-width:100%;min-width:0;border:0!important;outline:0;background:none;font:inherit;font-size:40px;font-weight:700;color:#111;padding:0!important;box-shadow:none!important;text-align:center;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.cgd-pm .pmi span{font-size:26px;font-weight:600;color:#b0a79c}',
    '.cgd-pm .pmq{display:flex;justify-content:center;flex-wrap:wrap;gap:6px;margin-top:14px}',
    '.cgd-pm .pmq button{height:30px;padding:0 13px;border:1px solid #e7e4df;border-radius:60px;background:#fff;color:#4a4a4a;font:inherit;font-size:12.5px;font-weight:600;cursor:pointer}.cgd-pm .pmq button:hover{border-color:#111;color:#111}.cgd-pm .pmq button.on{background:#f3efe9;border-color:#d9cfc3;color:#111}',
    '.cgd-pm .pmg{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin:24px auto 0;padding:4px;background:#f3f1ed;border-radius:14px;max-width:300px}',
    '.cgd-pm .pmg button{display:flex;align-items:center;justify-content:center;gap:8px;height:42px;border:0;border-radius:11px;background:none;color:#6a6a6a;font:inherit;font-size:14px;font-weight:600;cursor:pointer;transition:background .15s,color .15s}.cgd-pm .pmg button svg{width:18px;height:18px}',
    '.cgd-pm .pmg button.on{background:#fff;color:#111;box-shadow:0 1px 3px rgba(0,0,0,.1)}',
    '.cgd-pm .pml{display:inline-flex;align-items:center;gap:10px;margin-top:16px;font-size:13.5px;color:#8a8a8a}.cgd-pm .pmdt{height:36px;border:1px solid #e7e4df;border-radius:10px;padding:0 10px;font:inherit;font-size:14px;color:#111;background:#fff}',
    '.cgd-pm .pmn{min-height:21px;margin:14px 0 0!important;font-size:13.5px;color:#6a6a6a}.cgd-pm .pmn.warn{color:#b3261e}',
    '.cgd-pm .pmok{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;height:52px;margin-top:14px;border:1px solid #1a1a1a;border-radius:60px;background:#1a1a1a;color:#fff;font:inherit;font-size:15px;font-weight:600;cursor:pointer}.cgd-pm .pmok svg{width:18px;height:18px}.cgd-pm .pmok[disabled]{opacity:.5}',
    '.cgd-pm .pmx{position:absolute;top:16px;right:16px;width:34px;height:34px;border:0;border-radius:50%;background:#f3f1ed;color:#4a4a4a;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}.cgd-pm .pmx svg{width:16px;height:16px}',
    '@media(max-width:600px){.cgd-pm{align-items:flex-end;padding:0}.cgd-pm .pmc{width:100%;border-radius:26px 26px 0 0;padding:30px 22px calc(22px + env(safe-area-inset-bottom))}.cgd-pm .pmi input{font-size:36px}}',
    '.cgd .enc{margin:0 0 18px}.cgd .enh{display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:#8a5a35}.cgd .enh b{letter-spacing:0;font-size:13px;color:#2f6fb5}',
    '.cgd .enm{display:flex;align-items:baseline;gap:8px;margin:6px 0 0!important}.cgd .enm b{font-size:30px;font-weight:700;color:#111;letter-spacing:-.02em;line-height:1.1;font-variant-numeric:tabular-nums}.cgd .enm span{color:#8a8a8a;font-size:14px}',
    '.cgd .eng{display:block;height:8px;border-radius:8px;background:#e8eef6;margin:12px 0 14px;overflow:hidden}.cgd .eng b{display:block;height:100%;border-radius:8px;background:linear-gradient(90deg,#2f6fb5,#4d8fd6)}',
    '.cgd .enc.ok .enh b{color:#1f7a4d}.cgd .enc.ok .eng{background:#e3f1e9}.cgd .enc.ok .eng b{background:#1f7a4d}',
    '.cgd .enc ul{list-style:none;margin:0!important;padding:0!important;border-top:1px solid #f0ede8}',
    '.cgd .enc li{display:flex;align-items:center;gap:12px;margin:0;padding:11px 0;border-bottom:1px solid #f0ede8}.cgd .enc li>i{width:32px;height:32px;flex:none;border-radius:10px;background:#f3f1ed;color:#6a6a6a;display:flex;align-items:center;justify-content:center}.cgd .enc li>i svg{width:16px;height:16px}',
    '.cgd .enc li>span{flex:1;min-width:0;color:#111;font-weight:600;font-size:14.5px;line-height:1.3}.cgd .enc li small{display:block;font-weight:400;color:#8a8a8a;font-size:12.5px}.cgd .enc li>b{color:#111;font-weight:600;font-variant-numeric:tabular-nums}',
    '.cgd .enc li.rs>i{background:#eef4fb;color:#2f6fb5}.cgd .enc li.rs>span{color:#2f6fb5}.cgd .enc li.rs>b{color:#2f6fb5;font-size:16px;font-weight:700}',
    '.cgd [data-list] .mg{display:block;width:120px;max-width:100%;height:4px;border-radius:4px;background:#e3eaf3;margin-top:6px;overflow:hidden}.cgd [data-list] .mg b{display:block;height:100%;background:#2f6fb5;border-radius:4px}',
    '.cgd-toast{position:fixed;font-family:inherit;left:50%;bottom:28px;transform:translateX(-50%) translateY(20px);background:#1a1a1a;color:#fff;font-size:14.5px;font-weight:600;padding:12px 22px;border-radius:60px;opacity:0;transition:opacity .25s,transform .25s;z-index:9999;pointer-events:none;max-width:calc(100vw - 40px);text-align:center}',
    '.cgd-toast.on{opacity:1;transform:translateX(-50%)}',
    '@media(max-width:1100px){.cgd .c2{display:none}.cgd .c1 .dtm{display:inline}}',
    '@media(max-width:860px){.cgd{width:calc(100vw - 32px)}.cgd .tb button{padding:9px 16px}.cgd .kpis{grid-template-columns:1fr 1fr;gap:10px}.cgd .kpi{padding:18px 20px}.cgd .kpi b{font-size:26px}.cgd .q{width:100%}.cgd .tools{width:100%}.cgd .sel{flex:1 1 140px}.cgd .nw{padding:22px}.cgd .work{grid-template-columns:1fr;gap:24px}.cgd .drop{min-height:220px}.cgd .login{padding:42px 24px 36px}.cgd .ribs{grid-template-columns:1fr}}',
    /* Refonte : en-tête, indicateurs, liste, panneau */
    '.cgd .hd{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;margin:0 0 30px}',
    '.cgd .hd .eb{margin:0 0 10px!important}.cgd .hd .h{margin:0!important}',
    '.cgd .hda{display:flex;align-items:center;gap:12px;flex-wrap:wrap}',
    '.cgd .hda .btn{padding:12px 24px}',
    '.cgd .tb button{padding:9px 22px}',
    '.cgd .foot{text-align:center;margin-top:40px}.cgd .foot .lk{font-size:13px;color:#9a9a9a;border-color:#dedede}',
    '.cgd .kpi{padding:22px 24px 20px;border-radius:22px}',
    '.cgd .kpi .ico{width:40px;height:40px;border-radius:13px;display:flex;align-items:center;justify-content:center;margin:0 0 16px;font-style:normal}',
    '.cgd .kpi .ico.am{color:#9a5b00;background:#fdf1dc}.cgd .kpi .ico.gr{color:#1f7a4d;background:#e7f4ec}.cgd .kpi .ico.cu{color:#8a5a35;background:#f6efe9}.cgd .kpi .ico.bl{color:#2457a6;background:#e8f0fb}',
    '.cgd .kpi b{font-size:30px;margin-top:2px}',
    '.cgd .tbl{padding:4px 0 6px;overflow:hidden}',
    '.cgd .rw{display:grid;grid-template-columns:minmax(0,2.3fr) minmax(0,1.15fr) 128px minmax(0,1.6fr) 150px;gap:20px;align-items:center;padding:15px 28px;transition:background .15s}',
    '.cgd .lst .rw{cursor:pointer}.cgd .lst .rw:hover{background:#fafafa}.cgd .lst .rw.cur{background:#f4f4f4}',
    '.cgd .rw.th{padding:14px 28px 10px;cursor:default}',
    '.cgd .rw.th span{color:#9a9a9a;font-size:11.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}',
    '.cgd .lst>li.grp{padding:26px 28px 8px}.cgd .lst>li.grp:first-child{padding-top:10px}',
    '.cgd .lst>li.empty{padding:40px 28px}',
    '.cgd .rw .c1{display:flex;align-items:center;gap:14px;min-width:0}.cgd .rw .c1>div{min-width:0}',
    '.cgd .rw .c2 b{display:block;color:#111;font-size:14px;font-weight:600;white-space:nowrap}.cgd .rw .c2 span{display:block;font-size:12.5px;color:#9a9a9a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.cgd .rw .c4{min-width:0}.cgd .rw .c4 small{display:block;font-size:12.5px;color:#9a9a9a;margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.cgd .rw .ac{display:flex;justify-content:flex-end;align-items:center;gap:10px}',
    '.cgd .chev{color:#c8c8c8;display:inline-flex;transition:color .15s,transform .15s}.cgd .rw:hover .chev{color:#111;transform:translateX(2px)}',
    '.cgd .qa{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 13px;border-radius:60px;border:1px solid #e2e2e2;background:#fff!important;background-image:none!important;color:#111!important;font:inherit;font-size:13px;font-weight:600;text-decoration:none!important;cursor:pointer;white-space:nowrap}',
    '.cgd .qa:hover{border-color:#111}.cgd .qa svg{width:15px;height:15px}.cgd .qa[disabled]{opacity:.5;cursor:wait}',
    '.cgd .av,.cgdw .av{width:40px;height:40px;border-radius:50%;flex:none;display:inline-flex;align-items:center;justify-content:center;color:#fff;font-size:13.5px;font-weight:700;font-style:normal;letter-spacing:.03em}',
    '.cgd .bdg,.cgdw .bdg{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;line-height:1;padding:6px 11px 6px 10px;border-radius:30px;white-space:nowrap}',
    '.cgd .bdg:before,.cgdw .bdg:before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor;flex:none}',
    /* Panneau latéral */
    '.cgdw{position:fixed;inset:0;z-index:9990;font-family:inherit;color:#4a4a4a;font-size:15px;line-height:1.55;text-align:left}',
    '.cgdw[hidden]{display:none!important}.cgdw *{box-sizing:border-box}',
    '.cgdw-bg{position:absolute;inset:0;background:rgba(17,17,17,.3);animation:cgdwf .2s ease}',
    '.cgdw-p{position:absolute;top:0;right:0;bottom:0;width:min(480px,100vw);background:#fff;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:20px 30px 44px;box-shadow:-24px 0 60px rgba(0,0,0,.12)}',
    '.cgdw-p.in{animation:cgdws .28s cubic-bezier(.2,.8,.2,1)}',
    '@keyframes cgdws{from{transform:translateX(36px);opacity:0}to{transform:none;opacity:1}}@keyframes cgdwf{from{opacity:0}to{opacity:1}}',
    '@media(prefers-reduced-motion:reduce){.cgdw-p.in,.cgdw-bg{animation:none}}',
    'html.cgdw-on,html.cgdw-on body{overflow:hidden!important}',
    '.cgdw-h{display:flex;justify-content:space-between;align-items:center;margin:0 0 22px}',
    '.cgdw .x{width:38px;height:38px;border-radius:50%;border:0;background:#f2f2f2;color:#111;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0}.cgdw .x:hover{background:#e6e6e6}',
    '.cgdw-id{display:flex;gap:14px;align-items:center}.cgdw-id .av{width:48px;height:48px;font-size:15px}',
    '.cgdw h3{margin:0!important;color:#111;font-size:21px!important;font-weight:700;letter-spacing:-.015em;line-height:1.25!important}',
    '.cgdw-id p{margin:2px 0 0!important;color:#8a8a8a;font-size:14px}',
    '.cgdw-amt{margin:22px 0 0;color:#111;font-size:34px;font-weight:700;letter-spacing:-.025em;font-variant-numeric:tabular-nums;line-height:1.1}',
    '.cgdw-amt small{font-size:12px;font-weight:700;color:#9a9a9a;letter-spacing:.12em;margin-left:8px;vertical-align:4px}',
    '.cgdw-meta{display:grid;grid-template-columns:1fr 1fr;gap:12px 20px;margin:18px 0 0!important;padding:16px 0 0;border-top:1px solid #f0f0f0}',
    '.cgdw-meta dt{font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#8a5a35}',
    '.cgdw-meta dd{margin:2px 0 0;color:#111;font-size:14.5px;font-weight:600}',
    '.cgdw .hint{margin:24px 0 12px!important;padding:14px 16px;background:#f7f7f7;border-radius:14px;font-size:14px;color:#4a4a4a;line-height:1.5}',
    '.cgdw .prim{display:flex;flex-direction:column;gap:8px}',
    '.cgdw .pb{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;height:50px;border-radius:60px;border:1px solid #1a1a1a;background:#1a1a1a!important;background-image:none!important;color:#fff!important;font:inherit;font-size:15px;font-weight:700;text-decoration:none!important;cursor:pointer}',
    '.cgdw .pb.o{background:#fff!important;color:#111!important;border-color:#d9d9d9}.cgdw .pb:hover{opacity:.88}.cgdw .pb.o:hover{border-color:#111;opacity:1}.cgdw .pb[disabled]{opacity:.5;cursor:wait}',
    '.cgdw .tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:14px 0 0}',
    '.cgdw .tile{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 4px 12px;border:1px solid #ececec;border-radius:16px;background:#fff;color:#111;font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;line-height:1.2}',
    '.cgdw .tile:hover{border-color:#111}.cgdw .tile[disabled]{opacity:.5;cursor:wait}',
    '.cgdw h4{margin:30px 0 14px!important;font-size:11.5px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:#8a5a35}',
    '.cgdw .tl{list-style:none;margin:0!important;padding:0!important}',
    '.cgdw .tl li{position:relative;padding:0 0 18px 30px;margin:0}',
    '.cgdw .tl li:before{content:"";position:absolute;left:0;top:3px;width:14px;height:14px;border-radius:50%;background:#e4e4e4;box-sizing:border-box}',
    '.cgdw .tl li:after{content:"";position:absolute;left:6.5px;top:21px;bottom:1px;width:1px;background:#e8e8e8}',
    '.cgdw .tl li:last-child{padding-bottom:0}.cgdw .tl li:last-child:after{display:none}',
    '.cgdw .tl li.on:before{background:#1a1a1a}.cgdw .tl li.on:after{background:#1a1a1a}',
    '.cgdw .tl li.nx:before{background:#fff;border:2px solid #1a1a1a}',
    '.cgdw .tl b{display:block;color:#111;font-size:14.5px;font-weight:600;line-height:1.35}',
    '.cgdw .tl li:not(.on):not(.nx) b{color:#a0a0a0}',
    '.cgdw .tl span{display:block;font-size:13px;color:#8a8a8a}',
    '.cgdw .tl.off li.nx:before{border-color:#c8c8c8}.cgdw .tl.off li.nx b{color:#a0a0a0}',
    '.cgdw details{margin-top:24px;border-top:1px solid #f0f0f0;padding-top:12px}',
    '.cgdw summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;color:#111;font-size:14.5px;font-weight:600;padding:6px 0}',
    '.cgdw summary::-webkit-details-marker{display:none}',
    '.cgdw summary:after{content:"+";font-size:21px;font-weight:400;color:#8a8a8a;line-height:1}.cgdw details[open] summary:after{content:"\\2013"}',
    '.cgdw [data-ev]{list-style:none;margin:8px 0 0!important;padding:0!important;font-size:13.5px;color:#5c5c5c}.cgdw [data-ev] li{padding:3px 0}',
    '.cgdw .opts{display:flex;flex-direction:column;margin-top:6px}',
    '.cgdw .op{display:flex;align-items:center;gap:12px;text-align:left;padding:11px 10px;margin:0 -10px;width:calc(100% + 20px);border:0;border-radius:12px;background:none;color:#111;font:inherit;font-size:14.5px;cursor:pointer}',
    '.cgdw .op:hover{background:#f5f5f5}.cgdw .op svg{color:#8a8a8a;flex:none}.cgdw .op.warn,.cgdw .op.warn svg{color:#b3261e}.cgdw .op[disabled]{opacity:.5;cursor:wait}',
    /* Demandes du site */
    '.cgd .tb button b{display:inline-flex;align-items:center;justify-content:center;min-width:19px;height:19px;padding:0 6px;border-radius:10px;background:#8a5a35;color:#fff;font-size:11px;font-weight:700;margin-left:8px;vertical-align:1px;letter-spacing:0}',
    '.cgd .av.dm,.cgdw .av.dm{background:#f3e9e0!important;color:#8a5a35}',
    '.cgd .c1 b small{font-weight:500;color:#9a9a9a}',
    '.cgd .c3 .ty{display:block;font-size:12.5px;font-weight:600;color:#7a7a7a;letter-spacing:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.cgdw .dmp{list-style:none;margin:0!important;padding:0!important}',
    '.cgdw .dmp li{display:flex;gap:14px;align-items:center;padding:10px 0;border-top:1px solid #f0f0f0;margin:0}.cgdw .dmp li:first-child{border-top:0;padding-top:0}',
    '.cgdw .dmp img,.cgdw .dmp i{width:48px;height:48px;border-radius:12px;object-fit:cover;background:#f4f4f4;flex:none;display:block}',
    '.cgdw .dmp a{color:#111!important;font-weight:600;font-size:14.5px;line-height:1.35;text-decoration:none!important;background-image:none!important}.cgdw .dmp a:hover{text-decoration:underline!important}',
    '.cgdw .dmp span{display:block;font-size:12.5px;color:#9a9a9a}',
    '.cgdw .msg{margin:0!important;white-space:pre-wrap;font-size:14px;color:#4a4a4a;background:#f7f7f7;border-radius:14px;padding:13px 15px;line-height:1.55}',
    '.cgdw dl.dmi{grid-template-columns:1fr 1fr;margin:0!important;padding:0;border:0}.cgdw dl.dmi dd{overflow-wrap:anywhere;font-weight:500}.cgdw dl.dmi .w{grid-column:1/-1}',
    '.cgdw .seg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}',
    '.cgdw .seg button{font:inherit;font-size:12.5px;font-weight:600;color:#4a4a4a;background:#fff;border:1px solid #e2e2e2;border-radius:12px;padding:10px 4px;cursor:pointer;line-height:1.2}',
    '.cgdw .seg button:hover{border-color:#111}.cgdw .seg button.on{background:#1a1a1a;border-color:#1a1a1a;color:#fff}',
    '.cgdw .fld{display:block;margin:14px 0 0}.cgdw .fld small{display:block;font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#8a5a35;margin-bottom:6px}',
    '.cgdw .fld input,.cgdw .fld textarea{display:block;width:100%;border:0;background:#f4f4f4;border-radius:12px;padding:11px 14px;font:inherit;font-size:14.5px;color:#111;outline:none;resize:vertical;-webkit-appearance:none;appearance:none}',
    '.cgdw .fld input:focus,.cgdw .fld textarea:focus{background:#ececec}',
    '.cgdw a.tile{text-decoration:none!important;background-image:none!important}',
    /* Demandes : fiche dépliée sous la ligne */
    '.cgd [data-list]>li.op{background:#fbfaf8}.cgd [data-list]>li.op .rw,.cgd [data-list]>li.op .rw:hover{background:none}',
    '.cgd [data-list] .chev{transition:transform .2s,color .15s}.cgd [data-list]>li.op .chev{transform:rotate(90deg);color:#111}.cgd [data-list] .rw:hover .chev{transform:none}.cgd [data-list]>li.op .rw:hover .chev{transform:rotate(90deg)}',
    '.cgd .dmx{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:22px;padding:2px 28px 28px 82px;animation:cgdmx .22s ease}',
    '@keyframes cgdmx{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}',
    '.cgd .dmx .bx{background:#fff;border:1px solid #ece9e4;border-radius:18px;padding:20px 22px}',
    '.cgd .dmx h5{margin:0 0 12px!important;font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:#8a5a35}',
    '.cgd .dmx .fi{margin:0!important;padding:0}.cgd .dmx .fi>div{display:grid;grid-template-columns:118px minmax(0,1fr);gap:12px;padding:7px 0;border-top:1px solid #f3f1ee}.cgd .dmx .fi>div:first-child{border-top:0;padding-top:0}',
    '.cgd .dmx .fi dt{font-size:13px;color:#9a9a9a;margin:0}.cgd .dmx .fi dd{margin:0;font-size:14.5px;color:#111;font-weight:500;overflow-wrap:anywhere;line-height:1.45}',
    '.cgd .dmx .fi dd a{color:#111!important;text-decoration:none!important;background-image:none!important;border-bottom:1px solid #d9d4cc}.cgd .dmx .fi dd a:hover{border-color:#111}',
    '.cgd .dmx .dmp{list-style:none;margin:0 0 14px!important;padding:0 0 14px!important;border-bottom:1px solid #f3f1ee}',
    '.cgd .dmx .dmp li{display:flex;gap:14px;align-items:center;padding:6px 0;margin:0}',
    '.cgd .dmx .dmp li{gap:18px;padding:8px 0}.cgd .dmx .dmp img,.cgd .dmx .dmp i{width:112px;height:112px;border-radius:16px;object-fit:contain;background:#f6f5f3;flex:none;display:block;border:1px solid #efece7}',
    '.cgd .dmx .dmp a,.cgd .dmx .dmp b{font-size:15.5px!important}.cgd .dmx .tile.ok{color:#1f7a4d!important;border-color:#cfe6d8;background:#f3faf6!important}',
    '.cgd .dmx .dmp a,.cgd .dmx .dmp b{color:#111!important;font-weight:600;font-size:14.5px;line-height:1.35;text-decoration:none!important;background-image:none!important}.cgd .dmx .dmp a:hover{text-decoration:underline!important}',
    '.cgd .dmx .dmp span{display:block;font-size:12.5px;color:#9a9a9a}',
    '.cgd .dmx .msg{margin:16px 0 0!important;white-space:pre-wrap;font-size:14px;color:#4a4a4a;background:#f7f5f2;border-radius:14px;padding:13px 15px;line-height:1.55}',
    '.cgd .dmx .pb{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;height:48px;border-radius:60px;border:1px solid #1a1a1a;background:#1a1a1a!important;background-image:none!important;color:#fff!important;font:inherit;font-size:15px;font-weight:700;cursor:pointer}.cgd .dmx .pb:hover{opacity:.88}',
    '.cgd .dmx .tiles{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:10px 0 0}',
    '.cgd .dmx .tile{display:flex;flex-direction:column;align-items:center;gap:6px;padding:13px 2px 11px;border:1px solid #ece9e4;border-radius:16px;background:#fff!important;background-image:none!important;color:#111!important;font:inherit;font-size:12px;font-weight:600;cursor:pointer;line-height:1.2;text-decoration:none!important;text-align:center}',
    '.cgd .dmx .tile:hover{border-color:#111}.cgd .dmx .tile[disabled]{opacity:.5;cursor:wait}',
    '.cgd .dmx .seg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}',
    '.cgd .dmx .seg button{font:inherit;font-size:12.5px;font-weight:600;color:#4a4a4a;background:#fff;border:1px solid #e2e2e2;border-radius:12px;padding:9px 4px;cursor:pointer;line-height:1.2}',
    '.cgd .dmx .seg button:hover{border-color:#111}.cgd .dmx .seg button.on{background:#1a1a1a;border-color:#1a1a1a;color:#fff}',
    '.cgd .dmx .fld{display:block;margin:12px 0 0}.cgd .dmx .fld small{display:block;font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#8a5a35;margin-bottom:6px}',
    '.cgd .dmx .fld input,.cgd .dmx .fld textarea{display:block;width:100%;border:0;background:#f4f2ef;border-radius:12px;padding:10px 14px;font:inherit;font-size:14.5px;color:#111;outline:none;resize:vertical;-webkit-appearance:none;appearance:none}',
    '.cgd .dmx .fld input:focus,.cgd .dmx .fld textarea:focus{background:#ebe8e3}',
    '.cgd .dmx .side{display:flex;flex-direction:column;gap:14px}',
    '.cgd .dmx .ft{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:4px}',
    '.cgd .dmx .lk{border:0;background:none;padding:4px 0;font:inherit;font-size:13px;font-weight:600;color:#8a8a8a;cursor:pointer}.cgd .dmx .lk:hover{color:#111}.cgd .dmx .lk.warn:hover{color:#b3261e}',
    /* Fiche v2 : mêmes codes que le panneau Suivi */
    '.cgd .dmx{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:18px;padding:4px 28px 28px 82px}',
    '.cgd .dmx .bx{border-radius:20px;padding:22px 24px}',
    '.cgd .dmx .pr{display:flex;flex-direction:column;gap:10px;margin:0 0 18px!important;padding:0 0 18px!important;border-bottom:1px solid #f0f0f0;list-style:none}',
    '.cgd .dmx .pr li{display:flex;gap:16px;align-items:center;margin:0}',
    '.cgd .dmx .pr img,.cgd .dmx .pr i{width:96px;height:96px;border-radius:16px;object-fit:contain;background:#f6f5f3;border:1px solid #efece7;flex:none;display:block}',
    '.cgd .dmx .pr a,.cgd .dmx .pr b{display:block;color:#111!important;font-size:16px;font-weight:600;line-height:1.35;text-decoration:none!important;background-image:none!important}.cgd .dmx .pr a:hover{text-decoration:underline!important}',
    '.cgd .dmx .pr span{display:block;font-size:13px;color:#8a8a8a;margin-top:3px}',
    '.cgd .dmx .mt{display:grid;grid-template-columns:1fr 1fr;gap:14px 22px;margin:0!important}',
    '.cgd .dmx .mt>div{min-width:0}.cgd .dmx .mt .w{grid-column:1/-1}',
    '.cgd .dmx .mt dt{font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#8a5a35;margin:0}',
    '.cgd .dmx .mt dd{margin:3px 0 0;color:#111;font-size:14.5px;font-weight:600;line-height:1.4;overflow-wrap:anywhere}',
    '.cgd .dmx .mt dd a{color:#111!important;text-decoration:none!important;background-image:none!important;border-bottom:1px solid #d9d4cc}.cgd .dmx .mt dd a:hover{border-color:#111}',
    '.cgd .dmx .hint{margin:0 0 14px!important;padding:13px 16px;background:#f7f7f7;border-radius:14px;font-size:14px;color:#4a4a4a;line-height:1.5}',
    '.cgd .dmx .pb{height:50px;font-size:15px}',
    '.cgd .dmx .tiles{grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0 0}',
    '.cgd .dmx .tile{padding:14px 4px 12px;font-size:12.5px;border-color:#ececec;white-space:nowrap}',
    '.cgd .dmx .ct{display:flex;align-items:center;justify-content:center;gap:7px;margin:16px 0 2px;font-size:13px;font-weight:600;color:#1f7a4d}',
    '.cgd .dmx .ct svg{width:15px;height:15px}',
    '.cgd .dmx .ct button{border:0;background:none;padding:0;font:inherit;font-size:13px;font-weight:600;color:#111;cursor:pointer;border-bottom:1px solid #c9c9c9}.cgd .dmx .ct button:hover{border-color:#111}.cgd .dmx .ct.err{color:#b3261e}',
    '.cgd .dmx h5{margin:0 0 14px!important}',
    /* Dossiers : le devis et la demande dans la même fiche */
    '.cgd .dmx .tl{list-style:none;margin:0!important;padding:0!important}',
    '.cgd .dmx .tl li{position:relative;padding:0 0 18px 30px;margin:0}',
    '.cgd .dmx .tl li:before{content:"";position:absolute;left:0;top:3px;width:14px;height:14px;border-radius:50%;background:#e4e4e4;box-sizing:border-box}',
    '.cgd .dmx .tl li:after{content:"";position:absolute;left:6.5px;top:21px;bottom:1px;width:1px;background:#e8e8e8}',
    '.cgd .dmx .tl li:last-child{padding-bottom:0}.cgd .dmx .tl li:last-child:after{display:none}',
    '.cgd .dmx .tl li.on:before{background:#1a1a1a}.cgd .dmx .tl li.on:after{background:#1a1a1a}',
    '.cgd .dmx .tl li.nx:before{background:#fff;border:2px solid #1a1a1a}',
    '.cgd .dmx .tl b{display:block;color:#111;font-size:14.5px;font-weight:600;line-height:1.35}',
    '.cgd .dmx .tl li:not(.on):not(.nx) b{color:#a0a0a0}',
    '.cgd .dmx .tl span{display:block;font-size:13px;color:#8a8a8a}',
    '.cgd .dmx .tl.off li.nx:before{border-color:#c8c8c8}.cgd .dmx .tl.off li.nx b{color:#a0a0a0}',
    '.cgd .dmx details{margin-top:24px;border-top:1px solid #f0f0f0;padding-top:12px}',
    '.cgd .dmx summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;color:#111;font-size:14.5px;font-weight:600;padding:6px 0}',
    '.cgd .dmx summary::-webkit-details-marker{display:none}',
    '.cgd .dmx summary:after{content:"+";font-size:21px;font-weight:400;color:#8a8a8a;line-height:1}.cgd .dmx details[open] summary:after{content:"\\2013"}',
    '.cgd .dmx [data-ev]{list-style:none;margin:8px 0 0!important;padding:0!important;font-size:13.5px;color:#5c5c5c}.cgd .dmx [data-ev] li{padding:3px 0}',
    '.cgd .dmx .opts{display:flex;flex-direction:column;margin-top:6px}',
    '.cgd .dmx .op{display:flex;align-items:center;gap:12px;text-align:left;padding:11px 10px;margin:0 -10px;width:calc(100% + 20px);border:0;border-radius:12px;background:none;color:#111;font:inherit;font-size:14.5px;cursor:pointer}',
    '.cgd .dmx .op:hover{background:#f5f5f5}.cgd .dmx .op svg{color:#8a8a8a;flex:none}.cgd .dmx .op.warn,.cgd .dmx .op.warn svg{color:#b3261e}.cgd .dmx .op[disabled]{opacity:.5;cursor:wait}',
    '.cgd .dmx details{margin-top:20px}',
    '.cgd .dmx .main{display:flex;flex-direction:column;gap:14px;min-width:0}',
    '.cgd .dmx .amt{color:#111;font-size:32px;font-weight:700;letter-spacing:-.025em;font-variant-numeric:tabular-nums;line-height:1.1;margin:0 0 18px}',
    '.cgd .dmx .amt small{font-size:12px;font-weight:700;color:#9a9a9a;letter-spacing:.12em;margin-left:8px;vertical-align:4px}',
    '.cgd .dmx .mt+.tiles{margin-top:20px}',
    '.cgd .dmx h6{margin:26px 0 14px!important;font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:#8a5a35}',
    '.cgd .dmx .prim{display:flex;flex-direction:column;gap:8px}',
    '.cgd .dmx .pb.o{background:#fff!important;color:#111!important;border-color:#d9d9d9}.cgd .dmx .pb.o:hover{border-color:#111;opacity:1}.cgd .dmx .pb[disabled]{opacity:.5;cursor:wait}',
    '.cgd .dmx a.pb{text-decoration:none!important}',
    '.cgd .dmx select{display:block;width:100%;border:0;background:#f4f2ef;border-radius:12px;padding:10px 14px;font:inherit;font-size:14px;color:#111;outline:none}',
    '.cgd .dmx .main .ft{margin-top:14px}',
    '.cgd .src{display:inline-block;font-style:normal;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#8a5a35;background:#f3e9e0;border-radius:6px;padding:3px 6px;margin-left:8px;vertical-align:2px;line-height:1}',
    '@media(max-width:1100px){.cgd .dmx{grid-template-columns:1fr;padding-left:28px}}',
    '@media(max-width:860px){.cgd .dmx .pr img,.cgd .dmx .pr i{width:76px;height:76px}.cgd .dmx .mt{gap:12px 16px}.cgd .dmx .dmp img,.cgd .dmx .dmp i{width:84px;height:84px}.cgd .dmx{padding:0 14px 20px;gap:14px}.cgd .dmx .bx{padding:16px}.cgd .dmx .fi>div{grid-template-columns:96px minmax(0,1fr)}.cgd .dmx .tiles{grid-template-columns:repeat(3,1fr)}.cgd .dmx .seg{grid-template-columns:1fr 1fr}.cgd [data-list] .chev{display:inline-flex}}',
    '@media(max-width:860px){.cgdw .seg{grid-template-columns:1fr 1fr}.cgd .dmx .tiles.dt{grid-template-columns:1fr 1fr}.cgd .src{display:none}}',
    '.cgd .dmx details.dem{margin:0;padding:0;border:0}.cgd .dmx details.dem summary{padding:0}.cgd .dmx details.dem summary small{display:block;font-size:13px;font-weight:500;color:#8a8a8a;margin-top:2px}.cgd .dmx details.dem[open] summary{margin-bottom:16px}',
    /* Fiche v3 : frise en haut, client à droite, rien d'inutile */
    '.cgd .dmx.v3{grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:16px;padding:6px 28px 28px 82px}',
    '.cgd .dmx.v3 .stw{grid-column:1/-1;background:#fff;border:1px solid #ece9e4;border-radius:20px;padding:20px 24px 18px}',
    '.cgd .stp{list-style:none;margin:0!important;padding:0!important;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}',
    '.cgd .stp li{position:relative;margin:0;padding:0 8px 0 0;min-width:0}',
    '.cgd .stp li i{display:block;width:14px;height:14px;border-radius:50%;background:#e4e4e4;position:relative;z-index:1;margin-bottom:10px}',
    '.cgd .stp li:before{content:"";position:absolute;left:14px;right:0;top:6.5px;height:1px;background:#e8e8e8}',
    '.cgd .stp li:last-child:before{display:none}',
    '.cgd .stp li.on i{background:#1a1a1a}.cgd .stp li.on:before{background:#1a1a1a}',
    '.cgd .stp li.nx i{background:#fff;box-shadow:inset 0 0 0 2px #1a1a1a}',
    '.cgd .stp b{display:block;color:#111;font-size:14px;font-weight:600;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.cgd .stp li:not(.on):not(.nx) b{color:#a8a8a8}',
    '.cgd .stp span{display:block;font-size:12.5px;color:#8a8a8a;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.cgd .stp.off li.nx i{box-shadow:inset 0 0 0 2px #c8c8c8}.cgd .stp.off li.nx b{color:#a8a8a8}',
    '.cgd .dmx.v3 .main,.cgd .dmx.v3 .side{display:flex;flex-direction:column;gap:14px;min-width:0}',
    '.cgd .dmx.v3 .bx{border-radius:20px;padding:22px 24px}',
    '.cgd .dmx .dvh{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}',
    '.cgd .dmx .dvh h5{margin:0 0 4px!important}.cgd .dmx .inf{margin:0!important;font-size:13.5px;color:#8a8a8a}',
    '.cgd .dmx.v3 .amt{margin:0;font-size:28px;white-space:nowrap;text-align:right}',
    '.cgd .dmx .obj{margin:14px 0 0!important;color:#111;font-size:15.5px;font-weight:600}',
    '.cgd .dmx .lbs{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0}',
    '.cgd .dmx .lb{display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 14px;border:1px solid #e2e2e2;border-radius:60px;background:#fff;color:#111;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer}',
    '.cgd .dmx .lb:hover{border-color:#111}.cgd .dmx .lb svg{width:15px;height:15px}.cgd .dmx .lb[disabled]{opacity:.5;cursor:wait}',
    '.cgd .dmx.v3 .pr{gap:14px;margin:0 0 20px!important;padding:0 0 20px!important}',
    '.cgd .dmx.v3 .pr li{gap:20px}',
    '.cgd .dmx.v3 .pr img{width:150px;height:150px;object-fit:contain;background:#fff;border:0;border-radius:12px;flex:none;display:block}',
    '.cgd .dmx.v3 .pr a,.cgd .dmx.v3 .pr b{font-size:17px;line-height:1.35}',
    '.cgd .dmx.v3 .pr span{font-size:13.5px;margin-top:6px}',
    '.cgd .dmx .kv{display:grid;grid-template-columns:1fr 1fr;gap:12px 22px;margin:0!important}',
    '.cgd .dmx .kv>div{min-width:0}.cgd .dmx .kv dt{font-size:12.5px;color:#9a9a9a;margin:0}.cgd .dmx .kv dd{margin:2px 0 0;color:#111;font-size:14.5px;font-weight:600;overflow-wrap:anywhere}',
    '.cgd .dmx.v3 .hint{margin:0 0 14px!important}',
    '.cgd .dmx.v3 .act .prim:empty{display:none}',
    '.cgd .dmx .clh{display:flex;justify-content:space-between;align-items:center;gap:12px}',
    '.cgd .dmx .clh b{display:block;color:#111;font-size:18px;font-weight:700;letter-spacing:-.01em;line-height:1.3}.cgd .dmx .clh>div>span{display:block;font-size:13px;color:#8a8a8a;margin-top:2px}',
    '.cgd .dmx .ict{display:inline-flex;align-items:center;gap:6px;flex:none;height:30px;padding:0 11px;border-radius:60px;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid #e2e2e2;background:#fff;color:#111;cursor:pointer}',
    '.cgd .dmx .ict svg{width:15px;height:15px}.cgd .dmx .ict.ok{border-color:transparent;background:#e7f4ec;color:#1f7a4d;cursor:default}.cgd .dmx button.ict:hover{border-color:#111}.cgd .dmx .ict.err{color:#b3261e;border-color:#f0c9c5}',
    '.cgd .dmx .co{list-style:none;margin:16px 0 0!important;padding:0!important;display:flex;flex-direction:column;gap:8px}',
    '.cgd .dmx .co li{display:flex;gap:10px;align-items:flex-start;margin:0;font-size:14.5px;color:#111;overflow-wrap:anywhere}.cgd .dmx .co svg{color:#9a9a9a;flex:none;margin-top:2px;width:16px;height:16px}',
    '.cgd .dmx.v3 .cl .tiles{margin-top:16px}',
    '.cgd .dmx.v3 .nt .fld:first-of-type{margin-top:0}',
    '.cgd .dmx.v3 .nt .fld small{letter-spacing:0;text-transform:none;font-size:12.5px;font-weight:500;color:#9a9a9a}',
    '.cgd .dmx.v3 .nt .ft{margin-top:14px}',
    '@media(max-width:1100px){.cgd .dmx.v3{grid-template-columns:1fr;padding-left:28px}}',
    '@media(max-width:860px){.cgd .dmx.v3{display:flex;flex-direction:column;padding:0 14px 20px;gap:12px}.cgd .dmx.v3 .side{display:contents}.cgd .dmx.v3 .stw{order:0;padding:16px 14px 14px}.cgd .dmx.v3 .act{order:1}.cgd .dmx.v3 .cl{order:2}.cgd .dmx.v3 .main{order:3}.cgd .dmx.v3 .nt{order:4}.cgd .dmx.v3 .bx{padding:18px}.cgd .stp b{font-size:12.5px}.cgd .stp span{font-size:11.5px}.cgd .stp li{padding-right:4px}.cgd .dmx.v3 .pr img{width:104px;height:104px}.cgd .dmx.v3 .pr li{gap:14px}.cgd .dmx.v3 .pr a,.cgd .dmx.v3 .pr b{font-size:15.5px}.cgd .dmx.v3 .amt{font-size:22px}.cgd .dmx .dvh{flex-direction:column;gap:8px}.cgd .dmx.v3 .amt{text-align:left}}',
    /* Fiche v4 : un fil du dossier vertical, la création du devis dedans */
    '.cgd .dmx.v4{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:16px;padding:6px 28px 28px 82px;align-items:start}',
    '.cgd .dmx.v4 .main,.cgd .dmx.v4 .side{display:flex;flex-direction:column;gap:14px;min-width:0}',
    '.cgd .dmx.v4 .bx{border-radius:20px;padding:22px 24px}',
    '.cgd .dmx.v4.crea{grid-template-columns:1fr}.cgd .dmx.v4.crea .side{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px}',
    '.cgd .fil{list-style:none;margin:6px 0 0!important;padding:0!important}',
    '.cgd .fil>li{position:relative;margin:0;padding:0 0 26px 32px}',
    '.cgd .fil>li:before{content:"";position:absolute;left:6.5px;top:22px;bottom:2px;width:1px;background:#e6e3de}',
    '.cgd .fil>li:last-child{padding-bottom:2px}.cgd .fil>li:last-child:before{display:none}',
    '.cgd .fil .dot{position:absolute;left:0;top:4px;width:14px;height:14px;border-radius:50%;background:#1a1a1a}',
    '.cgd .fil li.nx .dot{background:#fff;box-shadow:inset 0 0 0 2px #1a1a1a}.cgd .fil li.off .dot{background:#d0d0d0;box-shadow:none}.cgd .fil li.ok .dot{background:#1f7a4d}',
    '.cgd .fil li.mi .dot{width:8px;height:8px;left:3px;top:7px;background:#c4c4c4}.cgd .fil li.mi .fh b{font-weight:500;color:#6a6a6a;font-size:14px}',
    '.cgd .fil li.off .fh b{color:#9a9a9a}',
    '.cgd .fh{display:flex;justify-content:space-between;align-items:baseline;gap:14px}',
    '.cgd .fh b{color:#111;font-size:15.5px;font-weight:600;line-height:1.35}',
    '.cgd .fh time{flex:none;font-size:13px;color:#8a8a8a;font-variant-numeric:tabular-nums}',
    '.cgd .cx{display:flex;flex-wrap:wrap;gap:4px 16px;margin:5px 0 0!important;font-size:13px;color:#8a8a8a}',
    '.cgd .cx span{display:inline-flex;align-items:center;gap:6px}.cgd .cx svg{width:14px;height:14px;flex:none}.cgd .cx .moi{color:#9a5b00}.cgd .cx .wa{color:#128c4b;font-weight:600}',
    '.cgd .fil li.me .dot{background:#fff;border:2px solid #c9b8a6;width:9px;height:9px}.cgd .fil li.me .fh b{font-weight:500;color:#6f6f6f;font-size:14px}',
    '.cgd .als{display:flex!important;flex-wrap:wrap;gap:5px;margin-top:5px}.cgd .al{font-style:normal;font-size:11.5px;font-weight:600;line-height:1;padding:4px 8px;border-radius:20px;color:#9a5b00;background:#fdf1dc;white-space:nowrap}.cgd .al.alu{color:#b42318;background:#fdecea}.cgd .al.alh{color:#b54708;background:#ffead5}',
    '.cgd .c3 .est{display:block;font-weight:600;color:#6f6f6f}.cgd .c3 .est+.ty{display:block;font-size:12px}.cgd .es{margin:10px 0 16px;font-size:13.5px;color:#6f6f6f}.cgd .es b{color:#111;font-weight:600}',
    '.cgd .fb{margin-top:14px}',
    /* En-tête v44 : les quatre files « À faire », puis la navigation */
    '.cgd .tdo{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}',
    '.cgd .tf{display:block;text-align:left;font:inherit;background:#fff;border:0;border-radius:22px;padding:20px 22px 18px;cursor:pointer;box-shadow:inset 0 0 0 1px transparent;transition:box-shadow .15s}',
    '.cgd .tf:hover{box-shadow:inset 0 0 0 1px #d4d4d4}.cgd .tf.on{box-shadow:inset 0 0 0 1.5px #111}',
    '.cgd .tf .ico{width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;margin:0 0 14px;font-style:normal}',
    '.cgd .tf .ico.am{color:#9a5b00;background:#fdf1dc}.cgd .tf .ico.cu{color:#8a5a35;background:#f6efe9}.cgd .tf .ico.bl{color:#2457a6;background:#e8f0fb}.cgd .tf .ico.vi{color:#6b4fb3;background:#efeafa}',
    '.cgd .tf .tl2{display:block;font-size:13px;font-weight:600;color:#7a7a7a}',
    '.cgd .tf b{display:block;color:#111;font-size:30px;font-weight:700;letter-spacing:-.02em;line-height:1.15;margin-top:2px;font-variant-numeric:tabular-nums}',
    '.cgd .tf small{display:block;font-size:12.5px;color:#9a9a9a;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.cgd .tf.zero b{color:#c4c4c4}.cgd .tf.zero .ico{filter:grayscale(1);opacity:.55}',
    '.cgd .seg2{display:inline-flex;background:#e6e6e6;border-radius:60px;padding:4px;gap:2px;max-width:100%;overflow-x:auto;scrollbar-width:none}.cgd .seg2::-webkit-scrollbar{display:none}',
    '.cgd .sg{flex:none;border:0;background:none;font:inherit;font-size:14px;font-weight:600;color:#5c5c5c;padding:8px 16px;border-radius:60px;cursor:pointer;white-space:nowrap}',
    '.cgd .sg b{font-weight:600;color:#a0a0a0;margin-left:6px}.cgd .sg.on{background:#fff;color:#111;box-shadow:0 1px 3px rgba(0,0,0,.08)}.cgd .sg.on b{color:#8a5a35}',
    '.cgd .per{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:16px 28px 14px;border-bottom:1px solid #efefef}',
    '.cgd .per .pt{margin:0!important;font-size:13.5px;color:#8a8a8a}.cgd .per .pt .lk{font-size:13.5px}',
    '.cgd .mo{display:inline-flex;align-items:center;gap:4px}',
    '.cgd .mo button{width:34px;height:34px;border-radius:50%;border:1px solid #e2e2e2;background:#fff;color:#111;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0}',
    '.cgd .mo button:first-child svg{transform:rotate(180deg)}.cgd .mo button:hover{border-color:#111}.cgd .mo button[disabled]{opacity:.35;cursor:default;border-color:#e2e2e2}',
    '.cgd .mo label{position:relative;display:inline-flex;align-items:center;min-width:168px;justify-content:center;padding:0 10px;cursor:pointer}',
    '.cgd .mo label span{color:#111;font-size:18px;font-weight:700;letter-spacing:-.01em}',
    '.cgd .mo select{position:absolute;inset:0;width:100%;opacity:0;cursor:pointer;font-size:16px}',
    '.cgd .ps{display:flex;gap:18px;flex-wrap:wrap;align-items:baseline;margin:0!important;font-size:13.5px;color:#8a8a8a}.cgd .ps b{color:#1f7a4d;font-size:17px;font-weight:700}',
    '.cgd .lst>li.gb{display:flex;align-items:center;justify-content:space-between}',
    '.cgd .gb [data-g]{display:inline-flex;align-items:center;gap:8px;border:0;background:none;padding:0;font:inherit;cursor:pointer}',
    '.cgd .gb [data-g] svg{width:14px;height:14px;color:#8a5a35;transform:rotate(90deg);transition:transform .15s}.cgd .gb.rp [data-g] svg{transform:none}',
    '.cgd .gb em{font-style:normal;font-size:12px;font-weight:700;color:#8a5a35;background:#f3e9e0;border-radius:20px;padding:2px 8px;line-height:1.3}',
    '.cgd .gb .lk{font-size:13px;border:0;color:#8a8a8a}.cgd .gb .lk:hover{color:#111}',
    '.cgd .lst>li.mr{border-top:1px solid #efefef}.cgd .mr button{display:flex;align-items:center;gap:6px;width:100%;border:0;background:none;font:inherit;font-size:13.5px;font-weight:600;color:#8a5a35;padding:12px 28px 12px 82px;cursor:pointer;text-align:left}',
    '.cgd .mr button:hover{background:#fafafa}.cgd .mr svg{width:14px;height:14px}',
    /* v46 : tableau de bord du mois, onglet Aujourd'hui, réglages et déconnexion en haut */
    '.cgd .ib{width:44px;height:44px;border-radius:50%;border:1px solid #d9d9d9;background:#fff;color:#111;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0}.cgd .ib:hover{border-color:#111}.cgd .ib svg{width:19px;height:19px}',
    '.cgd .hda{gap:10px}.cgd .back{display:inline-block;margin:0 0 18px;font-size:13.5px}',
    '.cgd .dash{display:grid;grid-template-columns:auto repeat(4,minmax(0,1fr));align-items:center;background:#fff;border-radius:22px;padding:18px 8px 18px 20px}',
    '.cgd .dash .mo{padding-right:18px;border-right:1px solid #efefef;align-self:stretch}',
    '.cgd .dash .mo label{min-width:150px}.cgd .dash .mo label span{font-size:17px}',
    '.cgd .st{padding:2px 22px;border-right:1px solid #efefef;min-width:0}.cgd .st:last-child{border-right:0}',
    '.cgd .st span{display:block;font-size:12.5px;font-weight:600;color:#8a8a8a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.cgd .st b{display:block;color:#111;font-size:26px;font-weight:700;letter-spacing:-.02em;line-height:1.2;font-variant-numeric:tabular-nums;white-space:nowrap}',
    '.cgd .st.gr b{color:#1f7a4d}.cgd .st.bl b{color:#2457a6}',
    '.cgd .st small{display:block;font-size:12px;color:#a0a0a0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.cgd .per{gap:10px 16px}.cgd .qcs{display:flex;gap:6px;flex-wrap:wrap}',
    '.cgd .qc{font:inherit;font-size:13.5px;font-weight:600;color:#4a4a4a;background:#fff;border:1px solid #e0e0e0;border-radius:60px;padding:6px 13px;cursor:pointer}',
    '.cgd .qc b{font-weight:700;color:#9a9a9a;margin-left:6px}.cgd .qc:hover{border-color:#111}.cgd .qc.on{background:#1a1a1a;border-color:#1a1a1a;color:#fff}.cgd .qc.on b{color:#c8c8c8}',
    '@media(max-width:1100px){.cgd .dash{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 0;padding:16px 8px}.cgd .dash .mo{grid-column:1/-1;border-right:0;border-bottom:1px solid #efefef;padding:0 10px 12px;justify-content:center}.cgd .st:nth-child(odd){border-right:0}.cgd .st{padding:2px 14px}}',
    '@media(max-width:860px){.cgd .hd .h{font-size:30px!important}.cgd .ib{width:42px;height:42px;flex:none}.cgd .hda{justify-content:flex-start!important;flex-wrap:nowrap}.cgd .hda .btn{flex:1;padding:11px 18px;order:-1}.cgd .qcs{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -18px;padding:0 18px}.cgd .qcs::-webkit-scrollbar{display:none}.cgd .qc{flex:none}.cgd .st b{font-size:21px}.cgd .per .pt{display:none}}',
    '.cgd svg.waic{color:#1fa855}.cgd .pb:not(.o) svg.waic,.cgd .btn.d svg.waic{color:#fff}',
    '@media(max-width:1100px){.cgd .tdo{grid-template-columns:1fr 1fr}}',
    '@media(max-width:860px){.cgd .tdo{gap:10px}.cgd .tf{padding:16px 16px 14px;border-radius:18px}.cgd .tf .ico{width:34px;height:34px;margin-bottom:10px}.cgd .tf b{font-size:24px}.cgd .tf small{white-space:normal}.cgd .bar2 .seg2{width:100%}.cgd .per{padding:14px 18px 12px}.cgd .mo label{min-width:0;flex:1}.cgd .mo{width:100%}.cgd .mo label span{font-size:17px}.cgd .mr button{padding:12px 18px 12px 72px}.cgd .tools [data-export]{display:none}}',
    '.cgd .ol{list-style:none;margin:8px 0 0!important;padding:0!important;font-size:13px;color:#6a6a6a}.cgd .ol li{margin:0;padding:3px 0}.cgd .ol em{font-style:normal;color:#9a5b00}',
    '.cgd .ph{margin:0!important;font-size:14px;color:#8a8a8a}',
    '.cgd .lier{display:flex;align-items:center;gap:10px;margin-top:12px;font-size:13px;color:#8a8a8a}.cgd .lier select{flex:1;min-width:0}',
    '.cgd .dmx.v4 .pr{gap:14px;margin:0 0 16px!important;padding:0 0 16px!important}',
    '.cgd .dmx.v4 .pr li{gap:18px}',
    '.cgd .dmx.v4 .pr img{width:120px;height:120px;object-fit:contain;background:#fff;border:0;border-radius:12px;flex:none;display:block}',
    '.cgd .dmx.v4 .pr a,.cgd .dmx.v4 .pr b{font-size:16.5px;line-height:1.35}.cgd .dmx.v4 .pr span{font-size:13.5px;margin-top:5px}',
    '.cgd .dmx.v4 .msg{margin-top:14px!important}',
    '.cgd .dc{display:flex;gap:16px;align-items:flex-start;border:1px solid #ece9e4;border-radius:16px;padding:14px}',
    '.cgd .dc .th{flex:none;width:76px;height:104px;border-radius:6px;border:1px solid #e6e3de;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.06);display:flex;align-items:center;justify-content:center;color:#b0a79c;padding:0;overflow:hidden;cursor:zoom-in}',
    '.cgd .dc .th img{width:100%;height:100%;object-fit:cover;object-position:top}.cgd .dc .th svg{width:26px;height:26px}',
    '.cgd .dci{flex:1;min-width:0}.cgd .dct{display:flex;justify-content:space-between;align-items:baseline;gap:12px}',
    '.cgd .dct b{color:#111;font-size:15px;font-weight:700}.cgd .dct .amt{color:#111;font-size:19px;font-weight:700;letter-spacing:-.015em;white-space:nowrap;font-variant-numeric:tabular-nums}',
    '.cgd .dct .amt small{font-size:11px;font-weight:700;color:#9a9a9a;letter-spacing:.1em;margin-left:5px}',
    '.cgd .dci p{margin:2px 0 0!important;font-size:13px;color:#8a8a8a}.cgd .dci p.obj{color:#111;font-size:14px;font-weight:500;margin-top:6px!important}',
    '.cgd .dci .lbs{margin-top:12px}.cgd .dci details{margin-top:10px;padding-top:6px}',
    '.cgd .dmx.v4 .act .ft{margin-top:14px}',
    '.cgd .dmx.v4 .co{margin:14px 0 0!important;gap:0;border-top:1px solid #f0eeeb}',
    '.cgd .dmx.v4 .co li{display:grid;grid-template-columns:18px minmax(0,1fr) 30px;align-items:center;gap:10px;min-height:40px;padding:4px 0;border-bottom:1px solid #f0eeeb;font-size:14.5px;color:#111}',
    '.cgd .dmx.v4 .co li>svg{width:16px;height:16px;margin:0;color:#9a9a9a}.cgd .dmx.v4 .co li>span{overflow-wrap:anywhere;line-height:1.4}',
    '.cgd .cp{width:30px;height:30px;border-radius:50%;border:0;background:transparent;color:#a0a0a0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0}',
    '.cgd .cp svg{width:15px;height:15px}.cgd .cp:hover{background:#f2f0ed;color:#111}.cgd .cp.ok{color:#1f7a4d}',
    '.cgd .dmx.v4 .nt h5{margin-bottom:12px!important}',
    '.cgd .dmx .xb{grid-column:1/-1;justify-self:start;align-self:flex-start;position:relative;display:inline-flex;align-items:center;gap:2px;padding:3px;margin:0 0 2px;background:#fff;border:1px solid #e7e4df;border-radius:12px;box-shadow:0 1px 2px rgba(0,0,0,.04)}',
    '.cgd .dmx .xbp{display:inline-flex;align-items:center;gap:8px;height:32px;padding:0 12px;border:0;border-radius:9px;background:none;color:#1a1a1a;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;white-space:nowrap;list-style:none;transition:background .15s}',
    '.cgd .dmx .xbp:hover,.cgd .dmx .xbm[open]>.xbp{background:#f3f1ed}.cgd .dmx .xbp svg{width:16px;height:16px;flex:none;color:#857e75}.cgd .dmx .xbp::-webkit-details-marker{display:none}.cgd .dmx .xbp[disabled]{opacity:.5;cursor:wait}',
    '.cgd .dmx .xb .sep{width:1px;height:18px;background:#e7e4df;margin:0 3px;flex:none}',
    '.cgd .dmx .xbm>summary.xbp{padding:0 12px;justify-content:flex-start;font-size:13.5px;color:#1a1a1a}.cgd .dmx .xbm>summary.xbp:after{content:none}.cgd .dmx details.xbm{position:static;margin:0!important;padding:0!important;border:0!important}',
    '.cgd .dmx .xbl{position:absolute;z-index:30;top:calc(100% + 8px);left:0;min-width:310px;background:#fff;border:1px solid #ebe8e3;border-radius:14px;box-shadow:0 16px 44px rgba(20,16,10,.14),0 2px 6px rgba(20,16,10,.06);padding:6px;display:flex;flex-direction:column}',
    '.cgd .dmx .xbl .op{margin:0;width:100%;padding:9px 12px;border-radius:9px;font-size:14px;white-space:nowrap}.cgd .dmx .xbl .op:hover{background:#f3f1ed}.cgd .dmx .xbl .op.warn:hover{background:#fbf0ef}.cgd .dmx .xbl .op svg{width:17px;height:17px}',
    '.cgd .dmx .xbl hr{border:0;border-top:1px solid #f0ede8;margin:5px 6px}.cgd .dmx .xbl .m3{display:none}',
    '.cgd .dmx.v4 .nt input,.cgd .dmx.v4 .nt textarea{display:block;width:100%;border:0;background:#f4f2ef;border-radius:12px;padding:10px 14px;font:inherit;font-size:14.5px;color:#111;outline:none;resize:vertical;-webkit-appearance:none;appearance:none}',
    '.cgd .dmx.v4 .nt textarea{margin-top:8px}.cgd .dmx.v4 .nt input:focus,.cgd .dmx.v4 .nt textarea:focus{background:#ebe8e3}',
    '.cgd .nw.inl{padding:0;max-width:none;background:transparent;border-radius:0}.cgd .nw.inl .drop{min-height:170px}.cgd .nw.inl .work{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:28px}',
    '.cgd .dmx.v4 .pr .noimg{width:120px;height:120px;border-radius:12px;border:1px solid #efece7;background:#fff;color:#c9c1b6;display:flex;align-items:center;justify-content:center;flex:none}.cgd .dmx.v4 .pr .noimg svg{width:30px;height:30px}',
    '.cgd .dmx.v4 .pr.sm{gap:8px;margin:0 0 4px!important;padding:0!important;border:0}.cgd .dmx.v4 .pr.sm li{gap:14px}.cgd .dmx.v4 .pr.sm img,.cgd .dmx.v4 .pr.sm .noimg{width:64px;height:64px}.cgd .dmx.v4 .pr.sm a,.cgd .dmx.v4 .pr.sm b{font-size:15px}',
    '.cgd .dmx.v4 details.dd{margin-top:8px;padding-top:4px;border-top:0}.cgd .dmx.v4 details.dd summary{font-size:13.5px;color:#6a6a6a;justify-content:flex-start;gap:8px}.cgd .dmx.v4 details.dd summary:after{font-size:17px}.cgd .dmx.v4 details.dd[open] summary{margin-bottom:10px}',
    '.cgd .dmx.v4 .lb{height:32px;padding:0 12px;font-size:13px;gap:6px}.cgd .dmx.v4 .lbs{gap:6px}',
    '.cgd .nw.inl .r select{background:transparent;padding:2px 0;border-radius:0;font-size:17px}',
    '@media(max-width:1100px){.cgd .dmx.v4{grid-template-columns:1fr;padding-left:28px}.cgd .dmx.v4.crea .side{grid-template-columns:1fr}}',
    '@media(max-width:860px){.cgd .dmx.v4{display:flex;flex-direction:column;padding:0 14px 20px;gap:12px}.cgd .dmx.v4 .side{display:contents}.cgd .dmx.v4 .xb{order:0}.cgd .dmx.v4 .xbp{padding:0 10px;font-size:13px;gap:6px}.cgd .dmx.v4 .xb>.x3{display:none}.cgd .dmx.v4 .xbl .m3{display:flex}.cgd .dmx.v4 .xbl hr.m3{display:block}.cgd .dmx.v4 .xbl .op{white-space:normal}.cgd .dmx.v4 .act{order:1}.cgd .dmx.v4 .cl{order:2}.cgd .dmx.v4 .main{order:3}.cgd .dmx.v4 .nt{order:5}.cgd .dmx.v4 .xbl{left:0;min-width:0;width:calc(100vw - 62px);max-width:420px}.cgd .dmx.v4 .xbm>summary.xbp{padding:0;width:32px;justify-content:center}.cgd .dmx.v4 .xbm>summary.xbp span{display:none}.cgd .dmx.v4 .bx{padding:18px}.cgd .fil>li{padding-left:28px}.cgd .fh{flex-direction:column;gap:1px}.cgd .dmx.v4 .pr img,.cgd .dmx.v4 .pr .noimg{width:92px;height:92px}.cgd .dmx.v4 .pr li{gap:14px}.cgd .dmx.v4 .pr a,.cgd .dmx.v4 .pr b{font-size:15px}.cgd .dmx.v4{align-items:stretch}.cgd .dc{gap:12px;padding:12px}.cgd .dc .th{width:60px;height:84px}.cgd .dct{flex-direction:column;gap:2px}.cgd .dct .amt{font-size:17px}.cgd .dci .lbs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.cgd .dci .lb{justify-content:center;padding:0 6px;min-width:0;white-space:nowrap;overflow:hidden}.cgd .dc .th{display:none}.cgd .dci .lb{font-size:13px}.cgd .dci .lb svg{display:none}.cgd .nw.inl .work{grid-template-columns:1fr}}',
    '@media(max-width:1100px){.cgd .rw{grid-template-columns:minmax(0,2fr) 118px minmax(0,1.5fr) 140px}.cgd .rw .c2{display:none}}',
    '@media(max-width:860px){.cgd .hd{align-items:flex-start}.cgd .hda{width:100%;justify-content:space-between}.cgd .kpi .ico{margin-bottom:12px}.cgd .tbl{padding:4px 0}.cgd .rw.th{display:none}.cgd .rw{grid-template-columns:minmax(0,1fr) auto;gap:10px 12px;padding:16px 18px}.cgd .rw .c1{grid-column:1;grid-row:1}.cgd .rw .c3{grid-column:2;grid-row:1;text-align:right}.cgd .rw .c4{grid-column:1;grid-row:2;padding-left:54px}.cgd .rw .ac{grid-column:2;grid-row:2}.cgd .rw .chev{display:none}.cgd .lst>li.grp{padding:22px 18px 6px}.cgdw-p{padding:16px 20px 40px}}'
  ].concat([['green', '#1f7a4d', '#e7f4ec'], ['amber', '#9a5b00', '#fdf1dc'], ['blue', '#2457a6', '#e8f0fb'], ['grey', '#5c5c5c', '#efefef'], ['violet', '#6b4fb3', '#efeafa'], ['red', '#b3261e', '#fbe9e7'], ['off', '#8a8a8a', '#f2f2f2'], ['new', '#8a5a35', '#f6ece2']].map(function (c) {
    return '.cgd .bdg.' + c[0] + ',.cgdw .bdg.' + c[0] + '{color:' + c[1] + ';background:' + c[2] + '}';
  })).join('\n');

  root.innerHTML =
    '<style>' + css + '</style>' +
    '<div class="cgd">' +
      '<div data-v="login" class="login">' +
        '<p class="eb">Espace privé</p>' +
        '<h2 class="h">Vos devis.</h2>' +
        '<form data-login><input type="password" name="code" autocomplete="current-password" placeholder="Code d’accès" required aria-label="Code d’accès">' +
          '<label class="rem"><input type="checkbox" name="rem" checked>Se souvenir de moi sur cet appareil</label>' +
          '<button class="btn d" type="submit">Entrer</button></form>' +
        '<p class="err" data-login-err hidden></p>' +
      '</div>' +
      '<div data-v="app" hidden>' +
        '<div class="hd"><div><p class="eb" data-today></p><h2 class="h">Vos dossiers.</h2></div>' +
          '<div class="hda"><button class="ib" type="button" data-tab="reglages" title="Réglages" aria-label="Réglages">' + IC.gear + '</button><button class="ib" type="button" data-logout title="Se déconnecter" aria-label="Se déconnecter">' + IC.out + '</button>' +
          '<button class="btn d" type="button" data-tab="nouveau">' + IC.plus + 'Nouveau devis</button></div></div>' +

        '<div data-pane="dossiers">' +
          '<div class="dash" data-dash></div>' +
          '<div class="bar2"><div class="seg2" data-chips role="tablist"></div><div class="tools"><input class="q" type="search" placeholder="Client, produit, N°, ville" aria-label="Rechercher un dossier" data-q>' +
            '<select class="sel" data-soc aria-label="Société"></select>' +
            '<select class="sel" data-tri aria-label="Trier"><option value="recent">Plus récents</option><option value="ancien">Plus anciens</option><option value="montant">Montant</option></select>' +
            '<button class="lk" type="button" data-export>Exporter</button></div></div>' +
          '<input type="file" accept="application/pdf,image/jpeg,image/png" hidden data-manfile>' +
          '<div class="tbl"><div class="per" data-per></div><div class="rw th"><span>Client</span><span class="c2">Devis</span><span class="num">Montant</span><span>Statut</span><span></span></div>' +
            '<ul class="lst" data-list><li class="empty">Chargement…</li></ul></div>' +
        '</div>' +

        '<div data-pane="nouveau" hidden>' +
          '<div class="nw">' +
            '<p class="vbar" data-vbar hidden></p>' +
            '<p class="vbar" data-dmbar hidden></p>' +
            '<label class="drop" data-drop><input type="file" accept="application/pdf" hidden data-file>' + IC.up + '<b>Déposer le devis</b><span>PDF, glissé ici ou choisi sur l’ordinateur</span></label>' +
            '<div class="work" data-work hidden>' +
              '<div class="pv"><canvas data-pv aria-label="Aperçu du devis"></canvas><button class="zb" type="button" data-zoom title="Voir en grand" aria-label="Voir le devis en grand">' + IC.zoom + '</button></div>' +
              '<div>' +
                '<form data-form>' +
                  '<label class="r"><small>Client</small><input name="client_nom" required></label>' +
                  '<label class="r"><small>Objet</small><input name="objet"></label>' +
                  '<div class="two2"><label class="r"><small>Devis N°</small><input name="numero" required></label>' +
                  '<div class="r"><small>Montant <button class="tg" type="button" data-mt title="Changer TTC / HT">TTC</button></small><input name="montant_ttc" inputmode="decimal" aria-label="Montant"><input type="hidden" name="montant_type" value="TTC"><span class="note" data-mt-note></span></div></div>' +
                  '<div class="two2"><label class="r"><small>Émis par</small><select name="societe">' + SOCIETES.map(function (s) { return '<option>' + s + '</option>'; }).join('') + '</select><span class="ribnote" data-ribnote></span></label>' +
                  '<label class="r"><small>Valable jusqu’au</small><input type="date" name="valide_jusqu"><span class="note" data-val-note></span></label></div>' +
                  '<input type="checkbox" name="paiement_carte" hidden checked data-carte>' +
                  '<label class="r" data-lien><small>Lien de paiement</small><input name="lien_paiement" inputmode="url" autocomplete="off" placeholder="Facultatif · lien Revolut pour payer par carte"><span class="note">Proposé au client juste après sa signature.</span></label>' +
                  '<div data-cau hidden>' +
                    '<label class="r"><small>Caution</small><input name="caution" inputmode="decimal"></label>' +
                    '<label class="r" data-emp><small>Empreinte bancaire</small><input name="lien_empreinte" placeholder="Lien d’empreinte (facultatif)"><span class="note" data-emp-note></span></label>' +
                  '</div>' +
                  '<div class="fend"><button class="lk" type="button" data-addcau>Ajouter une caution</button></div>' +
                  '<div class="acts"><button class="btn d" type="submit">Créer le lien de signature</button><button class="btn" type="button" data-reset>Supprimer</button></div>' +
                  '<p class="err" data-form-err hidden></p>' +
                '</form>' +
                '<div class="ok" data-done hidden>' +
                  '<p class="eb" data-done-eb>Lien prêt</p>' +
                  '<h3 data-done-t></h3>' +
                  '<p data-done-s></p>' +
                  '<input class="url" readonly data-done-url aria-label="Lien de signature">' +
                  '<div class="acts"><a class="btn d" data-wa target="_blank" rel="noopener">Envoyer sur WhatsApp</a><button class="btn" type="button" data-copy>Copier le lien</button></div>' +
                  '<div class="acts"><button class="lk" type="button" data-reset>Nouveau devis</button><button class="lk" type="button" data-voir>Voir le dossier</button></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div data-pane="reglages" hidden>' +
          '<div class="nw">' +
            '<button class="lk back" type="button" data-tab="dossiers">← Vos dossiers</button><p class="eb">Réglages</p><h3>RIB des sociétés</h3>' +
            '<p class="sub">Affiché au client sous son devis, selon la société qui l’émet.</p>' +
            '<div class="ribs" data-ribs></div>' +
            '<input type="file" accept="application/pdf" hidden data-ribfile>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="cgd-toast" data-toast role="status" aria-live="polite"></div>' +
    '</div>';

  var $ = function (s) { return root.querySelector(s); };
  (function () { var t = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }); $('[data-today]').textContent = t.charAt(0).toUpperCase() + t.slice(1); })();
  var code = '';
  try { code = localStorage.getItem(KEY) || sessionStorage.getItem(KEY) || ''; } catch (e) {}
  var revolut = [];
  var eur = function (n) { return n == null || n === '' ? '—' : new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(n).replace(/\u202f/g, '\u00a0'); };
  var fr2 = function (n) { return new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n).replace(/\u202f/g, '\u00a0'); };
  var eurC = function (n) { n = Number(n || 0); return Math.round(n * 100) % 100 ? eur(n) : eur0(n); };
  var eur0 = function (n) { return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n).replace(/\u202f/g, '\u00a0'); };
  var dt = function (s) { return s ? new Date(s).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(' ', ' à ') : ''; };
  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  // Liens et images venant du formulaire : seulement centralgym.fr et Shopify (jamais de lien piégé)
  var sur = function (u) { u = String(u || ''); return /^https:\/\/([a-z0-9-]+\.)*(centralgym\.fr|shopify\.com|myshopify\.com|shopifycdn\.com)(\/|$)/i.test(u) ? u : ''; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); };
  var num = function (s) { if (!s) return null; var n = Number(String(s).replace(/[\s\u00a0\u202f\u20ac]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')); return isFinite(n) ? n : null; };

  function call(body) {
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-admin-code': code }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { if (r.status === 401) { logout(); throw new Error(j.error || 'Code incorrect.'); } if (!r.ok) throw new Error(j.error || 'Erreur'); return j; }); });
  }
  function view(v) { root.querySelectorAll('[data-v]').forEach(function (el) { el.hidden = el.dataset.v !== v; }); }
  function logout() { try { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); } catch (e) {} code = ''; if (typeof closeDw === 'function') closeDw(); view('login'); }
  var tt;
  var toastEl = $('[data-toast]'); document.body.appendChild(toastEl);
  function toast(m) { var t = toastEl; t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('on'); }, Math.max(2800, m.length * 60)); }
  function waLink(numero, url, d, tel) { return waUrl(d, ('Bonjour, voici votre devis CENTRAL GYM N° ' + numero + '. Il se signe directement en ligne, en une minute, depuis ce lien : ' + url), tel); }
  function joursRestants(d) {
    if (!d.valide_jusqu || !TODAY) return null;
    return Math.round((new Date(d.valide_jusqu + 'T12:00:00Z') - new Date(TODAY + 'T12:00:00Z')) / DAY);
  }
  function relance(d) {
    if (d.statut === 'signe' || d.statut === 'annule') return false;
    var jr = joursRestants(d);
    if (jr !== null && jr <= 2) return true;
    var now = Date.now();
    if (d.statut === 'consulte' && d.consulte_at) return now - new Date(d.consulte_at) > 2 * DAY;
    return now - new Date(d.created_at) > 3 * DAY;
  }

  /* ---------- Lecture du PDF ---------- */
  function loadPdfJs() {
    return new Promise(function (ok, ko) {
      if (window.pdfjsLib) return ok(window.pdfjsLib);
      var s = document.createElement('script');
      s.src = PDFJS + 'pdf.min.js';
      s.onload = function () { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; ok(window.pdfjsLib); };
      s.onerror = ko;
      document.head.appendChild(s);
    });
  }

  function readPdf(buf) {
    return loadPdfJs().then(function (lib) { return lib.getDocument({ data: buf }).promise; }).then(function (pdf) {
      curPdf = pdf;
      return pdf.getPage(1).then(function (page) {
        var vp = page.getViewport({ scale: 1 });
        var cv = $('[data-pv]'), sc = Math.min(2, 900 / vp.width), v2 = page.getViewport({ scale: sc });
        cv.width = v2.width; cv.height = v2.height;
        page.render({ canvasContext: cv.getContext('2d'), viewport: v2 });
        return page.getTextContent().then(function (tc) {
          var items = tc.items.filter(function (i) { return i.str && i.str.trim(); }).map(function (i) {
            return { s: i.str.replace(/[\u00ad\u2010\u2011\ue000-\uf8ff]/g, '-'), x: i.transform[4], y: vp.height - i.transform[5], w: i.width };
          }).sort(function (a, b) { return a.y - b.y || a.x - b.x; });
          // Reconstitue les lignes : le PDF découpe souvent les mots lettre par lettre
          var lines = [];
          items.forEach(function (i) {
            var l = lines.find(function (L) { return Math.abs(L.y - i.y) < 2.5 && i.x >= L.end - 1 && i.x - L.end < 24; });
            if (!l) { l = { y: i.y, parts: [], end: i.x }; lines.push(l); }
            l.parts.push(i); l.end = Math.max(l.end, i.x + i.w);
          });
          lines.forEach(function (l) {
            l.parts.sort(function (a, b) { return a.x - b.x; });
            var t = '', end = null;
            l.parts.forEach(function (p) { if (end !== null && p.x - end > 1.3) t += ' '; t += p.s; end = p.x + p.w; });
            l.t = t.replace(/\s+/g, ' ').trim(); l.x = l.parts[0].x;
          });
          lines.sort(function (a, b) { return a.y - b.y || a.x - b.x; });
          return { lines: lines, w: vp.width, h: vp.height };
        });
      });
    });
  }

  function guess(p, fileName) {
    var out = {}, L = p.lines;
    var text = L.map(function (l) { return l.t; }).join('\n');
    var flat = text.replace(/\s+/g, '');
    var up = flat.toUpperCase();
    var m = (fileName || '').match(/([A-Z]{1,4}-\d{4}-\d+(?:-\d+)?)/i) || text.match(/N°\s*([A-Z]{1,4}-\d{4}-\d+(?:-\d+)?)/);
    if (m) out.numero = m[1].toUpperCase();
    else if ((m = flat.match(/N[^A-Z0-9]?([A-Z]{2,4})-?(\d{4})-?(\d{3,6})/))) out.numero = m[1] + '-' + m[2] + '-' + m[3];
    var amt = function (re) { var r = up.match(re); return r ? num(r[1]) : null; };
    out.montant_ttc = amt(/TOTALTTC[^0-9]{0,40}?(\d[\d.]*,\d{2})€/);
    out.montant_type = 'TTC';
    if (out.montant_ttc == null) {
      // Pas de TTC : on prend le net à payer, sinon le total HT, et on le marque HT
      var ht = amt(/NET[ÀA]PAYER[^0-9]{0,30}?(\d[\d.]*,\d{2})€/);
      if (ht == null) ht = amt(/TOTALHT[^0-9]{0,40}?(\d[\d.]*,\d{2})€/);
      if (ht != null) { out.montant_ttc = ht; out.montant_type = 'HT'; }
    }
    out.tva_exo = out.montant_type === 'HT' && /TVANONAPPLICABLE|EXON[ÉE]R|AUTOLIQUIDATION|ART\.?26[2-3]|ART\.?293B/.test(up);
    out.caution = amt(/(?:DÉPÔTDEGARANTIE|DEPOTDEGARANTIE|CAUTION):?(\d[\d.]*,\d{2})€/);
    var socs = { CENTRALGYM: 'CENTRAL GYM', FITDEPOT: 'FIT DEPOT', FITLOISIRS: 'FIT LOISIRS', SPORTLOISIRS: 'SPORT LOISIRS' };
    if ((m = up.match(/(CENTRALGYM|FITDEPOT|FITLOISIRS|SPORTLOISIRS)·SARL/))) out.societe = socs[m[1]];
    else if (/382482933/.test(flat)) out.societe = 'CENTRAL GYM';
    else if (/503512063/.test(flat)) out.societe = 'FIT DEPOT';
    else if (/507548204/.test(flat)) out.societe = 'FIT LOISIRS';
    else if (/349899245/.test(flat)) out.societe = 'SPORT LOISIRS';
    // Validité de l'offre : date placée sous le libellé, ou « valable jusqu'au … », ou « … jours »
    var iso = function (s) { var x = s.match(/(\d{2})\/(\d{2})\/(\d{4})/); return x ? x[3] + '-' + x[2] + '-' + x[1] : ''; };
    var lV = L.find(function (l) { return /^VALIDIT/i.test(l.t.replace(/\s/g, '')); });
    if (lV) {
      var vv = L.find(function (l) { return l !== lV && l.y > lV.y && l.y - lV.y < 30 && Math.abs(l.x - lV.x) < 40 && /\d{2}\/\d{2}\/\d{4}/.test(l.t); });
      if (vv) out.valide_jusqu = iso(vv.t);
    }
    if (!out.valide_jusqu && (m = flat.match(/VALABLEJUSQU.{0,3}AU:?(\d{2}\/\d{2}\/\d{4})/i))) out.valide_jusqu = iso(m[1]);
    if (!out.valide_jusqu && (m = up.match(/VALIDIT[ÉE][^0-9]{0,30}?(\d{1,3})JOURS/))) {
      var lD0 = L.find(function (l) { return /DATEDUDEVIS/i.test(l.t.replace(/\s/g, '')); });
      var dd = lD0 && L.find(function (l) { return l.y > lD0.y && l.y - lD0.y < 30 && Math.abs(l.x - lD0.x) < 40 && /\d{2}\/\d{2}\/\d{4}/.test(l.t); });
      var base = dd ? iso(dd.t) : '';
      if (base) { var t2 = new Date(base + 'T12:00:00Z'); t2.setUTCDate(t2.getUTCDate() + Number(m[1])); out.valide_jusqu = t2.toISOString().slice(0, 10); }
    }
    var lD1 = L.find(function (l) { return /^DATEDUDEVIS/i.test(l.t.replace(/\s/g, '')); });
    var dd1 = lD1 && L.find(function (l) { return l.y > lD1.y && l.y - lD1.y < 30 && Math.abs(l.x - lD1.x) < 40 && /\d{2}\/\d{2}\/\d{4}/.test(l.t); });
    if (dd1) out.date_devis = iso(dd1.t);
    var mails = (text.match(/[\w.+-]+@[\w-]+\.[\w.-]+/g) || []).filter(function (e) { return !/centralgym|fitdepot/i.test(e); });
    if (mails.length) out.client_email = mails[0];

    var isLbl = function (t) { return /^D\s?É\s?S\s?I\s?G\s?N\s?A\s?T\s?I\s?O\s?N/i.test(t) || /^DÉSIGNATION|^DESIGNATION/i.test(t.replace(/\s/g, '')); };
    var lD = L.find(function (l) { return isLbl(l.t.replace(/\s/g, '')); });
    var yD = lD ? lD.y : p.h * 0.45;
    var lDate = L.find(function (l) { return /DATEDUDEVIS/i.test(l.t.replace(/\s/g, '')); });
    var yTop = lDate ? lDate.y + 20 : p.h * 0.15;
    var cl = L.filter(function (l) { return l.x > p.w * 0.5 && l.y > yTop && l.y < yD - 4; })
      .filter(function (l) { return !/\d{2}\/\d{2}\/\d{4}|^(du |au |validit|p[ée]riode|date|tva|siret|siren|france$|\d)/i.test(l.t); });
    if (cl.length) out.client_nom = cl[0].t;
    var ob = L.filter(function (l) { return l.y > yD + 4 && l.x < p.w * 0.6 && l.t.length > 3 && !/^(qt|prix|montant)/i.test(l.t.replace(/\s/g, '')); });
    if (ob.length) out.objet = ob[0].t;
    return out;
  }

  /* ---------- Nouveau devis ---------- */
  var form = $('[data-form]'), file = null, extra = {}, versionOf = null, TODAY = '', curPdf = null;
  var ddmm = function (s) { return s ? s.slice(8, 10) + '/' + s.slice(5, 7) : ''; };
  function valNote() { $('[data-val-note]').textContent = form.valide_jusqu.value ? '' : 'Sans date limite'; }
  form.valide_jusqu.addEventListener('input', valNote);

  /* Brouillon : le devis déposé et les champs restent après un rafraîchissement */
  function idb(mode, fn) {
    return new Promise(function (ok, ko) {
      if (!window.indexedDB) return ko(new Error('indisponible'));
      var r = indexedDB.open('cg-devis', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('kv'); };
      r.onerror = function () { ko(r.error); };
      r.onsuccess = function () {
        var db = r.result, tx = db.transaction('kv', mode), req = fn(tx.objectStore('kv'));
        tx.oncomplete = function () { db.close(); ok(req && req.result); };
        tx.onerror = function () { db.close(); ko(tx.error); };
      };
    });
  }
  var fixUrl = function (v) { v = String(v || '').trim(); return v && !/^https?:\/\//i.test(v) ? 'https://' + v : v; };
  var FIELDS = ['client_nom', 'objet', 'numero', 'montant_ttc', 'societe', 'valide_jusqu', 'caution', 'lien_empreinte', 'lien_paiement', 'montant_type'], draftT;
  function draftSave() {
    if (!file) return;
    var fields = {}; FIELDS.forEach(function (k) { fields[k] = form[k].value; });
    var v = versionOf ? { id: versionOf.id, numero: versionOf.numero, client_nom: versionOf.client_nom, objet: versionOf.objet, societe: versionOf.societe, lien_paiement: versionOf.lien_paiement, paiement_carte: versionOf.paiement_carte } : null;
    var d = { file: file, name: file.name, fields: fields, cau: !$('[data-cau]').hidden, extra: extra, versionOf: v, at: Date.now() };
    idb('readwrite', function (st) { return st.put(d, 'draft'); }).catch(function () {});
  }
  function draftLater() { clearTimeout(draftT); draftT = setTimeout(draftSave, 400); }
  function draftClear() { clearTimeout(draftT); idb('readwrite', function (st) { return st.delete('draft'); }).catch(function () {}); }
  function draftRestore() {
    return idb('readonly', function (st) { return st.get('draft'); }).then(function (d) {
      if (!d || !d.file || file) return;
      if (d.versionOf) {
        versionOf = d.versionOf;
        var bar = $('[data-vbar]');
        bar.innerHTML = 'Nouvelle version du devis <b>' + esc(d.versionOf.numero) + '</b> · ' + esc(d.versionOf.client_nom) + '. Le client garde le même lien.<button class="lk" type="button" data-cancel-v>Annuler</button>';
        bar.hidden = false;
        form.querySelector('[type=submit]').textContent = 'Mettre en ligne la nouvelle version';
      }
      setFile(new File([d.file], d.name || 'devis.pdf', { type: 'application/pdf' }), d);
      toast('Devis en cours retrouvé');
    }).catch(function () {});
  }
  form.addEventListener('input', draftLater);
  form.addEventListener('change', draftLater);

  function setMt(t, exo) {
    t = t === 'HT' ? 'HT' : 'TTC';
    form.montant_type.value = t; extra.tva_exo = t === 'HT' && !!exo;
    $('[data-mt]').textContent = t;
    $('[data-mt-note]').textContent = extra.tva_exo ? 'TVA non applicable' : t === 'HT' ? 'Montant HT : pas de paiement par carte (il encaisserait le HT)' : '';
  }
  $('[data-mt]').addEventListener('click', function () { setMt(form.montant_type.value === 'HT' ? 'TTC' : 'HT', false); draftLater(); });

  function cautionOn(on) {
    $('[data-cau]').hidden = !on;
    $('[data-addcau]').parentNode.hidden = on;
    if (!on) { form.caution.value = ''; form.lien_empreinte.value = ''; }
    empNote();
  }
  function empNote() {
    var soc = form.societe.value, auto = revolut.indexOf(soc) !== -1;
    form.lien_empreinte.hidden = auto;
    $('[data-emp-note]').textContent = auto
      ? 'Créée automatiquement chez Revolut et proposée au client juste après sa signature.'
      : 'Pas de clé Revolut pour ' + soc + ' : collez un lien, ou laissez vide.';
  }
  function carteNote() {
    var ok = revolut.indexOf(form.societe.value) !== -1;
    // Paiement par carte automatique dès que la société a sa clé Revolut : plus de case à cocher
    $('[data-carte]').hidden = true; $('[data-lien]').hidden = ok;
    form.paiement_carte.checked = ok;
    extra.carte = ok; extra.carteV = 1;
  }
  form.paiement_carte.addEventListener('change', function () { extra.carte = form.paiement_carte.checked; extra.carteV = 1; });
  form.societe.addEventListener('change', carteNote);
  form.societe.addEventListener('change', empNote);
  form.societe.addEventListener('change', ribNote);

  /* ---------- RIB ---------- */
  var ribs = {}, ribTarget = '';
  var SIRENS = { 'CENTRAL GYM': '382482933', 'FIT DEPOT': '503512063', 'FIT LOISIRS': '507548204', 'SPORT LOISIRS': '349899245' };
  var ibanFmt = function (i) { return String(i || '').replace(/(.{4})/g, '$1 ').trim(); };
  function ribNote() {
    var r = ribs[form.societe.value], n = $('[data-ribnote]');
    n.classList.toggle('warn', !r);
    n.textContent = r ? 'Virement sur le compte ' + r.titulaire + ' · …' + r.iban.slice(-4) : 'Aucun RIB pour ' + form.societe.value + ' : à ajouter dans Réglages.';
  }
  function loadRibs() {
    return call({ action: 'ribs' }).then(function (j) { ribs = {}; (j.ribs || []).forEach(function (r) { ribs[r.societe] = r; }); renderRibs(); ribNote(); });
  }
  function renderRibs() {
    $('[data-ribs]').innerHTML = SOCIETES.map(function (s) {
      var r = ribs[s];
      return '<div class="rc"><h4>' + s + '</h4><span class="sr">SIREN ' + SIRENS[s] + '</span>' +
        (r ? '<dl><div><dt>IBAN</dt><dd>' + esc(ibanFmt(r.iban)) + '</dd></div><div><dt>BIC</dt><dd>' + esc(r.bic) + '</dd></div></dl>' +
             '<div class="acts"><button class="lk" type="button" data-rib-up="' + s + '">Remplacer</button><button class="lk warn" type="button" data-rib-del="' + s + '">Retirer</button></div>'
           : '<p class="none">Aucun RIB enregistré.</p><div class="acts"><button class="btn" type="button" data-rib-up="' + s + '">Déposer le RIB (PDF)</button></div>') +
        '</div>';
    }).join('');
  }
  $('[data-ribs]').addEventListener('click', function (e) {
    var up = e.target.closest('[data-rib-up]'), del = e.target.closest('[data-rib-del]');
    if (up) { ribTarget = up.dataset.ribUp; $('[data-ribfile]').click(); }
    if (del && confirm('Retirer le RIB de ' + del.dataset.ribDel + ' ? Il ne sera plus affiché aux clients.')) call({ action: 'rib_delete', societe: del.dataset.ribDel }).then(function () { toast('RIB retiré'); loadRibs(); }).catch(function (x) { toast(x.message); });
  });
  $('[data-ribfile]').addEventListener('change', function (e) {
    var f = e.target.files[0], soc = ribTarget; e.target.value = '';
    if (!f || f.type !== 'application/pdf') return;
    toast('Lecture du RIB…');
    f.arrayBuffer().then(function (buf) {
      return loadPdfJs().then(function (lib) { return lib.getDocument({ data: buf.slice(0) }).promise; }).then(function (pdf) {
        return pdf.getPage(1).then(function (pg) { return pg.getTextContent(); }).then(function (tc) {
          var text = tc.items.map(function (i) { return i.str; }).join('\n'), flat = text.replace(/\s+/g, '');
          var m;
          var r = {
            siren: (m = flat.match(/enregistrement(\d{9})/i)) ? m[1] : '',
            iban: (m = flat.match(/IBAN([A-Z]{2}\d{2}[0-9A-Z]{10,30}?)(?=BIC)/)) ? m[1] : '',
            bic: (m = flat.match(/BIC([A-Z]{6}[A-Z0-9]{2}(?:[A-Z0-9]{3})?)/)) ? m[1] : '',
            titulaire: (m = text.match(/Destinataire\s+([^\n]+)/)) ? m[1].trim() : ''
          };
          return new Promise(function (ok) { var rd = new FileReader(); rd.onload = function () { r.pdf_base64 = rd.result; ok(r); }; rd.readAsDataURL(f); });
        });
      });
    }).then(function (r) {
      r.action = 'rib_save'; r.societe = soc;
      return call(r);
    }).then(function () { toast('RIB de ' + soc + ' enregistré'); loadRibs(); })
      .catch(function (x) { toast(x.message || 'RIB illisible.'); });
  });
  $('[data-addcau]').addEventListener('click', function () { cautionOn(true); form.caution.focus(); });

  function resetAll() {
    form.reset(); file = null; extra = {}; versionOf = null; curPdf = null;
    draftClear();
    $('[data-vbar]').hidden = true; lien = null; $('[data-dmbar]').hidden = true;
    $('[data-drop] b').textContent = 'Déposer le devis';
    form.querySelector('[type=submit]').textContent = 'Créer le lien de signature';
    $('[data-drop]').hidden = false; $('[data-work]').hidden = true;
    form.hidden = false; $('[data-done]').hidden = true; $('[data-form-err]').hidden = true;
    cautionOn(false); valNote(); setMt('TTC', false); carteNote();
  }
  function startVersion(d) {
    resetAll();
    versionOf = d;
    var bar = $('[data-vbar]');
    bar.innerHTML = 'Nouvelle version du devis <b>' + esc(d.numero) + '</b> · ' + esc(d.client_nom) + '. Le client garde le même lien.<button class="lk" type="button" data-cancel-v>Annuler</button>';
    bar.hidden = false;
    $('[data-drop] b').textContent = 'Déposer la nouvelle version';
    form.querySelector('[type=submit]').textContent = 'Mettre en ligne la nouvelle version';
    tab('nouveau'); window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  $('[data-vbar]').addEventListener('click', function (e) { if (e.target.closest('[data-cancel-v]')) { resetAll(); tab('dossiers'); } });
  $('[data-dmbar]').addEventListener('click', function (e) { if (e.target.closest('[data-cancel-dm]')) { var inl = nwEl && nwEl.classList.contains('inl'); lien = null; $('[data-dmbar]').hidden = true; if (inl) { resetAll(); rentrer(); render(); } } });
  var voirK = null;
  $('[data-voir]').addEventListener('click', function () { oid = voirK; oHist = false; oMore = false; filtre = 'todo'; q = ''; $('[data-q]').value = ''; jump = true; tab('dossiers'); });
  root.querySelectorAll('[data-reset]').forEach(function (b) { b.addEventListener('click', resetAll); });

  function setFile(f, saved) {
    if (!f || f.type !== 'application/pdf') { toast('Choisissez un fichier PDF.'); return; }
    file = f; curPdf = null;
    var dropT = $('[data-drop] b'); dropT.textContent = 'Lecture du devis…';
    f.arrayBuffer().then(readPdf).then(function (p) {
      var g = guess(p, f.name);
      form.reset();
      ['numero', 'client_nom', 'objet'].forEach(function (k) { if (g[k]) form[k].value = g[k]; });
      if (!form.client_nom.value && lien) form.client_nom.value = lien.societe || dmNom(lien);
      if (g.montant_ttc != null) form.montant_ttc.value = fr2(g.montant_ttc);
      var v = versionOf;
      if (v) { if (!g.client_nom) form.client_nom.value = v.client_nom; if (!g.numero) form.numero.value = v.numero; if (!g.objet && v.objet) form.objet.value = v.objet; if (v.lien_paiement) form.lien_paiement.value = v.lien_paiement; }
      form.societe.value = g.societe || (v && v.societe) || 'CENTRAL GYM';
      form.valide_jusqu.value = g.valide_jusqu || '';
      extra = { client_email: g.client_email || '', date_devis: g.date_devis || '' };
      setMt(g.montant_type, g.tva_exo);
      cautionOn(g.caution != null);
      if (g.caution != null) form.caution.value = fr2(g.caution);
      if (saved) {
        cautionOn(!!saved.cau);
        FIELDS.forEach(function (k) { if (saved.fields && saved.fields[k] != null && saved.fields[k] !== '') form[k].value = saved.fields[k]; });
        var exo = saved.extra && saved.extra.tva_exo != null ? saved.extra.tva_exo : g.tva_exo;
        extra = Object.assign({}, extra, saved.extra || {}); empNote();
        setMt(form.montant_type.value, exo);
      }
      form.paiement_carte.checked = saved && saved.extra && saved.extra.carteV ? !!saved.extra.carte : true;
      carteNote();
      ribNote(); valNote();
    }).catch(function () {
      form.reset(); cautionOn(false);
      if (versionOf) { form.client_nom.value = versionOf.client_nom; form.numero.value = versionOf.numero; form.objet.value = versionOf.objet || ''; form.societe.value = versionOf.societe; ribNote(); }
      if (!form.client_nom.value && lien) form.client_nom.value = lien.societe || dmNom(lien);
      setMt('TTC', false);
      if (saved) { cautionOn(!!saved.cau); FIELDS.forEach(function (k) { if (saved.fields && saved.fields[k] != null && saved.fields[k] !== '') form[k].value = saved.fields[k]; }); extra = saved.extra || {}; ribNote(); empNote(); setMt(form.montant_type.value, extra.tva_exo); }
      form.paiement_carte.checked = saved && saved.extra && saved.extra.carteV ? !!saved.extra.carte : true; carteNote();
      valNote(); if (!saved) toast('Lecture automatique impossible, complétez les champs.');
    }).then(function () {
      dropT.textContent = versionOf ? 'Déposer la nouvelle version' : 'Déposer le devis';
      $('[data-drop]').hidden = true; $('[data-work]').hidden = false; form.hidden = false; $('[data-done]').hidden = true;
      if (!saved && !form.client_nom.value) form.client_nom.focus();
      draftSave();
    });
  }
  /* Aperçu en grand : toutes les pages, en plein écran */
  function openZoom() {
    if (!curPdf) return;
    var doc = curPdf, ov = document.createElement('div');
    ov.className = 'cgd-zoom'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Devis en grand');
    ov.innerHTML = '<button class="zx" type="button" aria-label="Fermer">' + IC.close + '</button>';
    document.body.appendChild(ov); document.documentElement.classList.add('cgd-zoom-on');
    var key = function (e) { if (e.key === 'Escape') close(); };
    var close = function () { ov.remove(); document.documentElement.classList.remove('cgd-zoom-on'); document.removeEventListener('keydown', key); };
    document.addEventListener('keydown', key);
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('.zx')) close(); });
    ov.querySelector('.zx').focus();
    var W = Math.min(1000, window.innerWidth - 40) * Math.min(window.devicePixelRatio || 1, 2), chain = Promise.resolve();
    for (var i = 1; i <= doc.numPages; i++) (function (n) {
      chain = chain.then(function () {
        if (!ov.isConnected) return;
        return doc.getPage(n).then(function (page) {
          var v = page.getViewport({ scale: W / page.getViewport({ scale: 1 }).width });
          var c = document.createElement('canvas'); c.width = v.width; c.height = v.height; ov.appendChild(c);
          return page.render({ canvasContext: c.getContext('2d'), viewport: v }).promise;
        });
      });
    })(i);
  }
  $('[data-zoom]').addEventListener('click', openZoom);
  $('[data-pv]').addEventListener('click', openZoom);

  var drop = $('[data-drop]'), input = $('[data-file]');
  input.addEventListener('change', function () { setFile(input.files[0]); input.value = ''; });
  ['dragover', 'dragenter'].forEach(function (t) { drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.add('on'); }); });
  ['dragleave', 'drop'].forEach(function (t) { drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.remove('on'); }); });
  drop.addEventListener('drop', function (e) { setFile(e.dataTransfer.files[0]); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var err = $('[data-form-err]'), btn = form.querySelector('[type=submit]');
    if (!file) return;
    var same = !versionOf && all.filter(function (d) { return d.statut !== 'annule' && d.numero === form.numero.value.trim(); })[0];
    if (same && !confirm('Le N° ' + same.numero + ' est déjà utilisé pour ' + same.client_nom + '. Créer quand même ce devis avec le même numéro ?')) return;
    var withCau = !$('[data-cau]').hidden, c = withCau ? num(form.caution.value) : null;
    err.hidden = true; btn.disabled = true; btn.textContent = 'Création…';
    var rd = new FileReader();
    rd.onload = function () {
      var v = versionOf;
      call({
        action: v ? 'version' : 'create', id: v ? v.id : undefined, pdf_base64: rd.result, valide_jusqu: form.valide_jusqu.value,
        numero: form.numero.value.trim(), societe: form.societe.value, client_nom: form.client_nom.value.trim(),
        client_email: extra.client_email || '', objet: form.objet.value.trim(),
        date_devis: extra.date_devis || '',
        montant_ttc: num(form.montant_ttc.value), caution: c,
        lien_empreinte: c && !form.lien_empreinte.hidden ? form.lien_empreinte.value.trim() : '',
        lien_paiement: fixUrl(form.lien_paiement.value),
        montant_type: form.montant_type.value, tva_exo: !!extra.tva_exo,
        paiement_carte: revolut.indexOf(form.societe.value) !== -1 && form.paiement_carte.checked && (form.montant_type.value !== 'HT' || !!extra.tva_exo),
        empreinte_auto: revolut.indexOf(form.societe.value) !== -1, tampon_bpa: true
      }).then(function (j) {
        var numero = form.numero.value.trim();
        $('[data-done-eb]').textContent = v ? 'Version ' + j.version + ' en ligne' : 'Lien prêt';
        $('[data-done-t]').textContent = form.client_nom.value.trim();
        $('[data-done-s]').textContent = (v ? 'Même lien, rien à renvoyer. ' : '') + 'Devis ' + numero + (form.montant_ttc.value ? ' · ' + eur(num(form.montant_ttc.value)) + (form.montant_type.value === 'HT' ? ' HT' : '') : '') + (c ? ' · caution ' + eur(c) : '') + ((form.paiement_carte.checked && (form.montant_type.value !== 'HT' || !!extra.tva_exo)) || form.lien_paiement.value.trim() ? ' · paiement par carte' : '') + (form.valide_jusqu.value ? ' · valable jusqu’au ' + ddmm(form.valide_jusqu.value) : '');
        $('[data-done-url]').value = j.url;
        $('[data-wa]').href = v ? 'https://wa.me/?text=' + encodeURIComponent('Bonjour, votre devis CENTRAL GYM N° ' + numero + ' a été mis à jour. Il se signe directement en ligne, au même lien : ' + j.url) : waLink(numero, j.url);
        $('[data-wa]').textContent = v ? 'Prévenir sur WhatsApp' : 'Envoyer sur WhatsApp';
        var lm = !v && lien;
        if (lm) {
          $('[data-wa]').href = waLink(numero, j.url, null, lm.telephone); $('[data-wa]').target = tgt($('[data-wa]').href);
          var inl = nwEl && nwEl.classList.contains('inl');
          callDm({ action: 'maj', id: lm.id, devis_id: j.id, statut: 'devis' }).then(function (j2) {
            if (inl) { resetAll(); rentrer(); oid = lm.id; toast('Devis créé et rangé dans le dossier'); }
            putDm(j2.demande);
          })
            .catch(function () { toast('Devis créé, mais pas rangé dans le dossier. Reliez-le depuis la demande.'); });
        } else $('[data-wa]').target = '_blank';
        voirK = lm ? lm.id : (v ? (dms.filter(function (o) { return o.devis_id === v.id; })[0] || { id: v.id }).id : j.id);
        lien = null; $('[data-dmbar]').hidden = true;
        versionOf = null; $('[data-vbar]').hidden = true; draftClear();
        form.hidden = true; $('[data-done]').hidden = false;
        load();
      }).catch(function (x) { err.hidden = false; err.textContent = x.message; })
        .then(function () { btn.disabled = false; btn.textContent = versionOf ? 'Mettre en ligne la nouvelle version' : 'Créer le lien de signature'; });
    };
    rd.readAsDataURL(file);
  });
  $('[data-copy]').addEventListener('click', function () { navigator.clipboard.writeText($('[data-done-url]').value); toast('Lien copié'); });

  /* ---------- Suivi ---------- */
  var cache = {}, all = [], filtre = 'todo', refreshed = false, q = '', soc = '', mois = null, repli = {}, tri = 'recent', manualId = null, shown = [];
  var SOC_C = { 'CENTRAL GYM': 'Central Gym', 'FIT DEPOT': 'Fit Dépôt', 'FIT LOISIRS': 'Fit Loisirs', 'SPORT LOISIRS': 'Sport Loisirs' };
  var dOf = function (d) { return d.date_devis || String(d.created_at || '').slice(0, 10); };
  var dCourt = function (iso) { return iso ? new Date(iso + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : ''; };
  var moisLabel = function (ym) { var t = new Date(ym + '-15T12:00:00').toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }); return t.charAt(0).toUpperCase() + t.slice(1); };
  var aEncaisser = function (d) { return d.statut === 'signe' && !d.paye_at; };
  // Paiements notés à la main (acompte, solde) : déjà reçu et reste dû
  var recu = function (d) { return Math.round((d.paiements || []).reduce(function (t, p) { return t + Number(p.montant || 0); }, 0) * 100) / 100; };
  var reste = function (d) { return d.paye_at ? 0 : Math.max(0, Math.round((Number(d.montant_ttc || 0) - recu(d)) * 100) / 100); };
  var pct = function (d) { return d.montant_ttc ? Math.min(100, Math.round(recu(d) / Number(d.montant_ttc) * 100)) : 0; };
  var MODE_L = { virement: 'Virement', carte: 'Carte', cheque: 'Chèque', especes: 'Espèces' };
  var htOf = function (d) { var m = Number(d.montant_ttc || 0); return d.montant_type === 'HT' ? m : m / 1.2; };
  function payLink(d) {
    var msg = 'Bonjour, petit rappel concernant le règlement du devis CENTRAL GYM N° ' + d.numero + (d.montant_ttc != null ? ' (' + eur(d.montant_ttc) + (d.montant_type === 'HT' ? ' HT' : '') + ')' : '') + '. ' +
      (d.paiement_carte ? 'Vous pouvez le régler par carte ou par virement, directement depuis ce lien : ' : 'Les coordonnées bancaires pour le virement sont indiquées sur ce lien : ') + d.url;
    return waUrl(d, msg);
  }
  var hm = function (s) { return new Date(s).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); };
  function quand(s) {
    if (!s) return '';
    var d = new Date(s), today = new Date(); today.setHours(0, 0, 0, 0);
    var days = Math.round((today - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / DAY);
    if (days <= 0) return 'aujourd’hui, ' + hm(s);
    if (days === 1) return 'hier, ' + hm(s);
    if (days < 7) return 'il y a ' + days + ' jours';
    return 'le ' + d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  }
  function etat(d) {
    if (d.statut === 'annule') return 'annule';
    if (d.statut === 'signe') return 'signe';
    if (d.archive_at) return 'archive';
    if (d.expire) return 'expire';
    return relance(d) ? 'relance' : 'attente';
  }
  function cautionOk(d) { return ['authorised', 'completed', 'cancelled'].indexOf(d.caution_statut) !== -1; }
  function opened(d) { return d.statut === 'consulte' || d.statut === 'signe' || d.nb_ouvertures > 0; }
  function relanceLink(d) {
    var jr = joursRestants(d);
    var msg = 'Bonjour, je me permets de revenir vers vous au sujet du devis CENTRAL GYM N° ' + d.numero + (jr !== null && jr <= 2 ? ', valable jusqu’au ' + ddmm(d.valide_jusqu) : '') + '. Il se signe directement en ligne, en une minute, depuis ce lien : ' + d.url;
    return waUrl(d, msg);
  }
  var AV_C = { 'CENTRAL GYM': '#1a1a1a', 'FIT DEPOT': '#8a5a35', 'FIT LOISIRS': '#2f5d46', 'SPORT LOISIRS': '#26385e' };
  var cap = function (t) { t = String(t || ''); return t.charAt(0).toUpperCase() + t.slice(1); };
  function initiales(n) {
    var w = String(n || '').replace(/[.,'’()-]/g, ' ').split(/\s+/).filter(function (x) { return x && !/^(m|mr|mme|mlle|monsieur|madame|dr|sarl|sas|sasu|eurl|sa|sci|ste|stée|société|societe|ets|et|de|du|des|la|le|les|l|d)$/i.test(x); });
    if (!w.length) return '?';
    return ((w[0].charAt(0)) + (w[1] ? w[1].charAt(0) : w[0].charAt(1))).toUpperCase();
  }
  var avatar = function (d) { return '<i class="av" style="background:' + (AV_C[d.societe] || '#1a1a1a') + '">' + esc(initiales(d.client_nom)) + '</i>'; };
  var montant = function (d) { return eur(d.montant_ttc) + (d.montant_type === 'HT' ? '<small>HT</small>' : ''); };
  function stat(d) {
    var e = etat(d);
    if (e === 'annule') return { k: 'off', l: 'Annulé', s: '' };
    if (e === 'archive') return { k: 'off', l: 'Archivé', s: 'Le ' + ddmm(d.archive_at.slice(0, 10)) };
    if (e === 'expire') return { k: 'red', l: 'Expiré', s: 'Depuis le ' + ddmm(d.valide_jusqu) };
    if (e === 'signe') {
      var sg = 'Signé ' + quand(d.signe_at) + (d.signe_manuel ? ', à la main' : '');
      if (d.caution && d.revolut && !cautionOk(d)) return { k: 'amber', l: 'Caution en attente', s: sg };
      if (!d.paye_at && recu(d) > 0) return { k: 'blue', l: 'Acompte reçu', s: 'Reste ' + eurC(reste(d)), g: pct(d) };
      if (!d.paye_at) return { k: 'blue', l: 'À encaisser', s: sg + (d.paiement_carte ? ' · carte proposée' : '') };
      var pp = d.paiements || [];
      var p = (pp.length > 1 ? 'En ' + pp.length + ' fois, ' : d.paiement_mode === 'virement' ? (MODE_L[pp.length ? pp[0].mode : 'virement'] || 'Virement') + ', ' : 'Carte, ') + quand(d.paye_at);
      if (d.caution && !d.revolut) p += ' · caution à part';
      else if (d.caution_statut === 'cancelled') p += ' · caution libérée';
      else if (d.caution_statut === 'completed') p += ' · caution encaissée';
      return { k: 'green', l: 'Payé', s: p };
    }
    var last = opened(d) && d.derniere_ouverture ? 'Ouvert ' + quand(d.derniere_ouverture) : 'Envoyé ' + quand(d.created_at);
    if (e === 'relance') {
      var jr = joursRestants(d);
      return { k: 'amber', l: jr !== null && jr <= 2 ? (jr <= 0 ? 'Expire ce soir' : jr === 1 ? 'Expire demain' : 'Expire dans 2 jours') : 'À relancer', s: last };
    }
    if (opened(d)) return { k: 'violet', l: 'Ouvert', s: cap(quand(d.derniere_ouverture || d.consulte_at)) + (d.nb_ouvertures > 1 ? ' · ' + d.nb_ouvertures + ' fois' : '') };
    return { k: 'grey', l: 'Envoyé', s: cap(quand(d.created_at)) };
  }
  function quick(d) {
    var e = etat(d);
    if (e === 'relance') return '<a class="qa" target="' + tgt(relanceLink(d)) + '" rel="noopener" href="' + relanceLink(d) + '">' + IC.wa + 'Relancer</a>';
    if (e === 'expire') return '<button class="qa" type="button" data-act="prolonger">' + IC.clock + 'Prolonger</button>';
    if (e === 'archive') return '<button class="qa" type="button" data-act="reactiver">' + IC.refresh + 'Réactiver</button>';
    if (aEncaisser(d) && !(d.caution && d.revolut && !cautionOk(d))) return '<button class="qa" type="button" data-act="paiement_ajouter">' + IC.euro + 'Encaisser</button>';
    return '';
  }
  /* ---------- Dossiers : la demande du site et son devis, au même endroit ---------- */
  var evCache = {}, evPend = {}, oid = null, oHist = false, oMore = false, oDem = false, jump = false;
  function closeDw() { oid = null; }
  function hint(d) {
    var e = etat(d);
    if (e === 'annule') return 'Ce devis a été annulé.';
    if (e === 'archive') return 'Classé sans suite. Réactivez-le si le client revient.';
    if (e === 'expire') return 'Le lien ne fonctionne plus depuis le ' + ddmm(d.valide_jusqu) + '. Prolongez-le pour que le client puisse signer.';
    if (e === 'signe') {
      if (d.caution && d.revolut && !cautionOk(d)) return 'Signé. La caution n’est pas encore validée par la banque.';
      if (!d.paye_at && recu(d) > 0) return 'Acompte de ' + eur(recu(d)) + ' reçu. Reste ' + eur(reste(d)) + ' à encaisser.';
      if (!d.paye_at) return 'Signé. Le règlement n’est pas encore arrivé' + (d.paiement_carte ? ' : le client peut aussi payer par carte depuis son lien.' : '. Notez l’acompte ou le paiement dès qu’il arrive.');
      if (d.revolut && d.caution_statut === 'authorised') return 'Payé. La caution reste bloquée sur la carte : libérez-la au retour du matériel (Autres options).';
      return 'Tout est réglé. Rien à faire.';
    }
    if (e === 'relance') return 'Toujours pas signé. Un petit message suffit souvent à débloquer.';
    if (opened(d)) return 'Le client a ouvert le devis. On attend sa signature.';
    if (Date.now() - new Date(d.created_at) < DAY) return 'Devis prêt. Envoyez le lien au client sur WhatsApp.';
    return 'Le client n’a pas encore ouvert le lien.';
  }
  function prim(d) {
    var e = etat(d), h = '';
    var A = function (href, ic, t, c) { return '<a class="pb' + (c || '') + '" target="' + tgt(href) + '" rel="noopener" href="' + href + '">' + ic + t + '</a>'; };
    var B = function (act, ic, t, c) { return '<button class="pb' + (c || '') + '" type="button" data-act="' + act + '">' + ic + t + '</button>'; };
    if (e === 'relance') h = A(relanceLink(d), IC.wa, 'Relancer sur WhatsApp');
    else if (e === 'attente') { var neuf = !opened(d) && Date.now() - new Date(d.created_at) < DAY; h = A(waLink(d.numero, d.url, d), IC.wa, neuf ? 'Envoyer sur WhatsApp' : 'Renvoyer sur WhatsApp', neuf ? '' : ' o'); }
    else if (e === 'expire') h = B('prolonger', IC.clock, 'Prolonger de 15 jours');
    else if (e === 'archive') h = B('reactiver', IC.refresh, 'Réactiver le devis');
    else if (e === 'signe') {
      if (d.caution && d.revolut && !cautionOk(d)) h = B('caution', IC.shield, 'Actualiser la caution') + (d.paye_at ? '' : B('paiement_ajouter', IC.euro, 'Enregistrer un paiement', ' o'));
      else if (!d.paye_at) h = B('paiement_ajouter', IC.euro, recu(d) > 0 ? 'Encaisser le solde · ' + eurC(reste(d)) : 'Enregistrer un paiement') + A(payLink(d), IC.wa, recu(d) > 0 ? 'Rappeler le solde' : 'Rappeler le paiement', ' o');
    }
    return h ? '<div class="prim">' + h + '</div>' : '';
  }
  function tl(d) {
    var e = etat(d), signe = d.statut === 'signe', off = e === 'annule' || e === 'archive' || e === 'expire';
    var vu = d.nb_ouvertures > 0 || d.statut === 'consulte' || (signe && !d.signe_manuel);
    var st = [
      ['Envoyé', true, cap(quand(d.created_at))],
      ['Ouvert par le client', vu, vu ? (d.derniere_ouverture || d.consulte_at ? cap(quand(d.derniere_ouverture || d.consulte_at)) : '') + (d.nb_ouvertures > 1 ? ' · ' + d.nb_ouvertures + ' ouvertures' : '') : 'Pas encore ouvert'],
      ['Signé', signe, signe ? cap(quand(d.signe_at)) + (d.signe_manuel ? ', à la main' : '') : e === 'expire' ? 'Lien expiré le ' + ddmm(d.valide_jusqu) : d.valide_jusqu ? 'Lien valable jusqu’au ' + ddmm(d.valide_jusqu) : 'En attente'],
      ['Payé', !!d.paye_at, d.paye_at ? (d.paiement_mode === 'virement' ? 'Par virement, ' : 'Par carte, ') + quand(d.paye_at) : signe ? (d.paiement_carte ? 'Carte proposée au client, ou virement' : 'En attente du virement') : 'Après la signature']
    ];
    if (d.caution) st.push(['Caution de ' + eur(d.caution), cautionOk(d), { authorised: 'Bloquée sur la carte du client', completed: 'Encaissée', cancelled: 'Libérée' }[d.caution_statut] || (d.revolut ? 'En attente' : 'À demander à part')]);
    var nx = false;
    return '<ol class="tl' + (off ? ' off' : '') + '">' + st.map(function (x) {
      var c = x[1] ? 'on' : '';
      if (!x[1] && !nx) { nx = true; c = 'nx'; }
      return '<li class="' + c + '"><b>' + x[0] + '</b>' + (x[2] ? '<span>' + x[2] + '</span>' : '') + '</li>';
    }).join('') + '</ol>';
  }
  function opts(d, sansSuppr) {
    var e = etat(d), live = e !== 'annule' && e !== 'signe' && e !== 'archive', key = revolut.indexOf(d.societe) !== -1;
    var O = function (act, ic, t, c) { return '<button class="op' + (c || '') + '" type="button" data-act="' + act + '">' + ic + '<span>' + t + '</span></button>'; };
    var cauPrim = d.statut === 'signe' && d.caution && d.revolut && !cautionOk(d);
    return (live ? O('version', IC.file, 'Nouvelle version du devis') : '') +
      (e !== 'signe' && e !== 'annule' ? O('signe_manuel', IC.pen, 'Signé à la main : joindre le document') : '') +
      (live && d.valide_jusqu && e !== 'expire' ? O('prolonger', IC.clock, 'Prolonger de 15 jours') : '') +
      (e !== 'annule' && !d.paye_at && key ? O('carte', IC.card, d.paiement_carte ? 'Retirer le paiement par carte' : 'Proposer le paiement par carte') : '') +
      (e !== 'annule' && !d.paiement_carte && !d.paye_at && (!key || d.lien_paiement) ? O('paiement', IC.link, d.lien_paiement ? 'Modifier le lien de paiement' : 'Ajouter un lien de paiement') : '') +
      (d.paye_at && d.paiement_mode === 'virement' ? O('paye_annuler', IC.refresh, 'Annuler « payé »') : '') +
      (e === 'signe' ? O('original', IC.file, 'Devis d’origine, non signé') : '') +
      (d.revolut && !cauPrim ? O('caution', IC.shield, 'Actualiser la caution') : '') +
      (d.revolut && d.caution_statut === 'authorised' ? O('liberer', IC.unlock, 'Libérer la caution') + O('encaisser', IC.euro, 'Encaisser la caution') : '') +
      (live ? O('archiver', IC.archive, 'Archiver, sans suite') : '') +
      (sansSuppr ? '' : O('delete', IC.del, 'Supprimer le devis', ' warn'));
  }
  function evHtml(evs) {
    return evs.map(function (ev) { return '<li>' + dt(ev.at) + ' · ' + (LAB[ev.type] || esc(ev.type)) + (ev.type === 'signe' && ev.details && ev.details.nom ? ' par ' + esc(ev.details.nom) : '') + (ev.type === 'nouvelle_version' && ev.details ? ' (v' + ev.details.version + ')' : '') + (ev.type === 'prolonge' && ev.details ? ', jusqu’au ' + ddmm(ev.details.valide_jusqu) : '') + '</li>'; }).join('') || '<li>Aucun événement.</li>';
  }
  var API_DM = 'https://fnxefmhytnmjbabaamto.supabase.co/functions/v1/devis-demandes';
  function callDm(body) {
    return fetch(API_DM, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-admin-code': code }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { if (r.status === 401) { logout(); throw new Error(j.error || 'Code incorrect.'); } if (!r.ok) throw new Error(j.error || 'Erreur'); return j; }); });
  }
  var dmNom = function (d) { return [d.prenom, d.nom].filter(Boolean).join(' ') || d.societe || d.email || 'Client'; };
  var dmProd = function (d) { var p = d.produits || []; return p.length ? p.map(function (x) { return (x.qty > 1 ? x.qty + ' x ' : '') + x.title; }).join(', ') : (d.type_demande || 'Demande de devis'); };
  var dmLieu = function (d) { return [d.code_postal, d.ville].filter(Boolean).join(' ') + (d.pays && !/^france$/i.test(d.pays) ? ' · ' + d.pays : ''); };
  var dmTel = function (t) { var s = String(t || '').replace(/[^\d+]/g, ''); if (s.indexOf('00') === 0) s = '+' + s.slice(2); if (s.charAt(0) === '0') s = '+33' + s.slice(1); return s.replace(/\D/g, ''); };
  function dmBloc(d) {
    var quand2 = new Date(d.created_at).toLocaleString('fr-FR', { timeZone: 'Europe/Paris', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    var L = ['Nouvelle demande de devis (site centralgym.fr), le ' + quand2];
    L.push('Client : ' + ([d.prenom, d.nom].filter(Boolean).join(' ') || '?') + (d.societe ? ' (' + d.societe + ')' : '') + (d.profil ? ' · ' + d.profil : ''));
    if (d.telephone) L.push('Téléphone : ' + d.telephone);
    if (d.email) L.push('E-mail : ' + d.email);
    var lieu = [d.adresse, [d.code_postal, d.ville].filter(Boolean).join(' '), d.pays].filter(Boolean).join(', ');
    if (lieu) L.push('Adresse : ' + lieu);
    if ((d.produits || []).length) { L.push('Produits :'); d.produits.forEach(function (p) { L.push('- ' + (p.qty || 1) + ' x ' + p.title + (p.vendor ? ' · ' + p.vendor : '') + (p.sku ? ' · réf. ' + p.sku : '') + (p.prix ? ' · ' + p.prix + ' € (prix site)' : '') + (p.url ? ' (' + p.url + ')' : '')); }); }
    [['Type de demande', d.type_demande], ['Prestation', d.prestation], ['Délai', d.delai], ['Paiement', d.paiement], ['Période de location', d.periode_location], ['Autres besoins', d.champs && d.champs['Autres besoins']]].forEach(function (x) { if (x[1]) L.push(x[0] + ' : ' + x[1]); });
    if (d.message) L.push('Message : ' + d.message);
    if (d.champs && d.champs['Suivi WhatsApp']) L.push('Le client a choisi de suivre sa demande sur WhatsApp.');
    if (d.attente) L.push('En attente de : ' + d.attente);
    if (d.note) L.push('Mes notes : ' + d.note);
    L.push('Réf. espace devis : ' + String(d.id).slice(0, 8));
    return L.join('\n');
  }
  function dmWa(d) {
    var p = d.produits || [];
    var msg = 'Bonjour' + (d.prenom ? ' ' + d.prenom : '') + ', Jordane de CENTRAL GYM. Merci pour votre demande de devis' + (p.length ? ' (' + p[0].title + (p.length > 1 ? '…' : '') + ')' : '') + '. Je prépare votre proposition et je reviens vers vous très vite.';
    return (MOBILE ? 'https://wa.me/' + dmTel(d.telephone) + '?text=' : 'https://web.whatsapp.com/send?phone=' + dmTel(d.telephone) + '&text=') + encodeURIComponent(msg);
  }
  // Sur ordinateur, WhatsApp Web s'ouvre toujours dans le même onglet, directement sur la conversation.
  var MOBILE = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  var waT = MOBILE ? '_blank' : 'cgwa';
  function dmMail(d) {
    var p = d.produits || [];
    var su = 'Votre demande de devis CENTRAL GYM', bo = 'Bonjour' + (d.prenom ? ' ' + d.prenom : '') + ',\n\nMerci pour votre demande de devis' + (p.length ? ' (' + p.map(function (x) { return x.title; }).join(', ') + ')' : '') + '. Je prépare votre proposition et je reviens vers vous très vite.\n\nBien à vous,\nJordane\nCENTRAL GYM';
    // Sur ordinateur, l'e-mail s'ouvre dans Gmail (nouvelle fenêtre de rédaction) ; sur téléphone, dans l'app mail réglée par défaut.
    if (!MOBILE) return 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(d.email) + '&su=' + encodeURIComponent(su) + '&body=' + encodeURIComponent(bo);
    return 'mailto:' + encodeURIComponent(d.email) + '?subject=' + encodeURIComponent(su) + '&body=' + encodeURIComponent(bo);
  }
  var tgt = function (h) { return h.indexOf('web.whatsapp.com') !== -1 ? waT : '_blank'; };
  function waUrl(d, msg, tel) {
    var t = dmTel(tel || (d && telOf[d.id]) || '');
    if (!t) return 'https://wa.me/?text=' + encodeURIComponent(msg);
    return (MOBILE ? 'https://wa.me/' + t + '?text=' : 'https://web.whatsapp.com/send?phone=' + t + '&text=') + encodeURIComponent(msg);
  }
  function copier(t) {
    var old = function () { var x = document.createElement('textarea'); x.value = t; x.setAttribute('readonly', ''); x.style.cssText = 'position:fixed;opacity:0;top:0;left:0'; document.body.appendChild(x); x.select(); try { document.execCommand('copy'); } catch (e) {} x.remove(); };
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).catch(old);
    old(); return Promise.resolve();
  }
  var dms = [], dmCache = {}, dmOk = false, dvOk = false, jrn = [];
  var DM_ST = { nouvelle: ['Nouvelle', 'new'], en_cours: ['À préparer', 'blue'], devis: ['Devis envoyé', 'grey'], sans_suite: ['Sans suite', 'off'] };

  /* Un dossier = une demande (avec son devis s'il existe), ou un devis fait sans demande. */
  var dos = [], dosMap = {}, telOf = {};
  function build() {
    var pris = {};
    dos = []; dosMap = {}; telOf = {};
    dms.forEach(function (m) {
      var d = m.devis_id && cache[m.devis_id];
      if (d) { pris[d.id] = 1; if (m.telephone) telOf[d.id] = m.telephone; }
      dos.push({ k: m.id, m: m, d: d || null });
    });
    all.forEach(function (d) { if (!pris[d.id]) dos.push({ k: d.id, m: null, d: d }); });
    dos.forEach(function (x) { dosMap[x.k] = x; });
  }
  function ph(x) {
    if (x.d) return etat(x.d);
    var s = x.m.statut;
    return s === 'nouvelle' ? 'nouvelle' : s === 'sans_suite' ? 'sans_suite' : s === 'devis' ? 'hors' : 'prep';
  }
  var cauAtt = function (d) { return d.statut === 'signe' && d.caution && d.revolut && !cautionOk(d); };
  function cat(x) {
    var p = ph(x);
    if (p === 'nouvelle' || p === 'prep' || p === 'relance') return p;
    if (x.d && (aEncaisser(x.d) || cauAtt(x.d))) return 'encaisser';
    return '';
  }
  var CAP = 4;
  var CATS = [['nouvelle', 'Nouvelles demandes'], ['prep', 'Devis à préparer'], ['relance', 'À relancer'], ['encaisser', 'À encaisser']];
  var xNom = function (x) { return x.d ? x.d.client_nom : dmNom(x.m); };
  var xKey = function (x) { return x.d ? dOf(x.d) + x.d.created_at : String(x.m.created_at).slice(0, 10) + x.m.created_at; };
  /* Urgence d'un dossier à traiter : r = palier (0 le plus pressé), t = depuis quand il attend */
  function urg(x) {
    var c = cat(x), d = x.d, m = x.m, H = 36e5;
    var urgent = m && /urgent/i.test(m.delai || '');
    if (c === 'nouvelle') return { r: urgent ? 0 : 1, t: m.created_at };
    if (c === 'prep') return { r: urgent ? 2 : m.attente ? 4 : 3, t: m.created_at };
    if (c === 'relance') { var jr = joursRestants(d); return { r: d.nb_ouvertures >= 3 || (jr !== null && jr <= 2) ? 5 : 6, t: d.derniere_ouverture || d.created_at }; }
    if (c === 'encaisser') return { r: 7, t: d.signe_at || d.created_at };
    return { r: 9, t: '' };
  }
  /* Dans À faire : l'étiquette dit l'action, la ligne dessous dit pourquoi */
  function xAct(x) {
    var c = cat(x), d = x.d, m = x.m;
    if (c === 'nouvelle') return { k: 'new', l: 'Répondre', s: 'Demande reçue ' + quand(m.created_at) };
    if (c === 'prep') return { k: 'violet', l: 'Préparer le devis', s: m.attente ? 'En attente : ' + esc(m.attente) : 'Demande reçue ' + quand(m.created_at) };
    if (c === 'relance') {
      var jr = joursRestants(d);
      return { k: 'amber', l: 'Relancer', s: jr !== null && jr <= 2 ? (jr <= 0 ? 'Expire ce soir' : jr === 1 ? 'Expire demain' : 'Expire dans 2 jours') : d.nb_ouvertures >= 3 ? 'Ouvert ' + d.nb_ouvertures + ' fois, pas signé' : opened(d) ? 'Ouvert ' + quand(d.derniere_ouverture || d.consulte_at) + ', pas signé' : 'Envoyé ' + quand(d.created_at) + ', pas encore ouvert' };
    }
    if (c === 'encaisser') return cauAtt(d) ? { k: 'amber', l: 'Vérifier la caution', s: 'Signé ' + quand(d.signe_at) } : recu(d) > 0 ? { k: 'blue', l: 'Encaisser le solde', s: 'Reste ' + eurC(reste(d)), g: pct(d) } : { k: 'blue', l: 'Encaisser', s: 'Signé ' + quand(d.signe_at) + (d.paiement_carte ? ' · carte proposée' : ' · virement attendu') };
    return null;
  }
  function xStat(x) {
    if (filtre === 'todo' || filtre.indexOf('q:') === 0) { var a = xAct(x); if (a) return a; }
    if (x.d) return stat(x.d);
    var m = x.m;
    if (m.statut === 'nouvelle') return { k: 'new', l: 'Nouvelle demande', s: 'Reçue ' + quand(m.created_at) };
    if (m.statut === 'sans_suite') return { k: 'off', l: 'Sans suite', s: '' };
    if (m.statut === 'devis') return { k: 'grey', l: 'Devis envoyé', s: 'Fait hors de l’espace devis' };
    return { k: 'blue', l: 'Devis à préparer', s: m.attente ? 'En attente : ' + esc(m.attente) : 'Reçue ' + quand(m.created_at) };
  }
  function xRow(x) {
    var d = x.d, m = x.m, st = xStat(x), on = x.k === oid;
    var av = d ? avatar(d) : '<i class="av dm">' + esc(initiales(dmNom(m))) + '</i>';
    var sub = d ? (d.objet || (m ? dmProd(m) : '')) : dmProd(m);
    var quandC = d ? dCourt(dOf(d)) : quand(m.created_at);
    var c2 = d ? '<b>' + esc(d.numero) + (d.version > 1 ? '<small> · v' + d.version + '</small>' : '') + '</b><span>' + dCourt(dOf(d)) + ' · ' + esc(SOC_C[d.societe] || d.societe) + '</span>'
      : '<b>Pas encore de devis</b><span>' + esc(dmLieu(m) || 'Demande du site') + '</span>';
    var qa = d ? quick(d) : (m.telephone && m.statut !== 'sans_suite' ? '<a class="qa" target="' + waT + '" rel="noopener" href="' + dmWa(m) + '">' + IC.wa + 'WhatsApp</a>' : '');
    return '<li data-k="' + x.k + '"' + (on ? ' class="op"' : '') + '><div class="rw" aria-expanded="' + on + '">' +
      '<div class="c1">' + av + '<div><b>' + esc(xNom(x)) + (!d && m.societe && (m.prenom || m.nom) ? '<small> · ' + esc(m.societe) + '</small>' : '') + (m ? '<i class="src">Site</i>' : '') + '</b><span>' + esc(sub) + '<i class="dtm">' + (sub ? ' · ' : '') + esc(quandC) + '</i></span>' + (function () { var al = alertes(x); return al ? '<span class="als">' + al + '</span>' : ''; })() + '</div></div>' +
      '<div class="c2">' + c2 + '</div>' +
      '<div class="c3 num">' + (d ? montant(d) : (estim(m) ? '<span class="est" title="Estimation au prix du site">≈\u00a0' + eur0(estim(m)) + '</span>' : '') + '<span class="ty">' + esc(m.type_demande || m.profil || '') + '</span>') + '</div>' +
      '<div class="c4"><span class="bdg ' + st.k + '">' + st.l + '</span>' + (st.s ? '<small>' + st.s + '</small>' : '') + (st.g ? '<i class="mg"><b style="width:' + st.g + '%"></b></i>' : '') + '</div>' +
      '<div class="ac">' + qa + '<span class="chev">' + IC.chev + '</span></div>' +
    '</div>' + (on ? fiche(x) : '') + '</li>';
  }

  /* Vos propres actions sur un dossier (WhatsApp, appel, e-mail, copie pour Claude, lien copié) */
  function jOf(x) {
    return jrn.filter(function (j) { return (x.m && j.demande_id === x.m.id) || (x.d && j.devis_id === x.d.id); });
  }
  var JLAB = { whatsapp: 'Vous avez ouvert WhatsApp', relance: 'Relance ouverte sur WhatsApp', appel: 'Vous avez appelé', email: 'E-mail préparé', claude: 'Demande copiée pour Claude', lien: 'Lien du devis copié' };
  function noter(x, type) {
    var now = Date.now();
    if (jOf(x).some(function (j) { return j.type === type && now - new Date(j.at) < 120000; })) return;
    var e = { demande_id: x.m ? x.m.id : null, devis_id: x.d ? x.d.id : null, type: type, at: new Date().toISOString() };
    jrn.unshift(e);
    callDm({ action: 'journal', demande_id: e.demande_id, devis_id: e.devis_id, type: type }).catch(function () {});
  }
  /* Estimation au prix du site (produits avec un prix affiché) */
  function estim(m) {
    var t = 0; (m && m.produits || []).forEach(function (p) { if (p.prix) t += p.prix * (p.qty || 1); });
    return t;
  }
  var duree = function (ms) { var h = Math.floor(ms / 36e5); return h < 24 ? h + ' h' : Math.floor(h / 24) + ' j'; };
  /* Ce qui mérite votre attention dans la liste */
  function alertes(x) {
    var d = x.d, m = x.m, a = [];
    var mort = d && ['annule', 'archive'].indexOf(etat(d)) !== -1;
    if (m && !d && m.statut === 'nouvelle' && !jOf(x).length) {
      var att = Date.now() - new Date(m.created_at);
      if (att > 4 * 36e5) a.push('<i class="al">Sans réponse · ' + duree(att) + '</i>');
    }
    if (m && /urgent/i.test(m.delai || '') && !(d && d.statut === 'signe') && !mort && m.statut !== 'sans_suite') a.push('<i class="al alu">Urgent</i>');
    if (d && d.statut !== 'signe' && !mort && d.nb_ouvertures >= 3) a.push('<i class="al alh">Client chaud · ' + d.nb_ouvertures + ' ouvertures</i>');
    return a.join('');
  }
  /* ---------- Le dossier déplié ---------- */
  var MT = function (k, v, w) { return v ? '<div' + (w ? ' class="w"' : '') + '><dt>' + k + '</dt><dd>' + v + '</dd></div>' : ''; };
  /* ---------- Le fil du dossier : tout ce qui s'est passé, de haut en bas ---------- */
  var evRaw = {}, thumbs = {}, nwEl = null, nwHome = null;
  var when = function (s) { var d = new Date(s); return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) + ' · ' + hm(s); };
  function appareil(ua) {
    ua = String(ua || ''); if (!ua) return null;
    var mob = /iPhone|Android.*Mobile|Mobile/.test(ua);
    var dev = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? (/Mobile/.test(ua) ? 'Android' : 'Tablette Android') : /Macintosh|Mac OS X/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'PC Windows' : /Linux/.test(ua) ? 'Linux' : 'Ordinateur';
    var br = /Instagram/.test(ua) ? 'Instagram' : /FBAN|FBAV/.test(ua) ? 'Facebook' : /WhatsApp/.test(ua) ? 'WhatsApp' : /Edg\//.test(ua) ? 'Edge' : /CriOS|Chrome\//.test(ua) ? 'Chrome' : /FxiOS|Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : '';
    return { mob: mob, t: dev + (br ? ' · ' + br : '') };
  }
  function ctx(ua, lieu, moi) {
    var a = appareil(ua), h = '';
    if (a) h += '<span>' + (a.mob ? IC.mob : IC.dev) + esc(a.t) + '</span>';
    if (lieu) h += '<span>' + IC.pin + esc(lieu) + '</span>';
    if (moi) h += '<span class="moi">C’était vous</span>';
    return h ? '<p class="cx">' + h + '</p>' : '';
  }
  function demandeCorps(m, court) {
    var prods = (m.produits || []).map(function (p) {
      var meta = ['Quantité ' + (p.qty || 1), p.vendor, p.sku ? 'réf. ' + p.sku : '', p.prix ? eur0(p.prix) + ' sur le site' : ''].filter(Boolean).map(esc).join(' · ');
      var pu = sur(p.url), pi = sur(p.image);
      var t = pu ? '<a href="' + esc(pu) + '" target="_blank" rel="noopener">' + esc(p.title) + '</a>' : '<b>' + esc(p.title) + '</b>';
      return '<li>' + (pi ? '<img src="' + esc(pi) + '" alt="" loading="lazy">' : '<i class="noimg">' + IC.box + '</i>') + '<div>' + t + '<span>' + meta + '</span></div></li>';
    }).join('');
    var KV = function (k, v) { return v ? '<div><dt>' + k + '</dt><dd>' + esc(v) + '</dd></div>' : ''; };
    var es = estim(m);
    var pl = prods ? '<ul class="pr' + (court ? ' sm' : '') + '">' + prods + '</ul>' + (es && !court ? '<p class="es">Estimation au prix du site <b>≈\u00a0' + eur0(es) + '</b>' + ((m.produits || []).some(function (p) { return !p.prix; }) ? ', hors produits sur devis' : '') + '</p>' : '') : '';
    if (court) return pl + '<details class="dd"' + (oDem ? ' open' : '') + '><summary>Détails de la demande</summary>' + demandeCorps(m).replace(pl.replace(' sm', ''), '') + '</details>';
    return pl +
      '<dl class="kv">' + KV('Demande', [m.type_demande, m.prestation].filter(Boolean).join(' · ')) + KV('Délai', m.delai) + KV('Paiement', m.paiement) +
        KV('Location', m.periode_location) + KV('Autres besoins', m.champs && m.champs['Autres besoins']) + autres(m) + '</dl>' +
      (m.message ? '<p class="msg">' + esc(m.message) + '</p>' : '');
  }
  /* Tout autre champ du formulaire du site, pour ne jamais rien perdre */
  var CONNUS = ['Prénom', 'Nom', 'Société', 'Profil', 'email', 'phone', 'Adresse', 'Code postal', 'Ville', 'Pays', 'Type de demande', 'Prestation', 'Délai', 'Mode de paiement', 'Période de location', 'body', 'Demande', 'Produits', 'Liens produits', 'product_id', 'product_url', 'product_image', 'product_title', 'Autres besoins', 'Suivi WhatsApp'];
  function autres(m) {
    var c = m.champs || {};
    return Object.keys(c).filter(function (k) { return CONNUS.indexOf(k) === -1 && c[k]; }).map(function (k) { return '<div><dt>' + esc(k) + '</dt><dd>' + esc(c[k]) + '</dd></div>'; }).join('');
  }
  // Encaissement d'un devis réglé en plusieurs fois : le total, la jauge et chaque paiement
  function encaissement(d) {
    var r = recu(d), t = Number(d.montant_ttc || 0), ok = !!d.paye_at;
    return '<div class="enc' + (ok ? ' ok' : '') + '"><div class="enh"><span>' + (ok ? 'Réglé' : 'Encaissé') + '</span><b>' + pct(d) + ' %</b></div>' +
      '<p class="enm"><b>' + eurC(ok ? t : r) + '</b><span>' + (ok ? ((d.paiements || []).length > 1 ? 'en ' + d.paiements.length + ' fois' : '') : 'sur ' + eurC(t) + (d.montant_type === 'HT' ? ' HT' : '')) + '</span></p>' +
      '<i class="eng"><b style="width:' + (ok ? 100 : pct(d)) + '%"></b></i>' +
      '<ul>' + (d.paiements || []).map(function (p, i) {
        return '<li><i>' + (p.mode === 'carte' ? IC.card : IC.bank) + '</i><span>' + (i === 0 && (d.paiements.length > 1 || !ok) ? 'Acompte' : i === d.paiements.length - 1 && ok ? 'Solde' : 'Paiement') + '<small>' + ddmm(p.recu_le) + ' · ' + (MODE_L[p.mode] || 'Virement') + '</small></span><b>' + eurC(p.montant) + '</b></li>';
      }).join('') + (ok ? '' : '<li class="rs"><i>' + IC.clock + '</i><span>Reste à encaisser</span><b>' + eurC(reste(d)) + '</b></li>') + '</ul></div>';
  }
  function reglement(d) {
    if (d.statut !== 'signe' || !(d.paiements || []).length || d.montant_ttc == null) return '';
    var r = recu(d), pc = Math.min(100, Math.round(r / Number(d.montant_ttc) * 100));
    return '<div class="rg"><div class="rgt"><b>' + (d.paye_at ? 'Réglé' : 'Encaissé ' + eur(r)) + '</b><span>' + (d.paye_at ? eur(d.montant_ttc) : 'reste ' + eur(reste(d))) + '</span></div>' +
      '<div class="rgb"><i style="width:' + pc + '%"></i></div><ul>' + d.paiements.map(function (p) {
        return '<li><span>' + ddmm(p.recu_le) + ' · ' + (MODE_L[p.mode] || 'Virement') + '</span><b>' + eur(p.montant) + '</b></li>';
      }).join('') + '</ul></div>';
  }
  function devisCarte(d) {
    var e = etat(d), signe = d.statut === 'signe';
    var B = function (act, ic, t) { return '<button class="lb" type="button" data-act="' + act + '">' + ic + '<span>' + t + '</span></button>'; };
    var info = [esc(SOC_C[d.societe] || d.societe), d.caution ? 'caution ' + eur(d.caution) : !signe && d.valide_jusqu ? 'valable jusqu’au ' + ddmm(d.valide_jusqu) : ''].filter(Boolean).join(' · ');
    var th = thumbs[d.id];
    return '<div class="dc"><button class="th" type="button" data-act="voir" title="Voir le devis" data-th="' + d.id + '">' + (th ? '<img src="' + th + '" alt="">' : IC.file) + '</button>' +
      '<div class="dci"><div class="dct"><b>N° ' + esc(d.numero) + (d.version > 1 ? ' · v' + d.version : '') + '</b><span class="amt">' + montant(d) + '</span></div>' +
      '<p>' + info + '</p>' + (d.objet ? '<p class="obj">' + esc(d.objet) + '</p>' : '') +
      '<div class="lbs">' + B('voir', IC.voir, 'Voir') + B('dl', IC.dl, 'Télécharger') + B('print', IC.print, 'Imprimer') + (e !== 'annule' ? B('copy', IC.link, 'Copier le lien') : '') + '</div></div></div>';
  }
  var EVT = { acompte_recu: 'Acompte reçu', solde_recu: 'Solde reçu', paiement_retire: 'Paiement retiré', telecharge: 'PDF téléchargé par le client', paiement_ouvert: 'Page de paiement ouverte', paye: 'Payé par carte', paye_virement: 'Virement reçu', paye_annule: 'Paiement retiré', signe_manuel: 'Marqué signé à la main', prolonge: 'Validité prolongée', archive: 'Archivé, sans suite', reactive: 'Réactivé', caution_liberee: 'Caution libérée', caution_encaissee: 'Caution encaissée', carte_activee: 'Paiement par carte activé', carte_retiree: 'Paiement par carte retiré', paiement_ajoute: 'Lien de paiement ajouté', paiement_retire: 'Lien de paiement retiré', annule: 'Annulé' };
  var MINEUR = { carte_activee: 1, carte_retiree: 1, paiement_ajoute: 1, paiement_retire: 1, prolonge: 1, reactive: 1 };
  function fil(x) {
    var d = x.d, m = x.m, I = [], T = '';
    // Chaque étape garde son heure (T) : le fil mélange ensuite vos actions et celles du client, dans l'ordre
    var IT = function (c, t, at, cx, corps) { I.push({ t: T || '9', h: '<li class="' + c + '"><i class="dot"></i><div class="fh"><b>' + t + '</b>' + (at ? '<time>' + at + '</time>' : '') + '</div>' + (cx || '') + (corps ? '<div class="fb">' + corps + '</div>' : '') + '</li>' }); };
    if (m) {
      T = m.created_at;
      var wa = m.champs && m.champs['Suivi WhatsApp'];
      var cxm = ctx(m.contexte && m.contexte.ua, m.contexte && m.contexte.lieu);
      if (wa) cxm = (cxm ? cxm.replace('</p>', '') : '<p class="cx">') + '<span class="wa">' + IC.wa + 'Suit sa demande sur WhatsApp</span></p>';
      IT('', 'Demande reçue sur le site', when(m.created_at), cxm, demandeCorps(m, !!d));
    }
    jOf(x).forEach(function (j) { T = j.at; IT('me', JLAB[j.type] || j.type, when(j.at), '', ''); });
    if (d) {
      T = d.created_at;
      IT('', 'Devis envoyé', when(d.created_at), '', devisCarte(d));
      var evs = evRaw[d.id];
      if (!evs) IT('mi', 'Chargement de l’historique…', '', '', '');
      else {
        var i = 0;
        while (i < evs.length) {
          var ev = evs[i]; T = ev.at;
          if (ev.type === 'cree') { i++; continue; }
          if (ev.type === 'consulte') {
            var grp = [];
            while (i < evs.length && evs[i].type === 'consulte') grp.push(evs[i++]);
            var lignes = grp.length > 1 ? '<ul class="ol">' + grp.map(function (g) { var a = appareil(g.user_agent); return '<li>' + when(g.at) + (a ? ' · ' + esc(a.t) : '') + (g.lieu ? ' · ' + esc(g.lieu) : '') + (g.moi ? ' · <em>vous</em>' : '') + '</li>'; }).join('') + '</ul>' : '';
            var last = grp[grp.length - 1];
            IT('', grp.length > 1 ? 'Ouvert ' + grp.length + ' fois par le client' : 'Ouvert par le client', when(grp[0].at), grp.length > 1 ? '' : ctx(last.user_agent, last.lieu, last.moi), lignes);
            continue;
          }
          if (ev.type === 'signe') IT('', 'Signé' + (ev.details && ev.details.nom ? ' par ' + esc(ev.details.nom) : ''), when(ev.at), ctx(ev.user_agent, ev.lieu, ev.moi), '');
          else if (ev.type === 'nouvelle_version') IT('', 'Nouvelle version' + (ev.details && ev.details.version ? ' (v' + ev.details.version + ')' : '') + ' mise en ligne', when(ev.at), '', '');
          else if (EVT[ev.type]) IT(MINEUR[ev.type] ? 'mi' : '', EVT[ev.type] + (ev.type === 'prolonge' && ev.details ? ' jusqu’au ' + ddmm(ev.details.valide_jusqu) : '') + (ev.details && ev.details.montant && /recu|virement|retire/.test(ev.type) ? ' · ' + eurC(ev.details.montant) + (ev.details.mode ? ' par ' + (MODE_L[ev.details.mode] || 'virement').toLowerCase() : '') : ''), when(ev.at), ev.user_agent ? ctx(ev.user_agent, ev.lieu, ev.moi) : '', '');
          i++;
        }
      }
      var e = etat(d); T = '';
      if (e === 'annule' || e === 'archive') IT('off', e === 'annule' ? 'Devis annulé' : 'Classé sans suite', '', '', '');
      else if (e === 'expire') IT('nx off', 'Lien expiré le ' + ddmm(d.valide_jusqu), '', '', '');
      else if (d.statut !== 'signe') IT('nx', 'Signature du client', d.valide_jusqu ? 'avant le ' + ddmm(d.valide_jusqu) : '', '', '');
      else if (!d.paye_at && recu(d) > 0) IT('nx', 'Solde à encaisser · ' + eurC(reste(d)), '', '', '');
      else if (!d.paye_at) IT('nx', 'Règlement', '', '<p class="cx"><span>' + (d.paiement_carte ? 'Carte proposée sur son lien, ou virement' : 'Virement attendu') + '</span></p>', '');
      else if (d.revolut && d.caution_statut === 'authorised') IT('nx', 'Caution à libérer au retour du matériel', '', '', '');
      else IT('ok', 'Dossier réglé', '', '', '');
    } else if (m.statut === 'sans_suite') {
      T = '';
      IT('off', 'Classée sans suite', '', '', '');
    } else if (lien && lien.id === m.id) {
      T = '';
      IT('nx', 'Nouveau devis', '', '', '<div class="slot" data-slot></div>');
    } else {
      var lib = libres(m); T = '';
      IT('nx', m.statut === 'devis' ? 'Devis envoyé hors de l’espace devis' : 'Devis à préparer', '', '',
        '<p class="ph">' + (m.statut === 'devis' ? 'Reliez-le pour suivre la signature.' : 'Le devis apparaîtra ici dès sa création, avec son suivi.') + '</p>' +
        (lib.length ? '<label class="lier"><span>Déjà envoyé ?</span><select data-lier><option value="">Relier un devis existant…</option>' + lib.map(function (o) { return '<option value="' + o.id + '">' + esc(o.client_nom) + ' · N° ' + esc(o.numero) + (o.montant_ttc != null ? ' · ' + eur(o.montant_ttc) : '') + '</option>'; }).join('') + '</select></label>' : ''));
    }
    I.forEach(function (o, n) { o.n = n; });
    I.sort(function (a, b) { return a.t < b.t ? -1 : a.t > b.t ? 1 : a.n - b.n; });
    return '<div class="bx fl"><h5>Fil du dossier</h5><ol class="fil">' + I.map(function (o) { return o.h; }).join('') + '</ol></div>';
  }
  function clientBox(m, d) {
    var nom = [m.prenom, m.nom].filter(Boolean).join(' ') || dmNom(m);
    var sous = [m.societe, m.profil].filter(Boolean).join(' · ');
    var adr = [m.adresse, [m.code_postal, m.ville].filter(Boolean).join(' '), m.pays && !/^france$/i.test(m.pays) ? m.pays : ''].filter(Boolean).join(', ');
    var chip = m.contact_at ? '<span class="ict ok" title="Fiche créée dans vos contacts iCloud : Mac, iPhone et WhatsApp affichent son nom">' + IC.ucheck + 'Dans Contacts</span>'
      : '<button class="ict' + (m.contact_err ? ' err' : '') + '" type="button" data-dact="contact" title="Créer sa fiche dans vos contacts iCloud">' + IC.uplus + (m.contact_err ? 'Réessayer Contacts' : 'Ajouter à Contacts') + '</button>';
    var L = function (ic, v) { return v ? '<li>' + ic + '<span>' + esc(v) + '</span><button class="cp" type="button" data-cp="' + esc(v) + '" title="Copier" aria-label="Copier">' + IC.copy + '</button></li>' : ''; };
    var TL = function (href, ic, t, tg) { return '<a class="tile" target="' + tg + '" rel="noopener" href="' + href + '">' + ic + '<span>' + t + '</span></a>'; };
    var tiles = [];
    if (m.telephone) { tiles.push(TL(d ? waUrl(d, 'Bonjour' + (m.prenom ? ' ' + m.prenom : '') + ', Jordane de CENTRAL GYM. ') : dmWa(m), IC.wa, 'WhatsApp', waT)); tiles.push(TL('tel:+' + dmTel(m.telephone), IC.phone, 'Appeler', '_self')); }
    if (m.email) tiles.push(TL(dmMail(m), IC.mail, 'E-mail', MOBILE ? '_self' : '_blank'));
    return '<div class="bx cl"><div class="clh"><div><b>' + esc(nom) + '</b>' + (sous ? '<span>' + esc(sous) + '</span>' : '') + '</div>' + chip + '</div>' +
      '<ul class="co">' + L(IC.phone, m.telephone) + L(IC.mail, m.email) + L(IC.pin, adr) + '</ul>' +
      (tiles.length ? '<div class="tiles" style="grid-template-columns:repeat(' + tiles.length + ',1fr)">' + tiles.join('') + '</div>' : '') + '</div>';
  }
  function dmHint(m) {
    if (lien && lien.id === m.id) return 'Déposez le PDF du devis juste au-dessus : il sera rangé dans ce dossier, prêt à envoyer.';
    if (m.statut === 'nouvelle') return 'Nouvelle demande. Copiez-la pour Claude : il prépare le devis et le message.';
    if (m.statut === 'en_cours') return m.attente ? 'En attente de ' + esc(m.attente) + '.' : 'Devis à préparer. Quand le PDF est prêt, « Créer le devis » le range dans ce dossier.';
    if (m.statut === 'devis') return 'Devis fait hors de l’espace devis. Reliez-le dans le fil pour suivre la signature.';
    return 'Classée sans suite.';
  }
  function libres(m) {
    var nm = String(m.nom || '').toLowerCase();
    var L = all.filter(function (d) { return d.statut !== 'annule' && !dms.some(function (o) { return o.devis_id === d.id && cache[d.id]; }); });
    var sc = function (d) { return nm && String(d.client_nom || '').toLowerCase().indexOf(nm) !== -1 ? 1 : 0; };
    L.sort(function (a, b) { return sc(b) - sc(a) || (String(b.created_at) > String(a.created_at) ? 1 : -1); });
    return L.slice(0, 40);
  }
  // Barre d'actions en haut de la fiche : les trois plus utiles selon l'état du dossier, le reste dans « Plus »
  function barre(x, crea) {
    var d = x.d, m = x.m, A = [];
    var add = function (k, at, ic, t, court) { A.push({ k: k, at: at, ic: ic, t: t, c: court || t }); };
    if (d) {
      var e = etat(d), live = e !== 'annule' && e !== 'signe' && e !== 'archive', key = revolut.indexOf(d.societe) !== -1;
      var cauPrim = d.statut === 'signe' && d.caution && d.revolut && !cautionOk(d);
      if (live) add('version', 'data-act', IC.file, 'Nouvelle version du devis', 'Nouvelle version');
      if (live && d.valide_jusqu) add('prolonger', 'data-act', IC.clock, 'Prolonger de 15 jours', 'Prolonger');
      if (live) add('archiver', 'data-act', IC.archive, 'Archiver, sans suite', 'Archiver');
      if (e === 'signe' && !d.paye_at) add('paiement_ajouter', 'data-act', IC.euro, 'Enregistrer un paiement (acompte ou solde)', 'Paiement');
      if (d.revolut && d.caution_statut === 'authorised') { add('liberer', 'data-act', IC.unlock, 'Libérer la caution'); add('encaisser', 'data-act', IC.euro, 'Encaisser la caution'); }
      if (d.revolut && !cauPrim) add('caution', 'data-act', IC.shield, 'Actualiser la caution');
      if (e === 'signe') add('original', 'data-act', IC.file, 'Devis d’origine, non signé', 'Devis d’origine');
      if (e !== 'signe' && e !== 'annule') add('signe_manuel', 'data-act', IC.pen, 'Signé à la main : joindre le document', 'Signé à la main');
      if (e !== 'annule' && !d.paye_at && key) add('carte', 'data-act', IC.card, d.paiement_carte ? 'Retirer le paiement par carte' : 'Proposer le paiement par carte', d.paiement_carte ? 'Retirer la carte' : 'Paiement par carte');
      if (e !== 'annule' && !d.paiement_carte && !d.paye_at && (!key || d.lien_paiement)) add('paiement', 'data-act', IC.link, d.lien_paiement ? 'Modifier le lien de paiement' : 'Ajouter un lien de paiement', 'Lien de paiement');
      if (recu(d) > 0 || (d.paye_at && d.paiement_mode === 'virement')) add('paiement_retirer', 'data-act', IC.refresh, 'Retirer le dernier paiement noté', 'Corriger un paiement');
    }
    if (m && d) add('delier', 'data-dact', IC.link, 'Détacher le devis de la demande');
    if (m && !d && m.statut !== 'sans_suite' && !crea) add('st:sans_suite', 'data-dact', IC.archive, 'Classer sans suite');
    var Z = [];
    if (d) Z.push({ k: 'delete', at: 'data-act', ic: IC.del, t: 'Supprimer le devis' });
    if (m) Z.push({ k: 'supprimer', at: 'data-dact', ic: IC.del, t: 'Supprimer la demande' });
    if (!A.length && !Z.length) return '';
    // Sur téléphone, la 3e action passe dans le menu pour tenir sur une ligne
    var pill = function (a, i) { return '<button class="xbp' + (i === 2 ? ' x3' : '') + '" type="button" ' + a.at + '="' + a.k + '" title="' + esc(a.t) + '">' + a.ic + '<span>' + esc(a.c) + '</span></button>'; };
    var ligne = function (a, w, c) { return '<button class="op' + (w ? ' warn' : '') + (c ? ' ' + c : '') + '" type="button" ' + a.at + '="' + a.k + '">' + a.ic + '<span>' + esc(a.t) + '</span></button>'; };
    var reste = A.slice(3);
    return '<div class="xb">' + A.slice(0, 3).map(pill).join('') +
      (A.length ? '<i class="sep"></i>' : '') + '<details class="xbm"><summary class="xbp" aria-label="Plus d’actions">' + IC.more + '<span>Plus</span></summary><div class="xbl">' +
      (A[2] ? ligne(A[2], 0, 'm3') : '') + reste.map(function (a) { return ligne(a); }).join('') + ((reste.length || A[2]) && Z.length ? '<hr' + (reste.length ? '' : ' class="m3"') + '>' : '') + Z.map(function (a) { return ligne(a, 1); }).join('') +
      '</div></details></div>';
  }
  function fiche(x) {
    var d = x.d, m = x.m, main = '', crea = m && lien && lien.id === m.id && !d;
    if (d) main = prim(d);
    else if (crea) main = '';
    else if (m.statut === 'nouvelle') main = '<div class="prim"><button class="pb" type="button" data-dact="claude">' + IC.copy + 'Copier pour Claude</button><button class="pb o" type="button" data-dact="devis">' + IC.plus + 'Créer le devis</button></div>';
    else if (m.statut !== 'sans_suite') main = '<div class="prim"><button class="pb" type="button" data-dact="devis">' + IC.plus + 'Créer le devis</button><button class="pb o" type="button" data-dact="claude">' + IC.copy + 'Copier pour Claude</button></div>';
    else main = '<div class="prim"><button class="pb o" type="button" data-dact="st:en_cours">' + IC.refresh + 'Reprendre la demande</button></div>';
    var act = '<div class="bx act">' + (d && d.statut === 'signe' && (d.paiements || []).length ? encaissement(d) : '<p class="hint">' + (d ? hint(d) : dmHint(m)) + '</p>') + main + '</div>';
    var tb = barre(x, crea);
    var notes = m ? '<div class="bx nt"><h5>Mes notes</h5>' +
      '<input class="na" data-dmf="attente" maxlength="200" placeholder="En attente de… (ex. prix Care Fitness)" value="' + esc(m.attente || '') + '">' +
      '<textarea data-dmf="note" rows="2" placeholder="Notes pour ce dossier">' + esc(m.note || '') + '</textarea></div>' : '';
    return '<div class="dmx v4' + (crea ? ' crea' : '') + '">' + tb + '<div class="main">' + fil(x) + '</div>' +
      '<div class="side">' + act + (m ? clientBox(m, d) : '') + notes + '</div></div>';
  }
  /* Miniature du devis : première page, rendue une fois puis gardée */
  function miniature(d) {
    if (thumbs[d.id] !== undefined) return;
    thumbs[d.id] = '';
    call({ action: 'pdf', id: d.id, signe: d.statut === 'signe' }).then(function (j) {
      return fetch(j.url).then(function (r) { if (!r.ok) throw new Error('pdf'); return r.arrayBuffer(); })
        .then(function (buf) { return loadPdfJs().then(function (lib) { return lib.getDocument({ data: buf }).promise; }); });
    }).then(function (pdf) { return pdf.getPage(1); }).then(function (page) {
      var v = page.getViewport({ scale: 1 }), s = 180 / v.width, v2 = page.getViewport({ scale: s });
      var c = document.createElement('canvas'); c.width = v2.width; c.height = v2.height;
      return page.render({ canvasContext: c.getContext('2d'), viewport: v2 }).promise.then(function () { return c.toDataURL('image/jpeg', 0.82); });
    }).then(function (u) {
      thumbs[d.id] = u;
      var b = root.querySelector('[data-th="' + d.id + '"]'); if (b) b.innerHTML = '<img src="' + u + '" alt="">';
    }).catch(function () {});
  }
  /* Création du devis sans quitter le dossier : le formulaire « Nouveau devis » vient se placer dans le fil */
  function poser() {
    if (!nwEl) { nwEl = $('[data-pane="nouveau"] .nw'); nwHome = nwEl.parentNode; }
    var slot = root.querySelector('[data-list] [data-slot]');
    if (slot && lien) { slot.appendChild(nwEl); nwEl.classList.add('inl'); }
  }
  function rentrer() {
    if (nwEl && nwEl.parentNode !== nwHome) { nwHome.appendChild(nwEl); nwEl.classList.remove('inl'); }
  }

  /* ---------- Actions sur la demande ---------- */
  function putDm(nd) {
    if (!nd) return; var old = dmCache[nd.id], i = dms.indexOf(old);
    dmCache[nd.id] = nd; if (i !== -1) dms[i] = nd; else dms.unshift(nd);
    jump = true; render();
  }
  function majDm(id, champs, msg) {
    champs.action = 'maj'; champs.id = id;
    return callDm(champs).then(function (j) { putDm(j.demande); if (msg) toast(msg); return j; }).catch(function (x) { toast(x.message); });
  }
  var lien = null;
  function creerDevis(m) {
    var enCours = file && $('[data-done]').hidden && !$('[data-work]').hidden;
    if (enCours && !confirm('Un devis est déjà en cours' + (form.client_nom.value.trim() ? ' (' + form.client_nom.value.trim() + ')' : '') + '. L’abandonner pour celui de ' + dmNom(m) + ' ?')) return;
    resetAll();
    lien = m;
    var bar = $('[data-dmbar]');
    bar.innerHTML = 'Devis pour <b>' + esc(dmNom(m)) + '</b>, rangé dans son dossier.<button class="lk" type="button" data-cancel-dm>Annuler</button>';
    bar.hidden = false;
    oid = m.id; jump = false;
    if (m.statut === 'nouvelle') majDm(m.id, { statut: 'en_cours' }); else render();
    var sl = root.querySelector('[data-list] [data-slot]');
    if (sl) { var r = sl.getBoundingClientRect(); window.scrollTo({ top: window.scrollY + r.top - 120, behavior: 'smooth' }); }
  }
  function doDm(x, act, b) {
    var m = x.m;
    if (act === 'fermer') { oid = null; render(); return; }
    if (!m) return;
    if (act === 'claude') {
      copier(dmBloc(m)).then(function () { toast('Demande copiée : collez-la dans un chat Claude'); });
      if (m.statut === 'nouvelle') majDm(m.id, { statut: 'en_cours' });
      return;
    }
    if (act === 'contact') {
      busy(b, true);
      callDm({ action: 'contact', id: m.id }).then(function (j) { putDm(j.demande); toast(j.existant ? 'Ce client était déjà dans vos contacts' : 'Ajouté à vos contacts iCloud'); })
        .catch(function (e) { busy(b, false); toast(e.message); loadDms(); });
      return;
    }
    if (act.indexOf('st:') === 0) { var k = act.slice(3); if (k !== m.statut) majDm(m.id, { statut: k }, k === 'sans_suite' ? 'Demande classée sans suite' : k === 'en_cours' ? 'Demande reprise' : 'Statut : ' + DM_ST[k][0]); return; }
    if (act === 'devis') { creerDevis(m); return; }
    if (act === 'delier') {
      if (!confirm('Détacher le devis de la demande de ' + dmNom(m) + ' ? Ils redeviendront deux dossiers séparés.')) return;
      majDm(m.id, { devis_id: null, statut: 'en_cours' }, 'Devis détaché');
      return;
    }
    if (act === 'supprimer') {
      if (!confirm('Supprimer la demande de ' + dmNom(m) + ' ?' + (x.d ? ' Le devis, lui, est conservé.' : ' Elle disparaîtra de l’espace devis.'))) return;
      busy(b, true);
      callDm({ action: 'supprimer', id: m.id }).then(function () { oid = null; toast('Demande supprimée'); loadDms(); }).catch(function (e) { busy(b, false); toast(e.message); });
    }
  }
  function openX(k) {
    oid = oid === k ? null : k; oHist = false; oMore = false; oDem = false; jump = !!oid;
    render();
  }
  function scrollOpen() {
    var li = oid && root.querySelector('[data-list] li[data-k="' + oid + '"]');
    if (!li) return;
    var r = li.getBoundingClientRect();
    if (r.top < 70 || r.top > window.innerHeight * 0.55) window.scrollTo({ top: window.scrollY + r.top - 90, behavior: 'smooth' });
  }
  function loadDms() {
    return callDm({ action: 'list' }).then(function (j) { dms = j.demandes || []; jrn = j.journal || []; dmCache = {}; dms.forEach(function (d) { dmCache[d.id] = d; }); dmOk = true; fillSelects(); render(); })
      .catch(function (e) { dmOk = true; toast('Demandes : ' + e.message); render(); });
  }

  /* ---------- Liste des dossiers ---------- */
  function inScope(x) {
    return (!soc || (x.d && x.d.societe === soc)) && (!mois || xKey(x).slice(0, 7) === mois);
  }
  var socOk = function (x) { return !soc || (x.d && x.d.societe === soc); };
  try { repli = JSON.parse(localStorage.getItem('cg-devis-repli') || '{}') || {}; } catch (e) {}
  var moisDispo = [];
  function fillSelects() {
    build();
    var socs = SOCIETES.filter(function (x) { return all.some(function (d) { return d.societe === x; }); });
    $('[data-soc]').innerHTML = '<option value="">Toutes les sociétés</option>' + socs.map(function (x) { return '<option value="' + x + '"' + (soc === x ? ' selected' : '') + '>' + SOC_C[x] + '</option>'; }).join('');
    var ms = []; dos.forEach(function (x) { var mm = xKey(x).slice(0, 7); if (mm && ms.indexOf(mm) === -1) ms.push(mm); });
    var cm = (TODAY || new Date().toISOString()).slice(0, 7);
    if (ms.indexOf(cm) === -1) ms.push(cm);
    ms.sort().reverse(); moisDispo = ms;
    if (mois === null && TODAY) mois = cm;
  }
  function render() {
    build();
    var nouv = dos.filter(function (x) { return ph(x) === 'nouvelle'; }).length;
    var scopeAll = dos.filter(socOk), scope = dos.filter(inScope);
    var n = { todo: 0, encours: 0, signes: 0, expire: 0, archive: 0, tous: 0 }, g = { nouvelle: [], prep: [], relance: [], encaisser: [] };
    var k = { envoyes: 0, signe: 0, ca: 0 };
    scopeAll.forEach(function (x) { var c = cat(x); if (c && ph(x) !== 'annule') { n.todo++; g[c].push(x); } });
    scope.forEach(function (x) {
      var p = ph(x), d = x.d;
      if (p === 'annule') return;
      if (p === 'archive' || p === 'sans_suite') { n.archive++; if (d) k.envoyes++; return; }
      n.tous++;
      if ((d && (p === 'attente' || p === 'relance')) || p === 'hors') n.encours++;
      if (p === 'signe') n.signes++;
      if (p === 'expire') n.expire++;
      if (d) { k.envoyes++; if (p === 'signe') { k.signe++; k.ca += htOf(d); } }
    });
    var taux = k.envoyes ? Math.round(k.signe * 100 / k.envoyes) : 0;
    /* Tableau de bord : le mois choisi (le mois en cours par défaut) et l'année */
    var cm = (TODAY || new Date().toISOString()).slice(0, 7), mm = mois || cm, an = mm.slice(0, 4);
    var sg = { m: 0, mn: 0, a: 0, an: 0, enc: 0, encN: 0 };
    scopeAll.forEach(function (x) {
      var d = x.d; if (!d || d.statut !== 'signe') return;
      var sm = String(d.signe_at || '').slice(0, 7);
      if (sm === mm) { sg.m += htOf(d); sg.mn++; }
      if (sm.slice(0, 4) === an) { sg.a += htOf(d); sg.an++; }
      if (aEncaisser(d)) { sg.enc += reste(d); sg.encN++; }
    });
    var mi = mois ? moisDispo.indexOf(mois) : -1, sx = function (n2, w) { return n2 + ' ' + w + (n2 > 1 && !/s$/.test(w) ? 's' : ''); };
    var ST = function (l, v, sub, c) { return '<div class="st' + (c ? ' ' + c : '') + '"><span>' + l + '</span><b>' + v + '</b><small>' + sub + '</small></div>'; };
    $('[data-dash]').innerHTML =
      '<div class="mo"><button type="button" data-mo="1" aria-label="Mois précédent"' + (mi === moisDispo.length - 1 ? ' disabled' : '') + '>' + IC.chev + '</button>' +
        '<label><span>' + (mois ? moisLabel(mois) : 'Tous les mois') + '</span><select data-mois aria-label="Choisir le mois"><option value="">Tous les mois</option>' + moisDispo.map(function (x) { return '<option value="' + x + '"' + (mois === x ? ' selected' : '') + '>' + moisLabel(x) + '</option>'; }).join('') + '</select></label>' +
        '<button type="button" data-mo="-1" aria-label="Mois suivant"' + (mi <= 0 ? ' disabled' : '') + '>' + IC.chev + '</button></div>' +
      ST(mois ? 'Signé en ' + moisLabel(mm).split(' ')[0].toLowerCase() : 'Signé ce mois-ci', eur0(sg.m), sx(sg.mn, 'devis') + ' · HT', 'gr') +
      ST('Signé en ' + an, eur0(sg.a), sx(sg.an, 'devis') + ' · HT') +
      ST('À encaisser', eur0(sg.enc), sg.encN ? sx(sg.encN, 'devis signé') + ' non payé' + (sg.encN > 1 ? 's' : '') + ' · TTC' : 'Tout est réglé', 'bl') +
      ST('Taux de signature', taux + ' %', k.signe + ' sur ' + sx(k.envoyes, 'devis'));
    var vueTodo = filtre === 'todo' || filtre.indexOf('q:') === 0;
    $('[data-chips]').innerHTML = [['todo', 'Aujourd’hui', n.todo], ['encours', 'Devis en cours', n.encours], ['signes', 'Signés', n.signes], ['expire', 'Expirés', n.expire], ['archive', 'Archivés', n.archive], ['tous', 'Tous', n.tous]].filter(function (f) {
      return (f[0] !== 'expire' && f[0] !== 'archive') || f[2] || filtre === f[0];
    }).map(function (f) {
      var on = f[0] === 'todo' ? vueTodo : filtre === f[0];
      return '<button class="sg' + (on ? ' on' : '') + '" type="button" role="tab" aria-selected="' + on + '" data-f="' + f[0] + '">' + f[1] + '<b>' + f[2] + '</b></button>';
    }).join('');
    /* Dans « Aujourd'hui » : une puce par file, pour n'en voir qu'une */
    var QC = function (f, l, nb) { return '<button type="button" class="qc' + (filtre === f ? ' on' : '') + '" data-f="' + f + '">' + l + '<b>' + nb + '</b></button>'; };
    $('[data-per]').innerHTML = vueTodo
      ? '<div class="qcs">' + QC('todo', 'Tout', n.todo) + [['nouvelle', 'Nouvelles demandes'], ['prep', 'À préparer'], ['relance', 'À relancer'], ['encaisser', 'À encaisser']].filter(function (c) { return g[c[0]].length || filtre === 'q:' + c[0]; }).map(function (c) { return QC('q:' + c[0], c[1], g[c[0]].length); }).join('') + '</div><p class="pt">Le plus urgent en haut</p>'
      : '<p class="pt">' + (mois ? moisLabel(mois) : 'Tous les mois') + ' · <i data-nb></i></p>';
    var list = (vueTodo ? scopeAll : scope).filter(function (x) {
      var p = ph(x), d = x.d, m = x.m;
      if (p === 'annule') return false;
      if (x.k === oid) return true;
      if (q) {
        var hay = (xNom(x) + ' ' + (d ? d.numero + ' ' + (d.objet || '') + ' ' + d.societe + ' ' + (d.montant_ttc != null ? String(d.montant_ttc) + ' ' + fr2(d.montant_ttc) : '') : '') + ' ' +
          (m ? dmNom(m) + ' ' + (m.societe || '') + ' ' + dmProd(m) + ' ' + (m.ville || '') + ' ' + (m.code_postal || '') + ' ' + (m.email || '') + ' ' + (m.telephone || '') : '')).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      if (filtre === 'todo') return !!cat(x);
      if (filtre.indexOf('q:') === 0) return cat(x) === filtre.slice(2);
      if (filtre === 'archive') return p === 'archive' || p === 'sans_suite';
      if (p === 'archive' || p === 'sans_suite') return false;
      if (filtre === 'encours') return (d && (p === 'attente' || p === 'relance')) || p === 'hors';
      if (filtre === 'signes') return p === 'signe';
      if (filtre === 'expire') return p === 'expire';
      return true;
    });
    var mt = function (x) { return x.d ? Number(x.d.montant_ttc || 0) : -1; };
    list.sort(function (a, b) {
      if (tri === 'montant') return mt(b) - mt(a);
      if (vueTodo) { var ua = urg(a), ub = urg(b); return ua.r - ub.r || (ua.t < ub.t ? -1 : ua.t > ub.t ? 1 : 0); }
      var u = xKey(a), v = xKey(b);
      return tri === 'ancien' ? (u < v ? -1 : u > v ? 1 : 0) : (u < v ? 1 : u > v ? -1 : 0);
    });
    if (oid && !list.some(function (x) { return x.k === oid; })) oid = null;
    var nbEl = $('[data-per] [data-nb]'); if (nbEl) nbEl.textContent = sx(list.length, 'dossier');
    shown = list.filter(function (x) { return x.d; }).map(function (x) { return x.d; });
    var html = '';
    if (vueTodo) {
      // Une seule liste : le plus urgent en haut, une étiquette dit quoi faire
      var hors = list.filter(function (x) { return !cat(x); });
      if (hors.length) html += '<li class="grp"><b>Dossier ouvert</b><span></span></li>' + hors.map(xRow).join('');
      html += list.filter(function (x) { return !!cat(x); }).map(xRow).join('');
    } else {
      var cur = null;
      list.forEach(function (x) {
        var mm = xKey(x).slice(0, 7);
        if (tri !== 'montant' && !mois && mm !== cur) {
          cur = mm;
          var gl = list.filter(function (y) { return xKey(y).slice(0, 7) === mm; });
          var gs = gl.filter(function (y) { return y.d && y.d.statut === 'signe'; }).reduce(function (t, y) { return t + htOf(y.d); }, 0);
          html += '<li class="grp"><b>' + moisLabel(mm) + '</b><span>' + gl.length + ' dossier' + (gl.length > 1 ? 's' : '') + (gs ? ' · ' + eur0(gs) + ' HT signés' : '') + '</span></li>';
        }
        html += xRow(x);
      });
    }
    var vide = !dvOk || !dmOk ? 'Chargement…' : !dos.length ? 'Aucun dossier pour le moment. Les demandes du site et vos devis arriveront ici.' : vueTodo && !q ? 'Rien à faire ici. Tout est à jour.' : mois && !q ? 'Aucun dossier en ' + moisLabel(mois).toLowerCase() + '.' : 'Aucun dossier ici.';
    $('[data-list]').innerHTML = html || '<li class="empty">' + vide + '</li>';
    var ox = oid && dosMap[oid];
    if (ox && ox.d && !evRaw[ox.d.id] && !evPend[ox.d.id]) {
      var id = ox.d.id; evPend[id] = true;
      call({ action: 'events', id: id }).then(function (j) { evRaw[id] = j.events || []; render(); })
        .catch(function () { evRaw[id] = []; }).then(function () { evPend[id] = false; });
    }
    if (ox && ox.d) miniature(ox.d);
    if (lien) poser();
    if (jump) { jump = false; scrollOpen(); }
  }
  function load() {
    return call({ action: 'list' }).then(function (j) {
      all = j.devis; TODAY = j.today || ''; cache = {}; evCache = {}; evRaw = {}; dvOk = true; all.forEach(function (d) { cache[d.id] = d; });
      fillSelects();
      render();
      if (!refreshed) { refreshed = true; refreshCautions(); }
    }).catch(function (e) { $('[data-list]').innerHTML = '<li class="empty">' + esc(e.message) + '</li>'; });
  }
  function refreshCautions() {
    var pays = all.filter(function (d) { return d.carte_commande && !d.paye_at && d.statut === 'signe'; }).slice(0, 10);
    if (pays.length) Promise.all(pays.map(function (d) { return call({ action: 'carte_check', id: d.id }).then(function (j) { if (j.paye_at) d.paye_at = j.paye_at; }).catch(function () {}); })).then(render);
    var todo = all.filter(function (d) { return d.revolut && d.statut === 'signe' && !cautionOk(d) && d.caution_statut !== 'failed'; }).slice(0, 10);
    if (!todo.length) return;
    Promise.all(todo.map(function (d) { return call({ action: 'caution', id: d.id }).then(function (j) { d.caution_statut = j.state; }).catch(function () {}); })).then(render);
  }
  $('[data-q]').addEventListener('input', function (e) { q = e.target.value.trim().toLowerCase(); render(); });
  var pane = root.querySelector('[data-pane="dossiers"]');
  pane.addEventListener('click', function (e) {
    var t = e.target.closest('[data-qk]');
    if (t) { filtre = filtre === 'q:' + t.dataset.qk ? 'todo' : 'q:' + t.dataset.qk; oid = null; render(); return; }
    var f = e.target.closest('[data-f]');
    if (f) { filtre = f.dataset.f; if (f.closest('[data-list]')) window.scrollTo({ top: window.scrollY + $('.tbl').getBoundingClientRect().top - 90, behavior: 'smooth' }); render(); return; }
    var gb = e.target.closest('[data-g]');
    if (gb) { repli[gb.dataset.g] = !repli[gb.dataset.g]; try { localStorage.setItem('cg-devis-repli', JSON.stringify(repli)); } catch (x) {} render(); return; }
    var mo = e.target.closest('[data-mo]');
    if (mo) { var i = moisDispo.indexOf(mois) + Number(mo.dataset.mo); if (!mois) i = 0; mois = moisDispo[Math.max(0, Math.min(moisDispo.length - 1, i))] || ''; render(); }
  });
  pane.addEventListener('change', function (e) { if (e.target.matches('[data-mois]')) { mois = e.target.value; render(); } });
  $('[data-soc]').addEventListener('change', function (e) { soc = e.target.value; render(); });
  $('[data-tri]').addEventListener('change', function (e) { tri = e.target.value; render(); });
  $('[data-export]').addEventListener('click', function () {
    var cell = function (v) { v = String(v == null ? '' : v); return /[;"\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    var day = function (s) { return s ? new Date(s).toLocaleDateString('fr-FR') : ''; };
    var rows = [['Date', 'N°', 'Société', 'Client', 'Objet', 'Montant', 'HT/TTC', 'Statut', 'Signé le', 'Payé le', 'Paiement']].concat(shown.map(function (d) {
      var e = etat(d);
      return [new Date(dOf(d) + 'T12:00:00').toLocaleDateString('fr-FR'), d.numero, d.societe, d.client_nom, d.objet || '', d.montant_ttc != null ? fr2(d.montant_ttc) : '', d.montant_type || 'TTC',
        { signe: d.paye_at ? 'Payé' : 'Signé', relance: 'À relancer', attente: 'En attente', expire: 'Expiré', archive: 'Archivé', annule: 'Annulé' }[e] || e,
        day(d.signe_at), day(d.paye_at), d.paye_at ? (d.paiement_mode === 'virement' ? 'Virement' : 'Carte') : ''];
    }));
    var csv = '\ufeff' + rows.map(function (r) { return r.map(cell).join(';'); }).join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = 'Devis' + (soc ? ' ' + SOC_C[soc] : '') + (mois ? ' ' + moisLabel(mois) : '') + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    toast(shown.length + ' devis exportés');
  });
  $('[data-manfile]').addEventListener('change', function (e) {
    var f = e.target.files[0], id = manualId; e.target.value = '';
    if (!f || !id) return;
    if (['application/pdf', 'image/jpeg', 'image/png'].indexOf(f.type) === -1) { toast('Choisissez un PDF, une photo JPG ou PNG.'); return; }
    var d = cache[id] || {};
    if (!confirm('Marquer le devis ' + d.numero + ' (' + d.client_nom + ') comme signé, avec « ' + f.name + ' » comme preuve ?')) return;
    toast('Envoi du document…');
    var rd = new FileReader();
    rd.onload = function () { call({ action: 'signe_manuel', id: id, fichier: rd.result }).then(function () { toast('Devis marqué signé'); load(); }).catch(function (x) { toast(x.message); }); };
    rd.readAsDataURL(f);
  });

  function isIOS() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
  function pdfBlob(id, signe) {
    return call({ action: 'pdf', id: id, signe: signe }).then(function (j) {
      return fetch(j.url).then(function (r) { if (!r.ok) throw new Error('PDF indisponible.'); return r.blob(); })
        .then(function (b) { return URL.createObjectURL(new Blob([b], { type: 'application/pdf' })); });
    });
  }
  function busy(b, on) { if (b) b.disabled = on; }
  var LAB = { cree: 'Envoyé', consulte: 'Ouvert par le client', telecharge: 'PDF téléchargé par le client', signe: 'Signé', annule: 'Annulé', caution_liberee: 'Caution libérée', caution_encaissee: 'Caution encaissée', nouvelle_version: 'Nouvelle version mise en ligne', prolonge: 'Validité prolongée', archive: 'Archivé, sans suite', reactive: 'Réactivé', paiement_ajoute: 'Lien de paiement ajouté', paiement_retire: 'Lien de paiement retiré', paiement_ouvert: 'Paiement ouvert par le client', paye: 'Payé par carte', carte_activee: 'Paiement par carte activé', carte_retiree: 'Paiement par carte retiré', paye_virement: 'Marqué payé (virement reçu)', paye_annule: 'Paiement retiré', signe_manuel: 'Marqué signé à la main (document joint)' };
  // Échap ferme d'abord le menu « Plus » (sans refermer le dossier)
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var o = root.querySelectorAll('.xbm[open]'); if (!o.length) return;
    o.forEach(function (d) { d.removeAttribute('open'); }); e.stopImmediatePropagation(); e.preventDefault();
  }, true);
  document.addEventListener('click', function (e) {
    root.querySelectorAll('.xbm[open]').forEach(function (d) { if (!d.contains(e.target) || e.target.closest('.xbl button')) d.removeAttribute('open'); });
  });
  function fenetrePaiement(d) {
    var tot = d.montant_ttc == null ? null : Number(d.montant_ttc), deja = recu(d), rst = tot == null ? null : reste(d);
    var jour = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date());
    var vir = function (n) { return new Intl.NumberFormat('fr-FR', { minimumFractionDigits: Math.round(n * 100) % 100 ? 2 : 0, maximumFractionDigits: 2 }).format(n).replace(/\u202f|\u00a0/g, ' '); };
    var chip = function (v, t) { return '<button type="button" data-pm-v="' + v + '">' + t + '</button>'; };
    var ov = document.createElement('div');
    ov.className = 'cgd-pm'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Encaisser');
    ov.innerHTML = '<div class="pmc"><button class="pmx" type="button" data-pm-x aria-label="Fermer">' + IC.close + '</button>' +
      '<p class="pmk">' + (deja > 0 ? 'Solde' : 'Encaissement') + '</p>' +
      '<h3>' + esc(d.client_nom) + '</h3>' +
      '<p class="pms">N° ' + esc(d.numero) + (tot != null ? ' · ' + eurC(tot) + (d.montant_type === 'HT' ? ' HT' : '') : '') + (deja > 0 ? ' · déjà reçu ' + eurC(deja) : '') + '</p>' +
      '<div class="pmi"><input data-pm-m inputmode="decimal" autocomplete="off" aria-label="Montant reçu" value="' + (rst != null ? vir(rst) : '') + '"><span>€</span></div>' +
      (rst ? '<div class="pmq">' + chip(rst, deja > 0 ? 'Le solde' : 'Tout') + (deja > 0 ? '' : chip(Math.round(rst * 30) / 100, 'Acompte 30 %') + chip(Math.round(rst * 50) / 100, 'Acompte 50 %')) + '</div>' : '') +
      '<div class="pmg" role="radiogroup" aria-label="Mode de paiement">' +
        '<button type="button" class="on" data-pm-mode="virement" role="radio" aria-checked="true">' + IC.bank + '<span>Virement</span></button>' +
        '<button type="button" data-pm-mode="carte" role="radio" aria-checked="false">' + IC.card + '<span>Carte</span></button></div>' +
      '<label class="pml">Reçu le <input class="pmdt" type="date" data-pm-d value="' + jour + '" max="' + jour + '"></label>' +
      '<p class="pmn" data-pm-n></p>' +
      '<button type="button" class="pmok" data-pm-ok>' + IC.check + '<span data-pm-t>Enregistrer</span></button></div>';
    document.body.appendChild(ov);
    var inp = ov.querySelector('[data-pm-m]'), note = ov.querySelector('[data-pm-n]'), lab = ov.querySelector('[data-pm-t]'), mode = 'virement';
    var val = function () { var n = Number(String(inp.value).replace(/[\s\u00a0\u202f]/g, '').replace(',', '.')); return Number.isFinite(n) ? Math.round(n * 100) / 100 : NaN; };
    var taille = function () { inp.style.width = Math.max(2, String(inp.value).length) * 0.62 + 0.3 + 'em'; };
    var maj = function () {
      var v = val(); taille();
      ov.querySelectorAll('[data-pm-v]').forEach(function (c) { c.classList.toggle('on', Math.abs(Number(c.dataset.pmV) - v) < 0.005); });
      note.className = 'pmn';
      if (!(v > 0)) { note.textContent = ''; lab.textContent = 'Enregistrer'; return; }
      if (rst != null && v > rst + 0.009) { note.textContent = 'C’est plus que le reste dû (' + eurC(rst) + ').'; note.className = 'pmn warn'; lab.textContent = 'Enregistrer'; return; }
      var solde = rst != null && v >= rst - 0.009;
      note.textContent = rst == null ? '' : solde ? 'Le dossier sera réglé.' : 'Il restera ' + eurC(Math.round((rst - v) * 100) / 100) + ' à encaisser.';
      lab.textContent = (solde ? (deja > 0 ? 'Encaisser le solde' : 'Encaisser') : 'Enregistrer l’acompte') + ' · ' + eurC(v);
    };
    var fermer = function () { document.removeEventListener('keydown', esc1, true); ov.remove(); };
    var esc1 = function (e) { if (e.key === 'Escape') { e.stopImmediatePropagation(); fermer(); } if (e.key === 'Enter' && e.target === inp) ov.querySelector('[data-pm-ok]').click(); };
    document.addEventListener('keydown', esc1, true);
    ov.addEventListener('click', function (e) {
      if (e.target === ov || e.target.closest('[data-pm-x]')) { fermer(); return; }
      var c = e.target.closest('[data-pm-v]'); if (c) { inp.value = vir(Number(c.dataset.pmV)); maj(); return; }
      var m = e.target.closest('[data-pm-mode]');
      if (m) { mode = m.dataset.pmMode; ov.querySelectorAll('[data-pm-mode]').forEach(function (x) { x.classList.toggle('on', x === m); x.setAttribute('aria-checked', x === m ? 'true' : 'false'); }); return; }
      var ok = e.target.closest('[data-pm-ok]'); if (!ok) return;
      var v = val();
      if (!(v > 0) || (rst != null && v > rst + 0.009)) { inp.focus(); return; }
      ok.disabled = true;
      call({ action: 'paiement_ajouter', id: d.id, montant: v, mode: mode, recu_le: ov.querySelector('[data-pm-d]').value })
        .then(function (j) { fermer(); toast(j.paye ? 'Dossier réglé' : 'Acompte de ' + eurC(v) + ' enregistré · reste ' + eurC(j.reste)); load(); })
        .catch(function (x) { ok.disabled = false; oops(x); });
    });
    inp.addEventListener('input', maj);
    maj(); setTimeout(function () { inp.focus(); inp.select(); }, 30);
  }
  function doAct(act, id, b) {
    var d = cache[id] || {}, signe = d.statut === 'signe';
    var oops = function (x) { toast(x.message); };
    var done = function (j) { d.caution_statut = j.state; render(); toast('Caution : ' + j.label); };
    if (act === 'voir' || act === 'original') {
      var w = window.open('', '_blank');
      busy(b, true);
      pdfBlob(id, act === 'voir' && signe).then(function (u) { if (w) w.location.href = u; else location.href = u; })
        .catch(function (x) { if (w) w.close(); oops(x); }).then(function () { busy(b, false); });
    }
    if (act === 'dl') {
      busy(b, true);
      call({ action: 'pdf', id: id, signe: signe }).then(function (j) { var a = document.createElement('a'); a.href = j.url; document.body.appendChild(a); a.click(); a.remove(); })
        .catch(oops).then(function () { busy(b, false); });
    }
    if (act === 'print') {
      var w2 = isIOS() ? window.open('', '_blank') : null;
      busy(b, true);
      pdfBlob(id, signe).then(function (u) {
        if (w2) { w2.location.href = u; return; }
        var old = document.getElementById('cg-print'); if (old) old.remove();
        var f = document.createElement('iframe'); f.id = 'cg-print';
        f.style.cssText = 'position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0';
        f.onload = function () { setTimeout(function () { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (x) { window.open(u, '_blank'); } }, 300); };
        f.src = u; document.body.appendChild(f);
      }).catch(oops).then(function () { busy(b, false); });
    }
    if (act === 'delete') {
      var msg = signe
        ? 'Supprimer définitivement le devis ' + d.numero + ' ? Il est signé : le PDF signé et la preuve de signature seront effacés.'
        : 'Supprimer le devis ' + d.numero + ' (' + d.client_nom + ') ? Le lien de signature ne fonctionnera plus.';
      if (!confirm(msg)) return;
      busy(b, true);
      call({ action: 'delete', id: id }).then(function () { toast('Devis supprimé'); load(); }).catch(function (x) { busy(b, false); oops(x); });
      return;
    }
    if (act === 'copy') { navigator.clipboard.writeText(d.url); toast('Lien copié'); }
    if (act === 'version') { startVersion(d); return; }
    if (act === 'paiement') {
      var lp = prompt('Lien de paiement proposé au client après sa signature (laisser vide pour le retirer) :', d.lien_paiement || '');
      if (lp === null) return;
      call({ action: 'paiement', id: id, lien_paiement: fixUrl(lp) }).then(function (j) { toast(j.lien_paiement ? 'Lien de paiement enregistré' : 'Lien de paiement retiré'); load(); }).catch(oops);
      return;
    }
    if (act === 'paiement_ajouter') { fenetrePaiement(d); return; }
    if (act === 'paiement_retirer') {
      var pl = (d.paiements || [])[(d.paiements || []).length - 1];
      if (!confirm('Retirer le dernier paiement noté' + (pl ? ' (' + eur(pl.montant) + ' du ' + ddmm(pl.recu_le) + ')' : '') + ' sur le devis ' + d.numero + ' ?')) return;
      busy(b, true);
      call({ action: 'paiement_retirer', id: id }).then(function () { toast('Paiement retiré'); load(); }).catch(function (x) { busy(b, false); oops(x); });
      return;
    }
    if (act === 'paye' || act === 'paye_annuler') {
      var ann = act === 'paye_annuler';
      if (!confirm(ann ? 'Retirer « payé » du devis ' + d.numero + ' ?' : 'Le virement du devis ' + d.numero + ' (' + eur(d.montant_ttc) + ') est bien arrivé sur le compte ' + d.societe + ' ?')) return;
      busy(b, true);
      call({ action: 'marquer_paye', id: id, annuler: ann }).then(function () { toast(ann ? 'Paiement retiré' : 'Devis marqué payé'); load(); }).catch(function (x) { busy(b, false); oops(x); });
      return;
    }
    if (act === 'signe_manuel') { manualId = id; $('[data-manfile]').click(); return; }
    if (act === 'carte') {
      var on = !d.paiement_carte;
      if (!on && !confirm('Retirer le paiement par carte de ce devis ?')) return;
      busy(b, true);
      call({ action: 'carte', id: id, on: on }).then(function () { toast(on ? 'Paiement par carte activé' : 'Paiement par carte retiré'); load(); }).catch(function (x) { busy(b, false); oops(x); });
      return;
    }
    if (act === 'archiver' || act === 'reactiver') { busy(b, true); call({ action: act, id: id }).then(function () { toast(act === 'archiver' ? 'Devis archivé' : 'Devis réactivé'); load(); }).catch(function (x) { busy(b, false); oops(x); }); return; }
    if (act === 'prolonger') { busy(b, true); call({ action: 'prolonger', id: id, jours: 15 }).then(function (j) { toast('Valable jusqu’au ' + ddmm(j.valide_jusqu)); load(); }).catch(function (x) { busy(b, false); oops(x); }); return; }
    if (act === 'cancel' && confirm('Annuler ce devis ? Le lien de signature ne fonctionnera plus.')) call({ action: 'cancel', id: id }).then(function () { toast('Devis annulé'); load(); }).catch(oops);
    if (act === 'caution') call({ action: 'caution', id: id }).then(done).catch(oops);
    if (act === 'liberer' && confirm('Libérer la caution ? Le montant bloqué sera rendu au client.')) call({ action: 'caution_liberer', id: id }).then(done).catch(oops);
    if (act === 'encaisser') {
      var m = prompt('Montant à encaisser sur la caution, en euros (maximum ' + eur(d.caution) + ') :');
      if (m && confirm('Encaisser ' + m + ' € sur la carte du client ? Cette opération est définitive.')) call({ action: 'caution_encaisser', id: id, montant: m }).then(done).catch(oops);
    }
  }
  var lst = $('[data-list]');
  lst.addEventListener('click', function (e) {
    var li = e.target.closest('li[data-k]'); if (!li) return;
    var x = dosMap[li.dataset.k]; if (!x) return;
    var cp = e.target.closest('[data-cp]');
    if (cp) { copier(cp.dataset.cp).then(function () { cp.classList.add('ok'); cp.innerHTML = IC.check; setTimeout(function () { cp.classList.remove('ok'); cp.innerHTML = IC.copy; }, 1400); toast('Copié'); }); return; }
    var b = e.target.closest('[data-act]');
    if (b) { if (x.d) doAct(b.dataset.act, x.d.id, b); return; }
    var c = e.target.closest('[data-dact]');
    if (c) { doDm(x, c.dataset.dact, c); return; }
    if (e.target.closest('a,input,textarea,select,label,summary') || !e.target.closest('.rw')) return;
    openX(x.k);
  });
  // Chaque action vers le client s'inscrit dans le fil du dossier
  lst.addEventListener('click', function (e) {
    var li = e.target.closest('li[data-k]'), x = li && dosMap[li.dataset.k]; if (!x) return;
    var a = e.target.closest('a[href]'), t = '';
    if (a) { var h = a.getAttribute('href'); t = /whatsapp\.com|wa\.me/.test(h) ? (/relanc/i.test(a.textContent) ? 'relance' : 'whatsapp') : h.indexOf('tel:') === 0 ? 'appel' : (h.indexOf('mailto:') === 0 || h.indexOf('mail.google.com') !== -1) ? 'email' : ''; }
    else if (e.target.closest('[data-dact="claude"]')) t = 'claude';
    else if (e.target.closest('[data-act="copy"]')) t = 'lien';
    if (t) { noter(x, t); if (oid === x.k) setTimeout(render, 400); }
  }, true);
  lst.addEventListener('change', function (e) {
    var li = e.target.closest('li[data-k]'), x = li && dosMap[li.dataset.k]; if (!x || !x.m) return;
    var f = e.target.closest('[data-dmf]');
    if (f) { var ch = {}; ch[f.dataset.dmf] = f.value; majDm(x.m.id, ch, 'Enregistré'); return; }
    var s2 = e.target.closest('[data-lier]');
    if (s2 && s2.value) majDm(x.m.id, { devis_id: s2.value, statut: 'devis' }, 'Devis rangé dans le dossier');
  });
  lst.addEventListener('toggle', function (e) { var t = e.target; if (t.classList && t.classList.contains('hist')) oHist = t.open; if (t.classList && t.classList.contains('more')) oMore = t.open; if (t.classList && (t.classList.contains('dem') || t.classList.contains('dd'))) oDem = t.open; }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && oid && !document.querySelector('.cgd-zoom')) { oid = null; render(); } });

  /* ---------- Navigation et connexion ---------- */
  function tab(t) {
    if (t !== 'nouveau' && t !== 'reglages') t = 'dossiers';
    if (t === 'nouveau') rentrer();
    root.querySelectorAll('[data-pane]').forEach(function (p) { p.hidden = p.dataset.pane !== t; });
    root.querySelectorAll('[data-tab]').forEach(function (b) { b.classList.toggle('on', b.dataset.tab === t); b.setAttribute('aria-selected', b.dataset.tab === t); });
    try { history.replaceState(null, '', '#' + t); } catch (e) {}
    if (t === 'dossiers' && code) { load(); loadDms(); }
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tab],[data-goto]'); if (!b) return;
    if (b.dataset.tab === 'nouveau') {
      // « Nouveau devis » doit toujours mener à un devis vierge : après une création, on repart de zéro ;
      // si un devis est en cours, un second appui propose de l'abandonner.
      var pn = root.querySelector('[data-pane="nouveau"]'), enCours = file && $('[data-done]').hidden && !$('[data-work]').hidden;
      if (!$('[data-done]').hidden) resetAll();
      else if (enCours && !pn.hidden) {
        if (confirm('Abandonner le devis en cours' + (form.client_nom.value.trim() ? ' (' + form.client_nom.value.trim() + ')' : '') + ' et en commencer un nouveau ?')) resetAll();
        return;
      } else if (enCours) toast((versionOf ? 'Nouvelle version en cours' : 'Devis en cours') + (form.client_nom.value.trim() ? ' : ' + form.client_nom.value.trim() : '') + '. Appuyez à nouveau sur « Nouveau devis » pour repartir de zéro.');
    }
    tab(b.dataset.tab || b.dataset.goto); window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  setInterval(function () {
    var p = root.querySelector('[data-pane="dossiers"]');
    if (code && p && !p.hidden && !document.hidden && !oid) { load(); loadDms(); }
  }, 45000);
  function enter() {
    return call({ action: 'check' }).then(function (j) { revolut = j.revolut || []; carteNote(); view('app'); tab(location.hash.slice(1)); loadRibs().catch(function () {}); draftRestore(); });
  }
  $('[data-login]').addEventListener('submit', function (e) {
    e.preventDefault();
    code = e.target.code.value.trim();
    var rem = e.target.rem.checked;
    enter().then(function () { try { (rem ? localStorage : sessionStorage).setItem(KEY, code); } catch (x) {} })
      .catch(function () { var er = $('[data-login-err]'); er.hidden = false; er.textContent = 'Code incorrect.'; view('login'); });
  });
  $('[data-logout]').addEventListener('click', logout);
  if (code) enter().catch(logout); else view('login');
})();
