/* Team task board built on Tickly: one list per person. */
window.TEAM=true;
var CSS="\n:host{\n  --bg:#EDF0F3; --surface:#FFFFFF; --ink:#18222D; --muted:#5B6878; --line:#D5DBE2;\n  --accent:#946000; --accent-ink:#FFFFFF; --ring-track:#DDE2E8;\n  --start:#C98A12; --during:#2F6FB3; --end:#6A4FB0; --danger:#B3261E; --ok:#27704A;\n  --field:#F6F8FA;\n  color-scheme:light;\n  box-sizing:border-box;\n  padding-top:env(safe-area-inset-top,0px);\n  padding-bottom:env(safe-area-inset-bottom,0px);\n}\n@media (prefers-color-scheme: dark){\n  :host(:not([data-theme=\"light\"])){\n    --bg:#12171D; --surface:#1B222B; --ink:#E6EBF0; --muted:#97A3B1; --line:#2D3743;\n    --accent:#E8AE3C; --accent-ink:#1A1405; --ring-track:#2A333E;\n    --start:#E8AE3C; --during:#6EA8E6; --end:#A994E6; --danger:#F08A80; --ok:#6CC795;\n    --field:#151B22; color-scheme:dark;\n  }\n}\n:host([data-theme=\"dark\"]){\n  --bg:#12171D; --surface:#1B222B; --ink:#E6EBF0; --muted:#97A3B1; --line:#2D3743;\n  --accent:#E8AE3C; --accent-ink:#1A1405; --ring-track:#2A333E;\n  --start:#E8AE3C; --during:#6EA8E6; --end:#A994E6; --danger:#F08A80; --ok:#6CC795;\n  --field:#151B22; color-scheme:dark;\n}\n*,*::before,*::after{box-sizing:inherit}\n:host{scroll-padding-top:env(safe-area-inset-top,0px);}\n.tk-body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 \"Figtree\",system-ui,-apple-system,\"Segoe UI\",sans-serif;-webkit-font-smoothing:antialiased}\n.wrap{max-width:640px;margin:0 auto;padding:28px 18px 64px}\nbutton,input,select{font:inherit;color:inherit}\nbutton{cursor:pointer}\n:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n\n/* header */\n.top{display:flex;align-items:center;gap:20px;margin-bottom:22px}\n.ring{flex:0 0 auto;position:relative;width:96px;height:96px}\n.ring svg{width:96px;height:96px;transform:rotate(-90deg)}\n.ring .track{stroke:var(--ring-track)}\n.ring .bar{stroke:var(--accent);transition:stroke-dashoffset .5s ease}\n.ring .num{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:\"Bricolage Grotesque\",\"Figtree\",system-ui,sans-serif;line-height:1}\n.ring .num b{font-size:26px;font-weight:700}\n.ring .num span{font-size:12px;color:var(--muted);margin-top:4px}\n.date h1{margin:0;font-family:\"Bricolage Grotesque\",\"Figtree\",system-ui,sans-serif;font-weight:700;font-size:clamp(26px,6vw,34px);line-height:1.08;letter-spacing:-.01em}\n.date p{margin:6px 0 0;color:var(--muted);font-size:15px}\n.toolbar{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px}\n.btn{border:1px solid var(--line);background:var(--surface);border-radius:10px;padding:9px 14px;font-weight:600;font-size:15px}\n.btn:hover{border-color:var(--muted)}\n.btn.primary{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}\n.btn.small{padding:5px 10px;font-size:14px;border-radius:8px}\n.btn.danger{color:var(--danger)}\n.btn:disabled{opacity:.45;cursor:default}\n.note{font-size:14px;color:var(--muted);background:var(--surface);border:1px dashed var(--line);border-radius:10px;padding:10px 12px;margin-bottom:16px}\n.note[hidden]{display:none}\n[hidden]{display:none!important}\n\n/* sections */\n.sec{margin-bottom:22px}\n.sec h2{display:flex;align-items:center;gap:9px;margin:0 0 8px;font-size:15px;font-weight:600;color:var(--muted)}\n.sec h2 i{width:10px;height:10px;border-radius:50%;background:var(--c)}\n.sec h2 em{font-style:normal;margin-left:auto;font-weight:500;font-size:14px}\n.list{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--c);border-radius:12px;overflow:hidden}\n.item{display:flex;align-items:center;gap:12px;padding:13px 14px;border-top:1px solid var(--line);cursor:pointer;user-select:none}\n.item:first-child{border-top:0}\n.item input{appearance:none;-webkit-appearance:none;flex:0 0 auto;width:24px;height:24px;margin:0;border:2px solid var(--muted);border-radius:7px;display:grid;place-content:center;cursor:pointer;background:transparent}\n.item input:checked{background:var(--c);border-color:var(--c)}\n.item input:checked::after{content:\"\";width:12px;height:6px;border-left:2.5px solid var(--surface);border-bottom:2.5px solid var(--surface);transform:translateY(-2px) rotate(-45deg)}\n.item .t{flex:1;min-width:0;overflow-wrap:anywhere}\n.item.started input{border-color:var(--c)}\n.item.started input::after{content:\"\";width:11px;height:3px;border-radius:2px;background:var(--c)}\n.pill{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:transparent;border-radius:999px;padding:4px 11px;font-size:13px;font-weight:600;color:var(--muted)}\n.pill:hover{border-color:var(--muted)}\n.pill.on{border:1.5px solid var(--c);color:var(--ink);background:var(--field)}\n.pill.on::before{content:\"\";width:7px;height:7px;border-radius:50%;background:var(--c)}\n.item.done .t{color:var(--muted)}\n.item.done .tn{text-decoration:line-through;text-decoration-thickness:1px}\n.t .tn{display:block}\n.item:has(.notes){align-items:flex-start}\n.notes{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:14px;line-height:1.45;color:var(--muted);white-space:pre-line;overflow-wrap:anywhere;margin-top:3px}\n.notes.open{display:block;-webkit-line-clamp:unset}\n.notes a{color:var(--during);text-decoration:underline}\n.more{border:0;background:none;padding:2px 0;margin-top:2px;font-size:13px;font-weight:600;color:var(--ink);text-decoration:underline;cursor:pointer}\n.eitem .notes{margin:2px 0 4px}\ntextarea.in{min-height:76px;resize:vertical;line-height:1.45}\n.rems{display:grid;gap:8px;margin:-6px 0 18px}\n.rem{display:flex;gap:10px;align-items:flex-start;background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:10px;padding:10px 12px;font-size:15px;overflow-wrap:anywhere}\n.rem svg{flex:0 0 auto;margin-top:3px;color:var(--accent)}\n.rem b{font-weight:600}\n.rem a{color:var(--during)}\n.rem>span.rtext{flex:1 1 200px;min-width:0}\n.rem{flex-wrap:wrap;align-items:center}\n.remside{display:flex;align-items:center;gap:10px;margin-left:auto;flex-wrap:wrap}\n.remmeta{font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums}\n.rem.late{border-left-color:var(--danger)}\n.rem.late .remmeta{color:var(--danger);font-weight:600}\n.rem.late svg{color:var(--danger)}\n.remrow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 0;border-top:1px solid var(--line)}\n.remrow:first-child{border-top:0;padding-top:0}\n.remrow .rt{flex:1 1 180px;min-width:0;overflow-wrap:anywhere}\n#remList:not(:empty){margin-bottom:12px}\n.upcoming{margin-top:8px;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:0 14px}\n.upcoming summary{cursor:pointer;padding:12px 0;font-weight:600;display:flex;align-items:center;gap:10px;list-style:none}\n.upcoming summary::-webkit-details-marker{display:none}\n.upcoming summary::before{content:\"\";flex:0 0 auto;width:7px;height:7px;border-right:2px solid var(--muted);border-bottom:2px solid var(--muted);transform:rotate(-45deg);transition:transform .2s}\n.upcoming[open] summary::before{transform:rotate(45deg) translate(-2px,-2px)}\n.upcoming summary em{margin-left:auto;font-style:normal;font-weight:500;font-size:14px;color:var(--muted)}\n.upday{padding:10px 0;border-top:1px solid var(--line)}\n.upday h4{margin:0 0 6px;font-size:14px;font-weight:600;color:var(--muted)}\n.upday ul{margin:0;padding:0;list-style:none;display:grid;gap:4px}\n.upday li{display:flex;gap:9px;align-items:baseline;font-size:15px;overflow-wrap:anywhere}\n.upday li i{flex:0 0 auto;width:8px;height:8px;border-radius:50%;background:var(--c)}\n.upempty{color:var(--muted);font-size:14px;padding:0 0 12px;margin:0}\n@media (prefers-reduced-motion:reduce){.upcoming summary::before{transition:none}}\n/* missed */\n.missed{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--danger);border-radius:12px;padding:12px 14px;margin-bottom:22px}\n.missed h2{margin:0 0 6px;font-size:15px;font-weight:600;color:var(--danger);display:flex;align-items:center;gap:8px}\n.missed h2 em{font-style:normal;margin-left:auto;color:var(--muted);font-weight:500;font-size:14px}\n.mrow{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;padding:9px 0;border-top:1px solid var(--line)}\n.missed h2+.mrow{border-top:0}\n.mrow i{flex:0 0 auto;width:8px;height:8px;border-radius:50%;background:var(--c)}\n.mrow .mt{flex:1 1 200px;min-width:0;overflow-wrap:anywhere}\n.mrow .mt small{display:block;color:var(--muted);font-size:13px}\n.mmore{color:var(--muted);font-size:14px;margin:6px 0 0}\n.mbtns{display:flex;gap:6px;margin-left:auto}\n.mfoot{display:flex;justify-content:flex-end;flex-wrap:wrap;align-items:center;gap:8px;padding-top:10px;margin-top:4px;border-top:1px solid var(--line);font-size:14px}\n/* history */\n.hist{margin-top:12px}\n.hday{border-top:1px solid var(--line)}\n.hday>summary{padding:10px 0;cursor:pointer;display:flex;align-items:center;gap:10px;font-size:15px;list-style:none}\n.hday>summary::-webkit-details-marker{display:none}\n.hday>summary em{margin-left:auto;font-style:normal;color:var(--muted);font-size:14px}\n.hday ul{list-style:none;margin:0 0 10px;padding:0;display:grid;gap:5px}\n.hday li{display:flex;gap:10px;align-items:baseline;font-size:15px;overflow-wrap:anywhere}\n.hday li b{flex:0 0 104px;white-space:nowrap;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.03em}\n.st-done{color:var(--ok)}.st-late{color:var(--accent)}.st-miss{color:var(--danger)}.st-prog{color:var(--during)}\n.okmsg{color:var(--ok);font-size:14px;margin-top:8px}\n.okmsg:empty{display:none}\n.sethd{margin:-4px 0 6px;font-size:15px;font-weight:600}\n#bkPanel .sethd+.themewrap+.sethd{margin-top:8px}\n.appver{text-align:center;font-size:12px;color:var(--muted);margin:18px 0 0}\n.cfm{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.5);display:grid;place-items:center;padding:20px}\n.cfmbox{width:100%;max-width:380px;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:16px;padding:20px;box-shadow:0 20px 50px rgba(0,0,0,.35)}\n.cfmbox h3{margin:0 0 6px;font-family:\"Bricolage Grotesque\",\"Figtree\",system-ui,sans-serif;font-size:19px;overflow-wrap:anywhere}\n.cfmbox p{margin:0 0 18px;color:var(--muted);font-size:14.5px;line-height:1.45}\n.cfmbox .actions{justify-content:flex-end}\n.btn.redfill{background:#C62828;border-color:#C62828;color:#fff}\n.btn.redfill:hover{background:#B71C1C;border-color:#B71C1C}\n#impConfirm{display:none}\n\n.lastw{font-size:12px;color:var(--muted);margin-left:8px;white-space:nowrap}\n.msteps{list-style:none;margin:5px 0 0;padding:0;display:grid;gap:3px;font-size:13px;color:var(--muted)}\n.msteps li{display:flex;gap:7px;align-items:baseline}\n.msteps li::before{content:\"\";flex:0 0 auto;width:10px;height:10px;border:1.5px solid var(--muted);border-radius:3px;transform:translateY(1px)}\n.themewrap{margin-left:auto;align-self:flex-start;flex:0 0 auto;display:flex;justify-content:flex-end}\n.themesw{display:inline-flex;background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:3px;gap:2px}\n.themesw button{border:0;background:transparent;border-radius:999px;padding:5px 12px;font-size:13px;font-weight:600;color:var(--muted)}\n.themesw button:hover{color:var(--ink)}\n.themesw button[aria-checked=\"true\"]{background:var(--accent);color:var(--accent-ink)}\n@media (max-width:560px){.top{flex-wrap:wrap;row-gap:10px}.themewrap{order:-1;flex-basis:100%}}\n.top .date{flex:1 1 0;min-width:0}\n\n.pin{color:var(--accent);margin-right:4px}\n.lastdone{display:block;font-size:13px;color:var(--muted);margin:-4px 0 8px}\n.lastdone.bad{color:var(--danger)}\n.oftenmiss{margin:-6px 0 12px;font-size:14px;color:var(--danger)}\n.linkbtn2{border:0;background:none;padding:2px 0;margin-top:10px;font-size:14px;font-weight:600;color:var(--ink);text-decoration:underline;cursor:pointer}\n\n.tmenu{position:relative;display:inline-block}\n.tmenu .lmenu{left:0;right:auto;min-width:260px}\n.chev2{display:inline-block;margin-left:7px;width:7px;height:7px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translateY(-3px)}\n.lmenu .mt{display:flex;flex-direction:column;gap:2px;text-align:left}\n.lmenu .mt b{font-weight:600}\n.lmenu .mt small{font-size:12.5px;color:var(--muted);font-weight:400;line-height:1.35}\n.lmenu button:disabled{opacity:.45;cursor:default}\n.skip{display:inline-block;margin-top:3px;font-size:12px;font-weight:600;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:0 8px}\n.item.skipped .tn{color:var(--muted)}\n.item.skipped{cursor:default}\n.item.skipped .t{opacity:.62}\n.item.skipped input{opacity:.4;pointer-events:none;cursor:default}\n.item.skipped .step{pointer-events:none}\n.item.skipped .steps,.item.skipped .sprog{opacity:.55}\n.st-skip{color:var(--muted)}\n.offhint{font-size:12px;color:var(--muted);margin-left:2px}\n\n.etag{display:inline-flex;align-items:center;gap:5px;margin-left:8px;font-size:12px;font-weight:600;border-radius:999px;padding:0 8px;vertical-align:2px}\n.etag.prog{color:var(--c);border:1px solid var(--c)}\n.etag.prog::before{content:\"\";width:6px;height:6px;border-radius:50%;background:var(--c)}\n.etag.done{color:var(--ok);border:1px solid var(--ok)}\n.wkin{padding:0 0 14px}\n.wkin p.wsub{margin:0 0 12px;color:var(--muted);font-size:14px}\n#tSearchBtn{display:grid;place-items:center;padding:0 12px}\n\n.rgh{display:flex;align-items:center;gap:8px;margin:10px 0 4px;font-size:13px;font-weight:600;color:var(--muted)}\n.rgh i{width:8px;height:8px;border-radius:50%;background:var(--c)}\n.rgh em{margin-left:auto;font-style:normal;font-weight:500}\n\n/* undo */\n.undo{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:40;display:flex;align-items:center;gap:12px;background:var(--ink);color:var(--surface);padding:10px 12px 10px 16px;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.3);max-width:calc(100vw - 32px);font-size:15px}\n.undo .btn{background:transparent;color:var(--surface);border-color:var(--surface)}\n/* edit tools */\n.etools{display:flex;gap:8px;margin-bottom:12px;align-items:center}\n.etools .in{flex:1 1 auto;min-width:0}\n.bulkbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-bottom:12px;position:sticky;top:calc(8px + env(safe-area-inset-top,0px));z-index:5}\n.bulkbar select.in{width:auto;min-height:36px;padding:5px 8px;font-size:14px}\n.selbox{flex:0 0 auto;width:22px;height:22px;margin:8px 6px 0 2px;accent-color:var(--accent)}\n.movepick{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:14px;width:100%;margin-top:6px}\n.movepick select.in{width:auto;min-height:34px;padding:4px 8px}\n/* days off */\n.dayacts{display:flex;gap:10px;margin:2px auto 0;max-width:420px}.dayacts .btn{flex:1 1 0;min-height:44px;justify-content:center}\n.dayclosed .sec{opacity:.5;pointer-events:none}\n.endbar{grid-column:1/-1;display:flex;justify-content:center;margin:6px 0 26px}.endbar .btn{width:100%;max-width:420px;min-height:46px;justify-content:center}\n#endSheet .cfmbox{max-width:420px}\n#endSheet .esbtns{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:3px}\n#endSheet .btn{min-height:46px;justify-content:center;width:100%}\n#endSheet .escx{display:flex;margin-top:10px;padding:0 3px}\n@media (max-width:599px){#endSheet{align-items:end;padding:0}#endSheet .cfmbox{max-width:none;border-radius:16px 16px 0 0;border-bottom:0;padding-bottom:calc(20px + env(safe-area-inset-bottom,0px))}}\n.calpn ul.ed{padding:3px 4px;gap:6px}\n.calpn li.ed{align-items:center;gap:10px}\n.calpn li.ed>span{flex:1 1 auto;min-width:0}\n.stchip{flex:0 0 124px;white-space:nowrap;box-sizing:border-box;min-height:36px;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:0 10px;border:1px solid var(--line);background:var(--field);border-radius:10px;font:inherit;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.03em;cursor:pointer;position:relative}\n.stchip::after{content:\"\";width:6px;height:6px;border-right:2px solid var(--muted);border-bottom:2px solid var(--muted);transform:rotate(45deg) translate(-1px,-1px);flex:0 0 auto}\n.stchip:focus-visible,.stmenu button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.stmenu{position:fixed;z-index:70;width:148px;box-sizing:border-box;background:var(--surface);border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.35);padding:4px}\n.stmenu button{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:40px;padding:0 10px;border:0;border-radius:8px;background:transparent;color:var(--ink);font:inherit;font-size:14px;font-weight:600;text-align:left;cursor:pointer}\n.stmenu button:hover{background:var(--field)}\n.stmenu button[aria-checked=\"true\"]::after{content:\"\";width:5px;height:10px;border-right:2px solid var(--accent);border-bottom:2px solid var(--accent);transform:rotate(45deg) translate(-1px,-1px)}\n.tk-body.hasrv:not(.kb) .undo{bottom:calc(48px + 14px + env(safe-area-inset-bottom,0px))}\n.tk-body.rvopen .undo,.tk-body.rvopen.hasrv:not(.kb) .undo{z-index:65;bottom:calc(88px + env(safe-area-inset-bottom,0px))}\n.offcard{grid-column:1/-1;background:var(--surface);border:1px dashed var(--line);border-radius:12px;padding:18px 16px;margin-bottom:18px;text-align:center}\n.offcard h3{margin:0 0 4px;font-size:18px;font-family:\"Bricolage Grotesque\",\"Figtree\",system-ui,sans-serif}\n.offcard p{margin:0 0 12px;color:var(--muted);font-size:14px}\n.worknote{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;background:var(--field);border:1px solid var(--line);border-radius:10px;padding:8px 12px;margin-bottom:16px;font-size:14px}\n/* list switcher */\n.switch{position:relative;margin:-6px 0 16px}\n.swbtn{display:flex;align-items:center;gap:10px;width:100%;border:1px solid var(--line);background:var(--surface);border-radius:12px;padding:10px 14px;font-weight:600;font-size:16px;text-align:left}\n.swbtn .dot,.lmenu .dot{width:12px;height:12px;border-radius:50%;background:var(--lc);flex:0 0 auto}\n.swbtn small{font-weight:500;color:var(--muted);font-size:13px}\n.swbtn .chev{margin-left:auto;width:8px;height:8px;border-right:2px solid var(--muted);border-bottom:2px solid var(--muted);transform:rotate(45deg) translate(-2px,-2px)}\n.lmenu{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:15;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:6px;box-shadow:0 12px 32px rgba(0,0,0,.25);max-height:70vh;overflow:auto}\n.lmenu button{display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;border-radius:8px;padding:10px;font-size:15px;text-align:left}\n.lmenu button:hover,.lmenu button[aria-current=\"true\"]{background:var(--field)}\n.lmenu em{margin-left:auto;font-style:normal;color:var(--muted);font-size:13px}\n.lmenu hr{border:0;border-top:1px solid var(--line);margin:6px 0}\n.lcolors{display:flex;gap:8px;flex-wrap:wrap}\n.lcolors label{position:relative}\n.lcolors input{position:absolute;opacity:0}\n.lcolors span{display:block;width:28px;height:28px;border-radius:50%;background:var(--sw);border:3px solid transparent;cursor:pointer}\n.lcolors input:checked+span{border-color:var(--ink)}\n.lcolors input:focus-visible+span{outline:2px solid var(--accent);outline-offset:2px}\n.srow{display:flex;gap:6px;align-items:center;margin-bottom:6px}\n.srow i{width:10px;height:10px;border-radius:50%;background:var(--c);flex:0 0 auto}\n.srow .in{flex:1 1 auto;min-width:0;width:auto}\n.srow .handle{margin:0;height:38px;width:30px}\n.srow.dragging{background:var(--surface);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.25),0 0 0 2px var(--c) inset;padding:4px;position:relative;z-index:2}\n.mv{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:14px;background:var(--field);border:1px solid var(--line);border-radius:9px;padding:8px 10px;margin:-2px 0 8px}\n.mv select{width:auto;min-height:34px;padding:4px 8px}\n/* sub-steps */\n.steps{list-style:none;margin:8px 0 2px;padding:0;display:grid;gap:4px}\n.step{display:flex;gap:9px;align-items:center;border:0;background:none;padding:3px 0;font-size:14px;color:var(--ink);text-align:left;cursor:pointer}\n.step i{width:18px;height:18px;border:2px solid var(--muted);border-radius:5px;display:grid;place-content:center;flex:0 0 auto}\n.step[aria-pressed=\"true\"] i{background:var(--c);border-color:var(--c)}\n.step[aria-pressed=\"true\"] i::after{content:\"\";width:9px;height:4px;border-left:2px solid var(--surface);border-bottom:2px solid var(--surface);transform:translateY(-1px) rotate(-45deg)}\n.step[aria-pressed=\"true\"] span{color:var(--muted);text-decoration:line-through}\n.sprog{display:block;font-size:13px;color:var(--muted);margin-top:2px}\n.item:has(.steps){align-items:flex-start}\n/* due times */\n.due{display:block;width:fit-content;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px;font-weight:600;border:1px solid var(--line);border-radius:999px;padding:1px 9px;margin-top:4px;color:var(--muted);font-variant-numeric:tabular-nums}\n.due.late{color:var(--danger);border-color:var(--danger)}\n.item.lateitem{box-shadow:none}\n/* quick add */\n.qa{display:flex;gap:8px;margin-bottom:4px}\n.qa .in{flex:1 1 auto}\n#qaWrap{margin-bottom:18px}\n/* weekly score */\n.wkcard{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px;margin:4px 0 8px}\n.wkcard h4{margin:0 0 4px;font-size:16px}\n.wkcard p.wsub{margin:0 0 12px;color:var(--muted);font-size:14px}\n.wbars{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;align-items:end;height:96px}\n.wbars button{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;height:100%;border:0;background:none;padding:0;font-size:12px;color:var(--muted);border-radius:8px}\n.wbars button span{display:block;width:100%;border-radius:6px 6px 2px 2px;background:var(--ok);min-height:4px}\n.wbars button span.lo{background:var(--danger)}\n.wbars button span.none{background:var(--ring-track)}\n.wbars button span.now{background:var(--accent)}\n.wbars button[aria-pressed=\"true\"]{color:var(--ink);font-weight:700}\n.wbars button[aria-pressed=\"true\"] span{outline:2px solid var(--ink);outline-offset:2px}\n.wday{margin-top:14px;border-top:1px solid var(--line);padding-top:12px}\n.wday ul{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:5px}\n.wday li{display:flex;gap:10px;align-items:baseline;font-size:15px;overflow-wrap:anywhere}\n.wday li b{flex:0 0 104px;white-space:nowrap;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.03em}\n@media (min-width:1100px){#todayView>.wkcard{grid-column:1/-1}}\n.tonly{display:inline-block;margin-top:3px;font-size:12px;font-weight:600;color:var(--c);border:1px solid var(--c);border-radius:999px;padding:0 8px}\n/* wide screens: sections side by side */\n@media (min-width:1100px){\n  .wrap{max-width:1180px;padding-left:28px;padding-right:28px}\n  .tk-body.editing .wrap{max-width:640px}\n  #todayView{display:grid;grid-template-columns:repeat(var(--cols,3),minmax(0,1fr));gap:0 20px;align-items:start}\n  #todayView>.alldone,#todayView>.upcoming,#todayView>.empty,#todayView>.missed{grid-column:1/-1}\n  .rems{grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}\n}\n.empty{text-align:center;color:var(--muted);padding:40px 16px;background:var(--surface);border:1px dashed var(--line);border-radius:12px}\n.alldone{text-align:center;color:var(--ok);font-weight:600;margin:6px 0 18px}\n\n/* edit */\n.panel{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:18px;margin-bottom:22px}\n.panel h3{margin:0 0 14px;font-family:\"Bricolage Grotesque\",\"Figtree\",system-ui,sans-serif;font-size:20px;font-weight:700}\n.f{margin-bottom:14px}\n.f>label,.f>.lab{display:block;font-weight:600;font-size:14px;margin-bottom:6px}\n.in{width:100%;background:var(--field);border:1px solid var(--line);border-radius:9px;padding:9px 11px;min-height:42px}\n.in.num{width:76px;display:inline-block}\n.row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}\n.seg{display:flex;flex-wrap:wrap;gap:6px}\n.seg label{position:relative}\n.seg input{position:absolute;opacity:0;pointer-events:none}\n.seg span{display:inline-block;padding:7px 12px;border:1px solid var(--line);border-radius:999px;font-size:14px;cursor:pointer;background:var(--field)}\n.seg input:checked+span{background:var(--ink);color:var(--surface);border-color:var(--ink)}\n.seg input:focus-visible+span{outline:2px solid var(--accent);outline-offset:2px}\n.hint{font-size:13px;color:var(--muted);margin-top:5px}\n.err{color:var(--danger);font-size:14px;margin-top:6px}\n.err:empty{display:none}\n.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}\n@media (max-width:420px){.two{grid-template-columns:1fr}}\n.actions{display:flex;gap:10px;flex-wrap:wrap}\n\n.eitem{padding:12px 14px;border-top:1px solid var(--line)}\n.eitem:first-child{border-top:0}\n.eitem .name{font-weight:600;overflow-wrap:anywhere}\n.eitem .meta{font-size:14px;color:var(--muted);margin:2px 0 8px}\n.eitem .ctrls{display:flex;flex-wrap:wrap;gap:6px}\n.eitem.editing{background:var(--field)}\n.eitem{display:flex;gap:10px;align-items:flex-start;background:var(--surface)}\n.eitem.editing{background:var(--field)}\n.eitem .body{flex:1;min-width:0}\n.handle{flex:0 0 auto;width:34px;height:40px;margin:-4px 0 0 -6px;display:grid;place-items:center;border:0;background:transparent;color:var(--muted);border-radius:8px;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}\n.handle:hover{background:var(--field);color:var(--ink)}\n.handle:disabled{opacity:.3;cursor:default}\n.eitem.dragging{position:relative;z-index:2;background:var(--field);box-shadow:0 8px 24px rgba(0,0,0,.18),0 0 0 2px var(--c) inset}\n.eitem.dragging .handle{cursor:grabbing;color:var(--ink)}\n.item{background:var(--surface)}\n.item .handle{width:26px;height:34px;margin:-6px -6px -6px -8px}\n.item.dragging{position:relative;z-index:2;background:var(--field);box-shadow:0 8px 24px rgba(0,0,0,.18),0 0 0 2px var(--c) inset}\n.item.dragging .handle{cursor:grabbing;color:var(--ink)}\n.tk-body.is-dragging{cursor:grabbing;-webkit-user-select:none;user-select:none}\n.draghint{font-size:14px;color:var(--muted);margin:0 0 12px}\n.tabs{display:flex;gap:4px;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:4px;margin-bottom:16px}\n.tab{flex:1;border:0;background:transparent;padding:9px 10px;border-radius:9px;font-weight:600;font-size:15px;color:var(--muted)}\n.tab:hover{color:var(--ink)}\n.tab[aria-selected=\"true\"]{background:var(--ink);color:var(--surface)}\n.confirm{display:inline-flex;gap:6px;align-items:center;font-size:14px}\n.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}\n.chips:empty{display:none}\n.chip{border:1px solid var(--line);background:var(--field);border-radius:999px;padding:5px 11px;font-size:14px}\n.chip:hover{border-color:var(--danger)}\n@media (prefers-reduced-motion:reduce){.ring .bar{transition:none}}\n\n/* ===== v17 skin ===== */\n:host{-webkit-touch-callout:none}\n*,*::before,*::after{-webkit-tap-highlight-color:transparent}\n.tk-body{-webkit-user-select:none;user-select:none}\ninput,textarea,select,.notes,.notes *,[contenteditable]{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}\n.tk-body .wrap{padding-bottom:calc(76px + env(safe-area-inset-bottom,0px))}\n.rvbar{position:fixed;left:0;right:0;bottom:0;z-index:30;background:var(--bg);border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom,0px)}\n.rvbar[hidden]{display:none}\n.rvbar button{display:flex;align-items:center;gap:10px;width:100%;max-width:640px;margin:0 auto;height:48px;border:0;background:transparent;color:var(--ink);padding:0 18px;font:inherit;font-weight:600;font-size:15px;box-sizing:border-box;text-align:left}\n@media (min-width:700px){.rvbar button{max-width:780px}}\n@media (min-width:1100px){.rvbar button{max-width:1180px;padding:0 28px}}\n.rvbar em{margin-left:auto;font-style:normal;font-weight:500;font-size:14px;color:var(--muted)}\n.rvch{flex:none;width:8px;height:8px;border-left:2px solid var(--muted);border-top:2px solid var(--muted);transform:translateY(2px) rotate(45deg)}\n.tk-body.kb .rvbar{display:none}\n.rvov{position:fixed;inset:0;z-index:55;display:flex;align-items:flex-end;justify-content:center;background:rgba(8,12,18,0);-webkit-backdrop-filter:blur(0);backdrop-filter:blur(0);transition:background .26s ease,backdrop-filter .26s ease,-webkit-backdrop-filter .26s ease}\n.rvov[hidden]{display:none}\n.rvov.on{background:rgba(8,12,18,.66);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}\n.rvsheet{width:100%;max-width:640px;height:min(86vh,760px);height:min(86dvh,760px);background:var(--surface);color:var(--ink);border:1px solid var(--line);border-bottom:0;border-radius:16px 16px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.3);padding:6px 18px calc(10px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;transform:translateY(100%);transition:transform .26s cubic-bezier(.2,.7,.2,1);box-sizing:border-box}\n.rvov.on .rvsheet{transform:none}\n.rvgrab{width:36px;height:4px;border-radius:2px;background:var(--line);margin:2px auto 0;flex:none}\n.rvh{display:flex;align-items:center;justify-content:space-between;height:44px;flex:none}\n.rvh b{font-size:17px}\n.rvx{width:40px;height:40px;border:0;background:transparent;color:var(--muted);border-radius:10px;display:grid;place-items:center;margin-right:-10px}\n.rvx i{width:9px;height:9px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(-2px) rotate(45deg)}\n#rvTabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;flex:none;margin:0 0 12px}\n#rvTabs button{width:100%;min-height:36px}\n.rvbody{flex:1;min-height:0;display:flex;flex-direction:column}\n.rvscroll{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}\n.calhd{display:grid;grid-template-columns:40px 1fr 40px;align-items:center;height:36px;flex:none}\n.calhd b{text-align:center;font-size:15px;font-weight:600}\n.calhd button{width:40px;height:36px;border:0;background:transparent;color:var(--ink);font-size:22px;line-height:1;border-radius:10px;padding:0}\n.calhd button:disabled{opacity:.3}\n.calwk{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px;flex:none;height:20px;font-size:11px;color:var(--muted);text-align:center;align-items:center}\n.calwrap{position:relative;flex:none;height:250px;overflow:hidden}\n.calgrid{position:absolute;inset:0;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));grid-template-rows:repeat(6,40px);gap:2px}\n.cc{border:0;border-radius:10px;background:transparent;color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;font:inherit;font-size:13px;line-height:1.05;padding:0;position:relative}\n.cc .cs{font-size:10px;color:var(--muted);min-height:11px}\n.cc.o{opacity:.4}\n.cc.ok{background:color-mix(in srgb,var(--ok) 20%,transparent);color:var(--ok)}\n.cc.bad{background:color-mix(in srgb,var(--danger) 18%,transparent);color:var(--danger)}\n.cc.part{background:color-mix(in srgb,var(--accent) 22%,transparent);color:var(--accent)}\n.cc.none,.cc.zero,.cc.off{color:var(--muted)}\n.cc.fu{box-shadow:inset 0 0 0 1px var(--line)}\n.cc.today{box-shadow:inset 0 0 0 2px var(--accent)}\n.cc.sel{box-shadow:inset 0 0 0 2px var(--ink)}\n.cc.sel.today{box-shadow:inset 0 0 0 2px var(--ink),inset 0 0 0 4px var(--accent)}\n.calnote{flex:none;height:18px;line-height:18px;font-size:12px;color:var(--muted);text-align:center}\n.calpn{flex:1;min-height:0;display:flex;flex-direction:column;border-top:1px solid var(--line);margin-top:2px}\n.calph{display:flex;justify-content:space-between;align-items:center;height:34px;flex:none;font-weight:600;font-size:14px}\n.calph em{font-style:normal;font-weight:500;color:var(--muted)}\n.calft{flex:none;height:52px;display:flex;align-items:center;justify-content:center;color:var(--muted);font-size:13px}\n.calft .btn{width:100%;height:40px}\n.calmsg{margin:10px 0;color:var(--muted);font-size:14px}\n.rvscroll .rgh{position:sticky;top:0;z-index:1;background:var(--surface);margin:0;padding:8px 0 4px}\n.calpn ul{list-style:none;margin:0 0 6px;padding:0;display:grid;gap:5px}\n.calpn li{display:flex;gap:10px;align-items:baseline;font-size:15px;overflow-wrap:anywhere}\n.calpn li b{flex:0 0 104px;white-space:nowrap;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.03em}\n.calpn ul.fl{gap:0}\n.calpn ul.fl li{display:block}\n.trow{display:flex;align-items:center;gap:10px;width:100%;min-height:40px;border:0;background:transparent;color:var(--ink);font:inherit;font-size:15px;text-align:left;padding:0}\n.trow i{flex:none;width:8px;height:8px;border-radius:50%;background:var(--c)}\n.trow span{flex:1;min-width:0;overflow-wrap:anywhere}\n.trow .chev{flex:none;color:var(--muted);font-size:20px;flex:0 0 auto}\n@media (max-height:560px){.rvsheet{height:94vh;height:94dvh}.rvbody{overflow-y:auto}.calpn{min-height:220px}}\n@media (prefers-reduced-motion:reduce){.rvsheet,.rvov{transition:none}}\n\n.cfm{background:rgba(8,12,18,.66);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}\n.btn.tt{display:inline-grid;place-items:center;position:relative;overflow:hidden}\n.btn.tt>.tn,.btn.tt>.ta{grid-area:1/1;text-align:center;white-space:nowrap}\n.btn.tt>.ta{visibility:hidden}\n.btn.tt.armed>.ta{visibility:visible}\n.btn.tt.armed>.tn{visibility:hidden}\n.btn.tt.armed{background:#A32D2D;border-color:#A32D2D;color:#fff}\n.btn.tt::after,#todayMenu button.armed::after{content:\"\";position:absolute;left:0;bottom:0;height:3px;width:100%;background:rgba(255,255,255,.7);transform-origin:left;display:none}\n.btn.tt.armed::after{display:block;animation:ttbar 3s linear forwards;animation-delay:var(--ttd,0ms)}\n@keyframes ttbar{from{transform:scaleX(1)}to{transform:scaleX(0)}}\n#todayMenu button{position:relative;overflow:hidden}\n#todayMenu button.armed{background:rgba(163,45,45,.14)}\n#todayMenu button.armed b,#todayMenu button.armed small{color:var(--danger)}\n#todayMenu button.armed::after{display:block;background:var(--danger);animation:ttbar 3s linear forwards}\n.setblk{margin:0 0 24px}\n.updbtn{width:100%;height:40px}\n.upd-hint{margin:8px 0 0}\n.acctrow{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:40px}\n.acctin{min-width:0;font-size:15px}\n.acctin .em{color:var(--muted);font-size:13px;overflow-wrap:anywhere}\n#signOutBtn{width:128px;height:40px;flex:none}\n.udot{display:none;position:absolute;top:6px;right:6px;width:9px;height:9px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 2px var(--bg);pointer-events:none;z-index:1}\n#untickBtn.upd .udot{display:block}\n#untickBtn[aria-expanded=\"true\"] .udot{display:none}\n.utag{margin-left:auto;flex:none;font-size:12px;line-height:1;padding:5px 10px;border-radius:12px;background:var(--accent);color:var(--accent-ink)}\n.utag[hidden]{display:none}\n.eitem.dragging{will-change:transform}\n\n:host{scroll-padding-top:68px}\n\n.wrap{padding-top:12px}\n.top{position:sticky;top:0;z-index:30;height:56px;min-height:0;box-sizing:border-box;margin:-4px 0 4px;padding:0;background:var(--bg)}\n.top::before{content:\"\";position:absolute;top:0;bottom:0;left:-100vmax;right:-100vmax;background:var(--bg);z-index:-1}\n.top::after{content:\"\";position:absolute;left:-100vmax;right:-100vmax;bottom:0;height:1px;background:var(--line);opacity:0;transition:opacity .15s}\n.tk-body.scrolled .top::after{opacity:1}\n.vibrow{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 24px;min-height:40px;font-size:15px}\n.vsw{position:relative;width:46px;height:28px;border-radius:14px;border:1px solid var(--line);background:var(--line);padding:0;flex:none;transition:background-color .18s,border-color .18s}\n.vsw i{position:absolute;top:2px;left:2px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .18s cubic-bezier(.2,.8,.2,1)}\n.vsw[aria-checked=\"true\"]{background:var(--accent);border-color:var(--accent)}\n.vsw[aria-checked=\"true\"] i{transform:translateX(18px)}\n.tools.ed #tSearchBtn,.tools.ed #qaToggle,.tools.ed .tmenu{display:none}\n.tools .ib.donep{width:40px;border-radius:50%;background:var(--accent);color:var(--accent-ink)}\n.tools .ib.donep svg{width:20px;height:20px;stroke-width:2.4}\n.tools .ib.donep:hover{filter:brightness(1.06)}\n\n.wrap{position:relative}\n.offtag{position:absolute;top:2px;left:0;right:0;text-align:center;font-size:11px;line-height:13px;color:var(--muted);pointer-events:none}\n.wrap{max-width:640px;padding:16px 18px 56px}\n@media (min-width:700px){.wrap{max-width:780px}}\n.updbar{display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--accent);color:var(--accent-ink);border-radius:10px;padding:8px 8px 8px 14px;margin:0 0 10px;font-size:14px;font-weight:600;animation:menuin .2s cubic-bezier(.2,.7,.2,1)}\n.updbar .ubtns{display:flex;gap:6px}\n.updbar .btn{background:transparent;border-color:currentColor;color:inherit}\n.updbar .btn.primary{background:var(--accent-ink);color:var(--accent);border-color:var(--accent-ink)}\n.top{display:flex;align-items:center;gap:12px;margin:0 0 8px;min-height:48px}\n.ring{flex:0 0 44px;width:44px;height:44px}\n.ring svg{width:44px;height:44px}\n.ring .bar{transition:stroke-dashoffset .35s cubic-bezier(.2,.7,.2,1)}\n.ring .num b{font-family:\"Figtree\",system-ui,sans-serif;font-size:12px;font-weight:600}\n.ring .num span{display:none}\n.date{min-width:0}\n.date h1{font-family:\"Figtree\",system-ui,sans-serif;font-size:20px;font-weight:600;letter-spacing:0;line-height:23px;white-space:nowrap}\n.date p{margin:1px 0 0;font-size:13px;line-height:18px;min-height:18px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.date p.prog{color:var(--accent);font-weight:600}\n.tools{margin-left:auto;display:flex;align-items:center;flex:0 0 auto}\n.tools .tmenu{position:relative;display:inline-block}\n.ib{position:relative;width:40px;height:40px;display:grid;place-items:center;border:0;background:transparent;color:var(--muted);border-radius:10px;padding:0;transition:background-color .15s,color .15s}\n.ib:hover{background:var(--field);color:var(--ink)}\n.ib[aria-expanded=\"true\"]{color:var(--accent)}\n.ib svg{width:20px;height:20px;display:block}\n.tools button[hidden]{display:grid!important;visibility:hidden;pointer-events:none}\n.tools .lmenu button[hidden]{display:none!important}\n.ib[data-tip]::after{content:attr(data-tip);position:absolute;top:calc(100% + 2px);left:50%;transform:translateX(-50%);background:var(--ink);color:var(--surface);font-size:12px;font-weight:500;line-height:1;white-space:nowrap;padding:6px 8px;border-radius:7px;opacity:0;pointer-events:none;transition:opacity .12s;z-index:30}\n.tools .tmenu .ib[data-tip]::after{left:auto;right:0;transform:none}\n.ib[data-tip]:focus-visible::after{opacity:1}\n@media (hover:hover){.ib[data-tip]:hover::after{opacity:1;transition-delay:.35s}}\n.ib[aria-expanded=\"true\"]::after{display:none}\n.bar2{display:flex;align-items:center;gap:10px;margin:0 0 4px;min-height:40px;flex-wrap:nowrap}\n.switch{margin:0;flex:0 1 auto;min-width:0}\n.swbtn{width:auto;max-width:100%;min-height:36px;padding:0 14px;border-radius:999px;font-size:14px;gap:8px;transition:border-color .15s}\n.swbtn small{display:none}\n.swbtn .chev{margin-left:2px;flex:0 0 auto}\n.swbtn span:nth-child(2){overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.switch .lmenu{right:auto;min-width:280px}\n.fseg{display:inline-flex;flex:0 0 auto;border:1px solid var(--line);background:var(--surface);border-radius:999px;padding:2px}\n.fseg button{border:0;background:transparent;border-radius:999px;padding:0 14px;min-height:30px;font-size:13px;font-weight:600;color:var(--muted);transition:background-color .18s,color .18s;position:relative}\n.fseg button::after{content:\"\";position:absolute;inset:-6px -2px}\n.fseg button[aria-checked=\"true\"]{background:var(--accent);color:var(--accent-ink)}\n.toolbar{margin:0}\n.fold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .22s cubic-bezier(.2,.7,.2,1)}\n.fold.open{grid-template-rows:1fr}\n.foldin{overflow:hidden;min-height:0;padding:6px;margin:-6px;visibility:hidden;transition:visibility 0s linear .22s}\n.fold.open>.foldin{visibility:visible;transition-delay:0s}\n.qa{display:flex;gap:8px;padding:6px 0 10px;margin:0}\n#qaWrap{margin:0}\n.lmenu{animation:menuin .16s cubic-bezier(.2,.7,.2,1);transform-origin:top right}\n.tools .lmenu{left:auto;right:0;min-width:280px}\n.lmenu .mh{font-size:12px;font-weight:600;color:var(--muted);padding:8px 10px 2px}\n.rems{gap:0;margin:2px 0 4px;display:grid}\n.rem{background:transparent;border:0;border-top:1px solid var(--line);border-radius:0;padding:10px 0;font-size:14px;color:var(--muted)}\n.rem:last-child{border-bottom:1px solid var(--line)}\n.rem b{color:var(--ink);font-weight:500}\n.rem svg{color:var(--muted)}\n.rem.late{border-left:0}\n.rem.late svg,.rem.late .remmeta{color:var(--danger)}\n.sec{margin:0}\n.sec h2{margin:18px 0 0;font-size:13px;font-weight:600;color:var(--muted);padding-bottom:6px}\n.list{background:transparent;border:0;border-radius:0;overflow:visible}\n.rw{position:relative;overflow:hidden;border-top:1px solid var(--line)}\n.item{background:var(--bg);padding:14px 0;min-height:58px;border-top:0!important;touch-action:pan-y;transition:transform .2s cubic-bezier(.2,.7,.2,1)}\n.item input{transition:background-color .15s,border-color .15s}\n.item input:checked{background:var(--accent);border-color:var(--accent)}\n.item input:checked::after{border-color:var(--accent-ink)}\n.item.started input{border-color:var(--accent)}\n.item.started input::after{background:var(--accent)}\n.item.done .t{color:var(--muted)}\n.pill{position:relative;transition:border-color .15s,color .15s,background-color .15s}\n.pill::after{content:\"\";position:absolute;inset:-6px -4px}\n.pill.on{border:1.5px solid var(--accent);color:var(--accent);background:transparent}\n.pill.on::before{background:var(--accent)}\n.step{position:relative;padding:5px 0;min-height:30px}\n.step::after{content:\"\";position:absolute;inset:-4px 0}\n.step[aria-pressed=\"true\"] i{background:var(--accent);border-color:var(--accent)}\n.step[aria-pressed=\"true\"] i::after{border-color:var(--accent-ink)}\n.btn.small,.more,.linkbtn2{position:relative}\n.btn.small::after,.more::after,.linkbtn2::after{content:\"\";position:absolute;inset:-5px -3px}\n.skipbtn{position:absolute;right:0;top:0;bottom:0;width:88px;border:0;border-left:1px solid var(--line);background:var(--field);color:var(--ink);font-weight:600;font-size:14px}\n.item.fx input:checked{animation:tickpop .22s cubic-bezier(.2,.7,.2,1)}\n.item.fx .pill{animation:pillpop .18s cubic-bezier(.2,.7,.2,1)}\n@keyframes tickpop{0%{transform:scale(.8)}60%{transform:scale(1.1)}100%{transform:scale(1)}}\n@keyframes pillpop{0%{transform:scale(.92)}100%{transform:scale(1)}}\n@keyframes menuin{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}\n@keyframes fadein{from{opacity:0}to{opacity:1}}\n@keyframes boxin{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:none}}\n.cfm{animation:fadein .16s ease-out}\n.cfmbox{animation:boxin .2s cubic-bezier(.2,.7,.2,1)}\n#todayView.swap{animation:fadein .2s ease-out}\n#bkPanel .themewrap{margin:0 0 24px;justify-content:flex-start;align-self:auto}\n#bkPanel .themesw button{min-height:40px;padding:0 16px}\n.alldone{margin:14px 0 4px}\n.missed{margin:10px 0 4px}\n@media (min-width:900px){\n  .wrap{max-width:1180px;padding-left:28px;padding-right:28px}\n  #todayView{display:grid;grid-template-columns:repeat(var(--cols,3),minmax(0,1fr));gap:0 28px;align-items:start}\n  #todayView>.alldone,#todayView>.upcoming,#todayView>.empty,#todayView>.missed,#todayView>.offcard,#todayView>.worknote,#todayView>.review{grid-column:1/-1}\n}\n\n.upcoming.review{background:transparent;border:0;border-top:1px solid var(--line);border-radius:0;padding:0;margin-top:18px}\n.upcoming.review>summary{min-height:48px;padding:0}\n.rvtabs{display:flex;gap:6px;margin:0 0 12px;flex-wrap:wrap}\n.rvtabs button{border:1px solid var(--line);background:transparent;border-radius:999px;padding:0 14px;min-height:32px;font-size:13px;font-weight:600;color:var(--muted);position:relative;transition:background-color .18s,color .18s,border-color .18s}\n.rvtabs button::after{content:\"\";position:absolute;inset:-5px -2px}\n.rvtabs button[aria-selected=\"true\"]{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}\n.rvpane.fresh{animation:fadein .18s ease-out}\n.review.opening>*:not(summary){animation:fadein .2s ease-out}\n.review .wkin{padding-bottom:6px}\n.fback{width:100%;max-width:420px;height:40px}\n.fmore{grid-column:1/-1;display:flex;gap:18px;align-items:center;justify-content:center;padding:6px 0 2px}\n.fmore .linkbtn2{margin:0;font-weight:500;color:var(--muted)}\n.item{position:relative;z-index:1}\n.ring,.ring svg{width:40px;height:40px}.ring{flex:0 0 40px}\n.top{gap:10px}\n.date h1{font-size:18px;line-height:22px}\n.ib{width:38px;height:40px}\n@media (max-width:370px){.ib{width:36px}.wrap{padding-left:14px;padding-right:14px}}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}\n\n/* ===== Version 30: edit view ===== */\n.xfold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .22s cubic-bezier(.2,.7,.2,1)}\n.xfold.open{grid-template-rows:1fr}\n.xfold>.xin{min-height:0;overflow:hidden;padding:6px;margin:-6px;visibility:hidden;transition:visibility 0s .22s}\n.xfold.open>.xin{visibility:visible;transition-delay:0s}\n.etools2{display:flex;gap:8px;margin:0 0 12px}\n.addbtn,.donesel{flex:1;min-width:0;height:44px;display:flex;align-items:center;justify-content:center;gap:7px;background:var(--surface);border:1px solid color-mix(in srgb,var(--accent) 55%,var(--line));color:var(--accent);border-radius:12px;font-weight:600;font-size:15px}\n.addbtn svg{width:18px;height:18px}\n.addbtn[aria-expanded=\"true\"]{background:color-mix(in srgb,var(--accent) 12%,var(--surface))}\n.sqbtn{flex:0 0 44px;width:44px;height:44px;display:grid;place-items:center;background:var(--surface);border:1px solid var(--line);border-radius:12px;color:var(--muted)}\n.sqbtn svg{width:20px;height:20px}\n.sqbtn:hover{border-color:var(--muted);color:var(--ink)}\n.sqbtn[aria-expanded=\"true\"]{color:var(--accent);border-color:color-mix(in srgb,var(--accent) 55%,var(--line))}\n.esrch{padding:0 0 12px}\n.xform{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 14px 14px;margin:0 0 12px}\n.xform h3{margin:0 0 12px;font-size:15px;font-weight:600;color:var(--muted);font-family:inherit}\n.xform .f{margin-bottom:12px}\n.xform .f>label,.xform .f>.lab{font-size:14px;margin-bottom:5px}\n.xform .hint{font-size:13px;margin-top:6px}\n.xform .actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}\n.xform .actions .btn{height:44px;padding:0 10px}\n.opt{border-top:1px solid var(--line)}\n.oh{width:100%;display:flex;align-items:center;gap:8px;min-height:46px;background:transparent;border:0;padding:0;text-align:left;font-weight:600;font-size:15px;color:var(--ink)}\n.oh em{margin-left:auto;font-style:normal;font-weight:500;font-size:14px;color:var(--muted);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.oh svg{flex:0 0 16px;width:16px;height:16px;color:var(--muted);transition:transform .22s cubic-bezier(.2,.7,.2,1)}\n.opt.open .oh svg{transform:rotate(90deg)}\n.opt.open .oh em{color:var(--accent)}\n.ob{display:grid;grid-template-rows:0fr;transition:grid-template-rows .22s cubic-bezier(.2,.7,.2,1)}\n.opt.open .ob{grid-template-rows:1fr}\n.obi{min-height:0;overflow:hidden;padding:6px;margin:-6px;visibility:hidden;transition:visibility 0s .22s}\n.opt.open .obi{visibility:visible;transition-delay:0s}\n.opad{padding:3px 3px 14px}\n.opad .f:last-child{margin-bottom:0}\n#editView .eitem{display:block;padding:0;margin:0;background:transparent;border-top:1px solid var(--line)}\n#editView .eitem:first-child{border-top:1px solid var(--line)}\n.erow{display:flex;align-items:center;gap:8px;min-height:56px;padding:8px 0}\n.erow .body{flex:1;min-width:0}\n.erow .handle{margin:0 0 0 -8px;width:30px;height:40px}\n.erow .selbox{margin:0 8px 0 0}\n.erow .name{font-weight:500;font-size:16px;overflow-wrap:anywhere}\n.erow .meta{font-size:13px;color:var(--muted);margin:1px 0 0}\n.epill{position:relative;flex:0 0 64px;width:64px;height:36px;border-radius:999px;border:1px solid color-mix(in srgb,var(--accent) 55%,var(--line));background:transparent;color:var(--accent);font-weight:600;font-size:14px;transition:background-color .2s,color .2s,border-color .2s}\n.epill::after{content:\"\";position:absolute;inset:-4px -3px}\n.epill:hover{background:color-mix(in srgb,var(--accent) 10%,transparent)}\n.eitem.open .epill{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}\n.xp .xpad{padding:2px 0 12px 0}\n.xinfo{font-size:13px;color:var(--muted);margin:0 0 10px;display:grid;gap:3px;padding-left:30px}\n.xinfo .notes{margin:0 0 4px;font-size:14px}\n.xinfo .lastdone{margin:0}\n.xacts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}\n.xb{height:40px;padding:0 2px;border:1px solid var(--line);background:var(--surface);border-radius:10px;font-weight:600;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink)}\n.xb:hover{border-color:var(--muted)}\n.xb.on{color:var(--accent);border-color:color-mix(in srgb,var(--accent) 55%,var(--line))}\n.xb[aria-disabled=\"true\"]{opacity:.45;cursor:default}\n.xb[aria-expanded=\"true\"]{background:var(--field)}\n.fslot .xform{margin:10px 0 2px}\n.opad>select.in{margin-bottom:10px}\n.xmenu{margin:8px 0 0;border:1px solid var(--line);border-radius:12px;background:var(--surface);overflow:hidden}\n.xmi{display:flex;align-items:center;width:100%;min-height:44px;padding:0 14px;background:transparent;border:0;border-top:1px solid var(--line);text-align:left;font-size:15px;font-weight:500;color:var(--ink);border-radius:0}\n.xmi:first-child{border-top:0}\n.xmi:hover{background:var(--field)}\n.xmi.rm{color:var(--danger)}\n.xmenu .btn.tt{display:grid;justify-items:start;height:44px;border:0;border-top:1px solid var(--line);border-radius:0;padding:0 14px;font-size:15px;font-weight:500;width:100%;text-align:left}\n.xmenu .btn.tt>.tn,.xmenu .btn.tt>.ta{justify-self:start}\n.xmenu .btn.tt.armed{color:#fff}\n.xmenu .movepick{margin:0;padding:10px 12px;border-top:1px solid var(--line);width:100%}\n.bulkbar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;align-items:center}\n.bulkbar>b{font-weight:600}\n.bulkbar>.btn{height:40px;justify-self:end;padding:0 14px}\n.bulkbar select.in{width:100%;min-height:40px;font-size:15px}\n.bulkbar>.confirm{grid-column:1/-1;justify-content:space-between}\n.empty{margin-top:4px}\n#editView{padding-bottom:8px}\n.wrap{transition:max-width .22s cubic-bezier(.2,.7,.2,1)}\n.steps{gap:2px}\n.step{min-height:38px;padding:0}\n.step::after{inset:-1px 0}\n.more::after{inset:-9px -3px}\n.swbtn{position:relative}\n.swbtn::after{content:;position:absolute;inset:-2px 0}\n#rvTabs button{min-height:40px}\n.calhd{height:40px}.calhd button{height:40px}\n.cc.o{opacity:.55}\n.calnote{margin-top:6px}\n.erow .handle,.srow .handle{width:40px;height:40px;margin:0 -5px 0 -13px}\n.pill{min-width:84px;justify-content:center}\n.item.done .t,.item.skipped .t{margin-right:96px}\n.cc .cn{opacity:1}\n.cc.o{opacity:.7}\n.cc .cs{color:var(--ink);opacity:.7}\n.lmenu .mt small{color:var(--ink);opacity:.72}\n.lmenu button:disabled .mt small{opacity:.6}\n\n:host{display:block;overflow-x:clip}\n:host([hidden]){display:none!important}\n.switch{display:none!important}\n#todayMenu [data-a=\"settings\"],#todayMenu hr,#todayMenu hr+.mh,.appver,#updRow{display:none!important}\n.wrap:has(#bkPanel:not([hidden])) #teamBox,.wrap:has(#bkPanel:not([hidden])) #fbBox{display:none!important}\n.tk-body.editing .bar2{display:none!important}\n#secPane #lfTitle{display:none}#editView .tab{white-space:normal;line-height:1.25}\n@media (max-width:420px){#editView .tab{font-size:13px;padding-left:4px;padding-right:4px}}\n@media (max-width:370px){.wrap{padding-left:18px!important;padding-right:18px!important}}\n@media (max-width:560px){.item{flex-wrap:nowrap;align-items:flex-start}.item .t{flex:1 1 0}}\n@media (min-width:900px){.tk-body.editing .wrap{max-width:1180px}}\n#lDelWrap,#listForm .f:has(#lName){display:none!important}\n#qaToggle,#qaFold{display:none!important}\n.opt.locked{opacity:.45}.opt.locked .oh{cursor:default}.opt.locked .oh svg{visibility:hidden}\n.th2{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:600;color:var(--muted);margin:22px 0 4px}\n.th2 .btn{margin-left:auto}.th2.late{color:var(--danger)}\n.trow2{display:flex;align-items:center;gap:8px;padding:10px 0;border-top:1px solid var(--line)}\n.trow2 .body{flex:1;min-width:0;overflow-wrap:anywhere}.trow2 .btn{flex:none;width:92px;height:38px;padding:0;white-space:nowrap}.trow2 .btn.danger{color:var(--danger);border-color:var(--danger)}.trow2 .btn.danger.redfill{background:#C62828;border-color:#C62828;color:#fff}.trow2 .meta{font-size:13px;color:var(--muted)}\n.pill.blockpill{min-width:0}.pill.blockpill.on{border-color:var(--danger);color:var(--danger)}\ninput{accent-color:var(--accent)}\n:host([data-acc=\"1\"]){--accent:#2A66AD}:host([data-acc=\"1\"][data-theme=\"dark\"]){--accent:#6EA8E6}\n:host([data-acc=\"2\"]){--accent:#6A4FB8}:host([data-acc=\"2\"][data-theme=\"dark\"]){--accent:#A994E6}\n:host([data-acc=\"3\"]){--accent:#1F7A4D}:host([data-acc=\"3\"][data-theme=\"dark\"]){--accent:#6CC795}\n:host([data-acc=\"4\"]){--accent:#B23B30}:host([data-acc=\"4\"][data-theme=\"dark\"]){--accent:#F08A80}\n:host([data-acc=\"5\"]){--accent:#17706F}:host([data-acc=\"5\"][data-theme=\"dark\"]){--accent:#4FB3B3}\n.fseg{position:relative}.fseg:has([data-v=\"focus\"]:hover)::after,.fseg:has([data-v=\"focus\"]:focus-visible)::after{content:\"Focus shows only what to do now: in progress, pinned, due soon or overdue, plus the next 3. Completed tasks are hidden here and stay under All.\";position:absolute;top:calc(100% + 8px);left:0;z-index:50;width:250px;background:var(--ink);color:var(--surface);font-size:12px;font-weight:500;line-height:1.45;padding:9px 11px;border-radius:10px;text-align:left}.fseg:has([data-v=\"all\"]:hover)::after,.fseg:has([data-v=\"all\"]:focus-visible)::after{content:\"All shows every task for today, including completed and skipped ones.\";position:absolute;top:calc(100% + 8px);left:0;z-index:50;width:250px;background:var(--ink);color:var(--surface);font-size:12px;font-weight:500;line-height:1.45;padding:9px 11px;border-radius:10px;text-align:left}\n.bar2:has([data-v=\"focus\"][aria-checked=\"true\"])::after{content:\"Showing what to do now. Completed tasks are under All.\";font-size:12px;color:var(--muted);line-height:1.3;min-width:0}\n.item{cursor:default}.stat{cursor:pointer;min-height:34px;box-sizing:border-box;width:136px;flex:0 0 136px;font-family:inherit;background:var(--field)}.stat[data-s=\"prog\"]{border:1.5px solid var(--accent);color:var(--accent)}.stat[data-s=\"blocked\"]{border:1.5px solid var(--danger);color:var(--danger)}.stat[data-s=\"done\"]{border:1.5px solid var(--ok);color:var(--ok)}.stat[data-s=\"none\"]{background-color:color-mix(in srgb,var(--ink) 13%,var(--surface));border:1.5px solid color-mix(in srgb,var(--ink) 24%,var(--surface));color:var(--ink)}\n.stat[data-s=\"prog\"]{background-color:color-mix(in srgb,var(--accent) 20%,var(--surface));border-color:color-mix(in srgb,var(--accent) 45%,var(--surface))}\n.stat[data-s=\"blocked\"]{background-color:color-mix(in srgb,var(--danger) 18%,var(--surface));border-color:color-mix(in srgb,var(--danger) 45%,var(--surface))}\n.stat[data-s=\"done\"]{background-color:color-mix(in srgb,var(--ok) 20%,var(--surface));border-color:color-mix(in srgb,var(--ok) 45%,var(--surface))}\n.stat:focus-visible{outline-offset:-2px}\n.stat option{background:var(--surface);color:var(--ink)}\n#editBtn{width:auto;min-width:56px;padding:0 12px;font-size:14px;font-weight:600;border:1px solid var(--line);border-radius:10px;height:36px}#editBtn.donep{padding:0 16px;border-radius:999px}#addQuick{height:36px;white-space:nowrap;flex:none}#addQuick[hidden]{display:none}@media (max-width:520px){.top{flex-wrap:wrap;height:auto;row-gap:8px;padding:4px 0 8px}.top .date{flex:1 1 0}.top .tools{flex:1 0 100%;justify-content:flex-end;gap:6px}.top .tools #tSearchBtn{margin-right:auto}}\n.top .tools{gap:8px;align-items:center}.top .tools #tSearchBtn,.top .tools #untickBtn{width:40px;height:40px;min-height:40px;padding:0;margin:0;display:grid;place-items:center;border:1px solid var(--line);border-radius:10px;box-sizing:border-box}.top .tools #addQuick,.top .tools #editBtn{width:112px;min-width:0;height:40px;min-height:40px;padding:0;margin:0;border-radius:10px;font-size:14px;font-weight:600;line-height:1;box-sizing:border-box;display:grid;place-items:center}.top .tools #editBtn.donep{width:112px;border-radius:10px;border-color:var(--accent)}.top .tools .tmenu{display:flex}.top .tools.ed .tmenu{display:none}@media (max-width:520px){.top .tools{display:grid;grid-template-columns:40px 1fr 1fr 40px;flex:1 0 100%}.top .tools #tSearchBtn{margin:0}.top .tools #addQuick,.top .tools #editBtn{width:100%}.top .tools.ed #editBtn{grid-column:3 / 5;width:100%}}#bkPanel #bkNow,#bkPanel #bkShow,#bkPanel #impLabel{display:inline-grid;place-items:center;width:160px;height:40px;padding:0;margin:0;box-sizing:border-box;font-size:14px}#bkPanel #bkNow{margin-right:8px}#bkPanel #bkClose{width:160px;height:40px;padding:0;font-size:14px}@media (max-width:520px){#bkPanel #bkNow,#bkPanel #bkShow,#bkPanel #impLabel,#bkPanel #bkClose{width:100%;margin:0 0 8px}}\n:host([data-pink]){--bg:#FFF2F7;--surface:#FFFFFF;--field:#FFF7FA;--ink:#3A1C2B;--muted:#8A5A70;--line:#F6CFDF;--ring-track:#FBDCE9;--accent:#CE1F66;--accent-ink:#FFFFFF;--start:#CE1F66;--during:#E0559A;--end:#A8327E;--ok:#B8326E;--danger:#C62828;color-scheme:light}:host([data-pink]) .modes button[aria-pressed=true],:host([data-pink]) .seg input:checked+span,:host([data-pink]) .tab[aria-selected=\"true\"]{background:var(--accent);color:var(--accent-ink)}:host([data-pink]) .date h1,:host([data-pink]) .hd h1,:host([data-pink]) .sec h2{color:var(--accent)}:host([data-pink]) .top .tools #editBtn:not(.donep),:host([data-pink]) .top .tools #tSearchBtn,:host([data-pink]) .top .tools #untickBtn,:host([data-pink]) .gear{background:#FFE3EE;border-color:#F4B8D0;color:var(--accent)}:host([data-pink]) .stat[data-s=\"done\"]{background:#FFDCEA;border-color:#F08DB6;color:#A3154F}:host([data-pink]) .stat[data-s=\"prog\"]{background:#FFEFC2;border-color:#E3B341;color:#7A5200}\n.tk-body .modes button[aria-pressed=true],.tk-body .seg input:checked+span,.tk-body .tab[aria-selected=\"true\"]{background:var(--accent);color:var(--accent-ink)}\n.item .handle.gap{visibility:hidden;pointer-events:none}@media (max-width:560px){.item.done .t,.item.skipped .t{margin-right:0}}\n.f:has(>#lDay){display:none}\n.tk-body .wrap,.tk-body.editing .wrap{max-width:700px!important}\n#todayView{grid-template-columns:minmax(0,1fr)!important}\n.rvbar button{max-width:700px!important}\n.stat{-webkit-appearance:none;appearance:none;padding:4px 28px 4px 14px!important;background-image:url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2710%27 height=%276%27%3E%3Cpath d=%27M1 1l4 4 4-4%27 fill=%27none%27 stroke=%27%23888%27 stroke-width=%271.6%27/%3E%3C/svg%3E')!important;background-repeat:no-repeat!important;background-position:right 12px center!important}\n.item.done .t{margin-right:0!important}\n.item{padding-top:8px!important;padding-bottom:8px!important}\n.item .notes:not(.open){-webkit-line-clamp:1}.item .notes{cursor:pointer}.item .notes+.more{display:none}.item.done .notes{display:none}\n.sfold{border:0;background:none;padding:3px 0;min-height:26px;font-family:inherit;text-align:left;cursor:pointer}\n.tk-body #todayView .sec h2{font-size:17px;color:var(--ink);font-weight:700;margin:12px 0 0;min-height:40px;padding-bottom:4px;border-bottom:1px solid var(--c)}\n.tk-body #todayView .sec h2[role=button]{cursor:pointer}\n.tk-body #todayView .sec h2 i{width:12px;height:12px}\n.tk-body #todayView .sec h2 em{font-size:14px;font-weight:500;color:var(--muted)}\n:host([data-pink]){--deleg:#7A52C7}\n.fbgrid .item .notes:not(.open){-webkit-line-clamp:2}.fbgrid .item.done .notes{display:-webkit-box}\n\n";var SHELLCSS="\n.tk-body{background:transparent}\n.shell{max-width:780px;margin:0 auto;padding:16px 18px 0;box-sizing:border-box}\n.shell{max-width:700px}\n.hd{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-bottom:10px}.hd h1{margin:0 auto 0 0!important}\n.me{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--muted)}.me .in{width:auto;min-width:130px}\n.ptabs[hidden]{display:none}.peek[hidden]{display:none}\n.shell h1{font-family:\"Bricolage Grotesque\",\"Figtree\",system-ui,sans-serif;font-size:26px;margin:0 0 10px}\n.who{max-width:420px;margin:0 auto;padding:12px 0 40px;text-align:center}.who[hidden]{display:none}.shell .who h1{margin:0 0 4px!important}.who p{color:var(--muted);margin:0 0 16px}\n.names{display:grid;gap:8px}.names button{border:1px solid var(--line);background:var(--surface);border-radius:12px;padding:14px;font-size:17px;font-weight:600}\n.names button:hover{border-color:var(--accent)}\n.nolist{border:0;background:none;color:var(--muted);text-decoration:underline;margin-top:16px;padding:8px}\n.addme{display:flex;gap:8px;margin-top:8px}.addme[hidden]{display:none}.addme .in{flex:1;min-width:0}\n.hd{position:relative;display:flex;align-items:center;gap:10px;margin-bottom:12px}.hd[hidden]{display:none}.shell .hd h1{margin:0 auto 0 0!important;overflow-wrap:anywhere;min-width:0}\n.gear{border:1px solid var(--line);background:var(--surface);border-radius:12px;width:44px;height:44px;font-size:22px;line-height:1;flex:none}\n.menu{position:absolute;right:0;top:50px;z-index:30;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px;box-shadow:0 12px 32px rgba(0,0,0,.25);display:grid;gap:8px;width:240px;font-size:14px;color:var(--muted)}.menu[hidden]{display:none}\n.themes{display:flex;gap:4px}.themes button{flex:1;border:1px solid var(--line);background:none;border-radius:8px;padding:8px 0}.themes button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}\n.rename,.pinbtn{border:1px solid var(--line);background:none;border-radius:8px;padding:10px;font-weight:600}\n.renform{display:flex;flex-wrap:wrap;gap:6px}.renform[hidden]{display:none}.renform .in{flex:1;min-width:0;width:100%}.renform p{margin:0;width:100%;color:var(--danger)}.renform p[hidden]{display:none}.pinform,.unlock,.recover{display:flex;flex-direction:column;gap:6px}.pinform[hidden],.unlock[hidden],.recover[hidden]{display:none}.recover{display:flex;flex-direction:column;gap:6px}.recover .in{width:100%;box-sizing:border-box;min-width:0}.shell .who .recover p.question{color:inherit;font-weight:600;margin:0 0 4px}.shell .who .recover p.renerr{color:var(--danger);margin:0}.recover p[hidden]{display:none}.pinform .in,.unlock .in{width:100%;box-sizing:border-box;min-width:0}.pinform .in[hidden]{display:none}.pinform p,.unlock p{margin:0;color:var(--danger)}.shell .who .unlock p.renerr{color:var(--danger);margin:0}.pinform p[hidden],.unlock p[hidden]{display:none}\n.backups{border:1px solid var(--line);background:none;border-radius:8px;padding:10px;font-weight:600}\n.change{border:1px solid var(--line);background:none;border-radius:8px;padding:10px;font-weight:600}\n.modes{display:flex;gap:4px;border:1px solid var(--line);background:var(--surface);border-radius:12px;padding:4px}.modes[hidden]{display:none}\n.modes button{flex:1;border:0;background:none;border-radius:9px;padding:11px;font-weight:600;font-size:15px;color:var(--muted)}.modes button[aria-pressed=true]{background:var(--ink);color:var(--surface)}\n.all{margin-top:12px;display:grid;gap:8px;padding-bottom:40px}.all:empty{display:none}\n.card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:0 14px}\n.card .row{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;border:0;background:none;padding:15px 0;text-align:left;font-size:16px}\n.row span{display:flex;gap:10px;font-size:13px;color:var(--muted);flex:none}.row i{font-style:normal}.row i.bad{color:var(--danger);font-weight:600}\n.card h4{margin:6px 0 0;font-size:12px;color:var(--muted)}.card p{margin:0 0 12px;color:var(--muted);font-size:14px}\n.line{display:flex;gap:10px;justify-content:space-between;padding:9px 0;border-top:1px solid var(--line);margin-top:6px}\n.line span{min-width:0;overflow-wrap:anywhere}.line small{display:block;color:var(--muted)}.line em{font-style:normal;font-size:13px;color:var(--muted);text-align:right;max-width:45%}.line em.bad{color:var(--danger)}\n.blk{border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);width:min(420px,calc(100% - 32px))}\n.blk::backdrop{background:rgba(8,12,18,.6)}\n.blk h3{margin:0 0 4px}.blk p{margin:0 0 12px;color:var(--muted)}.blk label{display:block;font-size:14px;font-weight:600;margin-bottom:10px}\n.acts{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}\n";var HTML="\n<div class=\"wrap\">\n  <div class=\"offtag\" id=\"offTag\" hidden>Offline, will sync</div>\n<div class=\"rvbar\" id=\"rvBar\" hidden><button type=\"button\" id=\"rvOpen\" aria-haspopup=\"dialog\" aria-expanded=\"false\"><span>Review</span><em id=\"rvPct\"></em><span class=\"rvch\" aria-hidden=\"true\"></span></button></div>\n<div class=\"rvov\" id=\"rvOv\" hidden><div class=\"rvsheet\" id=\"rvSheet\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Review\"><div class=\"rvgrab\"></div><div class=\"rvh\"><b>Review</b><button type=\"button\" class=\"rvx\" id=\"rvClose\" aria-label=\"Close Review\"><i></i></button></div><div class=\"rvtabs\" id=\"rvTabs\" role=\"tablist\"><button type=\"button\" role=\"tab\" data-t=\"week\">This week</button><button type=\"button\" role=\"tab\" data-t=\"cal\">Calendar</button></div><div class=\"rvbody\" id=\"rvBody\"></div></div></div>\n\n  <header class=\"top\">\n    <div class=\"ring\" aria-hidden=\"true\"><svg viewBox=\"0 0 96 96\"><circle class=\"track\" cx=\"48\" cy=\"48\" r=\"40\" fill=\"none\" stroke-width=\"9\"/><circle id=\"bar\" class=\"bar\" cx=\"48\" cy=\"48\" r=\"40\" fill=\"none\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-dasharray=\"251.33\" stroke-dashoffset=\"251.33\"/></svg><div class=\"num\"><b id=\"ringNum\">0/0</b></div></div>\n    <div class=\"date\"><h1 id=\"dateLine\">Today</h1><p id=\"subLine\"></p></div>\n    <div class=\"tools\"><button class=\"ib\" id=\"tSearchBtn\" type=\"button\" data-tip=\"Search\" aria-label=\"Search today\u2019s tasks\" aria-expanded=\"false\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-3.5-3.5\"/></svg></button><button class=\"ib\" id=\"qaToggle\" type=\"button\" data-tip=\"Add a task\" aria-label=\"Add a task for today only\" aria-expanded=\"false\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg></button><button class=\"btn primary small\" id=\"addQuick\" type=\"button\">+ Add task</button><button class=\"ib\" id=\"editBtn\" type=\"button\" data-tip=\"Edit list\" aria-label=\"Edit list\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20l1-4L16.5 4.5a2 2 0 013 3L8 19l-4 1z\"/></svg></button><span class=\"tmenu\"><button class=\"ib\" id=\"untickBtn\" type=\"button\" data-tip=\"More\" aria-label=\"More\" aria-haspopup=\"menu\" aria-expanded=\"false\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"5\" cy=\"12\" r=\"1.3\"/><circle cx=\"12\" cy=\"12\" r=\"1.3\"/><circle cx=\"19\" cy=\"12\" r=\"1.3\"/></svg><i class=\"udot\" aria-hidden=\"true\"></i></button><div class=\"lmenu\" id=\"todayMenu\" role=\"menu\" hidden><div class=\"mh\">Today</div><button type=\"button\" role=\"menuitem\" data-a=\"endday\" hidden><span class=\"mt\"><b>End day</b><small>Unfinished tasks go to Missed. Then start the next day.</small></span></button><button type=\"button\" role=\"menuitem\" data-a=\"early\"><span class=\"mt\"><b>End day early</b><small>Unfinished tasks count as skipped, not missed.</small></span></button><button type=\"button\" role=\"menuitem\" data-a=\"off\"><span class=\"mt\"><b id=\"offLbl\">Take today off</b><small id=\"offSub\">Hides this list\u2019s tasks for today.</small></span></button><button type=\"button\" role=\"menuitem\" data-a=\"untick\"><span class=\"mt\"><b>Reset completed</b><small>Sets completed tasks back to Not started.</small></span></button><hr><div class=\"mh\">App</div><button type=\"button\" role=\"menuitem\" data-a=\"settings\"><span class=\"mt\"><b>Settings</b><small>Appearance, backups and export.</small></span><span class=\"utag\" id=\"utag\" hidden>Update ready</span></button></div></span></div>\n  </header>\n  <div class=\"bar2\"><div class=\"switch\" id=\"switch\"></div><div class=\"fseg\" id=\"fseg\" role=\"radiogroup\" aria-label=\"View\"><button type=\"button\" role=\"radio\" data-v=\"all\" aria-checked=\"true\">All</button><button type=\"button\" role=\"radio\" data-v=\"focus\" aria-checked=\"false\">Focus</button></div></div>\n  <div class=\"rems\" id=\"remBar\" hidden></div>\n  <div class=\"note\" id=\"storageNote\" hidden></div>\n  <div class=\"toolbar\"><span class=\"confirm\" id=\"untickConfirm\" role=\"group\" aria-label=\"Confirm untick all\" hidden>Reset all completed tasks to Not started? <button class=\"btn small danger\" id=\"untickYes\" type=\"button\">Yes, reset them</button><button class=\"btn small\" id=\"untickNo\" type=\"button\">No</button></span>\n<span class=\"confirm\" id=\"todayAsk\" style=\"flex-wrap:wrap\" hidden></span></div>\n  <div id=\"qaWrap\">\n    <div class=\"fold\" id=\"qaFold\"><div class=\"foldin\"><div class=\"qa\"><input class=\"in\" id=\"qaInput\" maxlength=\"200\" autocomplete=\"off\" placeholder=\"Add a task for today only\" aria-label=\"Add a task for today only\"><button class=\"btn primary\" type=\"button\" id=\"qaBtn\">Add</button></div><div class=\"err\" id=\"eQa\"></div></div></div>\n    <div class=\"fold\" id=\"sFold\"><div class=\"foldin\"><div class=\"qa\"><input class=\"in\" id=\"tSearch\" type=\"search\" placeholder=\"Search today\u2019s tasks\" aria-label=\"Search today\u2019s tasks\" autocomplete=\"off\"></div></div></div>\n  </div>\n  <form class=\"panel\" id=\"listForm\" hidden novalidate>\n    <h3 id=\"lfTitle\">New list</h3>\n    <div class=\"f\"><label for=\"lName\">List name</label><input class=\"in\" id=\"lName\" maxlength=\"40\" autocomplete=\"off\" placeholder=\"e.g. Personal\"><div class=\"err\" id=\"eL\"></div></div>\n    <div class=\"f\"><div class=\"lab\">Colour</div><div class=\"lcolors\" id=\"lColors\"></div></div>\n    <div class=\"f\"><div class=\"lab\">Sections</div><div id=\"secRows\"></div><button type=\"button\" class=\"btn small\" id=\"addSec\" style=\"margin-top:8px\">+ Add section</button><div class=\"hint\">Drag a section by its handle to reorder. 1 to 6 sections. Like Start, During, End of shift for work, or Morning, Afternoon, Evening at home.</div><div class=\"err\" id=\"eS\"></div></div>\n    <div class=\"f\"><div class=\"lab\">New day begins</div><div class=\"seg\" id=\"lDay\"><label><input type=\"radio\" name=\"ld\" value=\"auto\" checked><span>Automatic</span></label><label><input type=\"radio\" name=\"ld\" value=\"manual\"><span>Manual</span></label></div><div class=\"hint\" id=\"lDayHint\">Automatic starts a new day at 12 AM. Manual keeps the day open until you tap End day. Switching back to Automatic closes an open day.</div></div>\n    <div class=\"f\"><div class=\"lab\">Until done labels</div><div class=\"seg\" id=\"lUntil\"><label><input type=\"radio\" name=\"lu\" value=\"show\" checked><span>Show</span></label><label><input type=\"radio\" name=\"lu\" value=\"hide\"><span>Hide</span></label></div><div class=\"hint\">The \u201cUntil done \u00b7 day 3\u201d tag on tasks in this list. Due dates and \u201cOverdue\u201d still show.</div></div>\n<div class=\"f\"><div class=\"lab\">Days off</div><div class=\"seg\" id=\"lOffDays\"></div><div class=\"hint\">On these days the list rests: no tasks, nothing missed, streak kept.</div></div>\n    <div class=\"f\"><div class=\"lab\">Extra days off</div><div class=\"row\"><input class=\"in\" type=\"date\" id=\"lOffDate\" style=\"flex:1;width:auto\" aria-label=\"Extra day off\"><button class=\"btn\" type=\"button\" id=\"lOffAdd\">Add date</button></div><div class=\"chips\" id=\"lOffChips\"></div><div class=\"err\" id=\"eOff\"></div></div>\n    <div class=\"actions\"><button class=\"btn primary\" type=\"submit\" id=\"lSave\">Create list</button><button class=\"btn\" type=\"button\" id=\"lCancel\">Cancel</button><span id=\"lDelWrap\"></span></div>\n  </form>\n    <section class=\"panel\" id=\"bkPanel\" hidden>\n      <h3>Backups and export</h3>\n<div id=\"updRow\" class=\"setblk\" hidden><button class=\"btn primary updbtn\" type=\"button\" id=\"updNow\">Update now</button><p class=\"hint upd-hint\">A new version is ready. Your list stays as it is.</p></div>\n<div id=\"acctFoot\" class=\"setblk\" hidden><h4 class=\"sethd\">Account</h4><div class=\"acctrow\"><div class=\"acctin\"><div>Signed in</div><div class=\"em\" id=\"acctName\"></div></div><button class=\"btn tt\" type=\"button\" id=\"signOutBtn\"><span class=\"tn\">Sign out</span><span class=\"ta\">Tap again</span></button></div></div>\n\n<div class=\"themewrap\" style=\"display:none\"><div class=\"themesw\" role=\"radiogroup\" aria-label=\"Theme\"><button type=\"button\" role=\"radio\" data-th=\"auto\" aria-checked=\"true\">Auto</button><button type=\"button\" role=\"radio\" data-th=\"light\" aria-checked=\"false\">Light</button><button type=\"button\" role=\"radio\" data-th=\"dark\" aria-checked=\"false\">Dark</button></div></div>\n<div id=\"vibWrap\" hidden><h4 class=\"sethd\">Feel</h4>\n<div class=\"vibrow\"><span>Vibrate when I tick a task</span><button type=\"button\" class=\"vsw\" id=\"vibSw\" role=\"switch\" aria-checked=\"true\" aria-label=\"Vibrate when I tick a task\"><i></i></button></div></div>\n\n      <p class=\"hint\" style=\"margin:0 0 12px\">Your own list only. A copy is saved after every change and at the start of each day. Tap Back up now to save one yourself. Restoring replaces your tasks and reminders, and keeps tasks others gave you since.</p>\n      <div id=\"bkList\"></div>\n      <button class=\"btn primary\" type=\"button\" id=\"bkNow\">Back up now</button> <button class=\"btn\" type=\"button\" id=\"bkShow\">Show backups</button>\n      <div class=\"row\" style=\"margin-top:16px;padding-top:14px;border-top:1px solid var(--line)\">\n        <button class=\"btn\" type=\"button\" id=\"expBtn\" hidden>Download backup</button>\n        <label class=\"btn\" for=\"impFile\" id=\"impLabel\">Import a file</label>\n        <input type=\"file\" id=\"impFile\" accept=\".json,application/json\" hidden>\n      </div>\n      <div class=\"hint\">Import brings in a backup file saved from Tickly.</div>\n      <div id=\"impConfirm\" style=\"margin-top:10px\"></div>\n      <div class=\"err\" id=\"eBk\"></div>\n      <div class=\"okmsg\" id=\"okBk\"></div>\n          <div class=\"actions\" style=\"margin-top:16px\"><button class=\"btn\" type=\"button\" id=\"bkClose\">Close</button></div>\n<p class=\"appver\">Version 39 <button type=\"button\" class=\"linkbtn\" id=\"updCheck\" hidden>Check for updates</button></p><div class=\"okmsg\" id=\"updMsg\" style=\"text-align:center\"></div>\n    </section>\n  <div class=\"cfm\" id=\"endSheet\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"esT\" aria-describedby=\"esP\" hidden><div class=\"cfmbox\"><h3 id=\"esT\">End your day?</h3><p id=\"esP\"></p><div class=\"esbtns\"><button class=\"btn primary\" type=\"button\" id=\"esMiss\">Count as missed</button><button class=\"btn\" type=\"button\" id=\"esSkip\">Count as skipped</button></div><div class=\"escx\"><button class=\"btn\" type=\"button\" id=\"esNo\">Cancel</button></div></div></div>\n  <div class=\"cfm\" id=\"cfm\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"cfmT\" aria-describedby=\"cfmP\" hidden><div class=\"cfmbox\"><h3 id=\"cfmT\"></h3><p id=\"cfmP\"></p><div class=\"actions\"><button class=\"btn\" type=\"button\" id=\"cfmNo\">Cancel</button><button class=\"btn redfill\" type=\"button\" id=\"cfmYes\"></button></div></div></div>\n<div class=\"undo\" id=\"undoBar\" role=\"status\" hidden><span id=\"undoMsg\"></span><button class=\"btn small\" type=\"button\" id=\"undoBtn\">Undo</button></div>\n  <div id=\"todayView\"></div>\n\n  <div id=\"editView\" hidden>\n    <div class=\"tabs\" role=\"tablist\" aria-label=\"Edit list\">\n      <button type=\"button\" role=\"tab\" class=\"tab\" data-tab=\"tasks\" aria-selected=\"true\">Tasks</button>\n      <button type=\"button\" role=\"tab\" class=\"tab\" data-tab=\"reminders\" aria-selected=\"false\">Reminders</button><button type=\"button\" role=\"tab\" class=\"tab\" data-tab=\"sections\" aria-selected=\"false\">Sections &amp; days off</button>\n    </div>\n    <div id=\"secPane\" hidden></div><div id=\"tasksPane\">\n      <div class=\"etools2\" id=\"etools2\">\n        <button type=\"button\" class=\"addbtn\" id=\"addBtn\" aria-expanded=\"false\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg><span>Add task</span></button>\n        <button type=\"button\" class=\"sqbtn\" id=\"sBtn\" aria-label=\"Search tasks\" title=\"Search\" aria-expanded=\"false\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-4-4\"/></svg></button>\n        <button type=\"button\" class=\"sqbtn\" id=\"selBtn\" aria-label=\"Select tasks\" title=\"Select\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 7l2 2 4-4M3 17l2 2 4-4M13 7h8M13 17h8\"/></svg></button>\n        <button type=\"button\" class=\"donesel\" id=\"doneSel\" hidden>Done selecting</button>\n      </div>\n      <div class=\"xfold\" id=\"sFold2\"><div class=\"xin\"><div class=\"esrch\"><input class=\"in\" id=\"eSearch\" type=\"search\" placeholder=\"Search tasks in this list\" aria-label=\"Search tasks in this list\" autocomplete=\"off\"></div></div></div>\n      <div class=\"xfold\" id=\"addSlot\"><div class=\"xin\" id=\"addSlotIn\">\n      <form class=\"xform\" id=\"taskForm\" novalidate>\n        <h3 id=\"formTitle\">Add a task</h3>\n        <div class=\"f\">\n          <label for=\"fName\">Task name</label>\n          <input class=\"in\" id=\"fName\" maxlength=\"200\" autocomplete=\"off\">\n          <div class=\"err\" id=\"eName\"></div>\n        </div>\n        <div class=\"f\">\n          <label for=\"fNotes\">Notes (optional)</label>\n          <textarea class=\"in\" id=\"fNotes\" maxlength=\"2000\" rows=\"2\" placeholder=\"Details, links, who to tag\"></textarea>\n        </div>\n        <div class=\"opt\" data-o=\"steps\">\n          <button type=\"button\" class=\"oh\" aria-expanded=\"false\"><span>Steps</span><em id=\"oSteps\">None</em><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 6l6 6-6 6\"/></svg></button>\n          <div class=\"ob\"><div class=\"obi\"><div class=\"opad\">\n            <textarea class=\"in\" id=\"fSteps\" rows=\"3\" placeholder=\"One step per line\" aria-label=\"Steps, one per line\"></textarea>\n            <div class=\"hint\">One per line. Ticking the last step finishes the task.</div>\n            <div class=\"err\" id=\"eSteps\"></div>\n          </div></div></div>\n        </div>\n        <div class=\"opt\" data-o=\"due\">\n          <button type=\"button\" class=\"oh\" aria-expanded=\"false\"><span>Due time</span><em id=\"oDue\">None</em><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 6l6 6-6 6\"/></svg></button>\n          <div class=\"ob\"><div class=\"obi\"><div class=\"opad\">\n            <div class=\"row\"><input class=\"in\" type=\"time\" id=\"fDue\" style=\"width:auto\" aria-label=\"Due time\"><button type=\"button\" class=\"btn small\" id=\"dueClear\">Clear</button></div>\n            <div class=\"hint\">Your device\u2019s time. The task turns red if it\u2019s still not completed after it.</div>\n          </div></div></div>\n        </div>\n        <div class=\"opt\" data-o=\"sec\">\n          <button type=\"button\" class=\"oh\" aria-expanded=\"false\"><span>Section</span><em id=\"oSec\">&nbsp;</em><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 6l6 6-6 6\"/></svg></button>\n          <div class=\"ob\"><div class=\"obi\"><div class=\"opad\">\n            <div class=\"seg\" id=\"fSection\" role=\"radiogroup\" aria-label=\"Section\"></div>\n          </div></div></div>\n        </div>\n        <div class=\"opt\" data-o=\"rep\">\n          <button type=\"button\" class=\"oh\" aria-expanded=\"false\"><span>Repeats</span><em id=\"oRep\">Every day</em><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 6l6 6-6 6\"/></svg></button>\n          <div class=\"ob\"><div class=\"obi\"><div class=\"opad\">\n            <select class=\"in\" id=\"fFreq\" aria-label=\"How often\">\n              <option value=\"daily\">Every day</option>\n              <option value=\"weekly\">Pick weekdays</option>\n              <option value=\"everyn\">Every few days</option>\n              <option value=\"monthly\">Monthly</option>\n              <option value=\"dates\">Pick date(s)</option>\n              <option value=\"until\">Until done</option>\n            </select>\n            <div class=\"hint\" data-for=\"until\">Shows every day until you tick it. Never counts as missed. Add a due date to see a deadline.</div>\n\n            <div class=\"f\" data-for=\"once\">\n              <label for=\"fOnce\">Date</label>\n              <input class=\"in\" type=\"date\" id=\"fOnce\">\n              <div class=\"err\" id=\"eOnce\"></div>\n            </div>\n\n            <div class=\"f\" data-for=\"dates\">\n              <label for=\"fDate\">Dates</label>\n              <div class=\"row\"><input class=\"in\" type=\"date\" id=\"fDate\" style=\"flex:1;width:auto\"><button class=\"btn\" type=\"button\" id=\"addDateBtn\">Add date</button></div>\n              <div class=\"chips\" id=\"dateChips\"></div>\n              <div class=\"hint\">Add one date or many. Tap a date to remove it.</div>\n              <div class=\"err\" id=\"eDates\"></div>\n            </div>\n\n            <div data-for=\"weekly\">\n              <div class=\"f\">\n                <div class=\"row\"><label for=\"fWeeks\">Every</label><input class=\"in num\" type=\"number\" id=\"fWeeks\" min=\"1\" max=\"52\" value=\"1\"><span>week(s)</span></div>\n                <div class=\"err\" id=\"eWeeks\"></div>\n              </div>\n              <div class=\"f\">\n                <div class=\"lab\">On these days</div>\n                <div class=\"seg\" id=\"fDays\"></div>\n                <div class=\"err\" id=\"eDays\"></div>\n              </div>\n            </div>\n\n            <div data-for=\"monthly\">\n              <div class=\"f\">\n                <div class=\"row\"><label for=\"fMonths\">Every</label><input class=\"in num\" type=\"number\" id=\"fMonths\" min=\"1\" max=\"24\" value=\"1\"><span>month(s)</span></div>\n                <div class=\"err\" id=\"eMonths\"></div>\n              </div>\n              <div class=\"f\">\n                <div class=\"lab\">On</div>\n                <div class=\"row\">\n                  <div class=\"seg\">\n                    <label><input type=\"radio\" name=\"mon\" value=\"day\" checked><span>Day</span></label>\n                  </div>\n                  <input class=\"in num\" type=\"number\" id=\"fMonthDay\" min=\"1\" max=\"31\" value=\"1\" aria-label=\"Day of the month\">\n                  <div class=\"seg\">\n                    <label><input type=\"radio\" name=\"mon\" value=\"last\"><span>Last day</span></label>\n                  </div>\n                </div>\n                <div class=\"hint\">Day 29, 30 or 31 falls on the last day in shorter months.</div>\n                <div class=\"err\" id=\"eMonthDay\"></div>\n              </div>\n            </div>\n\n            <div class=\"f\" data-for=\"everyn\">\n              <div class=\"row\"><label for=\"fN\">Every</label><input class=\"in num\" type=\"number\" id=\"fN\" min=\"1\" max=\"365\" value=\"2\"><span>days</span></div>\n              <div class=\"err\" id=\"eN\"></div>\n            </div>\n\n            <div class=\"two\" data-for=\"repeat\">\n              <div class=\"f\">\n                <label for=\"fStart\">Start date</label>\n                <input class=\"in\" type=\"date\" id=\"fStart\">\n                <div class=\"err\" id=\"eStart\"></div>\n              </div>\n              <div class=\"f\">\n                <label for=\"fEnd\">End date (optional)</label>\n                <input class=\"in\" type=\"date\" id=\"fEnd\">\n                <div class=\"err\" id=\"eEnd\"></div>\n              </div>\n            </div>\n          </div></div></div>\n        </div>\n        <div class=\"actions\">\n          <button class=\"btn primary\" type=\"submit\" id=\"submitBtn\">Add task</button>\n          <button class=\"btn\" type=\"button\" id=\"cancelBtn\">Cancel</button>\n        </div>\n      </form>\n      </div></div>\n      <div id=\"allList\"></div>\n    </div>\n    <section class=\"panel\" id=\"remPanel\">\n      <h3>Reminders</h3>\n      <p class=\"hint\" style=\"margin:-8px 0 12px\">Optional. A reminder shows under the date while it is due. Up to 6 in this list.</p>\n      <div id=\"remList\"></div>\n      <div class=\"row\"><input class=\"in\" id=\"remInput\" maxlength=\"160\" placeholder=\"e.g. Drink water\" aria-label=\"Reminder text\" style=\"flex:1 1 200px;width:auto\"><button class=\"btn primary\" type=\"button\" id=\"remAdd\">Add reminder</button><button class=\"btn\" type=\"button\" id=\"remCancel\" hidden>Cancel</button></div>\n      <div class=\"f\" style=\"margin-top:14px\"><div class=\"lab\">Type</div><div class=\"seg\" id=\"remKind\"><label><input type=\"radio\" name=\"rk\" value=\"every\" checked><span>Repeat every</span></label><label><input type=\"radio\" name=\"rk\" value=\"at\"><span>At a time</span></label></div></div>\n      <div class=\"row\" id=\"remEveryRow\"><select class=\"in\" id=\"remTimer\" aria-label=\"Repeat every\" style=\"width:auto\"><option value=\"0\">No timer (just a note)</option><option value=\"15\">15 min</option><option value=\"30\">30 min</option><option value=\"45\">45 min</option><option value=\"60\">1 hour</option><option value=\"90\">1 h 30 min</option><option value=\"120\">2 hours</option><option value=\"180\">3 hours</option><option value=\"240\">4 hours</option><option value=\"custom\">Custom</option></select><span id=\"remCustomWrap\" hidden><input class=\"in num\" type=\"number\" id=\"remCustom\" min=\"5\" max=\"720\" value=\"60\" aria-label=\"Timer in minutes\"> min</span></div>\n      <div class=\"row\" id=\"remAtRow\" hidden><label for=\"remAt\" style=\"font-size:14px;font-weight:600\">Time</label><input class=\"in\" type=\"time\" id=\"remAt\" style=\"width:auto\"></div>\n      <div class=\"hint\" id=\"remKindHint\">It gets a Done button and counts down. Tap Done to restart it.</div>\n      <div class=\"f\" style=\"margin-top:14px\"><div class=\"lab\">Days</div><div class=\"seg\" id=\"remDays\"></div><div class=\"hint\">None selected means every day.</div></div>\n      <div class=\"f\"><div class=\"lab\">Active hours</div><div class=\"row\"><input class=\"in\" type=\"time\" id=\"remFrom\" aria-label=\"From\" style=\"width:auto\"> to <input class=\"in\" type=\"time\" id=\"remTo\" aria-label=\"To\" style=\"width:auto\"></div><div class=\"hint\">Optional. Outside these hours it stays hidden. Leave both empty for all day.</div></div>\n      <div class=\"err\" id=\"eRem\"></div>\n    </section>\n    \n  </div>\n</div>\n";
var DEFAULT_SECS=[{id:"start",name:"Tasks"}];
function makeApp(host,realdb,PID,ctx){
var api={refresh:function(){}};
var root=host.attachShadow({mode:"open"});
root.innerHTML="<style>"+CSS+"</style><div class='tk-body'>"+HTML+"</div>";
var real=window.document,inner=root.querySelector(".tk-body");
var FAKE={use:function(n){
  if(n==="db") return Promise.resolve(realdb?{collection:function(){return {doc:function(d){return realdb.doc((d==="checklist"?"boards/":"boards-backup/")+PID)}}}}:null);
  if(n==="user") return Promise.resolve({id:function(){return Promise.resolve("x")}});
  return Promise.resolve(null)}};
(function(document){
try{var _v=localStorage.getItem("tb.daily-checklist-theme");if(_v==="light"||_v==="dark")document.documentElement.setAttribute("data-theme",_v);var _c=localStorage.getItem("tb.daily-checklist-curlist")||"work",_l=JSON.parse(localStorage.getItem("tb.daily-checklist-look")||"null");if(_l&&_l.id===_c&&_l.color&&_l.color!=="#E8AE3C")document.documentElement.style.setProperty("--accent",_l.color)}catch(e){}
(function(){
"use strict";
var SECC=["var(--start)","var(--during)","var(--end)","var(--ok)","#4FB3B3","var(--danger)"];
var LCOLORS=["#E8AE3C","#6EA8E6","#A994E6","#6CC795","#F08A80","#4FB3B3"];
var DEFAULT_LISTS=[{id:"work",name:"Work",manual:true,color:"#E8AE3C",secs:DEFAULT_SECS}];
var SECTIONS=[], curList="work";
try{curList=localStorage.getItem("tb.daily-checklist-curlist")||"work"}catch(e){}
function normalize(o){var r=allManual(oneList(normalize1(o)));return r}
function allManual(r){if(Array.isArray(r.lists)) r.lists=r.lists.map(function(l){return l.manual&&l.manualSince?l:Object.assign({},l,{manual:true,manualSince:l.manualSince||realToday()})});return r}
function oneList(r){if(Array.isArray(r.lists)&&r.lists.length>1){var k=r.lists[0];r.lists=[k];r.tasks.forEach(function(t){t.list=k.id});if(Array.isArray(r.reminders)) r.reminders.forEach(function(x){x.list=k.id})}return r}
function normalize1(o){var r=normalize0(o);var d=Array.isArray(o&&o.delLists)?o.delLists.filter(function(x){return typeof x==="string"}):[];r.delLists=d;
  if(d.length){var gone=function(id){return d.indexOf(id||"work")>=0};
    if(Array.isArray(r.lists)){var nl=r.lists.filter(function(l){return !gone(l.id)});if(nl.length) r.lists=nl}
    r.tasks=r.tasks.filter(function(t){return !gone(t.list)});
    if(Array.isArray(r.reminders)) r.reminders=r.reminders.filter(function(x){return !gone(x.list)});
    if(r.hold) d.forEach(function(k){delete r.hold[k]})}
  return r}
function listsArr(){return Array.isArray(state.lists)&&state.lists.length?state.lists:DEFAULT_LISTS}
function curL(){var ls=listsArr();for(var i=0;i<ls.length;i++){if(ls[i].id===curList) return ls[i]}return ls[0]}
function applyList(){var L=curL();if(mode!=="loading"){curList=L.id;try{localStorage.setItem("tb.daily-checklist-look",JSON.stringify({id:L.id,name:L.name,color:L.color}))}catch(e){}}var LC=L.color;if(mode==="loading"){try{var lk=JSON.parse(localStorage.getItem("tb.daily-checklist-look")||"null");if(lk&&lk.id===curList) LC=lk.color}catch(e){}}SECTIONS=L.secs.map(function(s,i){return {id:s.id,name:s.name,c:SECC[i%SECC.length]}});
  var an=LCOLORS.indexOf(LC);if(an>0) document.documentElement.setAttribute("data-acc",an); else document.documentElement.removeAttribute("data-acc")}
function inList(x){return (x.list||"work")===curList}
var DELEG={id:"deleg",name:"Delegated tasks",c:"var(--deleg,#E273B0)"};
function ALL(){return [DELEG].concat(SECTIONS)}
function secIdOf(x){if(x.from&&x.from!==PID&&!x.placed) return "deleg";for(var i=0;i<SECTIONS.length;i++){if(SECTIONS[i].id===x.section) return x.section}return SECTIONS.length?SECTIONS[0].id:x.section}
function offOf(L){var o=(L&&L.off)||{};return {days:Array.isArray(o.days)?o.days:[],dates:Array.isArray(o.dates)?o.dates:[]}}
function listById(id){var ls=listsArr();for(var i=0;i<ls.length;i++){if(ls[i].id===id) return ls[i]}return null}
function offByRule(id,s){var L=listById(id);if(!L) return false;var o=offOf(L);return o.days.indexOf(parse(s).getDay())>=0||o.dates.indexOf(s)>=0}
function dayOverride(id){var d=DS(id).dayMode;return d&&d.date===today()&&d.map?(d.map[id]||null):null}
function offToday(id){var ov=dayOverride(id);if(ov==="work") return false;if(ov==="off") return true;return offByRule(id,today())}
function offOnDay(id,s,rec){if(rec&&Array.isArray(rec.off)&&rec.off.indexOf(id)>=0) return true;if(s===today()) return offToday(id);return offByRule(id,s)}
function setDayMode(id,v){var S=DS(id),t=dayOfList(id);if(!S.dayMode||S.dayMode.date!==t) S.dayMode={date:t,map:{}};if(v) S.dayMode.map[id]=v;else delete S.dayMode.map[id]}
function mapSec(secId,toId){var L=listById(toId);if(!L||!L.secs.length) return secId;for(var i=0;i<L.secs.length;i++){if(L.secs[i].id===secId) return secId}return L.secs[0].id}
function recL(r){r=r||{};var dueL=(r.due||[]).filter(function(x){return (x.l||"work")===curList}),hv={};dueL.forEach(function(x){hv[x.id]=1});(r.prog||[]).forEach(function(id){if(hv[id]) return;var tk=taskById(id);if(tk&&(tk.list||"work")===curList&&tk.rule&&tk.rule.type==="until") dueL.push({id:id,n:tk.name,s:tk.section,l:tk.list||"work",u:1})});return {due:dueL,done:r.done||[],late:r.late||[],prog:r.prog||[],skip:r.skip||[]}}
var DAYS=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
var DAY_ORDER=[1,2,3,4,5,6,0];
var LS_KEY="tb.daily-checklist-v1."+PID;

var state={tasks:[],ticks:{date:"",ids:[]},started:[]};
var mode="loading"; // account | local
var docRef=null, editing=false, editId=null, confirmId=null;
var $=function(id){return document.getElementById(id)};

/* ---------- dates (local time) ---------- */
function pad(n){return (n<10?"0":"")+n}
function ymd(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
function parse(s){var p=s.split("-");return new Date(+p[0],+p[1]-1,+p[2])}
function realToday(){return ymd(new Date())}
function today(){var h=(typeof state==="object"&&state&&state.hold)?state.hold[curList]:null;return h&&h.date?h.date:ymd(new Date())}
function heldOf(id){return (typeof state==="object"&&state&&state.hold&&state.hold[id])||null}
function DS(id){return heldOf(id||curList)||state}
function dayOfList(id){var h=heldOf(id);return h&&h.date?h.date:realToday()}
function eachDS(fn){fn(state);if(state.hold) Object.keys(state.hold).forEach(function(k){fn(state.hold[k])})}
function ticksOf(id){var S=DS(id),d=dayOfList(id);return S.ticks&&S.ticks.date===d&&Array.isArray(S.ticks.ids)?S.ticks.ids:[]}
function doOf(id){var S=DS(id),d=dayOfList(id);return S.doToday&&S.doToday.date===d&&Array.isArray(S.doToday.ids)?S.doToday.ids:[]}
function dayNum(s){var p=s.split("-");return Math.round(Date.UTC(+p[0],+p[1]-1,+p[2])/864e5)}
function addDays(s,n){var d=parse(s);d.setDate(d.getDate()+n);return ymd(d)}
function short(s){var d=parse(s);return DAYS[d.getDay()]+" "+s}
function lastOfMonth(y,m){return new Date(y,m+1,0).getDate()}

/* ---------- schedule ---------- */
function isDue(t,s){
  var r=t.rule;
  if(r.type==="once") return s===r.date;
  if(r.type==="dates") return r.dates.indexOf(s)>=0;
  if(r.type==="until") return s>=(r.start||s)&&(!t.doneOn||s<=t.doneOn);
  if(r.start && s<r.start) return false;
  if(r.end && s>r.end) return false;
  var d=parse(s), wd=d.getDay();
  switch(r.type){
    case "daily": return true;
    case "monsat": return wd!==0;
    case "weekly":
      if(r.days.indexOf(wd)<0) return false;
      var mon=function(x){var dd=parse(x);return dayNum(x)-((dd.getDay()+6)%7)};
      return Math.round((mon(s)-mon(r.start))/7)%r.every===0;
    case "monthly":
      var st=parse(r.start), diff=(d.getFullYear()-st.getFullYear())*12+d.getMonth()-st.getMonth();
      if(diff<0||diff%r.every!==0) return false;
      var last=lastOfMonth(d.getFullYear(),d.getMonth());
      var target=r.on==="last"?last:Math.min(r.day,last);
      return d.getDate()===target;
    case "everyn": return (dayNum(s)-dayNum(r.start))%r.every===0;
  }
  return false;
}
function nextDue(t,from){
  if(t.rule.type==="until"){if(t.doneOn&&from>t.doneOn) return null;return t.rule.start&&from<t.rule.start?t.rule.start:from}
  if(t.rule.type==="dates"){var up=t.rule.dates.filter(function(d){return d>=from}).sort();return up.length?up[0]:null}
  var s=from;
  for(var i=0;i<800;i++){
    if(t.rule.end && s>t.rule.end) return null;
    if(t.rule.type==="once" && s>t.rule.date) return null;
    if(isDue(t,s)) return s;
    s=addDays(s,1);
  }
  return null;
}
function describe(r){
  var x;
  switch(r.type){
    case "daily": x="Every day";break;
    case "until": x="Until done"+(r.dueDate?", due "+short(r.dueDate):"");break;
    case "monsat": x="Mon to Sat";break;
    case "once": return "One time, "+short(r.date);
    case "dates":
      var up=r.dates.filter(function(d){return d>=today()}).sort();
      var shown=up.slice(0,4).map(short).join(", ");
      return "On "+shown+(up.length>4?" and "+(up.length-4)+" more":"");
    case "weekly":
      var names=DAY_ORDER.filter(function(d){return r.days.indexOf(d)>=0}).map(function(d){return DAYS[d]}).join(", ");
      x=(r.every===1?"Every week":"Every "+r.every+" weeks")+" on "+names;break;
    case "monthly":
      x=(r.every===1?"Monthly":"Every "+r.every+" months")+(r.on==="last"?" on the last day":" on day "+r.day);break;
    case "everyn": x="Every "+r.every+" days";break;
  }
  if(r.start && r.start>today()) x+=", from "+short(r.start);
  if(r.end) x+=", until "+short(r.end);
  return x;
}
function singleDay(x,t){var r=x.rule||{};return (r.type==="dates"&&Array.isArray(r.dates)&&r.dates.length===1&&r.dates[0]===t)||(r.type==="once"&&r.date===t)}
function alive(t){return nextDue(t,today())!==null||(state.started||[]).indexOf(t.id)>=0||doTodayIds().indexOf(t.id)>=0}

/* ---------- storage ---------- */
function clone(o){return JSON.parse(JSON.stringify(o))}
function normHold(m){var out={};if(!m||typeof m!=="object"||Array.isArray(m)) return out;
  Object.keys(m).forEach(function(k){var h=m[k];if(!h||typeof h.date!=="string"||!h.date) return;var d=h.date;
    function ds(f,key){return (f&&f.date===d&&Array.isArray(f[key]))?{date:d,ids:f[key].slice()}:{date:d,ids:[]}}
    var sm={};if(h.stepTicks&&h.stepTicks.date===d&&h.stepTicks.map&&typeof h.stepTicks.map==="object") Object.keys(h.stepTicks.map).forEach(function(i){if(Array.isArray(h.stepTicks.map[i])) sm[i]=h.stepTicks.map[i].slice()});
    var dm={};if(h.dayMode&&h.dayMode.date===d&&h.dayMode.map&&typeof h.dayMode.map==="object") Object.keys(h.dayMode.map).forEach(function(i){dm[i]=h.dayMode.map[i]});
    out[k]={date:d,ended:!!h.ended,ticks:ds(h.ticks,"ids"),skipDay:ds(h.skipDay,"ids"),doToday:ds(h.doToday,"ids"),dayEnded:ds(h.dayEnded,"ids"),stepTicks:{date:d,map:sm},dayMode:{date:d,map:dm}};
    if(h.fate==="missed"||h.fate==="skipped") out[k].fate=h.fate;
    if(Array.isArray(h.fateIds)) out[k].fateIds=h.fateIds.filter(function(x){return typeof x==="string"});
    if(typeof h.since==="number"&&h.since>0) out[k].since=h.since;if(typeof h.endedAt==="number") out[k].endedAt=h.endedAt});
  return out}
function normalize0(o){
  o=o||{};
  var ticks=(o.ticks&&typeof o.ticks.date==="string"&&Array.isArray(o.ticks.ids))?o.ticks:{date:"",ids:[]};
  var started=Array.isArray(o.started)?o.started:(ticks.date===today()&&Array.isArray(ticks.started)?ticks.started:[]);
  return {tasks:Array.isArray(o.tasks)?o.tasks:[],ticks:{date:ticks.date,ids:ticks.ids},started:started,reminders:Array.isArray(o.reminders)?o.reminders:null,history:(o.history&&typeof o.history==="object"&&!Array.isArray(o.history))?o.history:{},dismissed:Array.isArray(o.dismissed)?o.dismissed:[],remChecked:(o.remChecked&&typeof o.remChecked==="object"&&!Array.isArray(o.remChecked))?o.remChecked:{},remSnooze:(o.remSnooze&&typeof o.remSnooze==="object"&&!Array.isArray(o.remSnooze))?o.remSnooze:{},skipDay:(o.skipDay&&typeof o.skipDay.date==="string"&&Array.isArray(o.skipDay.ids))?o.skipDay:{date:"",ids:[]},theme:(o.theme==="light"||o.theme==="dark")?o.theme:"auto",catchUp1:!!o.catchUp1,dayEnded:(o.dayEnded&&typeof o.dayEnded.date==="string"&&Array.isArray(o.dayEnded.ids))?o.dayEnded:{date:"",ids:[]},doToday:(o.doToday&&typeof o.doToday.date==="string"&&Array.isArray(o.doToday.ids))?o.doToday:{date:"",ids:[]},stepTicks:(o.stepTicks&&typeof o.stepTicks.date==="string"&&o.stepTicks.map&&typeof o.stepTicks.map==="object")?o.stepTicks:{date:"",map:{}},dayMode:(o.dayMode&&typeof o.dayMode.date==="string"&&o.dayMode.map&&typeof o.dayMode.map==="object")?o.dayMode:{date:"",map:{}},lists:(Array.isArray(o.lists)&&o.lists.length)?o.lists:clone(DEFAULT_LISTS),hold:normHold(o.hold)};
}
function loadLocal(){
  try{var raw=localStorage.getItem(LS_KEY);state=normalize(raw?JSON.parse(raw):null)}catch(e){state=normalize(null)}
}
function useLocal(reason){
  if(OFF){reconnect();return}
  if(mode==="local") return;
  var keep=mode==="account"?clone(state):null;
  mode="local";
  loadLocal();
  if(keep && keep.tasks.length && !state.tasks.length){state=keep;writeLocal()}
  ensureReminders();
  var n=$("storageNote");
  n.textContent=reason||"Your tasks and ticks are saved in this browser only. Account saving isn’t available here, so they won’t show on your other devices.";
  n.hidden=false;
  render();
}
function writeLocal(){try{localStorage.setItem(LS_KEY,JSON.stringify(state))}catch(e){}}

var saveTimer=null, saving=Promise.resolve(), dirty=false, synced=false;
function pruneQuick(){var m0=today();if(state.hold) Object.keys(state.hold).forEach(function(k){if(state.hold[k].date<m0) m0=state.hold[k].date});var cut=addDays(m0,-8);state.tasks=state.tasks.filter(function(t){return !(t.quick&&t.rule&&t.rule.type==="dates"&&Array.isArray(t.rule.dates)&&t.rule.dates.every(function(d){return d<cut}))&&!(t.rule&&t.rule.type==="until"&&t.doneOn&&t.doneOn<cut)})}
var undoSnap=null, undoTimer=null, inUndoOp=false, undoing=false;
function showUndo(msg,snap){undoSnap=snap;$("undoMsg").textContent=msg;$("undoBar").hidden=false;clearTimeout(undoTimer);undoTimer=setTimeout(hideUndo,6000)}
function hideUndo(){undoSnap=null;clearTimeout(undoTimer);$("undoBar").hidden=true}
function withUndo(msg,fn){fn()}

/* ---------- safe merge of two devices (three-way: base, mine, theirs) ---------- */
function canon(v){if(Array.isArray(v)) return v.map(canon);if(v&&typeof v==="object"){var o={};Object.keys(v).sort().forEach(function(k){o[k]=canon(v[k])});return o}return v}
function same3(a,b){return JSON.stringify(canon(a))===JSON.stringify(canon(b))}
function setM(b,l,r){b=Array.isArray(b)?b:[];l=Array.isArray(l)?l:[];r=Array.isArray(r)?r:[];
  var add=l.filter(function(x){return b.indexOf(x)<0}),rem=b.filter(function(x){return l.indexOf(x)<0});
  var out=r.filter(function(x){return rem.indexOf(x)<0});add.forEach(function(x){if(out.indexOf(x)<0) out.push(x)});return out}
function dateSetM(b,l,r,key){
  if(!l||!l.date) return r;if(!r||!r.date) return l;
  if(l.date!==r.date) return l.date>r.date?l:r;
  var o=Object.assign({},r,{date:l.date});o[key]=setM(b&&b.date===l.date?b[key]:[],l[key],r[key]);return o}
function byIdM(b,l,r){
  b=Array.isArray(b)?b:[];l=Array.isArray(l)?l:[];r=Array.isArray(r)?r:[];
  var bm={},lm={},rm={};b.forEach(function(x){bm[x.id]=x});l.forEach(function(x){lm[x.id]=x});r.forEach(function(x){rm[x.id]=x});
  var bi=b.map(function(x){return x.id}),li=l.map(function(x){return x.id});
  var common=li.filter(function(i){return bm[i]}),commonB=bi.filter(function(i){return lm[i]});
  var order=same3(common,commonB)?r.map(function(x){return x.id}).concat(li.filter(function(i){return !rm[i]})):li.concat(r.map(function(x){return x.id}).filter(function(i){return !lm[i]}));
  var out=[],seen={};
  order.forEach(function(id){if(seen[id]) return;seen[id]=1;var xb=bm[id],xl=lm[id],xr=rm[id],pick=null;
    if(xl&&xr) pick=same3(xl,xb)?xr:xl;
    else if(xl&&!xr) pick=(!xb||!same3(xl,xb))?xl:null;
    else if(!xl&&xr) pick=(!xb||!same3(xr,xb))?xr:null;
    if(pick) out.push(pick)});
  return out}
function mergeDayParts(B,L,R,M){
  ["ticks","skipDay","dayEnded","doToday"].forEach(function(k){M[k]=dateSetM(B[k],L[k],R[k],"ids")});
  var sl=L.stepTicks,sr=R.stepTicks,sb=B.stepTicks;
  if(sl&&sr&&sl.date===sr.date){var mp={},ks={};Object.keys(sl.map||{}).concat(Object.keys(sr.map||{})).forEach(function(i){ks[i]=1});
    Object.keys(ks).forEach(function(i){mp[i]=setM(sb&&sb.date===sl.date&&sb.map?sb.map[i]:[],(sl.map||{})[i],(sr.map||{})[i])});M.stepTicks={date:sl.date,map:mp}}
  else M.stepTicks=(sl&&sr)?(sl.date>sr.date?sl:sr):(sl||sr);
  var dl=L.dayMode,dr=R.dayMode,db0=B.dayMode;
  if(dl&&dr&&dl.date===dr.date){var dm=Object.assign({},dr.map||{});Object.keys(dl.map||{}).forEach(function(i){if(!db0||db0.date!==dl.date||(db0.map||{})[i]!==dl.map[i]) dm[i]=dl.map[i]});
    if(db0&&db0.date===dl.date) Object.keys(db0.map||{}).forEach(function(i){if(!(i in (dl.map||{}))) delete dm[i]});M.dayMode={date:dl.date,map:dm}}
  else M.dayMode=(dl&&dr)?(dl.date>dr.date?dl:dr):(dl||dr);
}
function merge3(B,L,R){
  var M=Object.assign({},R);
  mergeDayParts(B,L,R,M);
  M.started=setM(B.started,L.started,R.started);
  M.dismissed=setM(B.dismissed,L.dismissed,R.dismissed);
  M.tasks=byIdM(B.tasks,L.tasks,R.tasks);
  M.lists=byIdM(B.lists,L.lists,R.lists);
  M.reminders=(L.reminders===null&&R.reminders===null)?null:byIdM(B.reminders,L.reminders,R.reminders);
  var dl=(L.delLists||[]).concat((R.delLists||[]).filter(function(x){return (L.delLists||[]).indexOf(x)<0}));M.delLists=dl;
  if(dl.length){var gn=function(id){return dl.indexOf(id||"work")>=0};
    if(Array.isArray(M.lists)){var kl=M.lists.filter(function(l){return !gn(l.id)});if(kl.length) M.lists=kl}
    M.tasks=M.tasks.filter(function(t){return !gn(t.list)});
    if(Array.isArray(M.reminders)) M.reminders=M.reminders.filter(function(x){return !gn(x.list)})}
  var hs={},hk={};Object.keys(L.history||{}).concat(Object.keys(R.history||{})).forEach(function(k){hk[k]=1});
  Object.keys(hk).forEach(function(k){var l=(L.history||{})[k],bb=(B.history||{})[k],r=(R.history||{})[k];var v=same3(l,bb)?r:l;if(v!==undefined) hs[k]=v});M.history=hs;
  ["remChecked","remSnooze"].forEach(function(k){var o={},key={};Object.keys(L[k]||{}).concat(Object.keys(R[k]||{})).forEach(function(x){key[x]=1});
    Object.keys(key).forEach(function(x){var l=(L[k]||{})[x],bb=(B[k]||{})[x],r=(R[k]||{})[x];var v=same3(l,bb)?r:l;if(v!==undefined) o[x]=v});M[k]=o});
  var hk2={};Object.keys(L.hold||{}).concat(Object.keys(R.hold||{})).forEach(function(k){hk2[k]=1});M.hold={};
  Object.keys(hk2).forEach(function(k){var l=(L.hold||{})[k],r=(R.hold||{})[k],b=(B.hold||{})[k],v=null;
    if(l&&r){if(l.date!==r.date) v=l.date>r.date?l:r;else{v=Object.assign({},r);mergeDayParts(b&&b.date===l.date?b:{},l,r,v);v.date=l.date;v.ended=same3(l.ended,b&&b.ended)?r.ended:l.ended;v.fate=same3(l.fate,b&&b.fate)?r.fate:l.fate;v.fateIds=same3(l.fateIds,b&&b.fateIds)?r.fateIds:l.fateIds;v.since=(l.since&&r.since)?Math.min(l.since,r.since):(l.since||r.since);if(v.fate===undefined) delete v.fate;if(v.fateIds===undefined) delete v.fateIds;if(!v.since) delete v.since;v.endedAt=v.ended?(Math.max(l.endedAt||0,r.endedAt||0)||undefined):undefined;if(!v.endedAt) delete v.endedAt}}
    else if(l) v=(!b||!same3(l,b))?l:null;
    else v=(!b||!same3(r,b))?r:null;
    if(v) M.hold[k]=v});
  ["theme","catchUp1"].forEach(function(k){M[k]=same3(L[k],B[k])?R[k]:L[k]});
  return M}
/* offline copy: each person's unsent changes are kept on this device and merged when the connection returns */
var OFF=!!realdb,LK="tb.off."+PID+".",restored=false;
function keepOff(){if(!OFF) return;try{localStorage.setItem(LK+"state",JSON.stringify(state))}catch(e){}}
function cleanOff(){if(!OFF) return;keepOff();try{localStorage.removeItem(LK+"dirty")}catch(e){}}
function save(){
  if(undoSnap&&!inUndoOp&&!undoing) hideUndo();
  pruneQuick();catchUpUntil();
  changeBackup();
  if(mode==="local"){writeLocal();return}
  if(mode!=="account") return;
  if(!synced&&!restored) return;
  if(OFF){keepOff();try{localStorage.setItem(LK+"dirty","1")}catch(e){}}
  dirty=true;
  clearTimeout(saveTimer);
  saveTimer=setTimeout(flush,350);
}
var flushing=false, base=null, retryT=null;
function setBase(o){base=clone(o);if(OFF){try{localStorage.setItem(LK+"base",JSON.stringify(base))}catch(e){}}}
function setOffline(v){var t=$("offTag");if(t) t.hidden=!v}
function scheduleRetry(){clearTimeout(retryT);retryT=setTimeout(function(){if(dirty) flush()},15000)}
function flush(){
  if(!dirty||!docRef||flushing||(OFF&&!navigator.onLine)) return;
  flushing=true;dirty=false;
  var local=clone(state),b0=base||normalize(null);
  docRef.get().then(function(s){
    var m=normalize(merge3(b0,normalize(clone(local)),normalize(s.exists?clone(s.data()):null)));
    return docRef.set(m).then(function(){flushing=false;setBase(m);if(dirty){state=normalize(merge3(local,state,clone(m)));keepOff();flush();return}state=m;cleanOff();window.tbSavedAt=Date.now();bg()});
  }).catch(function(){flushing=false;dirty=true;showSaveError();scheduleRetry()});
}
function showSaveError(){if(OFF) return;var n=$("storageNote");n.textContent="Not saved to the board yet. It will keep trying.";n.hidden=false}

function start(){
  render();
  if(OFF){var ls=null;try{ls=JSON.parse(localStorage.getItem(LK+"state")||"null")}catch(e){}
    if(ls&&Array.isArray(ls.tasks)){state=normalize(ls);mode="account";ensureReminders();try{base=JSON.parse(localStorage.getItem(LK+"base")||"null")}catch(e){}if(base) base=normalize(base);try{if(localStorage.getItem(LK+"dirty")==="1") dirty=true}catch(e){}restored=true;render()}
    window.addEventListener("online",function(){if(dirty) flush()});setInterval(function(){if(dirty&&!flushing&&navigator.onLine) flush()},5000)}
  connect();
}
var reT=null,strandedDone=false,unsub=null;
function lost(on){window.tbLost=window.tbLost||{};if(on) window.tbLost["me-"+PID]=1;else delete window.tbLost["me-"+PID]}
function reconnect(){lost(true);clearTimeout(reT);reT=setTimeout(connect,10000)}
/* work an earlier version kept in this browser only: offer it back, never add it silently */
function stranded(server){
  if(strandedDone) return;strandedDone=true;
  var old=null;try{old=JSON.parse(localStorage.getItem(LS_KEY)||"null")}catch(e){}
  if(!old||!Array.isArray(old.tasks)||!old.tasks.length) return;
  old=normalize(old);var a=old.hold&&old.hold.work&&old.hold.work.date,b=server.hold&&server.hold.work&&server.hold.work.date;
  if(!a||(b&&a<=b)) return;
  askConfirm("Add your unsaved work?","This device has work from "+short(a)+" that never reached the board.",
    "Add it",function(){state=normalize(merge3(normalize(null),old,clone(state)));save();render();try{localStorage.setItem(LS_KEY+"-added",localStorage.getItem(LS_KEY));localStorage.removeItem(LS_KEY)}catch(e){}},"Not now");
}
function connect(){
  var c=FAKE;
  Promise.all([c.use("db"),c.use("user")]).then(function(res){
    var db=res[0], user=res[1];
    if(!db||!user){useLocal();return null}
    return user.id().then(function(uid){
      if(!uid){useLocal();return}
      docRef=db.collection("data/users/"+uid).doc("checklist");
      backupRef=db.collection("data/users/"+uid).doc("backups");
      var slow=setTimeout(function(){
        if(mode==="loading"){$("subLine").textContent="Still reaching your saved list…"}
      },10000);
      var first=true;
      if(unsub){try{unsub()}catch(e){}}
      unsub=docRef.onSnapshot(function(snap){
        if(!snap.metadata.fromCache) lost(false);
        if(!snap.metadata.fromCache){clearTimeout(slow);synced=true}
        if(mode==="local") return;
        if(!first && (snap.metadata.hasPendingWrites || dirty || flushing)) return;
        var firstNow=first;first=false;
        mode="account";
        if(OFF&&firstNow&&dirty){if(!base) setBase(normalize(snap.exists?clone(snap.data()):null));flush();return}
        state=normalize(snap.exists?clone(snap.data()):null);
        setBase(state);cleanOff();
        ensureReminders();
        if(OFF&&!snap.metadata.fromCache&&snap.exists) stranded(state);
        if(!snap.metadata.fromCache&&state.tasks.length){try{localStorage.setItem("tb.daily-checklist-lastgood."+PID,JSON.stringify({at:new Date().toISOString(),state:state}))}catch(e){}}
        bg();
      },function(err){
        clearTimeout(slow);
        useLocal();
      });
    });
  }).catch(function(){useLocal()});
}

/* ---------- ticks ---------- */
function ticksToday(){var t=today(),S=DS();return S.ticks&&S.ticks.date===t?S.ticks.ids:[]}
function startedToday(){return state.started||[]}
function doTodayIds(){var d=DS().doToday;return d&&d.date===today()&&Array.isArray(d.ids)?d.ids:[]}
var fxId=null;
var viewMode="all", focusExtra=0;
var vibOn=true;try{vibOn=localStorage.getItem("tb.tickly-vibrate")!=="0"}catch(e){}
var canVib=typeof navigator.vibrate==="function"&&/Android/i.test(navigator.userAgent);
function buzz(){if(vibOn&&canVib){try{navigator.vibrate(12)}catch(e){}}}
(function(){var w=$("vibWrap"),sw=$("vibSw");if(!w||!sw) return;if(canVib) w.hidden=false;sw.setAttribute("aria-checked",vibOn?"true":"false");
  sw.addEventListener("click",function(){vibOn=!vibOn;sw.setAttribute("aria-checked",vibOn?"true":"false");try{localStorage.setItem("tb.tickly-vibrate",vibOn?"1":"0")}catch(e){}if(vibOn) buzz()})})();

try{viewMode=localStorage.getItem("tb.tickly-view")==="focus"?"focus":"all"}catch(e){}
function statusSelect(x,on,started){var cur=on?"done":x.blocked?"blocked":started?"prog":"none",s=document.createElement("select");s.className="pill stat";s.dataset.s=cur;s.setAttribute("aria-label","Status of "+x.name);[["none","Not started"],["prog","In progress"],["blocked","Blocked"],["done","Completed"]].forEach(function(o){var p=document.createElement("option");p.value=o[0];p.textContent=o[1];s.appendChild(p)});s.value=cur;s.addEventListener("click",function(e){e.stopPropagation()});s.addEventListener("change",function(){var v=s.value;if(v==="blocked"){s.value=cur;blockMine(x.id)}else if(cur==="blocked"&&v!=="done"){s.value=cur;askConfirm("Clear the block?",nameOf(x.blocked.by)+" will no longer see that you\u2019re waiting.","Clear block",function(){setStatus(x.id,v)},"Keep blocked")}else setStatus(x.id,v)});return s}
function setStatus(id,v,sure){if(!sure&&v==="none"){var o=taskById(id);if(o&&o.rule&&o.rule.type!=="until"&&startedToday().indexOf(id)>=0&&ticksToday().indexOf(id)<0&&doTodayIds().indexOf(id)<0&&!isDue(o,today())){var nx=nextDue(o,addDays(today(),1));render();askConfirm(nx?"Hide until "+short(nx)+"?":"Take it off your list?",nx?"It is not scheduled today, so it leaves your list until then.":"It is not scheduled again, so it will not come back.",nx?"Hide it":"Take it off",function(){setStatus(id,v,true)},"Keep in progress");return}}if(v==="done"){toggle(id,true);return}if(ticksToday().indexOf(id)>=0) toggle(id,false);var k=taskById(id);if(!k) return;delete k.blocked;var has=startedToday().indexOf(id)>=0;if((v==="prog")!==has) toggleStart(id); else {save();render()}}
function toggle(id,on){fxId=id;buzz();if(on){var bk=taskById(id);if(bk) delete bk.blocked}
  var t=today(), ids=ticksToday().slice();
  var i=ids.indexOf(id);
  if(on&&i<0) ids.push(id);
  if(!on&&i>=0) ids.splice(i,1);
  DS().ticks={date:t,ids:ids};
  var wasProg=startedToday().indexOf(id)>=0;
  if(on) state.started=startedToday().filter(function(s){return s!==id});
  var tkL=taskById(id);
  if(on&&tkL){var runT=carryRun(id),hT=state.history||{},skT=runT.some(function(k){return ((hT[k]||{}).skip||[]).indexOf(id)>=0});tkL.wasProg={date:t,v:wasProg,sk:skT};if(wasProg||skT) runT.forEach(function(k){var r=hT[k];if(!r) return;if(Array.isArray(r.skip)) r.skip=r.skip.filter(function(z){return z!==id});if((r.late||[]).indexOf(id)<0) r.late=(r.late||[]).concat([id])})}
  if(!on&&tkL) revertLate(tkL);
  var tkT=taskById(id);if(on&&tkT) tkT.touched=t;
  if(on){var sk1=skipIds();if(sk1.indexOf(id)>=0) setSkip(sk1.filter(function(z){return z!==id}))}
  var tk=state.tasks.find(function(x){return x.id===id});
  if(tk&&tk.rule&&tk.rule.type==="until"){if(on) tk.doneOn=t; else delete tk.doneOn}
  if(tk&&Array.isArray(tk.steps)&&tk.steps.length){if(on){var was=stepTicks(id);if(was.length<tk.steps.length) tk.prevSteps={date:t,v:was.slice()};setStepTicks(id,tk.steps.map(function(_,k){return k}))}else{var pv=tk.prevSteps;setStepTicks(id,pv&&pv.date===t?pv.v.filter(function(k){return k<tk.steps.length}):[]);delete tk.prevSteps}}
  save();render();
}
function catchUpUntil(){var h=state.history||{},ch=false;state.tasks.forEach(function(tk){if(!(tk.rule&&tk.rule.type==="until"&&tk.doneOn)) return;Object.keys(h).forEach(function(k){var r=h[k];if(k<tk.doneOn&&r&&(r.prog||[]).indexOf(tk.id)>=0&&(r.done||[]).indexOf(tk.id)<0&&(r.late||[]).indexOf(tk.id)<0){r.late=(r.late||[]).concat([tk.id]);ch=true}})});return ch}
function carryRun(id){var t=today(),h=state.history||{},days=Object.keys(h).filter(function(k){return k<t}).sort().reverse(),run=[];
  for(var i=0;i<days.length;i++){var r=h[days[i]]||{},inP=(r.prog||[]).indexOf(id)>=0,dn=(r.done||[]).indexOf(id)>=0,app=inP||dn||(r.due||[]).some(function(x){return x.id===id});
    if(!app) continue; if(inP&&!dn) run.push(days[i]); else break}
  return run}
function carriedSince(id){var t=today(),h=state.history||{},days=Object.keys(h).filter(function(k){return k<t}).sort().reverse(),first=null;for(var i=0;i<days.length;i++){var r=h[days[i]]||{},due=r.due||[],prog=r.prog||[];if(prog.indexOf(id)>=0&&(r.done||[]).indexOf(id)<0){first=days[i];continue}if(due.length) break}return first} function revertLate(tk){var t=today(),h=state.history||{},run=carryRun(tk.id);
  run.forEach(function(k){var r=h[k];if(r&&Array.isArray(r.late)) r.late=r.late.filter(function(z){return z!==tk.id})});
  var w=tk.wasProg,wasSk=!!(w&&w.date===t&&w.sk&&!w.v),back=!wasSk&&((w&&w.date===t&&!!w.v)||run.length>0);if(wasSk) run.forEach(function(k){var r=h[k];if(!r) return;r.skip=Array.isArray(r.skip)?r.skip:[];if(r.skip.indexOf(tk.id)<0) r.skip.push(tk.id)});delete tk.wasProg;delete tk.lateMarks;
  if(back) run.forEach(function(k){var r=h[k];if(r&&Array.isArray(r.skip)) r.skip=r.skip.filter(function(z){return z!==tk.id})});if(back&&startedToday().indexOf(tk.id)<0) state.started=startedToday().concat([tk.id])}
function stepTicks(id){var tkU=taskById(id);if(tkU&&tkU.rule&&tkU.rule.type==="until") return Array.isArray(tkU.stepsDone)?tkU.stepsDone:[];var s=DS().stepTicks;if(s&&s.date===today()&&s.map&&Array.isArray(s.map[id])) return s.map[id];if(tkU&&startedToday().indexOf(id)>=0&&Array.isArray(tkU.stepsDone)) return tkU.stepsDone;return []}
function setStepTicks(id,arr){var tkU=taskById(id);if(tkU&&tkU.rule&&tkU.rule.type==="until"){tkU.stepsDone=arr;return}if(tkU) tkU.stepsDone=arr;var t=today(),S=DS();if(!S.stepTicks||S.stepTicks.date!==t) S.stepTicks={date:t,map:{}};S.stepTicks.map[id]=arr}
var stepWin={};
function toggleStep(x,k){fxId=x.id;buzz();x.touched=today();
  var arr=stepTicks(x.id).slice(), i=arr.indexOf(k);
  if(i<0) arr.push(k); else arr.splice(i,1);
  setStepTicks(x.id,arr);
  if(arr.length>=x.steps.length){x.prevSteps={date:today(),v:stepTicks(x.id).filter(function(z){return z!==k})};toggle(x.id,true);return}
  var on=ticksToday().indexOf(x.id)>=0;
  if(on){var ids=ticksToday().slice();ids.splice(ids.indexOf(x.id),1);DS().ticks={date:today(),ids:ids}}
  var st=startedToday();
  if(arr.length&&st.indexOf(x.id)<0){state.started=st.concat([x.id]);x.stepAuto=today()}
  if(!arr.length&&x.stepAuto===today()&&st.indexOf(x.id)>=0) state.started=st.filter(function(z){return z!==x.id});
  if(!arr.length) delete x.stepAuto;
  save();render();
}
function dueMin(s){var m=/^(\d\d):(\d\d)$/.exec(s||"");return m?(+m[1])*60+(+m[2]):null}
function nowMin(){var d=new Date();return d.getHours()*60+d.getMinutes()}
function fmtLate(m){if(m>=1440){var d=Math.floor(m/1440),h=Math.floor(m%1440/60);return d+" d"+(h?" "+h+" h":"")}if(m>=60) return Math.floor(m/60)+" h "+(m%60)+" min";return m+" min"}
function dueText(due,done,endD){
  var dm=dueMin(due);if(dm===null) return null;
  var t=today();
  if(endD&&t<endD) return {late:false,text:"Due "+short(endD)+", "+due};
  if(endD&&t>endD){
    if(done) return {late:false,text:"Due "+short(endD)+", "+due};
    return {late:true,text:"Due "+short(endD)+", "+due+", late by "+fmtLate((dayNum(t)-dayNum(endD))*1440+nowMin()-dm)};
  }
  var late=!done&&nowMin()>dm,by=nowMin()-dm;
  return {late:late,text:"Due "+due+(late?", late by "+fmtLate(by):"")};
}
function toggleStart(id){fxId=id;buzz();var tk0=taskById(id);if(tk0){tk0.touched=today();delete tk0.stepAuto;if(startedToday().indexOf(id)<0&&!(tk0.rule&&tk0.rule.type==="until")){var sm0=DS().stepTicks;if(!(sm0&&sm0.date===today()&&sm0.map&&Array.isArray(sm0.map[id]))) tk0.stepsDone=[]}}
  var t=today(), st=startedToday().slice(), i=st.indexOf(id);
  if(i<0) st.push(id); else st.splice(i,1);
  state.started=st;var runS=carryRun(id);runS.forEach(function(k){var r=state.history[k];if(!r) return;r.skip=Array.isArray(r.skip)?r.skip:[];var p=r.skip.indexOf(id);if(i>=0&&p<0&&ticksToday().indexOf(id)<0) r.skip.push(id);if(i<0&&p>=0) r.skip.splice(p,1)});
  save();render();
}

/* ---------- notes ---------- */
var expanded={}, stepsOpen={}, stepsFold={};
/* which sections you closed today, kept on this device */
var foldKey="tb.fold."+PID,foldMem={day:"",map:{}};try{foldMem=JSON.parse(localStorage.getItem(foldKey))||foldMem}catch(e){}
function foldSave(){try{localStorage.setItem(foldKey,JSON.stringify(foldMem))}catch(e){}}
function linkify(el,text){
  var re=/https?:\/\/[^\s<>"]+/g, last=0, m;
  while((m=re.exec(text))){
    var url=m[0].replace(/[.,;:!?)\]]+$/,"");
    if(m.index>last) el.appendChild(document.createTextNode(text.slice(last,m.index)));
    var a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=url;
    a.addEventListener("click",function(ev){ev.stopPropagation()});
    el.appendChild(a);
    last=m.index+url.length;re.lastIndex=last;
  }
  if(last<text.length) el.appendChild(document.createTextNode(text.slice(last)));
}
var noteFits=[];
function addNotes(parent,id,text){
  var n=document.createElement("span");n.className="notes"+(expanded[id]?" open":"");linkify(n,text);parent.appendChild(n);
  n.tabIndex=0;var nt=function(ev){if(ev.target.closest("a")) return;ev.preventDefault();ev.stopPropagation();expanded[id]=!expanded[id];render()};n.addEventListener("click",nt);n.addEventListener("keydown",function(ev){if(ev.key==="Enter") nt(ev)});
  var b=document.createElement("button");b.type="button";b.className="more";b.textContent=expanded[id]?"Less":"More";b.hidden=true;
  b.addEventListener("click",function(ev){ev.preventDefault();ev.stopPropagation();expanded[id]=!expanded[id];render()});
  parent.appendChild(b);
  var fit=function(){if(expanded[id]||n.scrollHeight>n.clientHeight+1) b.hidden=false};noteFits.push(fit);requestAnimationFrame(fit);
}

/* ---------- manual days (per list) ---------- */
function listOfTask(id){var t=taskById(id);return t?(t.list||"work"):null}
function captureHold(L,D,ended){
  var g=state,h={date:D,ended:!!ended};if(!state.hold||typeof state.hold!=="object") state.hold={};
  function ofL(ids){return (ids||[]).filter(function(i){return listOfTask(i)===L})}
  h.ticks={date:D,ids:(g.ticks&&g.ticks.date===D)?ofL(g.ticks.ids):[]};
  h.skipDay={date:D,ids:(g.skipDay&&g.skipDay.date===D)?ofL(g.skipDay.ids):[]};
  h.doToday={date:D,ids:(g.doToday&&g.doToday.date===D)?ofL(g.doToday.ids):[]};
  var sm={};if(g.stepTicks&&g.stepTicks.date===D&&g.stepTicks.map) Object.keys(g.stepTicks.map).forEach(function(i){if(listOfTask(i)===L&&Array.isArray(g.stepTicks.map[i])) sm[i]=g.stepTicks.map[i].slice()});
  h.stepTicks={date:D,map:sm};
  h.dayEnded={date:D,ids:(g.dayEnded&&g.dayEnded.date===D&&Array.isArray(g.dayEnded.ids)&&g.dayEnded.ids.indexOf(L)>=0)?[L]:[]};
  var dm={};if(g.dayMode&&g.dayMode.date===D&&g.dayMode.map&&g.dayMode.map[L]) dm[L]=g.dayMode.map[L];
  h.dayMode={date:D,map:dm};
  state.hold[L]=h}
function dayOpenText(h){
  if(h&&h.since){var d=new Date(h.since);if(ymd(d)===h.date) return "Since "+d.toLocaleTimeString(undefined,{hour:"numeric",minute:"2-digit"})}
  if(h&&h.date<realToday()) return "Since "+parse(h.date).toLocaleDateString(undefined,{month:"short",day:"numeric"});
  return "Day open"}
function rollHold(){
  if(mode==="loading"||(mode==="account"&&!synced)) return false;
  var rt=realToday(),ch=false;
  if(!state.hold||typeof state.hold!=="object"||Array.isArray(state.hold)){state.hold={};ch=true}
  var ls=listsArr();
  ls.forEach(function(L){var has=!!state.hold[L.id];
    if(L.manual){if(!has){var D=ownAct(L.id);if(D&&D<=rt&&D>=(L.manualSince||"")){captureHold(L.id,D,false);ch=true}}}
    else if(has){delete state.hold[L.id];ch=true}});
  Object.keys(state.hold).forEach(function(k){if(!ls.some(function(L){return L.id===k})){delete state.hold[k];ch=true}});
  return ch}
function isManual(id){var L=listsArr().filter(function(l){return l.id===id})[0];return !!(L&&L.manual)}
function idleList(id){return isManual(id)&&!heldOf(id)}
function ownAct(Lid){var best="";
  [state.ticks,state.skipDay,state.doToday].forEach(function(f){if(f&&f.date&&f.date>best&&Array.isArray(f.ids)&&f.ids.some(function(i){return listOfTask(i)===Lid})) best=f.date});
  var sf=state.stepTicks;if(sf&&sf.date&&sf.date>best&&sf.map&&Object.keys(sf.map).some(function(i){return listOfTask(i)===Lid&&Array.isArray(sf.map[i])&&sf.map[i].length})) best=sf.date;
  return best}
function manualOpenIds(){var tk=ticksToday(),sk=skipIds(),st=startedToday();return dueTodayAll().filter(function(x){return inList(x)&&tk.indexOf(x.id)<0&&sk.indexOf(x.id)<0&&st.indexOf(x.id)<0}).map(function(x){return x.id})}
function doEndDay(fate){
  var h=heldOf(curList);if(!h||h.ended) return;
  var snap=clone(state),ids=manualOpenIds();
  if(ids.length){h.fate=fate;if(fate==="skipped"){var cur=skipIds();h.fateIds=ids.filter(function(i){return cur.indexOf(i)<0});setSkip(cur.concat(h.fateIds))}}
  h.ended=true;h.endedAt=Date.now();save();render();showUndo("Day ended.",snap)}
var esBack=null;
function openEndSheet(n){esBack=document.activeElement;$("esP").textContent=n+(n===1?" task is":" tasks are")+" not ticked."+(PID==="kc"?" Unfinished tasks carry over to your next day either way.":"");$("endSheet").hidden=false;$("esMiss").focus()}
function closeEndSheet(){$("endSheet").hidden=true;if(esBack&&esBack.focus){try{esBack.focus()}catch(e){}}esBack=null}
function endManualDay(){
  var h=heldOf(curList);if(!h||h.ended) return;
  var n=manualOpenIds().length;if(!n){doEndDay(null);return}
  openEndSheet(n)}
function reopenDay(){var h=heldOf(curList);if(!h||!h.ended) return;var snap=clone(state);
  if(h.fate==="skipped"&&Array.isArray(h.fateIds)){var f=h.fateIds;setSkip(skipIds().filter(function(i){return f.indexOf(i)<0}))}
  delete h.fate;delete h.fateIds;h.ended=false;save();render();showUndo("Day reopened.",snap)}
/* KC only: open tasks that are not due again on the new day carry over to it */
function carryIds(h,rt){var sk=skipIds(),bulk=h.fate==="skipped"?(h.fateIds||[]):[],tk=ticksToday();return dueTodayAll().filter(function(x){return inList(x)&&x.rule&&x.rule.type!=="until"&&tk.indexOf(x.id)<0&&(sk.indexOf(x.id)<0||bulk.indexOf(x.id)>=0)&&!isDue(x,rt)}).map(function(x){return x.id})}
function carryInto(ids,h,rt){if(!ids.length) return;var N=state.hold[curList],cur=(N.doToday&&N.doToday.ids)||[];N.doToday={date:rt,ids:cur.concat(ids.filter(function(i){return cur.indexOf(i)<0}))};ids.forEach(function(i){var x=taskById(i);if(x) x.carried={from:x.carried&&x.carried.to===h.date?x.carried.from:h.date,to:rt}})}
function startDay(){
  var h=heldOf(curList),rt=realToday();if(h&&!(h.ended&&rt>h.date)) return;
  var snap=clone(state);
  var carry=h&&PID==="kc"?carryIds(h,rt):[];
  if(h){if(h.fate!=="skipped"){var r=state.history&&state.history[h.date];
      if(r){var gone={};["done","late","prog","skip"].forEach(function(k){(r[k]||[]).forEach(function(i){gone[i]=1})});
        state.dismissed=state.dismissed||[];(r.due||[]).forEach(function(x){if((x.l||"work")===curList&&!gone[x.id]){var k=x.id+"|"+h.date;if(state.dismissed.indexOf(k)<0) state.dismissed.push(k)}})}}
    delete state.hold[curList]}
  captureHold(curList,rt,false);state.hold[curList].since=Date.now();carryInto(carry,h,rt);
  var LL=curL();if(LL) LL.manualSince=rt;
  save();render();showUndo("Day started.",snap)}


/* ---------- render: today ---------- */
var shown="";
function stable(v){return JSON.stringify(v,function(k,x){if(!x||typeof x!=="object"||Array.isArray(x)) return x;var o={};Object.keys(x).sort().forEach(function(n){o[n]=x[n]});return o})}
function sig(){return stable([state,today(),mode,curList,editing,cachedTheme(),ctx.people().map(function(p){return [p.id,p.name]})])}
function bg(){if(sig()===shown) return;var a=document.activeElement;if(a&&a.matches&&a.matches("select.stat")){if(!a.dataset.wait){a.dataset.wait="1";a.addEventListener("blur",function(){setTimeout(bg,0)},{once:true})}return}render()}
function render(){renderNow();if(!dragging) shown=sig()}
function renderNow(){
  if(dragging){needRender=true;return}
  if(rollHold()) save();
  var t=today(), d=new Date(), heldNow=heldOf(curList);
  $("dateLine").textContent=parse(t).toLocaleDateString(undefined,{weekday:"short"})+" "+t;
  applyList();renderSwitch();applyTheme(cachedTheme());
  renderRems();
  var allDue=state.tasks.filter(function(x){var xl=x.list||"work";if(heldNow){if(xl!==curList) return false}else if(heldOf(xl)||idleList(xl)) return false;var base=isDue(x,t)||startedToday().indexOf(x.id)>=0||ticksToday().indexOf(x.id)>=0||doTodayIds().indexOf(x.id)>=0;if(!base) return false;if(offToday(x.list||"work")) return (!!x.quick&&singleDay(x,t))||doTodayIds().indexOf(x.id)>=0||ticksToday().indexOf(x.id)>=0;return true});
  var allTicked=ticksToday().filter(function(id){return allDue.some(function(x){return x.id===id})});
  var allStarted=startedToday().filter(function(id){return allTicked.indexOf(id)<0&&allDue.some(function(x){return x.id===id})});
  var ownL=listsArr().filter(function(L){return heldNow?L.id===curList:(!heldOf(L.id)&&!idleList(L.id))}).map(function(L){return L.id});
  recordDay(t,allDue,allTicked,allStarted,ownL.filter(function(id){return offToday(id)}),ownL);
  var due=allDue.filter(inList);
  var ticked=allTicked.filter(function(id){return due.some(function(x){return x.id===id})});
  var startedIds=allStarted.filter(function(id){return due.some(function(x){return x.id===id})});
  var skc=due.filter(function(x){return ticked.indexOf(x.id)<0&&skipIds().indexOf(x.id)>=0}).length;
  var total=due.length-skc, done=ticked.length, inprog=startedIds.length;
  dailyBackup(t);
  $("ringNum").textContent=idleList(curList)?"–":done+"/"+total;
  var C=251.33;
  $("bar").setAttribute("stroke-dashoffset",String(total?C*(1-done/total):C));
  $("subLine").className="";
  if(mode==="loading") $("subLine").textContent="Loading your list…";
  else if(!state.tasks.length) $("subLine").textContent="Nothing set up yet.";
  else if(offToday(curList)) $("subLine").textContent="Day off."+(done?" "+done+" done.":"");
  else if(!state.tasks.some(inList)) $("subLine").textContent="Nothing in "+curL().name+" yet.";
  else if(idleList(curList)) $("subLine").textContent="Day not started.";
  else if(!total) $("subLine").textContent="Nothing due today.";
  else if(heldNow&&heldNow.ended) $("subLine").textContent="Day ended.";
  else if(heldNow&&!heldNow.ended&&!offToday(curList)) $("subLine").textContent=dayOpenText(heldNow)+(inprog?" · "+inprog+" in progress":"");
  else if(dayEndedToday(curList)||(skc&&done===total)) $("subLine").textContent="Day ended early."+(skc?" "+skc+" skipped.":"")+" Today is in Past days.";
  else if(done===total) $("subLine").textContent="All done for today.";
  else{$("subLine").textContent=inprog?inprog+" in progress":"";$("subLine").className=inprog?"prog":""}
  $("untickBtn").disabled=false;
  [].forEach.call(document.querySelectorAll("#fseg button"),function(b){b.setAttribute("aria-checked",String(b.dataset.v===viewMode))});

  var prevPos={};document.querySelectorAll("#todayView .rw[data-id]").forEach(function(r){if(r.offsetParent) prevPos[r.dataset.id]=r.getBoundingClientRect().top});
  var tv=$("todayView");
  tv.textContent="";tv.classList.remove("dayclosed");
  if(mode==="loading") return renderEdit();
  if(!state.tasks.some(inList)){
    var e=document.createElement("div");e.className="empty";
    e.textContent="Nothing here yet. Tap Add task to add your first one.";
    tv.appendChild(e);
  } else {
    if(total&&done===total&&!offToday(curList)&&!dayEndedToday(curList)){var a=document.createElement("div");a.className="alldone";a.textContent="Every task for today is ticked.";tv.appendChild(a)}
    var mEnded=!!(heldNow&&heldNow.ended);
    var idle=idleList(curList);
    tv.classList.toggle("dayclosed",mEnded);
    if(idle){var ic=document.createElement("section");ic.className="offcard";var ih=document.createElement("h3");ih.textContent="Start your day";ic.appendChild(ih);
      var ip=document.createElement("p");ip.textContent="Your tasks appear when you start.";ic.appendChild(ip);givenNote(ic);
      var ib=mkBtn("Start day",false,function(){startDay()});ib.classList.add("primary");ib.classList.remove("small");ic.appendChild(ib);tv.appendChild(ic)}
    var endHide=(dayEndedToday(curList)&&!endShow)||idle;
    if(mEnded){var mc=document.createElement("section");mc.className="offcard";var mh=document.createElement("h3");mh.textContent="Day ended";mc.appendChild(mh);
      var fate=heldNow.fate==="skipped"?"skipped":"missed",kk=fate==="skipped"?(heldNow.fateIds||[]).length:due.filter(function(x){return ticked.indexOf(x.id)<0&&skipIds().indexOf(x.id)<0&&startedToday().indexOf(x.id)<0}).length,sp=due.filter(function(x){return ticked.indexOf(x.id)<0&&startedToday().indexOf(x.id)>=0}).length,canStart=realToday()>heldNow.date;
      var mp=document.createElement("p");mp.textContent=short(heldNow.date)+": "+done+" of "+due.length+" done."+(kk?" "+kk+" counted as "+fate+".":"")+(sp?" "+sp+" still in progress.":"")+(canStart?"":" The next day can start after 12 AM.");mc.appendChild(mp);if(canStart) givenNote(mc);
      var ma=document.createElement("div");ma.className="dayacts";
      var rb=mkBtn("Reopen day",false,function(){reopenDay()});rb.classList.remove("small");ma.appendChild(rb);
      if(canStart){var mb=mkBtn("Start day",false,function(){startDay()});mb.classList.add("primary");mb.classList.remove("small");ma.appendChild(mb)}
      mc.appendChild(ma);tv.appendChild(mc)}
    if(!idle) renderMissed(tv,t);
    if(dayEndedToday(curList)){var ec=document.createElement("section");ec.className="offcard";var eh=document.createElement("h3");eh.textContent="Day ended early";ec.appendChild(eh);
      var ep=document.createElement("p");var parts=[done+" done"];if(skc) parts.push(skc+" skipped");if(inprog) parts.push(inprog+" in progress");ep.textContent=parts.join(" · ")+". Everything else comes back tomorrow.";ec.appendChild(ep);
      var eb2=mkBtn("Resume my day",false,function(){var sk=curSkipIds();withUndo("Resumed your day.",function(){setSkip(skipIds().filter(function(id){return sk.indexOf(id)<0}));setDayEnded(curList,false);save();render()})});eb2.classList.add("primary");eb2.classList.remove("small");ec.appendChild(eb2);
      var el3=document.createElement("div");var elb=document.createElement("button");elb.type="button";elb.className="linkbtn2";elb.textContent=endShow?"Hide today’s tasks":"Show today’s tasks";elb.addEventListener("click",function(){endShow=!endShow;render()});el3.appendChild(elb);ec.appendChild(el3);tv.appendChild(ec)}
    if(!idle&&offToday(curList)){
      var ov=dayOverride(curList),oc=document.createElement("section");oc.className="offcard";
      var oh=document.createElement("h3");oh.textContent=ov==="off"?"You took today off":new Date().toLocaleDateString(undefined,{weekday:"long"})+" is a day off";oc.appendChild(oh);
      var op=document.createElement("p");op.textContent=curL().name+" rests today: no tasks, nothing missed, streak kept.";oc.appendChild(op);
      var ob=mkBtn(ov==="off"?"Back to workday":"Work today anyway",false,function(){setDayMode(curList,ov==="off"?null:"work");save();render()});ob.classList.add("primary");ob.classList.remove("small");oc.appendChild(ob);
      var odn=due.filter(function(x){return ticked.indexOf(x.id)>=0}).length;if(odn){var ol=document.createElement("div");var olb=document.createElement("button");olb.type="button";olb.className="linkbtn2";olb.textContent=(offShowDone?"Hide ":"Show ")+odn+" done today";olb.addEventListener("click",function(){offShowDone=!offShowDone;render()});ol.appendChild(olb);oc.appendChild(ol)}
      tv.appendChild(oc);
    } else if(!idle&&dayOverride(curList)==="work"&&offByRule(curList,t)){
      var wn=document.createElement("div");wn.className="worknote";var ws=document.createElement("span");ws.textContent="Working on your day off.";wn.appendChild(ws);
      wn.appendChild(mkBtn("Back to day off",false,function(){setDayMode(curList,null);save();render()}));tv.appendChild(wn);
    }
    var focusIds=null,focusHidden=0;
    if(viewMode==="focus"&&!endHide&&!offToday(curList)){
      var pre=[];
      ALL().forEach(function(sec){var its=due.filter(function(x){return secIdOf(x)===sec.id});
        if(tQuery) its=its.filter(function(x){return (x.name+" "+(x.notes||"")).toLowerCase().indexOf(tQuery)>=0});
        pre=pre.concat(its.filter(function(x){return x.pin}),its.filter(function(x){return !x.pin}))});
      var must=[],rest=[];
      pre.forEach(function(x){if(ticked.indexOf(x.id)>=0||skipIds().indexOf(x.id)>=0) return;
        var hot=false;if(x.due){var dm=dueMin(x.due);hot=dm!==null&&(nowMin()>dm||dm-nowMin()<=60)}
        if(x.rule&&x.rule.type==="until"&&x.rule.dueDate&&t>=x.rule.dueDate) hot=true;
        if(startedIds.indexOf(x.id)>=0||x.pin||hot) must.push(x); else rest.push(x)});
      focusIds={};must.forEach(function(x){focusIds[x.id]=1});
      var take=focusExtra>=99?rest.length:3+focusExtra;
      rest.slice(0,take).forEach(function(x){focusIds[x.id]=1});
      focusHidden=Math.max(0,rest.length-take);
    }
    ALL().forEach(function(sec){
      if(endHide) return;
      var items=due.filter(function(x){return secIdOf(x)===sec.id});
      if(offToday(curList)&&!offShowDone) items=items.filter(function(x){return ticked.indexOf(x.id)<0});
      if(tQuery) items=items.filter(function(x){return (x.name+" "+(x.notes||"")).toLowerCase().indexOf(tQuery)>=0});
      var rank=function(x){return ticked.indexOf(x.id)>=0?2:skipIds().indexOf(x.id)>=0?3:0};
      items=[0,1,2,3].reduce(function(acc,r){return acc.concat(items.filter(function(x){return rank(x)===r&&x.pin}),items.filter(function(x){return rank(x)===r&&!x.pin}))},[]);items=items.filter(function(x){return x.pin&&rank(x)<2}).concat(items.filter(function(x){return !(x.pin&&rank(x)<2)}));
      var secAll=items.slice();if(focusIds) items=items.filter(function(x){return focusIds[x.id]});
      if(!items.length) return;
      var n=secAll.filter(function(x){return ticked.indexOf(x.id)>=0}).length;
      var box=document.createElement("section");box.className="sec";box.style.setProperty("--c",sec.c);
      var h=document.createElement("h2");h.innerHTML="<i></i>";h.appendChild(document.createTextNode(sec.name));
      var em=document.createElement("em");em.textContent=n+" of "+secAll.length;h.appendChild(em);
      box.appendChild(h);
      var list=document.createElement("div");list.className="list";
      items.forEach(function(x){
        var on=ticked.indexOf(x.id)>=0;
        var skd=!on&&skipIds().indexOf(x.id)>=0;var lab=document.createElement("div");lab.className="item"+(on?" done":"")+(skd?" skipped":"");
        var sp=document.createElement("span");sp.className="t";
        var tn=document.createElement("span");tn.className="tn";if(x.pin){var pn=document.createElement("span");pn.className="pin";pn.textContent="★";pn.setAttribute("aria-label","Pinned");tn.appendChild(pn)}tn.appendChild(document.createTextNode(x.name));sp.appendChild(tn);if(x.from&&x.from!==PID){var fr=document.createElement("small");fr.className="tonly";fr.textContent="From "+nameOf(x.from);sp.appendChild(fr)}if(x.grp){var al=document.createElement("span");al.className="alsow";al.setAttribute("data-grp",x.grp);al.hidden=true;sp.appendChild(al)}if(x.blocked&&!on){var bt=document.createElement("span");bt.className="due late";bt.textContent="Waiting on "+nameOf(x.blocked.by)+(x.blocked.need?": "+x.blocked.need:"");bt.style.cursor="pointer";bt.title="Change or clear";bt.addEventListener("click",function(ev){ev.stopPropagation();blockMine(x.id)});sp.appendChild(bt)}if(skd){var sk0=document.createElement("small");sk0.className="skip";sk0.textContent="Skipped";sp.appendChild(sk0)}
        if(singleDay(x,t)||((!isDue(x,t)||offToday(x.list||"work"))&&doTodayIds().indexOf(x.id)>=0)){var tg=document.createElement("small");tg.className="tonly";tg.textContent=x.carried&&x.carried.to===t?"Carried over from "+short(x.carried.from):"Today only";sp.appendChild(tg)}
        if(x.rule&&x.rule.type==="until"){var ut=document.createElement("small");ut.className="tonly";var dOpen=Math.max(1,dayNum(t)-dayNum(x.rule.start||t)+1),tch=x.touched,gap=tch?dayNum(t)-dayNum(tch):0;ut.textContent="Until done · day "+dOpen;if(!curL().hideUntil) sp.appendChild(ut);if(tch&&gap>=2){var lw=document.createElement("small");lw.className="lastw";lw.textContent="Last worked on "+(gap<7?DAYS[parse(tch).getDay()]:short(tch));sp.appendChild(lw)}}
        if(!on&&!(x.rule&&x.rule.type==="until")&&startedToday().indexOf(x.id)>=0){var cs=carriedSince(x.id);if(cs){var ct=document.createElement("small");ct.className="tonly";var cd=parse(cs);ct.textContent="From "+DAYS[cd.getDay()]+" "+(cd.getMonth()+1)+"/"+cd.getDate()+" · day "+(dayNum(t)-dayNum(cs)+1);sp.appendChild(ct)}} if(x.rule&&x.rule.type==="until"&&x.rule.dueDate&&!x.due){var dd0=x.rule.dueDate,dg=document.createElement("span"),od=!on&&t>dd0;dg.className="due"+(od?" late":"");dg.textContent=on?"Due "+short(dd0):(t<dd0?"Due "+short(dd0):t===dd0?"Due today":"Overdue since "+short(dd0));sp.appendChild(dg);if(od) lab.classList.add("lateitem")}
        if(x.due){var dEnd=(x.rule&&(x.rule.end||x.rule.dueDate))||"";var dt=dueText(x.due,on,dEnd);if(dt){var du=document.createElement("span");du.className="due"+(dt.late?" late":"");du.dataset.due=x.due;du.dataset.end=dEnd;du.dataset.done=on?"1":"";du.textContent=dt.text;sp.appendChild(du);if(dt.late) lab.classList.add("lateitem")}}
        if(x.notes) addNotes(sp,x.id,x.notes);
        if(Array.isArray(x.steps)&&x.steps.length){
          var sd=on?x.steps.map(function(_,k){return k}):stepTicks(x.id);
          /* steps stay folded unless the task is in progress or you open them */
          var fk=x.id+(on?":d":""),fo=fk in stepsFold?stepsFold[fk]:(!on&&!skd&&startedIds.indexOf(x.id)>=0)||!!tQuery;
          var pr=document.createElement("button");pr.type="button";pr.className="sprog sfold";pr.setAttribute("aria-expanded",String(fo));pr.textContent=sd.length+" of "+x.steps.length+" steps "+(fo?"\u25be":"\u25b8");pr.addEventListener("click",function(ev){ev.preventDefault();ev.stopPropagation();stepsFold[fk]=!fo;render()});sp.appendChild(pr);
          var ul=document.createElement("ul");ul.className="steps";
          var stOpen=!!stepsOpen[x.id],unt=x.steps.map(function(_,k){return k}).filter(function(k){return sd.indexOf(k)<0}),w0=stepWin[x.id],showIdx;if(x.steps.length<=3||stOpen) showIdx=null;else{if(!w0||w0.n!==x.steps.length||w0.d!==today()) w0=stepWin[x.id]={n:x.steps.length,d:today(),i:(unt.length?unt.slice(0,3):[0,1,2])};showIdx=w0.i}x.steps.forEach(function(stx,k){if(showIdx&&showIdx.indexOf(k)<0) return;var li=document.createElement("li");var sb2=document.createElement("button");sb2.type="button";sb2.className="step";
            sb2.setAttribute("aria-pressed",String(sd.indexOf(k)>=0));sb2.innerHTML="<i></i>";var sl=document.createElement("span");sl.textContent=stx.replace(/^\s*[-*•–]\s+/,"");sb2.appendChild(sl);
            sb2.addEventListener("click",function(ev){ev.preventDefault();ev.stopPropagation();stepsFold[fk]=true;toggleStep(x,k)});li.appendChild(sb2);ul.appendChild(li)});
          if(fo) sp.appendChild(ul);if(fo&&x.steps.length>3){var smb=document.createElement("button");smb.type="button";smb.className="more";smb.textContent=stOpen?"Less":"Show all "+x.steps.length+" steps";smb.addEventListener("click",function(ev){ev.preventDefault();ev.stopPropagation();stepsOpen[x.id]=!stepsOpen[x.id];render()});sp.appendChild(smb)}
        }
        var started=!on&&startedIds.indexOf(x.id)>=0;
        if(started) lab.className+=" started";
        lab.dataset.id=x.id;if(fxId===x.id) lab.className+=" fx";
        lab.appendChild(sp);
        if(!skd) lab.appendChild(statusSelect(x,on,started));
        var rw=document.createElement("div");rw.className="rw";rw.dataset.id=x.id;
        if(!on){var skb=document.createElement("button");skb.type="button";skb.className="skipbtn";skb.textContent=skd?"Undo skip":"Skip";skb.tabIndex=-1;
          skb.addEventListener("click",function(ev){ev.preventDefault();ev.stopPropagation();setSkip(skd?skipIds().filter(function(z){return z!==x.id}):skipIds().concat([x.id]));save();render()});rw.appendChild(skb);bindSwipe(rw,lab)}
        rw.appendChild(lab);list.appendChild(rw);var grp=function(y){return (ticked.indexOf(y.id)>=0?"d":skipIds().indexOf(y.id)>=0?"s":"o")+(y.pin?"p":"")};rw.dataset.g=grp(x);if(!on&&!skd){var peers=items.filter(function(y){return grp(y)===grp(x)});if(peers.length>1){var dh=makeHandle(x,peers,rw,list,"#todayView");dh.addEventListener("touchstart",function(e){e.stopPropagation()},{passive:true});lab.insertBefore(dh,lab.firstChild)}}if(!lab.querySelector(".handle")){var gap=document.createElement("span");gap.className="handle gap";gap.setAttribute("aria-hidden","true");lab.insertBefore(gap,lab.firstChild)}
      });
      box.appendChild(list);tv.appendChild(box);
      /* tap a title to close or open it; a finished section closes by itself, a new task opens it again */
      if(!tQuery&&!focusIds){
        var fd=today(),ids=secAll.map(function(x){return x.id});if(!foldMem||foldMem.day!==fd||!foldMem.map) foldMem={day:fd,map:{}};
        var all=secAll.every(function(x){return ticked.indexOf(x.id)>=0||skipIds().indexOf(x.id)>=0}),mem=foldMem.map[sec.id];
        if(mem&&ids.some(function(i){return mem.ids.indexOf(i)<0})){delete foldMem.map[sec.id];mem=null;foldSave()}
        var shut=mem?mem.shut:all&&!(PID==="kc"&&sec.id==="feedback");
        list.hidden=shut;if(shut) box.classList.add("secfold");
        em.textContent=(all&&n===secAll.length?"\u2713 ":"")+n+" of "+secAll.length+(shut?" \u25b8":" \u25be");
        h.setAttribute("role","button");h.tabIndex=0;h.setAttribute("aria-expanded",String(!shut));
        var flip=function(){foldMem.map[sec.id]={shut:!shut,ids:ids};foldSave();render()};
        h.addEventListener("click",flip);h.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();flip()}});
      }
    });
    if(tQuery&&!tv.querySelector(":scope>.sec")){var nm1=document.createElement("div");nm1.className="empty";nm1.textContent="No tasks match “"+$("tSearch").value.trim()+"”.";tv.appendChild(nm1)}
    tv.style.setProperty("--cols",String(Math.min(3,Math.max(1,tv.querySelectorAll(":scope>.sec").length))));
    if(focusIds&&focusHidden===0&&focusExtra>0){var fb=document.createElement("div");fb.className="fmore";var bb=document.createElement("button");bb.type="button";bb.className="btn fback";bb.textContent="Back to Focus";bb.addEventListener("click",function(){focusExtra=0;render();try{window.scrollTo({top:0,behavior:"smooth"})}catch(e){}});fb.appendChild(bb);tv.appendChild(fb)}
    if(focusIds&&focusHidden>0){var fm=document.createElement("div");fm.className="fmore";
      var b1=document.createElement("button");b1.type="button";b1.className="linkbtn2";b1.textContent="+ "+focusHidden+" more hidden";b1.addEventListener("click",function(){focusExtra+=3;render()});fm.appendChild(b1);
      var b2=document.createElement("button");b2.type="button";b2.className="linkbtn2";b2.textContent="Show all";b2.addEventListener("click",function(){focusExtra=99;render()});fm.appendChild(b2);tv.appendChild(fm)}
  }
  if(heldNow&&!heldNow.ended&&!offToday(curList)&&state.tasks.some(inList)&&mode!=="loading"){var eb0=document.createElement("div");eb0.className="endbar";var ebn=mkBtn("End day",false,function(){endManualDay()});ebn.classList.remove("small");eb0.appendChild(ebn);tv.appendChild(eb0)}
  if(heldNow&&heldNow.ended) [].forEach.call(tv.querySelectorAll(":scope>.sec"),function(x){x.setAttribute("inert","")});
  noteFits.splice(0).forEach(function(f){f()});fxId=null;flipRows(prevPos);
  rvBarSync(t);
  renderEdit();
}

/* ---------- history, missed, backups ---------- */
var backupRef=null, backupDay=null, missConfirm=false, histOpen=false, histDayOpen={}, bkCache=null, bkConfirm=null;
function canon(o){
  if(Array.isArray(o)) return "["+o.map(canon).join(",")+"]";
  if(o&&typeof o==="object") return "{"+Object.keys(o).sort().map(function(k){return JSON.stringify(k)+":"+canon(o[k])}).join(",")+"}";
  return JSON.stringify(o===undefined?null:o);
}
function recordDay(t,due,ticked,prog,off,own){
  if(mode==="loading"||(mode==="account"&&!synced)) return;
  if(!state.history||typeof state.history!=="object") state.history={};
  var h=state.history, old=h[t];
  var cuChanged=catchUpUntil();
  if(!due.length&&!old&&!(off&&off.length)){if(cuChanged) save();return}
  var rec={done:ticked.slice(),due:due.filter(function(x){return !(x.rule&&x.rule.type==="until"&&ticked.indexOf(x.id)<0&&prog.indexOf(x.id)<0)}).map(function(x){var e={id:x.id,n:x.name,s:x.section,l:x.list||"work"};if(x.rule&&x.rule.type==="until") e.u=1;return e}),prog:prog.slice()};
  if(off&&off.length) rec.off=off.slice().sort();
  var sk2=skipIds().filter(function(id){return ticked.indexOf(id)<0});if(sk2.length) rec.skip=sk2.slice().sort();
  if(old&&Array.isArray(old.late)&&old.late.length) rec.late=old.late;
  if(own&&old){var ko={};var kd=(old.due||[]).filter(function(e){if(own.indexOf(e.l||"work")<0){ko[e.id]=1;return true}return false});
    var inK=function(id){return ko[id]};rec.due=kd.concat(rec.due);rec.done=(old.done||[]).filter(inK).concat(rec.done);rec.prog=(old.prog||[]).filter(inK).concat(rec.prog);
    var allSk=(old.skip||[]).filter(inK).concat(rec.skip||[]);if(allSk.length) rec.skip=allSk.sort();else delete rec.skip;
    var allOff=(old.off||[]).filter(function(i){return own.indexOf(i)<0}).concat(rec.off||[]);if(allOff.length) rec.off=allOff.sort();else delete rec.off}
  if(old&&canon(old)===canon(rec)){if(cuChanged) save();return}
  h[t]=rec;
  var cut=addDays(t,-90);Object.keys(h).forEach(function(k){if(k<cut) delete h[k]});var hks=Object.keys(h).sort();while(hks.length>14&&JSON.stringify(h).length>550000){delete h[hks.shift()]}
  var c8=addDays(t,-8);state.dismissed=(state.dismissed||[]).filter(function(s){return (s.split("|")[1]||"")>=c8});
  save();
}
function missedList(t){
  var h=state.history||{}, out=[], dis=state.dismissed||[], st=startedToday(), from=addDays(t,-7);
  Object.keys(h).filter(function(k){return k<t&&k>=from}).sort().reverse().forEach(function(k){
    var r=recL(h[k]), done=r.done, late=r.late, prog=r.prog;
    r.due.forEach(function(x){
      if(done.indexOf(x.id)>=0||late.indexOf(x.id)>=0||prog.indexOf(x.id)>=0||r.skip.indexOf(x.id)>=0) return;
      if(st.indexOf(x.id)>=0||dis.indexOf(x.id+"|"+k)>=0) return;
      if(!state.tasks.some(function(tt){return tt.id===x.id&&inList(tt)})) return;
      out.push({id:x.id,name:x.n,section:x.s,date:k});
    });
  });
  return out;
}
function secOf(id){if(id==="deleg") return DELEG;for(var i=0;i<SECTIONS.length;i++){if(SECTIONS[i].id===id) return SECTIONS[i]}return SECTIONS[0]}
function renderMissed(tv,t){
  var list=missedList(t);if(!list.length) return;
  var box=document.createElement("section");box.className="missed";
  var h=document.createElement("h2");h.textContent="Missed";
  var em=document.createElement("em");em.textContent=list.length+" from the last 7 days";h.appendChild(em);box.appendChild(h);
  list.slice(0,25).forEach(function(m){
    var row=document.createElement("div");row.className="mrow";row.style.setProperty("--c",secOf(m.section).c);
    var dot=document.createElement("i");dot.setAttribute("aria-hidden","true");row.appendChild(dot);
    var mt=document.createElement("span");mt.className="mt";mt.textContent=m.name;
    var sm=document.createElement("small");sm.textContent="Missed "+short(m.date)+", "+secOf(m.section).name;mt.appendChild(sm);var tkM=taskById(m.id);if(tkM&&tkM.notes) addNotes(mt,"miss-"+m.id+"-"+m.date,tkM.notes);if(tkM&&Array.isArray(tkM.steps)&&tkM.steps.length){var ulm=document.createElement("ul");ulm.className="msteps";tkM.steps.slice(0,3).forEach(function(z){var lim=document.createElement("li");lim.textContent=z.replace(/^\s*[-*•–]\s+/,"");ulm.appendChild(lim)});mt.appendChild(ulm);if(tkM.steps.length>3){var mm2=document.createElement("small");mm2.className="sprog";mm2.textContent="and "+(tkM.steps.length-3)+" more steps";mt.appendChild(mm2)}}row.appendChild(mt);
    var bt=document.createElement("span");bt.className="mbtns";
    bt.appendChild(mkBtn("Done late",false,function(){markLate(m)}));
    bt.appendChild(mkBtn("Skip",false,function(){skipMissed([m])}));
    row.appendChild(bt);
    box.appendChild(row);
  });
  if(list.length>25){var mm=document.createElement("p");mm.className="mmore";mm.textContent="And "+(list.length-25)+" more. Handle these first.";box.appendChild(mm)}
  var f=document.createElement("div");f.className="mfoot";
  if(missConfirm){
    f.appendChild(document.createTextNode("Skip all "+list.length+"?"));
    var y=mkBtn("Yes, skip all",false,function(){skipMissed(list)});y.classList.add("danger");f.appendChild(y);
    f.appendChild(mkBtn("No",false,function(){missConfirm=false;render()}));
  } else f.appendChild(mkTT("skipall","Skip all",function(){skipMissed(list)}));
  box.appendChild(f);tv.appendChild(box);
}
function markLate(m){var r=state.history&&state.history[m.date];if(!r) return;r.late=(r.late||[]).concat([m.id]);save();render()}
function skipMissed(arr){withUndo("Skipped "+arr.length+(arr.length===1?" missed task.":" missed tasks."),function(){arr.forEach(function(m){var r=state.history&&state.history[m.date];if(!r) return;r.skip=Array.isArray(r.skip)?r.skip:[];if(r.skip.indexOf(m.id)<0) r.skip.push(m.id)});missConfirm=false;save();render()})}
function dismissMissed(arr){withUndo("Dismissed "+arr.length+(arr.length===1?" missed task.":" missed tasks."),function(){state.dismissed=(state.dismissed||[]).concat(arr.map(function(m){return m.id+"|"+m.date}));missConfirm=false;save();render()})}
function sortRec(due,done,late,prog,skip){skip=skip||[];var order={};SECTIONS.forEach(function(s,i){order[s.id]=i});
  var rk=function(x){return done.indexOf(x.id)>=0?3:skip.indexOf(x.id)>=0?4:late.indexOf(x.id)>=0?2:prog.indexOf(x.id)>=0?1:0};
  return due.map(function(x,i){return {x:x,i:i}}).sort(function(a,b){return (rk(a.x)-rk(b.x))||((order[a.x.s]||0)-(order[b.x.s]||0))||(a.i-b.i)}).map(function(o){return o.x})}
function groupedRec(due,done,late,prog,isToday,skip,edDate){skip=skip||[];
var f=document.createDocumentFragment(),ids={};SECTIONS.forEach(function(s){ids[s.id]=1});
SECTIONS.forEach(function(sec){
var items=due.filter(function(x){return (ids[x.s]?x.s:SECTIONS[0].id)===sec.id});
if(!items.length) return;
items=sortRec(items,done,late,prog,skip);
var nd=items.filter(function(x){return done.indexOf(x.id)>=0||late.indexOf(x.id)>=0}).length;
var h=document.createElement("h5");h.className="rgh";h.style.setProperty("--c",sec.c);h.innerHTML="<i></i>";h.appendChild(document.createTextNode(sec.name));
var em=document.createElement("em");em.textContent=nd+" of "+items.filter(function(x){return (skip.indexOf(x.id)<0||done.indexOf(x.id)>=0)&&!(x.u&&done.indexOf(x.id)<0)}).length;h.appendChild(em);f.appendChild(h);
var ul=document.createElement("ul");if(edDate) ul.className="ed";
items.forEach(function(x){var st=done.indexOf(x.id)>=0?["Done","st-done"]:skip.indexOf(x.id)>=0?["Skipped","st-skip"]:late.indexOf(x.id)>=0?["Late","st-late"]:prog.indexOf(x.id)>=0?["In progress","st-prog"]:isToday?["Open",""]:["Missed","st-miss"];
var li=document.createElement("li");var n=document.createElement("span");n.textContent=x.n;
if(edDate&&!x.u){li.className="ed";var cur=st[0]==="Done"?"done":st[0]==="Skipped"?"skip":st[0]==="Missed"?"miss":st[0]==="Late"?"late":"prog";
var cb=document.createElement("button");cb.type="button";cb.className="stchip "+st[1];cb.textContent=st[0];cb.setAttribute("aria-haspopup","menu");cb.setAttribute("aria-expanded","false");cb.setAttribute("aria-label",x.n+": "+st[0]+". Change status");
cb.addEventListener("click",function(ev){ev.stopPropagation();openStMenu(cb,edDate,x.id,cur)});li.appendChild(n);li.appendChild(cb)}
else{var b=document.createElement("b");b.className=st[1];b.textContent=st[0];li.appendChild(b);li.appendChild(n)}
ul.appendChild(li)});
f.appendChild(ul)});
return f}
var stMenu=null,stChip=null,stOpenAt=0;
function closeStMenu(refocus){if(stMenu){stMenu.remove();stMenu=null}if(stChip){stChip.setAttribute("aria-expanded","false");if(refocus&&stChip.isConnected) stChip.focus()}stChip=null}
function setPastStatus(d,id,val){var r=state.history&&state.history[d];if(!r) return;var snap=clone(state);
  ["done","skip","late","prog"].forEach(function(k){r[k]=(r[k]||[]).filter(function(i){return i!==id})});
  if(val!=="miss") r[val]=(r[val]||[]).concat([id]);
  else state.dismissed=(state.dismissed||[]).filter(function(k){return k!==id+"|"+d});
  save();render();showUndo("Marked "+(val==="done"?"done":val==="skip"?"skipped":"missed")+".",snap)}
function openStMenu(chip,d,id,cur){
  if(stMenu&&stChip===chip){closeStMenu(true);return}
  closeStMenu();
  var m=document.createElement("div");m.className="stmenu";m.setAttribute("role","menu");
  [["Done","done"],["Skipped","skip"],["Missed","miss"]].forEach(function(o){var b=document.createElement("button");b.type="button";b.setAttribute("role","menuitemradio");b.setAttribute("aria-checked",String(o[1]===cur));b.textContent=o[0];
    b.addEventListener("click",function(ev){ev.stopPropagation();closeStMenu();if(o[1]!==cur) setPastStatus(d,id,o[1])});m.appendChild(b)});
  document.body.appendChild(m);stMenu=m;stChip=chip;chip.setAttribute("aria-expanded","true");
  var rc=chip.getBoundingClientRect(),mh=m.offsetHeight,mw=m.offsetWidth,vh=window.innerHeight,vw=window.innerWidth;
  var top=rc.bottom+6;if(top+mh>vh-8) top=Math.max(8,rc.top-mh-6);
  var left=Math.min(Math.max(8,rc.right-mw),vw-mw-8);
  m.style.top=top+"px";m.style.left=left+"px";
  var cb=m.querySelector('[aria-checked="true"]')||m.querySelector("button");stOpenAt=Date.now();cb.focus({preventScroll:true});
}
document.addEventListener("click",function(e){if(stMenu&&!e.target.closest(".stmenu")) closeStMenu()});
document.addEventListener("keydown",function(e){if(!stMenu) return;if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();closeStMenu(true)}
  else if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();var bs=[].slice.call(stMenu.querySelectorAll("button")),i=bs.indexOf(document.activeElement);bs[(i+(e.key==="ArrowDown"?1:bs.length-1))%bs.length].focus()}
  else if(e.key==="Tab"){closeStMenu()}},true);
window.addEventListener("resize",function(){closeStMenu()});
document.addEventListener("scroll",function(){if(Date.now()-stOpenAt>350) closeStMenu()},true);
function renderHistory(tv,t){
  var h=state.history||{}, days=Object.keys(h).filter(function(k){return (k<t||(k===t&&dayEndedToday(curList)))&&recL(h[k]).due.length}).sort().reverse();
  var det=document.createElement("details");det.className="upcoming hist";det.open=histOpen;
  det.addEventListener("toggle",function(){histOpen=det.open});
  var sum=document.createElement("summary");sum.appendChild(document.createTextNode("Past days"));
  var em=document.createElement("em");em.textContent=days.length+(days.length===1?" day":" days");sum.appendChild(em);det.appendChild(sum);
  if(!days.length){var p=document.createElement("p");p.className="upempty";p.textContent="History starts today. Past days show here from tomorrow.";det.appendChild(p)}
  days.forEach(function(k){
    var r=recL(h[k]), done=r.done, late=r.late, prog=r.prog, due=r.due.slice();
    var order={};SECTIONS.forEach(function(s,i){order[s.id]=i});
    due=sortRec(due,done,late,prog);
    var nd=due.filter(function(x){return done.indexOf(x.id)>=0}).length, nl=due.filter(function(x){return done.indexOf(x.id)<0&&late.indexOf(x.id)>=0}).length;
    var dd=document.createElement("details");dd.className="hday";dd.open=!!histDayOpen[k];
    dd.addEventListener("toggle",function(){histDayOpen[k]=dd.open});
    var s=document.createElement("summary");s.appendChild(document.createTextNode(short(k)+(k===t?" (today, ended early)":"")));
    var e2=document.createElement("em");e2.textContent=nd+" of "+due.filter(function(x){return ((r.skip||[]).indexOf(x.id)<0||done.indexOf(x.id)>=0)&&!(x.u&&done.indexOf(x.id)<0)}).length+" done"+(nl?", "+nl+" late":"");s.appendChild(e2);dd.appendChild(s);
    dd.appendChild(groupedRec(due,done,late,prog,false,r.skip));det.appendChild(dd);
  });
  tv.appendChild(det);
}
var BK_KEY=LS_KEY+"-backups";
function normBk(d){
  d=(d&&typeof d==="object")?d:{};
  var days=(d.days&&typeof d.days==="object"&&!Array.isArray(d.days))?d.days:{};
  if(!d.days&&!d.changes&&Object.keys(d).some(function(k){return /^\d{4}-\d\d-\d\d$/.test(k)})) days=d;
  return {days:days,changes:Array.isArray(d.changes)?d.changes:[],saved:Array.isArray(d.saved)?d.saved:[]};
}
function readBackups(){
  if(mode==="account"&&backupRef) return backupRef.get().then(function(s){return normBk(s&&s.exists?JSON.parse(JSON.stringify(s.data())):null)});
  try{return Promise.resolve(normBk(JSON.parse(localStorage.getItem(BK_KEY)||"null")))}catch(e){return Promise.resolve(normBk(null))}
}
function writeBackups(b){
  while(b.changes.length>1&&JSON.stringify(b).length>200000) b.changes.shift();
  var dk=Object.keys(b.days).sort();while(dk.length>1&&JSON.stringify(b).length>200000) delete b.days[dk.shift()];
  if(mode==="account"&&backupRef) return backupRef.set({days:b.days,changes:b.changes,saved:b.saved});
  try{localStorage.setItem(BK_KEY,JSON.stringify(b))}catch(e){}
  return Promise.resolve();
}
var bkQueue=Promise.resolve();
function bkUpdate(fn){
  bkQueue=bkQueue.then(function(){return readBackups().then(function(b){if(fn(b)===false) return;return writeBackups(b)})}).catch(function(){});
  return bkQueue;
}
function snapList(){return {at:new Date().toISOString(),tasks:clone(state.tasks),reminders:clone(state.reminders||[]),lists:clone(listsArr())}}
var lastSig=null, chTimer=null;
function listSig(){return canon({l:listsArr(),r:state.reminders||[],t:state.tasks})}
function dailyBackup(t){
  if(backupDay===t||!state.tasks.length) return;
  if(mode==="loading"||(mode==="account"&&!synced)) return;
  backupDay=t;
  if(lastSig===null) lastSig=listSig();
  var snap=snapList();
  bkUpdate(function(b){
    if(b.days[t]) return false;
    b.days[t]=snap;
    Object.keys(b.days).sort().slice(0,-7).forEach(function(k){delete b.days[k]});
  });
}
function changeBackup(){
  clearTimeout(chTimer);
  chTimer=setTimeout(function(){
    if(mode==="loading"||(mode==="account"&&!synced)||!state.tasks.length) return;
    var sig=listSig();
    if(lastSig===null){lastSig=sig;return}
    if(sig===lastSig) return;
    lastSig=sig;
    var snap=snapList();
    bkUpdate(function(b){b.changes.push(snap);if(b.changes.length>20) b.changes=b.changes.slice(-20)});
  },1500);
}
function stamp(iso){var d=new Date(iso);if(isNaN(d)) return "";return short(ymd(d))+" "+pad(d.getHours())+":"+pad(d.getMinutes())}
function renderBk(){
  var l=$("bkList");l.textContent="";
  var b=bkCache||{days:{},changes:[]};
  var groups=[
    {title:"Saved with Back up now (last 5)",items:(b.saved||[]).map(function(c,i){return {key:"s"+i+"|"+c.at,label:stamp(c.at),data:c}}).reverse()},
    {title:"After a change (last 20)",items:b.changes.map(function(c,i){return {key:"c"+i+"|"+c.at,label:stamp(c.at),data:c}}).reverse()},
    {title:"Start of each day (last 7 days)",items:Object.keys(b.days).sort().reverse().map(function(k){return {key:"d"+k,label:short(k),data:b.days[k]}})}
  ];
  var any=false;
  groups.forEach(function(g){
    if(!g.items.length) return;any=true;
    var h=document.createElement("p");h.className="hint";h.style.cssText="margin:4px 0 4px;font-weight:600";h.textContent=g.title;l.appendChild(h);
    g.items.forEach(function(it){
      var n=Array.isArray(it.data&&it.data.tasks)?it.data.tasks.length:0;
      var row=document.createElement("div");row.className="remrow";
      var tx=document.createElement("span");tx.className="rt";tx.textContent=it.label+", "+n+(n===1?" task":" tasks");row.appendChild(tx);
      if(bkConfirm===it.key){
        var cf=document.createElement("span");cf.className="confirm";cf.textContent="Replace your current list with this one?";
        var y=mkBtn("Yes, restore",false,function(){withUndo("Restored a backup.",function(){restoreBk(it)})});y.classList.add("danger");cf.appendChild(y);
        cf.appendChild(mkBtn("No",false,function(){bkConfirm=null;renderBk()}));row.appendChild(cf);
      } else row.appendChild(mkBtn("Restore",!n,function(){$("okBk").textContent="";askConfirm("Restore this backup?","Replaces your tasks and reminders with the copy from "+it.label+". Tasks others gave you since then stay.","Restore",function(){restoreBk(it)})}));
      l.appendChild(row);
    });
  });
  if(!any){var p=document.createElement("p");p.className="hint";p.style.margin="0 0 12px";p.textContent="No backups yet. The first one is saved today.";l.appendChild(p)}
  else l.lastChild.style.marginBottom="12px";
  $("bkShow").textContent=any?"Refresh backups":"Show backups";
}
function restoreBk(it){
  var b=it&&it.data;if(!b||!Array.isArray(b.tasks)||!b.tasks.length) return;
  state.tasks=keepGiven(b.tasks);
  if(Array.isArray(b.lists)&&b.lists.length) state.lists=clone(b.lists);
  if(Array.isArray(b.reminders)) state.reminders=clone(b.reminders);
  bkConfirm=null;save();render();
  $("okBk").textContent="Restored your list from "+it.label+".";
  setTimeout(function(){readBackups().then(function(d){bkCache=d;renderBk()})},2500);
}
$("bkShow").addEventListener("click",function(){
  $("eBk").textContent="";$("okBk").textContent="";$("bkShow").disabled=true;
  readBackups().then(function(days){bkCache=days;renderBk()}).catch(function(){$("eBk").textContent="Couldn’t load backups. Try again."}).then(function(){$("bkShow").disabled=false});
});

$("bkNow").addEventListener("click",function(){
  $("eBk").textContent="";$("okBk").textContent="";
  if(mode==="loading"||(mode==="account"&&!synced)){$("eBk").textContent="Still loading. Try again in a moment.";return}
  if(!state.tasks.length){$("eBk").textContent="Your list is empty, so there’s nothing to back up.";return}
  var snap=snapList(),btn=$("bkNow");btn.disabled=true;
  bkQueue=bkQueue.then(readBackups).then(function(b){b.saved=(b.saved||[]).concat([snap]).slice(-5);return writeBackups(b).then(function(){bkCache=b;renderBk();$("okBk").textContent="Backed up."})}).catch(function(){$("eBk").textContent="Couldn’t save the backup. Try again."}).then(function(){btn.disabled=false});
});
/* ---------- export / import ---------- */
var dlNs=null, impPending=null;
(function(){
  var c=FAKE;
  if(!c||typeof c.use!=="function") return;
  c.use("downloads").then(function(d){dlNs=d}).catch(function(){});
})();
$("expBtn").addEventListener("click",function(){
  $("eBk").textContent="";$("okBk").textContent="";
  if(!state.tasks.length){$("eBk").textContent="Your list is empty, so there’s nothing to download.";return}
  var name="tickly-backup-"+today()+".json";
  var data=JSON.stringify({app:"daily-checklist",version:1,exportedAt:new Date().toISOString(),tasks:state.tasks,reminders:state.reminders||[],lists:listsArr()},null,2);
  if(!dlNs){try{var blob=new Blob([data],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();document.body.removeChild(a);setTimeout(function(){URL.revokeObjectURL(url)},4000);$("okBk").textContent="Downloaded "+name+"."}catch(e){$("eBk").textContent="Couldn’t download the file here."}return}
  $("expBtn").disabled=true;
  dlNs.save({filename:name,data:data}).then(function(){$("okBk").textContent="Saved "+name+"."}).catch(function(e){
    if(e&&e.code==="declined") return;
    if(e&&e.code==="rate_limited"){$("eBk").textContent="A save is already open. Try again in a moment.";return}
    $("eBk").textContent="Couldn’t save the file here.";
  }).then(function(){$("expBtn").disabled=false});
});
function validTasks(a){return Array.isArray(a)&&a.length>0&&a.every(function(t){return t&&typeof t.id==="string"&&typeof t.name==="string"&&typeof t.section==="string"&&t.rule&&typeof t.rule.type==="string"})}
function renderImp(){
  var box=$("impConfirm");box.textContent="";
  if(!impPending) return;
  var cf=document.createElement("span");cf.className="confirm";cf.style.flexWrap="wrap";
  cf.textContent="Replace your current list with "+impPending.tasks.length+" tasks from "+impPending.name+"?";
  var y=mkBtn("Yes, import",false,function(){
    var impSnap=clone(state);inUndoOp=true;
    state.tasks=keepGiven(impPending.tasks);
    if(Array.isArray(impPending.lists)&&impPending.lists.length) state.lists=clone(impPending.lists);
    if(Array.isArray(impPending.reminders)) state.reminders=clone(impPending.reminders);
    var n=impPending.name;impPending=null;renderImp();save();render();
    $("okBk").textContent="Imported your list from "+n+".";
    inUndoOp=false;showUndo("Imported "+n+".",impSnap);
  });y.classList.add("danger");cf.appendChild(y);
  cf.appendChild(mkBtn("No",false,function(){impPending=null;renderImp()}));
  box.appendChild(cf);
}
$("impFile").addEventListener("change",function(){
  $("eBk").textContent="";$("okBk").textContent="";
  var f=this.files&&this.files[0];this.value="";
  if(!f) return;
  var r=new FileReader();
  r.onload=function(){
    var d=null;try{d=JSON.parse(r.result)}catch(e){}
    if(!d||!validTasks(d.tasks)){$("eBk").textContent="That file isn’t a checklist export. Pick a file made with Export.";return}
    impPending={tasks:d.tasks,reminders:d.reminders,lists:d.lists,name:f.name};renderImp();askConfirm("Import "+f.name+"?","Replaces your tasks and reminders with the "+d.tasks.length+" tasks in this file. Ticks and history stay.","Import",function(){var y=document.querySelector("#impConfirm .btn.danger");if(y) y.click()});
  };
  r.onerror=function(){$("eBk").textContent="Couldn’t read that file."};
  r.readAsText(f);
});

/* ---------- slide animation ---------- */
function flipRows(prev){
  if(!prev||(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  document.querySelectorAll("#todayView .rw[data-id]").forEach(function(r){
    var o=prev[r.dataset.id];if(o===undefined) return;
    var dy=o-r.getBoundingClientRect().top;
    if(Math.abs(dy)>1&&r.animate) r.animate([{transform:"translateY("+dy+"px)"},{transform:"translateY(0)"}],{duration:240,easing:"cubic-bezier(.2,.7,.2,1)"});
  });
}

/* ---------- coming up ---------- */
var upOpen=false;
function renderUpcoming(tv){
  var t=today(), days=[], total=0;
  var order={};SECTIONS.forEach(function(s,i){order[s.id]=i});
  for(var k=1;k<=7;k++){
    var s=addDays(t,k);
    if(offByRule(curList,s)) continue;
    var items=state.tasks.filter(function(x){return inList(x)&&isDue(x,s)&&!(x.rule&&x.rule.type==="until")}).map(function(x,i){return {x:x,i:i}})
      .sort(function(a,b){return ((order[secIdOf(a.x)]||0)-(order[secIdOf(b.x)]||0))||(a.i-b.i)}).map(function(o){return o.x});
    if(items.length){days.push({s:s,k:k,items:items});total+=items.length}
  }
  var det=document.createElement("details");det.className="upcoming";det.open=upOpen;
  det.addEventListener("toggle",function(){upOpen=det.open});
  var sum=document.createElement("summary");sum.appendChild(document.createTextNode("Coming up, next 7 days"));
  var em=document.createElement("em");em.textContent=total+(total===1?" task":" tasks");sum.appendChild(em);
  det.appendChild(sum);
  if(!days.length){var p=document.createElement("p");p.className="upempty";p.textContent="Nothing scheduled in the next 7 days.";det.appendChild(p)}
  days.forEach(function(d){
    var box=document.createElement("div");box.className="upday";
    var h=document.createElement("h4");h.textContent=(d.k===1?"Tomorrow, ":"")+short(d.s);box.appendChild(h);
    ALL().forEach(function(sec){var its=d.items.filter(function(x){return secIdOf(x)===sec.id});if(!its.length) return;var hh=document.createElement("h5");hh.className="rgh";hh.style.setProperty("--c",sec.c);hh.innerHTML="<i></i>";hh.appendChild(document.createTextNode(sec.name));var ee=document.createElement("em");ee.textContent=its.length+(its.length===1?" task":" tasks");hh.appendChild(ee);box.appendChild(hh);var ul=document.createElement("ul");its.forEach(function(x){var li=document.createElement("li");var nm=document.createElement("span");nm.textContent=x.name;li.appendChild(nm);ul.appendChild(li)});box.appendChild(ul)});det.appendChild(box);
  });
  tv.appendChild(det);
}

/* ---------- render: edit list ---------- */
/* edit state */
var openId=null, openMoreId=null, openOpt=null, formOpen=false, formDirty=false, moveMode="move";
function renderEdit(){
  var wrap=$("allList"),fm=$("taskForm"),home=$("addSlotIn");
  var ae=document.activeElement,keep=ae&&fm.contains(ae)&&ae!==document.body?{el:ae,s:ae.selectionStart,e:ae.selectionEnd}:null;
  if(fm.parentNode!==home) home.appendChild(fm);
  wrap.textContent="";
  if(!editing) return;
  var t=today();
  var live=state.tasks.filter(function(x){return inList(x)&&alive(x)});
  var shown=eQuery?live.filter(function(x){return (x.name+" "+(x.notes||"")).toLowerCase().indexOf(eQuery)>=0}):live;
  selIds=selIds.filter(function(id){return shown.some(function(x){return x.id===id})});
  if(openId&&!shown.some(function(x){return x.id===openId})){openId=null;openMoreId=null;if(editId){formOpen=false;resetForm()}}
  if(selMode) renderBulk(wrap,shown);
  if(live.length&&!shown.length){var nm0=document.createElement("div");nm0.className="empty";nm0.textContent="No tasks match “"+$("eSearch").value.trim()+"”.";wrap.appendChild(nm0);return}
  if(!live.length){
    var e=document.createElement("div");e.className="empty";e.textContent="Nothing here yet. Tap Add task to create your first one.";wrap.appendChild(e);return;
  }
  ALL().forEach(function(sec){
    var items=shown.filter(function(x){return secIdOf(x)===sec.id});items=items.filter(function(x){return x.pin}).concat(items.filter(function(x){return !x.pin}));
    if(!items.length) return;
    var box=document.createElement("section");box.className="sec";box.style.setProperty("--c",sec.c);
    var h=document.createElement("h2");h.innerHTML="<i></i>";h.appendChild(document.createTextNode(sec.name));
    var em=document.createElement("em");em.textContent=items.length+(items.length===1?" task":" tasks");h.appendChild(em);
    box.appendChild(h);
    var list=document.createElement("div");list.className="list";
    items.forEach(function(x,i){
      var isOpen=!selMode&&openId===x.id;
      var row=document.createElement("div");row.className="eitem"+(isOpen?" open":"");row.dataset.id=x.id;
      var erow=document.createElement("div");erow.className="erow";
      var hd=document.createElement("button");hd.type="button";hd.className="handle";
      hd.setAttribute("aria-label","Reorder "+x.name+". Drag, or use the up and down arrow keys.");
      hd.innerHTML='<svg width="14" height="20" viewBox="0 0 14 20" aria-hidden="true" fill="currentColor"><circle cx="4" cy="4" r="1.7"/><circle cx="10" cy="4" r="1.7"/><circle cx="4" cy="10" r="1.7"/><circle cx="10" cy="10" r="1.7"/><circle cx="4" cy="16" r="1.7"/><circle cx="10" cy="16" r="1.7"/></svg>';
      hd.disabled=items.length<2||!!eQuery;
      hd.addEventListener("pointerdown",function(ev){
        if(openId||formOpen){ev.preventDefault();guardForm(function(){closeForm();closeRow()});return}
        startDrag(ev,row,list)});
      hd.addEventListener("keydown",function(ev){
        if(ev.key==="ArrowUp"&&i>0){ev.preventDefault();move(x.id,-1,items);focusHandle(x.id)}
        if(ev.key==="ArrowDown"&&i<items.length-1){ev.preventDefault();move(x.id,1,items);focusHandle(x.id)}
      });
      var body=document.createElement("div");body.className="body";
      var nm=document.createElement("div");nm.className="name";nm.textContent=(x.pin?"★ ":"")+x.name;var dT=ticksToday().indexOf(x.id)>=0,pT=!dT&&startedToday().indexOf(x.id)>=0;if(dT||pT){var eg=document.createElement("span");eg.className="etag "+(dT?"done":"prog");eg.textContent=dT?"✓ Done today":"In progress";nm.appendChild(eg)}
      var nd=nextDue(x,t);
      var meta=document.createElement("div");meta.className="meta";
      meta.textContent=describe(x.rule)+(x.due?", due "+(x.rule&&x.rule.end?short(x.rule.end)+" ":"")+x.due:"")+(Array.isArray(x.steps)&&x.steps.length?", "+x.steps.length+(x.steps.length===1?" step":" steps"):"");
      body.appendChild(nm);body.appendChild(meta);
      if(selMode){var sb3=document.createElement("input");sb3.type="checkbox";sb3.className="selbox";sb3.checked=selIds.indexOf(x.id)>=0;sb3.setAttribute("aria-label","Select "+x.name);
        sb3.addEventListener("change",function(){var k=selIds.indexOf(x.id);if(sb3.checked&&k<0) selIds.push(x.id);if(!sb3.checked&&k>=0) selIds.splice(k,1);renderEdit()});erow.appendChild(sb3);erow.appendChild(body)}
      else{
        erow.appendChild(hd);erow.appendChild(body);
        var pill=document.createElement("button");pill.type="button";pill.className="epill";pill.textContent=isOpen?"Close":"Edit";
        pill.setAttribute("aria-label",(isOpen?"Close ":"Edit ")+x.name);pill.setAttribute("aria-expanded",String(isOpen));
        pill.addEventListener("click",function(){toggleRow(x.id)});erow.appendChild(pill);
      }
      row.appendChild(erow);
      if(!selMode){
        var xp=document.createElement("div");xp.className="xfold xp"+(isOpen?" open":"");
        var xi=document.createElement("div");xi.className="xin";var pad=document.createElement("div");pad.className="xpad";
        var info=document.createElement("div");info.className="xinfo";
        if(x.notes){var en=document.createElement("div");en.className="notes open";linkify(en,x.notes);info.appendChild(en)}
        var nx=document.createElement("span");nx.textContent="Next due: "+(nd?short(nd)+(nd===t?" (today)":""):"none");info.appendChild(nx);
        var ldv=lastDoneInfo(x,t);if(ldv){var ld=document.createElement("span");ld.className="lastdone"+(ldv.bad?" bad":"");ld.textContent=ldv.text;info.appendChild(ld)}
        pad.appendChild(info);
        var acts=document.createElement("div");acts.className="xacts";
        var bCh=document.createElement("button");bCh.type="button";bCh.className="xb"+(editId===x.id&&formOpen?" on":"");bCh.textContent="Change";bCh.addEventListener("click",function(){startChange(x.id)});acts.appendChild(bCh);
        var dueNow=isDue(x,t)&&!offToday(x.list||"work"),doOn=doTodayIds().indexOf(x.id)>=0,tk=ticksToday().indexOf(x.id)>=0;
        var canSkip=!tk&&(dueNow||doOn),isk=skipIds().indexOf(x.id)>=0;
        var bSk=document.createElement("button");bSk.type="button";bSk.className="xb";bSk.textContent=isk?"Undo skip":"Skip today";
        if(canSkip){bSk.addEventListener("click",function(){setSkip(isk?skipIds().filter(function(z){return z!==x.id}):skipIds().concat([x.id]));save();render()})}
        else{bSk.setAttribute("aria-disabled","true");bSk.title=tk?"Already done today":"Only for tasks due today";bSk.addEventListener("click",function(e){e.preventDefault()})}
        acts.appendChild(bSk);
        var bPin=document.createElement("button");bPin.type="button";bPin.className="xb"+(x.pin?" on":"");bPin.textContent=x.pin?"★ Unpin":"☆ Pin";bPin.addEventListener("click",function(){x.pin=!x.pin;if(!x.pin) delete x.pin;save();render()});acts.appendChild(bPin);
        var mOpen=openMoreId===x.id;
        var bMore=document.createElement("button");bMore.type="button";bMore.className="xb";bMore.textContent="More";bMore.setAttribute("aria-expanded",String(mOpen));bMore.setAttribute("aria-haspopup","menu");
        bMore.addEventListener("click",function(){toggleMore(x.id)});acts.appendChild(bMore);
        pad.appendChild(acts);
        var xm=document.createElement("div");xm.className="xfold xmore"+(mOpen?" open":"");var xmi=document.createElement("div");xmi.className="xin";var menu=document.createElement("div");menu.className="xmenu";menu.setAttribute("role","menu");
        var mkI=function(label,fn,cls){var b=document.createElement("button");b.type="button";b.className="xmi"+(cls?" "+cls:"");b.textContent=label;b.setAttribute("role","menuitem");b.addEventListener("click",fn);return b};
        if(!dueNow||doOn){menu.appendChild(mkI(doOn?"Undo do today":"Do today",function(){var ids=doTodayIds().slice(),k=ids.indexOf(x.id);if(k<0) ids.push(x.id);else ids.splice(k,1);DS().doToday={date:today(),ids:ids};save();render()}))}
        if(listsArr().length>1){
          menu.appendChild(mkI("Move to another list",function(){moveOpen=moveOpen===x.id&&moveMode==="move"?null:x.id;moveMode="move";renderEdit()}));
          menu.appendChild(mkI("Copy to another list",function(){moveOpen=moveOpen===x.id&&moveMode==="copy"?null:x.id;moveMode="copy";renderEdit()}));
          if(moveOpen===x.id){var mp=document.createElement("div");mp.className="movepick";mp.appendChild(document.createTextNode(moveMode==="copy"?"Copy to":"Move to"));
            var ms=document.createElement("select");ms.className="in";ms.setAttribute("aria-label","Target list");listsArr().forEach(function(L){if(L.id!==curList){var o=document.createElement("option");o.value=L.id;o.textContent=L.name;ms.appendChild(o)}});mp.appendChild(ms);
            mp.appendChild(mkBtn(moveMode==="copy"?"Copy":"Move",false,function(){var to=ms.value;
              if(moveMode==="copy"){var cp=clone(x);cp.id="t"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);cp.list=to;cp.section=mapSec(x.section,to);delete cp.quick;state.tasks.push(cp)}
              else{x.section=mapSec(x.section,to);x.list=to}
              moveOpen=null;openId=null;openMoreId=null;save();render()}));
            mp.appendChild(mkBtn("Cancel",false,function(){moveOpen=null;renderEdit()}));menu.appendChild(mp)}
        }
        if(!locked(x)){var rm=mkTT("rt-"+x.id,"Remove task",function(){remove(x.id)});rm.classList.add("rm");menu.appendChild(rm)}else{var on1=document.createElement("p");on1.className="hint";on1.textContent="Only "+nameOf(x.from)+" can delete this.";menu.appendChild(on1)}
        xmi.appendChild(menu);xm.appendChild(xmi);pad.appendChild(xm);
        var fs=document.createElement("div");fs.className="xfold fslot"+(isOpen&&formOpen&&editId===x.id?" open":"");var fsi=document.createElement("div");fsi.className="xin";fs.appendChild(fsi);pad.appendChild(fs);
        xi.appendChild(pad);xp.appendChild(xi);row.appendChild(xp);
      }
      list.appendChild(row);
    });
    box.appendChild(list);wrap.appendChild(box);
  });
  if(formOpen&&editId){var fslot=wrap.querySelector('.eitem[data-id="'+editId+'"] .fslot>.xin');if(fslot) fslot.appendChild(fm)}
  if(keep){try{keep.el.focus({preventScroll:true});if(keep.s!=null) keep.el.setSelectionRange(keep.s,keep.e)}catch(er){}}
}

var eQuery="", selMode=false, selIds=[], moveOpen=null, bulkRmAsk=false;
function resetEditTools(){eQuery="";selMode=false;selIds=[];moveOpen=null;bulkRmAsk=false;$("eSearch").value="";openId=null;openMoreId=null;formOpen=false;formDirty=false;openOpt=null;$("sFold2").classList.remove("open");$("sBtn").setAttribute("aria-expanded","false");$("addSlot").classList.remove("open");$("addBtn").setAttribute("aria-expanded","false");syncTools()}
function syncTools(){["addBtn","sBtn","selBtn"].forEach(function(id){$(id).hidden=selMode});$("doneSel").hidden=!selMode}
function bulkPick(bar,label,opts,fn){var s=document.createElement("select");s.className="in";s.setAttribute("aria-label",label);var o0=document.createElement("option");o0.value="";o0.textContent=label+"…";s.appendChild(o0);
  opts.forEach(function(o){var op=document.createElement("option");op.value=o[0];op.textContent=o[1];s.appendChild(op)});s.addEventListener("change",function(){if(s.value) fn(s.value)});bar.appendChild(s)}
function renderBulk(wrap,shown){
  var bar=document.createElement("div");bar.className="bulkbar";var n=selIds.length;
  var b=document.createElement("b");b.textContent=n+" selected";bar.appendChild(b);
  bar.appendChild(mkBtn(n&&n===shown.length?"Clear":"Select all",!shown.length,function(){selIds=n&&n===shown.length?[]:shown.map(function(x){return x.id});bulkRmAsk=false;renderEdit()}));
  if(n){
    var sel=function(){return state.tasks.filter(function(t){return selIds.indexOf(t.id)>=0})};
    var label=n+(n===1?" task":" tasks");
    bulkPick(bar,"Schedule",[["daily","Every day"],["until","Until done"],["1,2,3,4,5,6","Mon to Sat"],["1,2,3,4,5","Mon to Fri"],["1,3,5","Mon, Wed, Fri"],["0,6","Sat and Sun"]],function(v){
      if(dropLocked()) return;var snapS=clone(state);withUndo("Changed the schedule of "+label+".",function(){sel().forEach(function(t){var st=t.rule&&t.rule.start&&t.rule.start<=today()?t.rule.start:today();delete t.quick;delete t.doneOn;t.rule=v==="daily"?{type:"daily",start:st}:v==="until"?{type:"until",start:st}:{type:"weekly",every:1,days:v.split(",").map(Number),start:st}});selIds=[];save();render();showUndo(label+" updated.",snapS)})});
    bulkPick(bar,"Section",SECTIONS.map(function(s){return [s.id,s.name]}),function(v){
      withUndo("Moved "+label+" to "+(secOf(v)||{}).name+".",function(){sel().forEach(function(t){t.section=v;t.placed=true});selIds=[];save();render()})});
    if(listsArr().length>1) bulkPick(bar,"Move to list",listsArr().filter(function(L){return L.id!==curList}).map(function(L){return [L.id,L.name]}),function(v){
      withUndo("Moved "+label+" to "+listById(v).name+".",function(){sel().forEach(function(t){t.section=mapSec(t.section,v);t.list=v});selIds=[];save();render()})});
    if(!bulkRmAsk){var rb=mkBtn("Remove",false,function(){if(dropLocked()) return;askConfirm("Delete "+label+"?","They’re deleted for good. Your automatic backups still have them.","Delete",function(){var ids=selIds.slice();state.tasks=state.tasks.filter(function(t){return ids.indexOf(t.id)<0});eachDS(function(S){if(S.ticks&&S.ticks.ids) S.ticks.ids=S.ticks.ids.filter(function(i){return ids.indexOf(i)<0})});state.started=startedToday().filter(function(i){return ids.indexOf(i)<0});selIds=[];bulkRmAsk=false;save();render()})});rb.classList.add("danger");bar.appendChild(rb)}
    else{var cf=document.createElement("span");cf.className="confirm";cf.textContent="Remove "+label+"?";
      var y=mkBtn("Yes, remove",false,function(){withUndo("Removed "+label+".",function(){var ids=selIds.slice();state.tasks=state.tasks.filter(function(t){return ids.indexOf(t.id)<0});eachDS(function(S){if(S.ticks&&S.ticks.ids) S.ticks.ids=S.ticks.ids.filter(function(i){return ids.indexOf(i)<0})});state.started=startedToday().filter(function(i){return ids.indexOf(i)<0});selIds=[];bulkRmAsk=false;save();render()})});y.classList.add("danger");
      cf.appendChild(y);cf.appendChild(mkBtn("No",false,function(){bulkRmAsk=false;renderEdit()}));bar.appendChild(cf)}
  }
  wrap.appendChild(bar);
}
function lastDoneInfo(x,t){
  if(ticksToday().indexOf(x.id)>=0) return null;
  var h=state.history||{},days=Object.keys(h).filter(function(k){return k<t}).sort().reverse(),last=null,miss=0;
  for(var i=0;i<days.length;i++){var r=h[days[i]]||{};if((r.done||[]).indexOf(x.id)>=0||(r.late||[]).indexOf(x.id)>=0){last=days[i];break}
    if((r.due||[]).some(function(d){return d.id===x.id})&&(r.skip||[]).indexOf(x.id)<0&&(r.prog||[]).indexOf(x.id)<0) miss++}
  if(last) return {text:"Last done: "+short(last),bad:miss>0};
  var st0=x.rule&&(x.rule.start||(x.rule.type==="dates"&&Array.isArray(x.rule.dates)&&x.rule.dates.slice().sort()[0])||x.rule.date);if(st0&&st0>t) return null;if(st0&&st0>addDays(t,-30)) return {text:"Not done yet",bad:miss>0};
  return {text:"Not done in 30 days",bad:true};
}
function mkBtn(label,disabled,fn){var b=document.createElement("button");b.type="button";b.className="btn small";b.textContent=label;b.disabled=disabled;b.addEventListener("click",fn);return b}


/* ---------- two-tap confirm (3 seconds) ---------- */
var ttS={key:null,until:0,timer:null};
function ttMenuOff(b){var sm=b.querySelector("small");if(sm&&b._o!==undefined){sm.textContent=b._o;b._o=undefined}b.style.minHeight=b._h||"";b.classList.remove("armed")}
function ttClear(){ttS.key=null;clearTimeout(ttS.timer);[].forEach.call(document.querySelectorAll(".btn.tt.armed"),function(b){b.classList.remove("armed")});[].forEach.call(document.querySelectorAll("#todayMenu button.armed"),ttMenuOff)}
function ttArm(key){ttClear();ttS.key=key;ttS.until=Date.now()+3000;ttS.timer=setTimeout(ttClear,3000)}
function ttBind(btn,key){
  if(ttS.key===key&&Date.now()<ttS.until){btn.classList.add("armed");btn.style.setProperty("--ttd","-"+(3000-(ttS.until-Date.now()))+"ms")}
  btn.addEventListener("click",function(e){
    if(btn.classList.contains("armed")&&ttS.key===key){ttClear();return}
    e.stopImmediatePropagation();e.preventDefault();ttArm(key);btn.classList.add("armed");
  },true)}
function mkTT(key,label,fn){var b=document.createElement("button");b.type="button";b.className="btn small tt";
  var n=document.createElement("span");n.className="tn";n.textContent=label;var a=document.createElement("span");a.className="ta";a.textContent="Tap again";
  b.appendChild(n);b.appendChild(a);b.addEventListener("click",fn);ttBind(b,key);return b}
function ttMenu(b,ev){var a=b.dataset.a;
  if(a!=="untick"&&!(a==="early"&&!dayEndedToday(curList)&&curOpenIds().length>0)) return false;
  if(b.classList.contains("armed")&&ttS.key==="m-"+a){ttClear();return false}
  ev.stopPropagation();ttArm("m-"+a);
  var sm=b.querySelector("small");b._h=b.style.minHeight;b.style.minHeight=b.getBoundingClientRect().height+"px";if(sm){b._o=sm.textContent;sm.textContent="Tap again to confirm"}
  b.classList.add("armed");return true}

/* ---------- update indicator ---------- */
function setUpd(on){var u=$("untickBtn");if(u) u.classList.toggle("upd",!!on);var t=$("utag");if(t) t.hidden=!on;var r=$("updRow");if(r) r.hidden=!on}

/* ---------- back button ---------- */
function closeTopLayer(){
  if(!$("endSheet").hidden){closeEndSheet();return true}
  if(stMenu){closeStMenu();return true}
  if(!$("cfm").hidden){$("cfmNo").click();return true}
  if(rvOpen){closeSheet();return true}
  if(!$("todayMenu").hidden){closeTodayMenu();return true}
  if(lmenuOpen){lmenuOpen=false;renderSwitch();return true}
  if(lform){closeListForm();return true}
  if(!$("bkPanel").hidden){closeBackups();return true}
  if(editing){
    if(openMoreId){closeMore();return true}
    if(openOpt){setOpt(null);return true}
    if($("sFold2").classList.contains("open")){closeSearch2();return true}
    if(selMode){exitSelect();return true}
    if(!calBack){
      if(formOpen){guardForm(function(){closeForm()});return true}
      if(openId){closeRow();return true}
    }
    var cb=calBack;$("editBtn").click();if(cb&&!formDirty) reopenCal(cb);return true}
  if($("sFold").classList.contains("open")){$("tSearchBtn").click();return true}
  if($("qaFold").classList.contains("open")){$("qaToggle").click();return true}
  return false}

/* ---------- drag to reorder ---------- */
var dragging=null, needRender=false;
function focusHandle(id,scope){var r=document.querySelector((scope||"#allList")+' [data-id="'+id+'"] .handle');if(r) r.focus()}
var DOTS='<svg width="14" height="20" viewBox="0 0 14 20" aria-hidden="true" fill="currentColor"><circle cx="4" cy="4" r="1.7"/><circle cx="10" cy="4" r="1.7"/><circle cx="4" cy="10" r="1.7"/><circle cx="10" cy="10" r="1.7"/><circle cx="4" cy="16" r="1.7"/><circle cx="10" cy="16" r="1.7"/></svg>';
function makeHandle(x,items,row,list,scope){
  var i=items.indexOf(x);
  var hd=document.createElement("button");hd.type="button";hd.className="handle";
  hd.setAttribute("aria-label","Reorder "+x.name+". Drag, or use the up and down arrow keys.");
  hd.innerHTML=DOTS;hd.disabled=items.length<2;
  hd.addEventListener("pointerdown",function(ev){startDrag(ev,row,list)});
  hd.addEventListener("click",function(ev){ev.preventDefault();ev.stopPropagation()});
  hd.addEventListener("keydown",function(ev){
    if(ev.key==="ArrowUp"&&i>0){ev.preventDefault();move(x.id,-1,items);focusHandle(x.id,scope)}
    if(ev.key==="ArrowDown"&&i<items.length-1){ev.preventDefault();move(x.id,1,items);focusHandle(x.id,scope)}
  });
  return hd;
}
function startDrag(ev,row,list){
  if(ev.button!==0||(ev.currentTarget&&ev.currentTarget.disabled)) return;
  if(dragging) endDrag();
  ev.preventDefault();
  dragging={row:row,list:list,pid:ev.pointerId,y:ev.clientY,grab:ev.clientY-row.getBoundingClientRect().top};
  row.classList.add("dragging");document.body.classList.add("is-dragging");
  try{ev.currentTarget.setPointerCapture(ev.pointerId)}catch(e){}
}
function onDragMove(ev){
  if(!dragging||ev.pointerId!==dragging.pid) return;
  ev.preventDefault();
  var y=ev.clientY, me=dragging.row, list=dragging.list;dragging.y=y;
  var rows=[].slice.call(list.children).filter(function(r){return r!==me&&r.dataset.g===me.dataset.g});
  var before=null;
  for(var k=0;k<rows.length;k++){var b=rows[k].getBoundingClientRect();if(y<b.top+b.height/2){before=rows[k];break}}
  var all=[].slice.call(list.children),p0=all.map(function(r){return r.getBoundingClientRect().top}),moved=false;
  if(before){if(me.nextSibling!==before){list.insertBefore(me,before);moved=true}}
  else{var last=rows[rows.length-1];if(last&&last.nextSibling!==me){list.insertBefore(me,last.nextSibling);moved=true}}
  if(moved&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){all.forEach(function(r,i){if(r===me) return;var d=p0[i]-r.getBoundingClientRect().top;if(d&&r.animate) r.animate([{transform:"translateY("+d+"px)"},{transform:"none"}],{duration:200,easing:"cubic-bezier(.2,.8,.2,1)"})})}
  followHeld();
  if(y<70) window.scrollBy(0,-12); else if(y>window.innerHeight-70) window.scrollBy(0,12);
}
function followHeld(){var d=dragging;if(!d) return;var me=d.row,lr=d.list.getBoundingClientRect();me.style.transform="none";var r=me.getBoundingClientRect();var want=Math.max(lr.top,Math.min(d.y-d.grab,lr.bottom-r.height));me.style.transform="translateY("+(want-r.top)+"px)"}
window.addEventListener("scroll",function(){if(dragging) followHeld()},{passive:true});
function endDrag(ev){
  if(!dragging||(ev&&ev.pointerId!==dragging.pid)) return;
  var list=dragging.list;
  var me0=dragging.row,id0=me0.dataset.id,vis0=me0.getBoundingClientRect().top;me0.style.transform="";
  me0.classList.remove("dragging");document.body.classList.remove("is-dragging");
  dragging=null;needRender=false;
  var ids=[].map.call(list.children,function(r){return r.dataset.id});
  var byId={};state.tasks.forEach(function(t){byId[t.id]=t});
  var slots=[];state.tasks.forEach(function(t,i){if(ids.indexOf(t.id)>=0) slots.push(i)});
  var changed=false;
  slots.forEach(function(s,k){if(state.tasks[s].id!==ids[k]) changed=true;state.tasks[s]=byId[ids[k]]});
  if(changed) save();
  render();
  var el0=document.querySelector('.eitem[data-id="'+id0+'"]');
  if(el0&&el0.animate&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){var d0=vis0-el0.getBoundingClientRect().top;
    if(Math.abs(d0)>1){el0.style.position="relative";el0.style.zIndex="2";el0.animate([{transform:"translateY("+d0+"px)"},{transform:"none"}],{duration:200,easing:"cubic-bezier(.2,.8,.2,1)"});setTimeout(function(){el0.style.position="";el0.style.zIndex=""},210)}}
}

function move(id,dir,items){
  var idx=items.findIndex(function(x){return x.id===id});
  var other=items[idx+dir];if(!other) return;
  var a=state.tasks.findIndex(function(x){return x.id===id}), b=state.tasks.findIndex(function(x){return x.id===other.id});
  var tmp=state.tasks[a];state.tasks[a]=state.tasks[b];state.tasks[b]=tmp;
  save();render();
}
function remove(id){
  var lk0=taskById(id);if(locked(lk0)){toast("Only "+nameOf(lk0.from)+" can delete this task.");return}
  state.tasks=state.tasks.filter(function(x){return x.id!==id});
  eachDS(function(S){if(S.ticks&&S.ticks.ids) S.ticks.ids=S.ticks.ids.filter(function(x){return x!==id})});
  state.started=startedToday().filter(function(x){return x!==id});
  confirmId=null;
  if(editId===id){formOpen=false;formDirty=false;resetForm()}
  if(openId===id){openId=null;openMoreId=null}
  save();render();
}

/* ---------- form ---------- */
(function buildDays(){
  var box=$("fDays");
  DAY_ORDER.forEach(function(d){
    var l=document.createElement("label");
    l.innerHTML='<input type="checkbox" value="'+d+'"><span>'+DAYS[d]+'</span>';
    box.appendChild(l);
  });
})();
var pickedDates=[];
function renderChips(){
  var b=$("dateChips");b.textContent="";
  pickedDates.sort().forEach(function(d){
    var c=document.createElement("button");c.type="button";c.className="chip";
    c.textContent=short(d)+"  ✕";c.setAttribute("aria-label","Remove "+d);
    c.addEventListener("click",function(){pickedDates=pickedDates.filter(function(x){return x!==d});renderChips()});
    b.appendChild(c);
  });
}
function addDate(quiet){
  if(!quiet) $("eDates").textContent="";
  var d=$("fDate").value;
  if(!d){if(!quiet) $("eDates").textContent="Pick a date first.";return}
  if(d<today()){$("eDates").textContent="That date is in the past. Pick today or later.";return}
  if(pickedDates.indexOf(d)>=0){if(!quiet) $("eDates").textContent="That date is already on the list.";$("fDate").value="";return}
  pickedDates.push(d);$("fDate").value="";renderChips();
}
$("addDateBtn").addEventListener("click",function(){addDate(false)});
function freq(){return $("fFreq").value}
function showFields(){
  var f=freq();
  document.querySelectorAll("[data-for]").forEach(function(el){
    var k=el.getAttribute("data-for");
    el.hidden=!(k===f||(k==="repeat"&&f!=="once"&&f!=="dates"));if(k==="repeat"){var ef=$("fEnd").closest(".f");if(ef){ef.hidden=false;var el2=ef.querySelector("label");if(el2) el2.textContent=f==="until"?"Due date (optional)":"End date (optional)"}}
  });updOpts();
}
$("fFreq").addEventListener("change",function(){showFields();clearErrs()});
$("fMonthDay").addEventListener("focus",function(){document.querySelector('input[name="mon"][value="day"]').checked=true});
function clearErrs(){["eName","eOnce","eWeeks","eDays","eMonths","eMonthDay","eN","eStart","eEnd","eDates"].forEach(function(id){$(id).textContent=""})}
function buildSecRadios(sel){
  var box=$("fSection");box.textContent="";
  (sel==="deleg"?ALL():SECTIONS).forEach(function(s,i){var l=document.createElement("label"),r=document.createElement("input"),sp=document.createElement("span");
    r.type="radio";r.name="sec";r.value=s.id;r.checked=sel?s.id===sel:i===0;sp.textContent=s.name;l.appendChild(r);l.appendChild(sp);box.appendChild(l)});
}
function draftHas(){return !!($("fName").value.trim()||$("fNotes").value.trim()||$("fSteps").value.trim()||$("fDue").value)}
function updDraft(){}
function weekSummary(){var ds=[];$("fDays").querySelectorAll("input:checked").forEach(function(i){ds.push(+i.value)});if(!ds.length) return "No days";
  var k=DAY_ORDER.filter(function(d){return ds.indexOf(d)>=0});var s5=[1,2,3,4,5].every(function(d){return ds.indexOf(d)>=0});
  if(k.length===7) return "Every day";if(s5&&k.length===5) return "Mon to Fri";if(k.length===6&&ds.indexOf(0)<0) return "Mon to Sat";
  return k.map(function(d){return DAYS[d]}).join(", ")}
function updOpts(){
  var st=$("fSteps").value.split("\n").map(function(z){return z.trim()}).filter(Boolean).length;$("oSteps").textContent=st?st+(st===1?" step":" steps"):"None";
  $("oDue").textContent=$("fDue").value||"None";
  var se=document.querySelector('input[name="sec"]:checked'),sc=se?secOf(se.value):null;$("oSec").textContent=sc?sc.name:"";teamSec();
  var f=$("fFreq").value,txt="Every day";
  if(f==="weekly"){var w=+$("fWeeks").value||1;txt=(w>1?"Every "+w+" weeks, ":"")+weekSummary()}
  else if(f==="everyn") txt="Every "+($("fN").value||"?")+" days";
  else if(f==="monthly") txt="Monthly";
  else if(f==="dates") txt=pickedDates.length?pickedDates.length+(pickedDates.length===1?" date":" dates"):"Pick dates";
  else if(f==="until") txt="Until done";
  $("oRep").textContent=txt;
}
function setOpt(n){openOpt=n;document.querySelectorAll("#taskForm .opt").forEach(function(o){var on=o.dataset.o===n;o.classList.toggle("open",on);o.querySelector(".oh").setAttribute("aria-expanded",String(on))});}
document.querySelectorAll("#taskForm .oh").forEach(function(b){b.addEventListener("click",function(){var n=b.parentNode.dataset.o;setOpt(openOpt===n?null:n)})});
$("dueClear").addEventListener("click",function(){$("fDue").value="";formDirty=true;updOpts()});
$("taskForm").addEventListener("input",function(){formDirty=true;updOpts()});
$("taskForm").addEventListener("change",function(){formDirty=true;updOpts()});
/* ---- open and close rows, menus and the form ---- */
function rowEl(id){return document.querySelector('#allList .eitem[data-id="'+id+'"]')}
function guardForm(next){if(formOpen&&formDirty) askConfirm("Discard changes?","What you typed won’t be saved.","Discard",function(){formDirty=false;next()},"Keep editing");else next()}
function closeMore(){if(!openMoreId) return;var r=rowEl(openMoreId);openMoreId=null;if(moveOpen){moveOpen=null}if(r){var m=r.querySelector(".xmore"),b=r.querySelector(".xb[aria-haspopup]");if(m) m.classList.remove("open");if(b) b.setAttribute("aria-expanded","false")}ttClear()}
function toggleMore(id){var r=rowEl(id);if(!r) return;if(openMoreId===id){closeMore();return}closeMore();openMoreId=id;r.querySelector(".xmore").classList.add("open");r.querySelector(".xb[aria-haspopup]").setAttribute("aria-expanded","true")}
function foldRowEl(r){if(!r) return;r.classList.remove("open");var xp=r.querySelector(".xp"),p=r.querySelector(".epill");if(xp) xp.classList.remove("open");if(p){p.textContent="Edit";p.setAttribute("aria-expanded","false")}var m=r.querySelector(".xmore");if(m) m.classList.remove("open");var b=r.querySelector(".xb[aria-haspopup]");if(b) b.setAttribute("aria-expanded","false")}
function closeRow(){if(!openId) return;var r=rowEl(openId);closeMore();openId=null;foldRowEl(r)}
function toggleRow(id){
  if(openId===id){guardForm(function(){closeForm();closeRow()});return}
  guardForm(function(){
    var prev=openId;closeMore();
    if(formOpen){var wasRow=!!editId;closeForm(true);}
    if(prev) foldRowEl(rowEl(prev));
    openId=id;var r=rowEl(id);if(!r) return;r.classList.add("open");r.querySelector(".xp").classList.add("open");var p=r.querySelector(".epill");p.textContent="Close";p.setAttribute("aria-expanded","true");
    setTimeout(function(){keepVisible(r)},240);
  })}
function keepVisible(el){var h=document.querySelector(".tools"),top=h?h.getBoundingClientRect().bottom:0,b=el.getBoundingClientRect(),vh=window.innerHeight;
  if(b.bottom>vh-12) window.scrollBy({top:Math.min(b.bottom-vh+16,b.top-top-8),behavior:"smooth"});else if(b.top<top+4) window.scrollBy({top:b.top-top-8,behavior:"smooth"})}
function finishClose(){setTimeout(function(){if(formOpen) return;resetForm();setOpt(null);var fm=$("taskForm"),home=$("addSlotIn");if(fm.parentNode!==home) home.appendChild(fm)},260)}
function closeForm(instant){
  var wasOpen=formOpen;formOpen=false;formDirty=false;
  var fold=$("taskForm").closest(".xfold");if(fold) fold.classList.remove("open");
  $("addBtn").setAttribute("aria-expanded","false");
  var p=document.querySelector("#allList .xb.on");if(p) p.classList.remove("on");
  editId=null;
  if(instant){resetForm();setOpt(null);var home=$("addSlotIn");if(home&&$("taskForm").parentNode!==home) home.appendChild($("taskForm"))} else finishClose();
}
function openAdd(){
  guardForm(function(){
    closeMore();
    if(formOpen&&editId){closeForm(true)}
    if(openId){closeRow()}
    resetForm();setOpt(null);var fm=$("taskForm"),home=$("addSlotIn");if(fm.parentNode!==home) home.appendChild(fm);
    formOpen=true;formDirty=false;$("addSlot").classList.add("open");$("addBtn").setAttribute("aria-expanded","true");
    setTimeout(function(){$("fName").focus({preventScroll:true});var b=$("addSlot").getBoundingClientRect();if(b.bottom>window.innerHeight-12) window.scrollBy({top:b.bottom-window.innerHeight+20,behavior:"smooth"})},230);
  })}
$("addBtn").addEventListener("click",function(){if(formOpen&&!editId){guardForm(function(){closeForm()})}else openAdd()});
$("sBtn").addEventListener("click",function(){var f=$("sFold2");if(f.classList.contains("open")) closeSearch2();else{f.classList.add("open");this.setAttribute("aria-expanded","true");setTimeout(function(){$("eSearch").focus({preventScroll:true})},230)}});
function closeSearch2(){$("sFold2").classList.remove("open");$("sBtn").setAttribute("aria-expanded","false");$("eSearch").blur();if(eQuery){eQuery="";$("eSearch").value="";moveOpen=null;renderEdit()}}
function exitSelect(){selMode=false;selIds=[];bulkRmAsk=false;moveOpen=null;syncTools();renderEdit()}
$("doneSel").addEventListener("click",exitSelect);

function resetForm(){
  lockForm(null);
  applyList();buildSecRadios();
  editId=null;
  $("taskForm").reset();
  $("fOnce").value=today();$("fStart").value=today();$("fEnd").value="";
  $("fOnce").min=today();
  $("fDate").min=today();$("fDate").value="";pickedDates=[];renderChips();
  setDays([new Date().getDay()]);
  $("formTitle").textContent="Add a task to "+curL().name;$("submitBtn").textContent="Add task";$("cancelBtn").textContent="Cancel";
  clearErrs();showFields();formDefaults();
}
function setDays(arr){$("fDays").querySelectorAll("input").forEach(function(i){i.checked=arr.indexOf(+i.value)>=0})}
function startChange(id){
  var x=foreign&&foreign.task.id===id?foreign.task:state.tasks.find(function(t){return t.id===id});if(!x) return;
  editId=id;confirmId=null;
  clearErrs();
  $("fName").value=x.name;
  $("fNotes").value=x.notes||"";
  $("fSteps").value=Array.isArray(x.steps)?x.steps.join("\n"):"";
  $("fDue").value=x.due||"";
  buildSecRadios(secIdOf(x));formEditing(x);lockForm(!foreign&&locked(x)?x:null);
  var r=x.rule;
  $("fFreq").value=r.type==="once"?"dates":r.type==="monsat"?"weekly":r.type;
  $("fOnce").value=r.type==="once"?r.date:today();
  pickedDates=(r.type==="dates"?r.dates:r.type==="once"?[r.date]:[]).filter(function(d){return d>=today()});renderChips();
  $("fStart").value=r.start||today();$("fEnd").value=r.end||r.dueDate||"";
  $("fWeeks").value=r.type==="weekly"?r.every:1;
  setDays(r.type==="weekly"?r.days:r.type==="monsat"?[1,2,3,4,5,6]:[new Date().getDay()]);
  $("fMonths").value=r.type==="monthly"?r.every:1;
  $("fMonthDay").value=r.type==="monthly"&&r.day?r.day:1;
  document.querySelector('input[name="mon"][value="'+(r.type==="monthly"&&r.on==="last"?"last":"day")+'"]').checked=true;
  $("fN").value=r.type==="everyn"?r.every:2;
  $("formTitle").textContent="Change task";$("submitBtn").textContent="Save changes";$("cancelBtn").textContent="Cancel";
  showFields();setOpt(null);
  var prevOpen=openId;closeMore();$("addSlot").classList.remove("open");$("addBtn").setAttribute("aria-expanded","false");
  var r=rowEl(id);if(!r){renderEdit();r=rowEl(id)}
  if(prevOpen&&prevOpen!==id) foldRowEl(rowEl(prevOpen));
  openId=id;formOpen=true;formDirty=false;
  if(r){var slot=r.querySelector(".fslot>.xin");r.classList.add("open");r.querySelector(".xp").classList.add("open");var p=r.querySelector(".epill");if(p){p.textContent="Close";p.setAttribute("aria-expanded","true")}
    slot.appendChild($("taskForm"));void slot.offsetHeight;r.querySelector(".fslot").classList.add("open");var cb=r.querySelector(".xb");if(cb) cb.classList.add("on");
    setTimeout(function(){keepVisible(r);$("fName").focus({preventScroll:true})},240)}
  updOpts();
}
$("cancelBtn").addEventListener("click",function(){closeForm()});
["fName","fNotes","fSteps","fDue"].forEach(function(id){$(id).addEventListener("input",updDraft);$(id).addEventListener("change",updDraft)});

function intIn(id,min,max){var v=$(id).value.trim();if(!/^\d+$/.test(v)) return null;v=+v;return v>=min&&v<=max?v:null}
$("taskForm").addEventListener("submit",function(ev){
  ev.preventDefault();clearErrs();
  var ok=true, t=today(), f=freq();
  var name=$("fName").value.trim();
  var notes=$("fNotes").value.trim();
  var steps=$("fSteps").value.split("\n").map(function(z){return z.trim()}).filter(Boolean);
  var due=$("fDue").value||"";
  $("eSteps").textContent="";
  
  if(!name){$("eName").textContent="Give the task a name.";ok=false}
  var secEl=document.querySelector('input[name="sec"]:checked'), section=secEl?secEl.value:(SECTIONS[0]||{}).id;
  var rule={type:f};
  if(f==="once"){
    var d=$("fOnce").value;
    if(!d){$("eOnce").textContent="Pick a date.";ok=false}
    else if(d<t){$("eOnce").textContent="That date is in the past. Pick today or later.";ok=false}
    rule.date=d;
  } else if(f==="dates"){
    addDate(true);
    if($("eDates").textContent) ok=false;
    else if(!pickedDates.length){$("eDates").textContent="Add at least one date.";ok=false}
    rule.dates=pickedDates.slice().sort();
  } else {
    var s=$("fStart").value||t, dd=f==="until"?$("fEnd").value:"", e=f==="until"?"":$("fEnd").value;
    var orig=foreign?foreign.task:editId?state.tasks.find(function(x){return x.id===editId}):null;
    var origStart=orig&&orig.rule.start;
    if(s<t && s!==origStart){$("eStart").textContent="Start date is in the past. Pick today or later.";ok=false}
    if(e){
      if(e<t){$("eEnd").textContent="End date is in the past.";ok=false}
      else if(e<s){$("eEnd").textContent="End date is before the start date.";ok=false}
    }
    rule.start=s;if(e) rule.end=e;
    if(dd){var origDD=orig&&orig.rule&&orig.rule.dueDate;if(dd<s){$("eEnd").textContent="Due date is before the start date.";ok=false}else if(dd<t&&dd!==origDD){$("eEnd").textContent="Due date is in the past.";ok=false}rule.dueDate=dd}
    if(f==="weekly"){
      var w=intIn("fWeeks",1,52);if(w===null){$("eWeeks").textContent="Use a whole number from 1 to 52.";ok=false}
      var days=[];$("fDays").querySelectorAll("input:checked").forEach(function(i){days.push(+i.value)});
      if(!days.length){$("eDays").textContent="Tick at least one weekday.";ok=false}
      rule.every=w;rule.days=days;
    }
    if(f==="monthly"){
      var m=intIn("fMonths",1,24);if(m===null){$("eMonths").textContent="Use a whole number from 1 to 24.";ok=false}
      var on=document.querySelector('input[name="mon"]:checked').value;
      rule.every=m;rule.on=on;
      if(on==="day"){var dd=intIn("fMonthDay",1,31);if(dd===null){$("eMonthDay").textContent="Use a day from 1 to 31.";ok=false}rule.day=dd}
    }
    if(f==="everyn"){
      var n=intIn("fN",1,365);if(n===null){$("eN").textContent="Use a whole number from 1 to 365.";ok=false}
      rule.every=n;
    }
  }
  var lk=!foreign&&editId?taskById(editId):null;if(!locked(lk)) lk=null;
  if(lk){ok=true;clearErrs();name=lk.name;due=lk.due||"";rule=clone(lk.rule)}
  if(ok){
    var probe={rule:rule};
    if(!lk&&!nextDue(probe,t)){$(f==="once"?"eOnce":f==="dates"?"eDates":"eEnd").textContent="With these settings the task is never due. Check the dates.";ok=false}
  }
  if(!ok){var firstErr=document.querySelector("#taskForm .err:not(:empty)");if(firstErr){var oo=firstErr.closest(".opt");if(oo) setOpt(oo.dataset.o);setTimeout(function(){firstErr.parentElement.scrollIntoView({behavior:"smooth",block:"center"})},240)}return}
  var from=lk?lk.from:$("fFrom").value||PID,to=$("fFor").value||PID;
  if(foreign){changeForeign(foreign,{name:name,notes:notes,steps:steps,due:due,section:section,rule:rule,from:from});$("addSlot").classList.remove("open")}
  else if(editId){
    var x=state.tasks.find(function(z){return z.id===editId});
    if(x){var oldSteps=JSON.stringify(x.steps||[]);x.name=name;if(!lk&&from!==PID){x.mine=true;delete x.placed;if(section!=="deleg") x.section=section}else if(section==="deleg"){delete x.placed}else{x.section=section;x.placed=true}if(from===PID) delete x.mine;x.rule=rule;x.notes=notes;x.steps=steps;x.due=due;delete x.quick;x.from=from;if(rule.type!=="until") delete x.doneOn;if(JSON.stringify(steps)!==oldSteps) setStepTicks(x.id,[])}
  } else if(picks.length>1){
    giveMany(picks.slice(),{name:name,notes:notes,steps:steps,due:due,section:section,list:"work",rule:rule,from:from});
  } else if(to!==PID){
    give(to,{id:newId(),name:name,notes:notes,steps:steps,due:due,section:section,list:"work",rule:rule,from:from});
  } else {
    state.tasks.push({id:"t"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name:name,notes:notes,steps:steps,due:due,section:section,list:curList,rule:rule,from:from,placed:from===PID,mine:from!==PID});
  }
  var wasChange=!!editId;
  if(wasChange){openId=null;openMoreId=null;formOpen=false;formDirty=false;resetForm();setOpt(null);save();render()}
  else{resetForm();formDirty=false;setOpt(null);save();render();$("fName").focus({preventScroll:true})}
});

/* ---------- reminders ---------- */
var remEdit=null, remConfirm=null;
var BELL='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
function ensureReminders(){
  if(!Array.isArray(state.reminders)){state.reminders=[]}
}
function hm(m){return pad(Math.floor(m/60))+":"+pad(m%60)}
function parseHM(v){var m=/^(\d\d):(\d\d)$/.exec(v||"");return m?(+m[1])*60+(+m[2]):null}
function remDesc(r){
  var x=r.kind==="at"?"At "+(r.at||"?"):(timerOf(r)?"Every "+fmtMin(timerOf(r)):"Note");
  if(r.days&&r.days.length&&r.days.length<7) x+=", "+DAY_ORDER.filter(function(d){return r.days.indexOf(d)>=0}).map(function(d){return DAYS[d]}).join(" ");
  if(r.from&&r.to) x+=", "+r.from+" to "+r.to;
  return x;
}
function remActive(r){
  var now=new Date(),dm=now.getHours()*60+now.getMinutes();
  if(r.days&&r.days.length&&r.days.indexOf(now.getDay())<0) return false;
  var f=parseHM(r.from),t=parseHM(r.to);
  if(f!==null&&t!==null){if(f<=t){if(dm<f||dm>t) return false}else{if(dm<f&&dm>t) return false}}
  var sn=(state.remSnooze||{})[r.id];if(sn&&new Date(sn).getTime()>Date.now()) return false;
  if(r.kind==="at"){var a=parseHM(r.at);if(a===null||dm<a) return false;var iso=(state.remChecked||{})[r.id];if(iso&&ymd(new Date(iso))===today()&&new Date(iso).getTime()>=new Date(today()+"T00:00:00").getTime()) return false}
  return true;
}
var snoozeOpen=null, remSigLast="";
function remSig(){return (Array.isArray(state.reminders)?state.reminders:[]).filter(function(r){return (r.list||"work")===curList&&remActive(r)}).map(function(r){return r.id}).join(",")}
function renderRems(){
  var all=(Array.isArray(state.reminders)?state.reminders:[]).filter(function(r){return (r.list||"work")===curList});
  var rs=all.filter(remActive);
  remSigLast=remSig();
  var bar=$("remBar");bar.textContent="";
  bar.hidden=!rs.length||mode==="loading";
  rs.forEach(function(r){
    var d=document.createElement("div");d.className="rem";d.setAttribute("role","note");d.innerHTML=BELL;
    var s=document.createElement("span");s.className="rtext";linkify(s,r.text);
    d.appendChild(s);
    var isAt=r.kind==="at";
    if(isAt||timerOf(r)>0){
    var info=remInfo(r.id);d.dataset.rid=r.id;if(info.late) d.classList.add("late");
    var side=document.createElement("span");side.className="remside";
    var meta=document.createElement("span");meta.className="remmeta";meta.textContent=info.text;side.appendChild(meta);
    if(snoozeOpen===r.id){
      [["15 min",15],["1 hour",60]].forEach(function(o){side.appendChild(mkBtn(o[0],false,function(){if(!state.remSnooze||typeof state.remSnooze!=="object") state.remSnooze={};state.remSnooze[r.id]=new Date(Date.now()+o[1]*60000).toISOString();snoozeOpen=null;save();renderRems()}))});
      side.appendChild(mkBtn("Cancel",false,function(){snoozeOpen=null;renderRems()}));
    } else {
      side.appendChild(mkBtn("Snooze",false,function(){snoozeOpen=r.id;renderRems()}));
      side.appendChild(mkBtn("Done",false,function(){
        if(!state.remChecked||typeof state.remChecked!=="object") state.remChecked={};
        state.remChecked[r.id]=new Date().toISOString();if(state.remSnooze) delete state.remSnooze[r.id];save();renderRems();
      }));
    }
    d.appendChild(side);}
    bar.appendChild(d);
  });
  var l=$("remList");l.textContent="";
  all.forEach(function(r){
    var row=document.createElement("div");row.className="remrow";
    var t=document.createElement("span");t.className="rt";t.textContent=r.text+" ("+remDesc(r)+")";row.appendChild(t);
    row.appendChild(mkBtn("Change",false,function(){remEdit=r.id;remConfirm=null;$("remInput").value=r.text;fillRemForm(r);$("eRem").textContent="";renderRems();$("remInput").focus()}));
    if(remConfirm===r.id){
      var cf=document.createElement("span");cf.className="confirm";cf.textContent="Remove this reminder?";
      var yes=mkBtn("Yes, remove",false,function(){withUndo("Removed reminder.",function(){state.reminders=state.reminders.filter(function(x){return x.id!==r.id});remConfirm=null;if(remEdit===r.id){remEdit=null;$("remInput").value="";resetRemForm()}save();render()})});yes.classList.add("danger");
      cf.appendChild(yes);cf.appendChild(mkBtn("No",false,function(){remConfirm=null;renderRems()}));row.appendChild(cf);
    } else {
      var rm=mkTT("rr-"+r.id,"Remove",function(){state.reminders=state.reminders.filter(function(x){return x.id!==r.id});remConfirm=null;if(remEdit===r.id){remEdit=null;$("remInput").value="";resetRemForm()}save();render()});rm.classList.add("danger");row.appendChild(rm);
    }
    l.appendChild(row);
  });
  $("remAdd").textContent=remEdit?"Save reminder":"Add reminder";
  $("remCancel").hidden=!remEdit;
}
function buildRemDays(){var w=$("remDays");if(w.children.length) return;DAY_ORDER.forEach(function(d){var lb=document.createElement("label"),i=document.createElement("input");i.type="checkbox";i.value=String(d);var sp=document.createElement("span");sp.textContent=DAYS[d];lb.appendChild(i);lb.appendChild(sp);w.appendChild(lb)})}
function remKindUI(){var at=document.querySelector('input[name="rk"]:checked').value==="at";$("remEveryRow").hidden=at;$("remAtRow").hidden=!at;$("remKindHint").textContent=at?"Shows from that time until you tap Done, then comes back the next day.":"With a timer it gets a Done button and counts down. Tap Done to restart it. No timer makes it a plain note."}
[].forEach.call(document.querySelectorAll('input[name="rk"]'),function(i){i.addEventListener("change",remKindUI)});
function resetRemForm(){buildRemDays();document.querySelector('input[name="rk"][value="every"]').checked=true;setTimerUI(0);$("remAt").value="";$("remFrom").value="";$("remTo").value="";[].forEach.call($("remDays").querySelectorAll("input"),function(i){i.checked=false});remKindUI()}
function fillRemForm(r){buildRemDays();document.querySelector('input[name="rk"][value="'+(r.kind==="at"?"at":"every")+'"]').checked=true;setTimerUI(timerOf(r));$("remAt").value=r.at||"";$("remFrom").value=r.from||"";$("remTo").value=r.to||"";[].forEach.call($("remDays").querySelectorAll("input"),function(i){i.checked=!!(r.days&&r.days.indexOf(+i.value)>=0)});remKindUI()}
$("remAdd").addEventListener("click",function(){
  $("eRem").textContent="";
  var v=$("remInput").value.trim();
  if(!v){$("eRem").textContent="Type a reminder first.";return}
  var kind=document.querySelector('input[name="rk"]:checked').value,rec={text:v};
  if(kind==="at"){var at=$("remAt").value;if(parseHM(at)===null){$("eRem").textContent="Pick a time for the reminder.";return}rec.kind="at";rec.at=at;rec.timer=0}
  else{var tm=getTimerUI();if(tm===null){$("eRem").textContent="For a custom timer, use 5 to 720 minutes.";return}rec.kind="every";rec.timer=tm}
  var f=$("remFrom").value,t=$("remTo").value;
  if(!!f!==!!t){$("eRem").textContent="Set both active hours, or leave both empty.";return}
  if(f&&t){rec.from=f;rec.to=t}
  var dys=[].filter.call($("remDays").querySelectorAll("input"),function(i){return i.checked}).map(function(i){return +i.value});
  if(dys.length&&dys.length<7) rec.days=dys;
  if(!Array.isArray(state.reminders)) state.reminders=[];
  if(remEdit){
    var r=state.reminders.find(function(x){return x.id===remEdit});if(r){["kind","at","timer","from","to","days"].forEach(function(k){delete r[k]});r.text=rec.text;Object.keys(rec).forEach(function(k){r[k]=rec[k]})}remEdit=null;
  } else {
    if(state.reminders.filter(function(x){return (x.list||"work")===curList}).length>=6){$("eRem").textContent="You can have up to 6 reminders in this list. Remove one first.";return}
    rec.id="r"+Date.now().toString(36);rec.list=curList;state.reminders.push(rec);
  }
  $("remInput").value="";resetRemForm();save();render();
});
$("remInput").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();$("remAdd").click()}});
$("remCancel").addEventListener("click",function(){remEdit=null;$("remInput").value="";resetRemForm();$("eRem").textContent="";renderRems()});
function timerOf(r){return typeof r.timer==="number"?r.timer:120}
function fmtMin(m){if(m<60) return m+" min";var h=Math.floor(m/60),mm=m%60;return mm?h+" h "+mm+" min":h+(h===1?" hour":" hours")}
var PRESETS=[0,15,30,45,60,90,120,180,240];
function setTimerUI(m){
  if(PRESETS.indexOf(m)>=0){$("remTimer").value=String(m);$("remCustomWrap").hidden=true}
  else{$("remTimer").value="custom";$("remCustom").value=m;$("remCustomWrap").hidden=false}
}
function getTimerUI(){
  var v=$("remTimer").value;
  if(v!=="custom") return +v;
  var n=$("remCustom").value.trim();if(!/^\d+$/.test(n)) return null;n=+n;return n>=5&&n<=720?n:null;
}
$("remTimer").addEventListener("change",function(){$("remCustomWrap").hidden=this.value!=="custom";if(this.value==="custom") $("remCustom").focus()});

/* drag safety: always end a drag, wherever the finger or mouse is let go */
window.addEventListener("pointermove",onDragMove,{passive:false});
window.addEventListener("pointerup",endDrag);
window.addEventListener("pointercancel",endDrag);
window.addEventListener("blur",function(){endDrag()});
document.addEventListener("visibilitychange",function(){if(document.hidden) endDrag()});


/* ---------- swipe left to skip (touch) ---------- */
var SWW=88, swOpen=null;
function bindSwipe(rw,lab){
  var sx=0,sy=0,cx=0,base=0,on=false,horiz=false;
  function setX(v,anim){lab.style.transition=anim?"transform .2s cubic-bezier(.2,.7,.2,1)":"none";lab.style.transform=v?"translateX("+v+"px)":"";var sp=lab.querySelector(".pill");if(sp){var pr=Math.max(0,Math.min(1,-v/SWW));sp.style.transition=anim?"opacity .2s":"none";sp.style.opacity=pr?String(1-pr):"";sp.style.pointerEvents=pr>.4?"none":""}}
  function shut(){if(swOpen&&swOpen!==rw){var l=swOpen.querySelector(".item");if(l){l.style.transition="transform .2s cubic-bezier(.2,.7,.2,1)";l.style.transform="";var p0=l.querySelector(".pill");if(p0){p0.style.transition="opacity .2s";p0.style.opacity="";p0.style.pointerEvents=""}}swOpen.classList.remove("open")}}
  lab.addEventListener("touchstart",function(e){if(e.touches.length!==1){on=false;return}var t=e.touches[0];sx=t.clientX;sy=t.clientY;cx=0;on=true;horiz=false;base=rw.classList.contains("open")?-SWW:0;shut()},{passive:true});
  lab.addEventListener("touchmove",function(e){if(!on) return;var t=e.touches[0],dx=t.clientX-sx,dy=t.clientY-sy;
    if(!horiz){if(Math.abs(dy)>8&&Math.abs(dy)>Math.abs(dx)){on=false;return}if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)) horiz=true;else return}
    cx=Math.max(-SWW-14,Math.min(0,base+dx));setX(cx,false);if(e.cancelable) e.preventDefault()},{passive:false});
  function end(){if(!on) return;on=false;if(!horiz) return;var open=cx<-SWW/2;rw.classList.toggle("open",open);swOpen=open?rw:(swOpen===rw?null:swOpen);setX(open?-SWW:0,true);lab._sw=Date.now()}
  lab.addEventListener("touchend",end);lab.addEventListener("touchcancel",end);
  lab.addEventListener("pointerdown",function(e){
    if(e.pointerType!=="mouse"||e.button!==0) return;
    if(e.target.closest("a,input,select,textarea,.notes")) return;
    sx=e.clientX;sy=e.clientY;cx=0;on=true;horiz=false;base=rw.classList.contains("open")?-SWW:0;shut();
    function mm(ev){var dx=ev.clientX-sx,dy=ev.clientY-sy;
      if(!horiz){if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){stop();return}if(Math.abs(dx)>6&&Math.abs(dx)>Math.abs(dy)) horiz=true;else return}
      cx=Math.max(-SWW-14,Math.min(0,base+dx));setX(cx,false);ev.preventDefault()}
    function mu(){stop();end()}
    function stop(){window.removeEventListener("pointermove",mm);window.removeEventListener("pointerup",mu);window.removeEventListener("pointercancel",mu);if(!horiz) on=false}
    window.addEventListener("pointermove",mm);window.addEventListener("pointerup",mu);window.addEventListener("pointercancel",mu);
  });
  lab.addEventListener("click",function(e){if(lab._sw&&Date.now()-lab._sw<400){e.preventDefault();e.stopPropagation();return}
    if(rw.classList.contains("open")){e.preventDefault();e.stopPropagation();rw.classList.remove("open");setX(0,true);swOpen=null}},true);
}
function swapFx(){var tv=$("todayView");tv.classList.remove("swap");void tv.offsetWidth;tv.classList.add("swap")}
/* ---------- edit icon, tools ---------- */
var ICO_PENCIL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4L16.5 4.5a2 2 0 013 3L8 19l-4 1z"/></svg>';
var ICO_CHECK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
function setEditIcon(){var b=$("editBtn");b.textContent=editing?"Done":"Edit";$("addQuick").hidden=editing;b.classList.toggle("donep",!!editing);var tl=document.querySelector(".tools");if(tl) tl.classList.toggle("ed",!!editing);var l=editing?"Done editing":"Edit list";b.setAttribute("aria-label",l);b.removeAttribute("data-tip")}
$("addQuick").addEventListener("click",function(){$("editBtn").click();setTimeout(function(){$("addBtn").click()},80)});
setEditIcon();
function setTools(h){["tSearchBtn","qaToggle","addQuick","editBtn","untickBtn"].forEach(function(id){$(id).hidden=h});$("fseg").hidden=h}
[].forEach.call(document.querySelectorAll("#fseg button"),function(b){b.addEventListener("click",function(){if(viewMode===b.dataset.v) return;viewMode=b.dataset.v;focusExtra=0;try{localStorage.setItem("tb.tickly-view",viewMode)}catch(e){}swapFx();render()})});


/* ---------- copy for EOD ---------- */
function secBlocks(items,secs,lastLabel){
  var out=[],groups=(secs&&secs.length?secs:[{id:"",name:""}]).map(function(c){return {id:c.id,name:c.name||"Section",it:[]}});
  items.forEach(function(x){var g=null;groups.forEach(function(q){if(q.id===x.sec) g=q});if(!g) g=groups[0];g.it.push(x)});
  var order=[["done","Done"],["prog","In progress"],["late","Late"],["skip","Skipped"],["open",lastLabel]];
  groups.forEach(function(g){
    if(!g.it.length) return;
    out.push(g.name);
    order.forEach(function(p){
      var a=g.it.filter(function(x){return x.st===p[0]});if(!a.length) return;
      if(out[out.length-1]!==g.name) out.push("");
      out.push(p[1]+" ("+a.length+")");
      a.forEach(function(x){
        var sub=x.steps||[],dn=sub.filter(function(q){return q.d===true}).length,cnt=(sub.length&&sub[0].d!==null&&sub[0].d!==undefined)?" ("+dn+" of "+sub.length+" steps)":"";
        out.push("- "+x.n+cnt);
        sub.forEach(function(q){out.push("  - "+q.t+(q.d===true?" (done)":q.d===false?" (not done)":""))})})});
    out.push("")});
  return out;
}
function eodText(){
  if(idleList(curList)) return "Day not started.";
  var t=today(),tk=ticksToday(),sk=skipIds(),st=startedToday(),L=[];
  var due=state.tasks.filter(function(x){return inList(x)&&(isDue(x,t)||st.indexOf(x.id)>=0||tk.indexOf(x.id)>=0)});
  var items=due.map(function(x){
    var isDone=tk.indexOf(x.id)>=0,isSk=!isDone&&sk.indexOf(x.id)>=0,isLate=!isDone&&!isSk&&x.due&&nowMin()>(dueMin(x.due)||99999),
        isProg=!isDone&&!isSk&&!isLate&&st.indexOf(x.id)>=0;
    var stt=isDone?"done":isSk?"skip":isLate?"late":isProg?"prog":"open",steps=null;
    if(!isDone&&Array.isArray(x.steps)&&x.steps.length){var sd=stepTicks(x.id);steps=x.steps.map(function(q,k){return {t:String(q).replace(/^\s*[-•*–]\s*/,""),d:sd.indexOf(k)>=0}})}
    return {n:x.name,sec:x.section,st:stt,steps:steps}});
  L.push(curL().name+", "+t);L.push("");
  secBlocks(items,curL().secs,"Not done").forEach(function(l){L.push(l)});
  return L.join("\n").replace(/\n+$/,"");
}
function pastText(d){
  var r=recL((state.history||{})[d]),L=[];
  var items=r.due.map(function(x){
    var k=r.done.indexOf(x.id)>=0?"done":r.skip.indexOf(x.id)>=0?"skip":r.late.indexOf(x.id)>=0?"late":r.prog.indexOf(x.id)>=0?"prog":"open",steps=null;
    var tk=(k==="skip"||k==="open")?taskById(x.id):null;
    if(tk&&Array.isArray(tk.steps)&&tk.steps.length) steps=tk.steps.map(function(q){return {t:String(q).replace(/^\s*[-•*–]\s*/,""),d:null}});
    return {n:x.n,sec:x.s,st:k,steps:steps}});
  L.push(curL().name+", "+d);L.push("");
  secBlocks(items,curL().secs,"Missed").forEach(function(l){L.push(l)});
  return L.join("\n").replace(/\n+$/,"");
}
function copyDay(d,btn){
  var txt=d===today()?eodText():pastText(d);
  function ok(){if(!btn) return;btn.textContent="Copied";setTimeout(function(){if(btn.isConnected) btn.textContent="Copy summary"},1600)}
  function fallback(){var ta=document.createElement("textarea");ta.value=txt;ta.style.cssText="position:fixed;opacity:0;top:0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");ok()}catch(e){}document.body.removeChild(ta)}
  if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok).catch(fallback); else fallback();
}


/* ---------- Review: week score, coming up, past days in one folded row ---------- */
var rvOpen=false,rvTab="week",wkPct=null,calM="",calSel="",calBack=null;
var MN=["January","February","March","April","May","June","July","August","September","October","November","December"];
function rvBarSync(t){
  t=t||today();
  var tmp=document.createElement("div");try{renderWeek(tmp,t)}catch(e){}
  var em=$("rvPct");if(em) em.textContent=wkPct===null?"":wkPct+"% this week";
  var hide=(mode==="loading")||editing||!$("bkPanel").hidden||!!lform;
  $("rvBar").hidden=hide;document.body.classList.toggle("hasrv",!hide);
  if(hide&&rvOpen){closeSheet(true);return}
  if(rvOpen) paintSheet(false);
}
function openSheet(instant){
  if(rvOpen) return;closeLayers("r");
  rvOpen=true;document.body.classList.add("rvopen");var t=today();calM=t.slice(0,7);calSel=t;
  var ov=$("rvOv");ov.hidden=false;paintSheet(true);void ov.offsetWidth;
  if(instant){var sh=$("rvSheet");ov.style.transition="none";sh.style.transition="none";ov.classList.add("on");void ov.offsetWidth;ov.style.transition="";sh.style.transition=""}else ov.classList.add("on");
  $("rvOpen").setAttribute("aria-expanded","true");
}
function closeSheet(now){
  if(!rvOpen) return;rvOpen=false;document.body.classList.remove("rvopen");var ov=$("rvOv");ov.classList.remove("on");$("rvOpen").setAttribute("aria-expanded","false");
  if(now===true){ov.hidden=true;return}
  setTimeout(function(){if(!rvOpen) ov.hidden=true},270);
}
function paintSheet(reset){
  var body=$("rvBody"),sc=body.querySelector(".rvscroll"),top=sc?sc.scrollTop:0;
  [].forEach.call($("rvTabs").children,function(b){b.setAttribute("aria-selected",String(b.dataset.t===rvTab))});
  body.textContent="";
  if(rvTab==="week") paintWeek(body);else paintCal(body);
  var s2=body.querySelector(".rvscroll");if(s2&&!reset) s2.scrollTop=top;
}
function paintWeek(body){
  var t=today(),tmp=document.createElement("div");renderWeek(tmp,t);
  var sc=document.createElement("div");sc.className="rvscroll";
  var det=tmp.firstElementChild;if(det){[].slice.call(det.children).forEach(function(c){if(c.tagName!=="SUMMARY") sc.appendChild(c)})}
  body.appendChild(sc);
}
function shiftMonth(ym,n){var p=ym.split("-"),d=new Date(+p[0],+p[1]-1+n,1);return ymd(d).slice(0,7)}
function firstHist(){var k=Object.keys(state.history||{}).sort();return k.length&&k[0]<today()?k[0]:today()}
function futItems(d){
  var order={};SECTIONS.forEach(function(s,i){order[s.id]=i});
  return state.tasks.filter(function(x){return inList(x)&&isDue(x,d)&&!(x.rule&&x.rule.type==="until")}).map(function(x,i){return {x:x,i:i}})
    .sort(function(a,b){return ((order[secIdOf(a.x)]||0)-(order[secIdOf(b.x)]||0))||(a.i-b.i)}).map(function(o){return o.x});
}
function calCell(d,t,h){
  var r=h[d];
  if(d>t){if(offByRule(curList,d)) return {c:"fu off",n:0};var n=futItems(d).length;return {c:"fu"+(n?"":" zero"),n:n,fut:1}}
  var st=dayStats(r);
  if(!st.total) return {c:"none"+(offOnDay(curList,d,r)?" off":""),n:0};
  if(st.done===st.total) return {c:"ok",n:0};
  return {c:d===t?"part":"bad",n:0};
}
function buildGrid(ym){
  var g=document.createElement("div");g.className="calgrid";
  var first=parse(ym+"-01"),off=(first.getDay()+6)%7,start=addDays(ymd(first),-off),t=today(),h=state.history||{};
  for(var i=0;i<42;i++){(function(d){
    var info=calCell(d,t,h),b=document.createElement("button");b.type="button";b.dataset.d=d;
    b.className="cc "+info.c+(d.slice(0,7)!==ym?" o":"")+(d===t?" today":"")+(d===calSel?" sel":"");
    var n=document.createElement("span");n.className="cn";n.textContent=String(+d.slice(8));
    var sm=document.createElement("span");sm.className="cs";sm.textContent=info.fut&&info.n?String(info.n):"";
    b.appendChild(n);b.appendChild(sm);
    b.setAttribute("aria-label",short(d)+(info.fut?(info.n?": "+info.n+" tasks":": nothing scheduled"):""));
    b.addEventListener("click",function(){selectDay(d)});
    g.appendChild(b)})(addDays(start,i))}
  return g;
}
function calNav(){
  var lo=firstHist().slice(0,7),hi=shiftMonth(today().slice(0,7),12);
  $("calPrev").disabled=shiftMonth(calM,-1)<lo;$("calNext").disabled=shiftMonth(calM,1)>hi;
  var p=calM.split("-");$("calTitle").textContent=MN[+p[1]-1]+" "+p[0];
  $("calNote").textContent=calM<=lo?"History starts "+short(firstHist()):"";
}
function paintCal(body){
  var hd=document.createElement("div");hd.className="calhd";
  hd.innerHTML='<button type="button" id="calPrev" aria-label="Previous month">&lsaquo;</button><b id="calTitle"></b><button type="button" id="calNext" aria-label="Next month">&rsaquo;</button>';
  var wk=document.createElement("div");wk.className="calwk";"MTWTFSS".split("").forEach(function(c){var s=document.createElement("span");s.textContent=c;wk.appendChild(s)});
  var wrap=document.createElement("div");wrap.className="calwrap";wrap.id="calWrap";wrap.appendChild(buildGrid(calM));
  var note=document.createElement("div");note.className="calnote";note.id="calNote";
  var pn=document.createElement("div");pn.className="calpn";
  var ph=document.createElement("div");ph.className="calph";ph.innerHTML='<span id="calPh"></span><em id="calPe"></em>';
  var sc=document.createElement("div");sc.className="rvscroll";sc.id="calList";
  var ft=document.createElement("div");ft.className="calft";ft.id="calFt";
  pn.appendChild(ph);pn.appendChild(sc);pn.appendChild(ft);
  [hd,wk,wrap,note,pn].forEach(function(e){body.appendChild(e)});
  $("calPrev").addEventListener("click",function(){calGo(-1)});$("calNext").addEventListener("click",function(){calGo(1)});
  calNav();fillPanel(false);
}
function calGo(n){
  var ym=shiftMonth(calM,n),lo=firstHist().slice(0,7),hi=shiftMonth(today().slice(0,7),12);
  if(ym<lo||ym>hi) return;
  calSel=ym===today().slice(0,7)?today():ym+"-01";
  slideTo(ym,n);fillPanel(true);
}
function slideTo(ym,dir){
  var wrap=$("calWrap");if(!wrap) return;
  [].slice.call(wrap.querySelectorAll(".calgrid")).forEach(function(g,i,a){if(i<a.length-1) g.remove()});
  var old=wrap.querySelector(".calgrid"),nw;calM=ym;nw=buildGrid(ym);wrap.appendChild(nw);calNav();
  if(!old) return;
  if((window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)||!nw.animate){old.remove();return}
  var dx=dir>0?36:-36,opt={duration:200,easing:"cubic-bezier(.2,.7,.2,1)"};
  old.style.pointerEvents="none";
  var a=old.animate([{transform:"none",opacity:1},{transform:"translateX("+(-dx)+"px)",opacity:0}],{duration:200,easing:opt.easing,fill:"forwards"});
  nw.animate([{transform:"translateX("+dx+"px)",opacity:0},{transform:"none",opacity:1}],opt);
  a.onfinish=function(){old.remove()};
}
function selectDay(d){
  var ym=d.slice(0,7);
  if(ym!==calM){calSel=d;slideTo(ym,ym>calM?1:-1);fillPanel(true);return}
  calSel=d;[].forEach.call($("calWrap").querySelectorAll(".cc"),function(b){b.classList.toggle("sel",b.dataset.d===d)});fillPanel(true);
}
function calEdit(id){var d=calSel;closeSheet(true);if(!editing) $("editBtn").click();calBack=d;showTab("tasks");startChange(id)}
function reopenCal(d){rvTab="cal";openSheet(true);calM=d.slice(0,7);calSel=d;paintSheet(true)}
$("editBtn").addEventListener("click",function(){calBack=null},true);
function calAdd(d){closeSheet(true);if(!editing) $("editBtn").click();calBack=d;showTab("tasks");openAdd();$("fFreq").value="dates";pickedDates=[d];renderChips();showFields();setOpt("rep")}
function fillPanel(fade){
  var d=calSel,t=today(),h=state.history||{},sc=$("calList"),ft=$("calFt");if(!sc) return;
  sc.textContent="";ft.textContent="";
  var ttl=short(d)+(d===t?" (today)":""),right="";
  if(d>t){
    if(offByRule(curList,d)){right="Day off";var m=document.createElement("p");m.className="calmsg";m.textContent="Day off. Nothing scheduled.";sc.appendChild(m)}
    else{
      var its=futItems(d);right=its.length+(its.length===1?" task":" tasks");
      if(!its.length){var m2=document.createElement("p");m2.className="calmsg";m2.textContent="Nothing scheduled.";sc.appendChild(m2)}
      ALL().forEach(function(sec){var g=its.filter(function(x){return secIdOf(x)===sec.id});if(!g.length) return;
        var hh=document.createElement("h5");hh.className="rgh";hh.style.setProperty("--c",sec.c);hh.innerHTML="<i></i>";hh.appendChild(document.createTextNode(sec.name));var e2=document.createElement("em");e2.textContent=g.length+(g.length===1?" task":" tasks");hh.appendChild(e2);sc.appendChild(hh);
        var ul=document.createElement("ul");ul.className="fl";
        g.forEach(function(x){var li=document.createElement("li"),b=document.createElement("button");b.type="button";b.className="trow";b.style.setProperty("--c",sec.c);
          b.innerHTML="<i></i>";var sp=document.createElement("span");sp.textContent=x.name;b.appendChild(sp);var ch=document.createElement("span");ch.className="chev";ch.setAttribute("aria-hidden","true");ch.textContent="›";b.appendChild(ch);
          b.setAttribute("aria-label","Edit "+x.name);b.addEventListener("click",function(){calEdit(x.id)});li.appendChild(b);ul.appendChild(li)});
        sc.appendChild(ul)});
    }
    var ab=document.createElement("button");ab.type="button";ab.className="btn";ab.textContent="Add task for this day";ab.addEventListener("click",function(){calAdd(d)});ft.appendChild(ab);
  }else{
    var r=recL(h[d]),st=dayStats(h[d]);
    if(!r.due.length){right=offOnDay(curList,d,h[d])?"Day off":"No record";var m3=document.createElement("p");m3.className="calmsg";m3.textContent=offOnDay(curList,d,h[d])?"Day off.":"No record for this day.";sc.appendChild(m3)}
    else{right=st.done+" of "+st.total+" done";sc.appendChild(groupedRec(r.due,r.done,r.late,r.prog,d===t,r.skip,d<t?d:null))}
    if(r.due.length){var cb2=document.createElement("button");cb2.type="button";cb2.className="btn";cb2.textContent="Copy summary";cb2.addEventListener("click",function(){copyDay(d,cb2)});ft.appendChild(cb2)}
    else ft.textContent=d===t?"Tick today’s tasks on the main list":"Past days are read only";
  }
  $("calPh").textContent=ttl;$("calPe").textContent=right;
  if(fade&&sc.animate&&!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)) sc.animate([{opacity:0},{opacity:1}],{duration:140,easing:"ease-out"});
}
var inCl=false;
function closeLayers(keep){
  if(inCl) return;inCl=true;
  try{if(keep!=="m"&&!$("todayMenu").hidden) closeTodayMenu();
    if(keep!=="l"&&lmenuOpen){lmenuOpen=false;renderSwitch()}
    if(keep!=="r"&&rvOpen) closeSheet()}finally{inCl=false}
}
document.addEventListener("click",function(e){var t=e.target;if(!t||!t.closest) return;
  if(t.closest("#todayMenu,.lmenu,#rvOv")) return;
  if(!t.closest("#qaToggle,#tSearchBtn,#editBtn,#untickBtn,.swbtn,#rvOpen")) return;
  closeLayers(t.closest("#untickBtn")?"m":t.closest(".swbtn")?"l":t.closest("#rvOpen")?"r":"");
},true);
$("rvOpen").addEventListener("click",function(e){e.stopPropagation();if(rvOpen) closeSheet();else openSheet()});
$("rvClose").addEventListener("click",function(){closeSheet()});
$("rvOv").addEventListener("click",function(e){if(e.target===this) closeSheet()});
$("rvOv").addEventListener("touchmove",function(e){if(!e.target.closest(".rvscroll")) e.preventDefault()},{passive:false});
$("rvOv").addEventListener("wheel",function(e){if(!e.target.closest(".rvscroll")) e.preventDefault()},{passive:false});
$("rvTabs").addEventListener("click",function(e){var b=e.target.closest("button");if(!b||b.dataset.t===rvTab) return;rvTab=b.dataset.t;paintSheet(true);
  var p=$("rvBody").firstElementChild;if(p&&p.animate&&!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)){[].forEach.call($("rvBody").children,function(c){c.animate([{opacity:0},{opacity:1}],{duration:150,easing:"ease-out"})})}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&rvOpen) closeSheet()});
document.addEventListener("focusin",function(e){if(e.target.matches&&e.target.matches("input,textarea,select")) document.body.classList.add("kb")});
document.addEventListener("focusout",function(){document.body.classList.remove("kb")});
document.addEventListener("contextmenu",function(e){if(!(window.matchMedia&&matchMedia("(pointer:coarse)").matches)) return;var t=e.target;if(t&&t.closest&&t.closest("input,textarea,select,.notes")) return;e.preventDefault()});

/* ---------- edit tabs ---------- */
var TABS=["tasks","reminders","sections"],inTab=false;
function showTab(n){
  document.querySelectorAll(".tab").forEach(function(b){var on=b.dataset.tab===n;b.setAttribute("aria-selected",String(on));b.tabIndex=on?0:-1});
  $("tasksPane").hidden=n!=="tasks";
  $("remPanel").hidden=n!=="reminders";
  $("secPane").hidden=n!=="sections";
  if(n==="sections"){if(!inTab){inTab=true;$("secPane").appendChild($("listForm"));openListForm("edit")}}
  else if(inTab){inTab=false;lform=null;ldraft=null;$("listForm").hidden=true}
}
document.querySelectorAll(".tab").forEach(function(b){
  b.addEventListener("click",function(){showTab(b.dataset.tab)});
  b.addEventListener("keydown",function(e){
    var i=TABS.indexOf(b.dataset.tab);
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();var n=TABS[(i+(e.key==="ArrowRight"?1:TABS.length-1))%TABS.length];showTab(n);document.querySelector('.tab[data-tab="'+n+'"]').focus()}
  });
});
showTab("tasks");

/* ---------- buttons ---------- */
(function(){var tk=false;function chk(){tk=false;document.body.classList.toggle("scrolled",window.scrollY>6)}
  window.addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(chk)}},{passive:true});chk()})();
$("editBtn").addEventListener("click",function(){
  if(editing&&formOpen&&formDirty&&!window.__discardOk){askConfirm("Discard this draft?","What you typed won’t be saved.","Discard",function(){window.__discardOk=1;$("editBtn").click();window.__discardOk=0},"Keep editing");return}
  editing=!editing;
  document.body.classList.toggle("editing",editing);
  $("editView").hidden=!editing;
  $("todayView").hidden=editing;
  $("qaWrap").hidden=editing;
  $("untickBtn").hidden=editing;
  $("untickConfirm").hidden=true;
  $("todayAsk").hidden=true;closeTodayMenu();setEditIcon();$("tSearchBtn").hidden=editing;$("qaToggle").hidden=editing;$("fseg").hidden=editing;
  resetEditTools();
  if(editing){showTab("tasks");resetForm();setOpt(null);var hm0=$("addSlotIn");if($("taskForm").parentNode!==hm0) hm0.appendChild($("taskForm"))} else {editId=null;confirmId=null;showTab("tasks")}
  render();
});
$("untickBtn").addEventListener("click",function(ev){ev.stopPropagation();
  var m0=$("todayMenu");if(m0.hidden) syncTodayMenu();m0.hidden=!m0.hidden;$("untickBtn").setAttribute("aria-expanded",String(!m0.hidden));
});
function closeUntick(){$("untickConfirm").hidden=true;$("untickBtn").hidden=editing;}
$("untickNo").addEventListener("click",function(){closeUntick();$("untickBtn").focus()});
$("untickYes").addEventListener("click",function(){
  var keepIds=ticksToday().filter(function(id){var tk=state.tasks.find(function(x){return x.id===id});return tk&&!inList(tk)});
  var un=ticksToday().length-keepIds.length;withUndo("Reset "+un+(un===1?" task.":" tasks."),function(){state.tasks.forEach(function(x){if(inList(x)&&x.rule&&x.rule.type==="until"&&x.doneOn===today()) delete x.doneOn});ticksToday().forEach(function(id){if(keepIds.indexOf(id)<0){var tkS=taskById(id);if(tkS){if(Array.isArray(tkS.steps)&&tkS.steps.length) setStepTicks(id,[]);revertLate(tkS)}}});DS().ticks={date:today(),ids:keepIds};closeUntick();save();render()});
});

/* midnight reset: re-render when the local date changes */
var lastDay=realToday();
setInterval(function(){var t=realToday();if(t!==lastDay){lastDay=t;if(!editId){$("fOnce").min=today()}render()}},20000);
document.addEventListener("visibilitychange",function(){if(!document.hidden){var t=realToday();if(t!==lastDay){lastDay=t;render()}}});
function remInfo(id){
  var r0=(state.reminders||[]).find(function(x){return x.id===id});
  if(r0&&r0.kind==="at"){var am=parseHM(r0.at),nm=nowMin();return {text:"At "+r0.at,late:am!==null&&nm-am>=30}}
  var iso=(state.remChecked||{})[id], d=iso?new Date(iso):null;
  if(!d||isNaN(d)||ymd(d)!==today()) return {text:"Not checked yet today",late:false};
  var rr=(state.reminders||[]).find(function(x){return x.id===id}), mins=rr?timerOf(rr):120;
  var left=Math.round((d.getTime()+mins*60000-Date.now())/1000);
  var hms=function(s){s=Math.abs(s);return Math.floor(s/3600)+":"+pad(Math.floor(s%3600/60))+":"+pad(s%60)};
  if(left>0) return {text:"Next check in "+hms(left),late:false};
  return {text:"Overdue by "+hms(left),late:true};
}
setInterval(function(){
  if(mode==="loading") return;
  if(!editing&&remSig()!==remSigLast) renderRems();
  document.querySelectorAll("#remBar .rem[data-rid]").forEach(function(el){
    var i=remInfo(el.dataset.rid);el.classList.toggle("late",i.late);
    var m=el.querySelector(".remmeta");if(m&&m.textContent!==i.text) m.textContent=i.text;
  });
  document.querySelectorAll("#todayView .due[data-due]").forEach(function(el){
    var dt=dueText(el.dataset.due,!!el.dataset.done,el.dataset.end||"");if(!dt) return;
    if(el.textContent!==dt.text) el.textContent=dt.text;
    el.classList.toggle("late",dt.late);var it=el.closest(".item");if(it) it.classList.toggle("lateitem",dt.late);
  });
},1000);
/* ---------- list switcher ---------- */
var lmenuOpen=false, lform=null, ldraft=null, sdrag=null, lDelAsk=false;
function setCurList(id){swapFx();resetEditTools();offShowDone=false;endShow=false;tQuery="";$("tSearch").value="";$("sFold").classList.remove("open");$("tSearchBtn").setAttribute("aria-expanded","false");curList=id;try{localStorage.setItem("tb.daily-checklist-curlist",id)}catch(e){}wkSel=null;editId=null;confirmId=null;remEdit=null;applyList();resetForm();render()}
function renderSwitch(){
  var sw=$("switch");sw.textContent="";if(mode==="loading") return;
  var x=document.createElement("button");x.type="button";x.className="swbtn";x.textContent="Sections & days off";
  x.addEventListener("click",function(e){e.stopPropagation();openListForm("edit")});sw.appendChild(x);
}
function buildLColors(sel){var box=$("lColors");box.textContent="";LCOLORS.forEach(function(c,i){var l=document.createElement("label"),r=document.createElement("input"),sp=document.createElement("span");
  r.type="radio";r.name="lc";r.value=c;r.checked=c===sel;r.setAttribute("aria-label","Colour "+(i+1));sp.style.setProperty("--sw",c);l.appendChild(r);l.appendChild(sp);box.appendChild(l)})}
function listTaskCount(secId){if(lform!=="edit") return 0;return state.tasks.filter(function(t){return inList(t)&&(ldraft.moves[secIdOf(t)]||secIdOf(t))===secId}).length}
function renderSecRows(focusIdx,handleFocus){
  var box=$("secRows");box.textContent="";$("eS").textContent="";
  ldraft.secs.forEach(function(sc,i){
    var row=document.createElement("div");row.className="srow";row.dataset.id=sc.id;row.style.setProperty("--c",SECC[i%SECC.length]);
    var hd=document.createElement("button");hd.type="button";hd.className="handle";hd.innerHTML=DOTS;
    hd.setAttribute("aria-label","Reorder "+(sc.name||"section "+(i+1))+". Drag, or use the up and down arrow keys.");
    hd.disabled=ldraft.secs.length<2||!!ldraft.removing;
    hd.addEventListener("pointerdown",function(ev){if(ev.button!==0||hd.disabled) return;ev.preventDefault();sdrag={row:row,pid:ev.pointerId};row.classList.add("dragging");document.body.classList.add("is-dragging");try{hd.setPointerCapture(ev.pointerId)}catch(e){}});
    hd.addEventListener("keydown",function(ev){
      if(ev.key==="ArrowUp"&&i>0){ev.preventDefault();var a=ldraft.secs[i-1];ldraft.secs[i-1]=sc;ldraft.secs[i]=a;renderSecRows(i-1,true)}
      if(ev.key==="ArrowDown"&&i<ldraft.secs.length-1){ev.preventDefault();var b2=ldraft.secs[i+1];ldraft.secs[i+1]=sc;ldraft.secs[i]=b2;renderSecRows(i+1,true)}
    });
    row.appendChild(hd);row.appendChild(document.createElement("i"));
    var inp=document.createElement("input");inp.className="in";inp.maxLength=30;inp.value=sc.name;inp.placeholder="Section "+(i+1);inp.setAttribute("aria-label","Section "+(i+1)+" name");
    inp.addEventListener("input",function(){sc.name=inp.value});row.appendChild(inp);
    var rm=mkBtn("Remove",ldraft.secs.length<=1,function(){var n=listTaskCount(sc.id);if(!n){ldraft.secs.splice(i,1);renderSecRows();return}ldraft.removing=sc.id;renderSecRows()});rm.classList.add("danger");row.appendChild(rm);
    box.appendChild(row);
    if(ldraft.removing===sc.id){var n=listTaskCount(sc.id),mv=document.createElement("div");mv.className="mv";mv.appendChild(document.createTextNode("Move its "+n+(n===1?" task":" tasks")+" to"));
      var sel=document.createElement("select");sel.className="in";ldraft.secs.forEach(function(o){if(o.id!==sc.id){var op=document.createElement("option");op.value=o.id;op.textContent=o.name||"Untitled section";sel.appendChild(op)}});mv.appendChild(sel);
      var yes=mkBtn("Move and remove",false,function(){var to=sel.value;Object.keys(ldraft.moves).forEach(function(k){if(ldraft.moves[k]===sc.id) ldraft.moves[k]=to});ldraft.moves[sc.id]=to;ldraft.secs.splice(i,1);ldraft.removing=null;renderSecRows()});yes.classList.add("danger");
      mv.appendChild(yes);mv.appendChild(mkBtn("Cancel",false,function(){ldraft.removing=null;renderSecRows()}));box.appendChild(mv)}
    if(focusIdx===i) setTimeout(function(){(handleFocus?hd:inp).focus()},0);
  });
  $("addSec").disabled=ldraft.secs.length>=6;$("addSec").textContent=ldraft.secs.length>=6?"Max 6 sections":"+ Add section";
}
window.addEventListener("pointermove",function(ev){if(!sdrag||ev.pointerId!==sdrag.pid) return;ev.preventDefault();
  var box=$("secRows"),me=sdrag.row,y=ev.clientY,rows=[].slice.call(box.querySelectorAll(".srow")).filter(function(r){return r!==me}),before=null;
  for(var k=0;k<rows.length;k++){var bb=rows[k].getBoundingClientRect();if(y<bb.top+bb.height/2){before=rows[k];break}}
  if(before){if(me.nextSibling!==before) box.insertBefore(me,before)}else{var last=rows[rows.length-1];if(last&&last.nextSibling!==me) box.insertBefore(me,last.nextSibling)}
},{passive:false});
function endSDrag(ev){if(!sdrag||(ev&&ev.pointerId!==sdrag.pid)) return;
  var order=[].map.call($("secRows").querySelectorAll(".srow"),function(r){return r.dataset.id});
  sdrag.row.classList.remove("dragging");document.body.classList.remove("is-dragging");sdrag=null;
  ldraft.secs.sort(function(x,y){return order.indexOf(x.id)-order.indexOf(y.id)});renderSecRows()}
window.addEventListener("pointerup",endSDrag);window.addEventListener("pointercancel",endSDrag);window.addEventListener("blur",function(){endSDrag()});
$("addSec").addEventListener("click",function(){if(ldraft.secs.length>=6) return;ldraft.secs.push({id:"x"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:""});renderSecRows(ldraft.secs.length-1)});
function renderOffUI(){
  var box=$("lOffDays");box.textContent="";
  DAY_ORDER.forEach(function(d){var l=document.createElement("label"),c=document.createElement("input"),sp=document.createElement("span");c.type="checkbox";c.checked=ldraft.off.days.indexOf(d)>=0;
    c.addEventListener("change",function(){var i=ldraft.off.days.indexOf(d);if(c.checked&&i<0) ldraft.off.days.push(d);if(!c.checked&&i>=0) ldraft.off.days.splice(i,1)});sp.textContent=DAYS[d];l.appendChild(c);l.appendChild(sp);box.appendChild(l)});
  var ch=$("lOffChips");ch.textContent="";
  ldraft.off.dates.sort().forEach(function(dt){var b=document.createElement("button");b.type="button";b.className="chip";b.textContent=short(dt)+"  ✕";b.setAttribute("aria-label","Remove day off "+dt);
    b.addEventListener("click",function(){ldraft.off.dates=ldraft.off.dates.filter(function(z){return z!==dt});renderOffUI()});ch.appendChild(b)});
  $("lOffDate").min=today();
}
$("lOffAdd").addEventListener("click",function(){$("eOff").textContent="";var v=$("lOffDate").value;if(!v){$("eOff").textContent="Pick a date first.";return}if(v<today()){$("eOff").textContent="That date is in the past. Pick today or later.";return}if(ldraft.off.dates.indexOf(v)<0) ldraft.off.dates.push(v);$("lOffDate").value="";renderOffUI()});
function renderLDel(){var w=$("lDelWrap");w.textContent="";if(lform!=="edit"||listsArr().length<2) return;
  if(!lDelAsk){var b=mkBtn("Delete this list",false,function(){var nT=state.tasks.filter(inList).length;askConfirm("Delete "+curL().name+"?","The list and its "+nT+(nT===1?" task":" tasks")+" are deleted for good. Your automatic backups still have them.","Delete list",function(){var id=curList;state.tasks=state.tasks.filter(function(t){return (t.list||"work")!==id});state.reminders=(state.reminders||[]).filter(function(r){return (r.list||"work")!==id});state.lists=listsArr().filter(function(l){return l.id!==id});state.delLists=(state.delLists||[]).filter(function(x){return x!==id}).concat([id]);closeListForm();save();setCurList(state.lists[0].id)})});b.classList.add("danger");b.classList.remove("small");w.appendChild(b);return}
  var n=state.tasks.filter(inList).length,cf=document.createElement("span");cf.className="confirm";cf.style.flexWrap="wrap";cf.textContent="Delete "+curL().name+" and its "+n+(n===1?" task":" tasks")+"?";
  var y=mkBtn("Yes, delete",false,function(){var delName=curL().name;withUndo("Deleted list "+delName+".",function(){var id=curList;state.tasks=state.tasks.filter(function(t){return (t.list||"work")!==id});state.reminders=(state.reminders||[]).filter(function(r){return (r.list||"work")!==id});
    state.lists=listsArr().filter(function(l){return l.id!==id});state.delLists=(state.delLists||[]).filter(function(x){return x!==id}).concat([id]);closeListForm();save();setCurList(state.lists[0].id)})});y.classList.add("danger");
  cf.appendChild(y);cf.appendChild(mkBtn("No",false,function(){lDelAsk=false;renderLDel()}));w.appendChild(cf)}
function openListForm(kind){
  if(!$("bkPanel").hidden) closeBackups();
  if(editing&&!inTab) $("editBtn").click();
  lform=kind;lDelAsk=false;lmenuOpen=false;renderSwitch();var L=curL();$("eL").textContent="";
  if(kind==="new"){$("lfTitle").textContent="New list";$("lSave").textContent="Create list";$("lName").value="";buildLColors(LCOLORS[listsArr().length%LCOLORS.length]);
    ldraft={secs:[{id:"x1",name:"Morning"},{id:"x2",name:"Afternoon"},{id:"x3",name:"Evening"}].map(function(s,i){return {id:"x"+Date.now().toString(36)+i,name:s.name}}),moves:{},removing:null}}
  else{$("lfTitle").textContent="Sections & days off";$("lSave").textContent="Save changes";$("lName").value=L.name;buildLColors(L.color);
    ldraft={secs:L.secs.map(function(s){return {id:s.id,name:s.name}}),moves:{},removing:null}}
  var LO=offOf(kind==="new"?null:L);ldraft.off={days:LO.days.slice(),dates:LO.dates.filter(function(d){return d>=today()})};var lu=(kind!=="new"&&L.hideUntil)?"hide":"show";document.querySelector('input[name="lu"][value="'+lu+'"]').checked=true;document.querySelector('input[name="ld"][value="'+((kind!=="new"&&L.manual)?"manual":"auto")+'"]').checked=true;$("eOff").textContent="";
  $("listForm").hidden=false;if(!inTab){$("todayView").hidden=true;$("qaWrap").hidden=true;setTools(true)}
  renderSecRows();renderOffUI();renderLDel();if(kind==="new") $("lName").focus();
}
function openBackups(){
  if(editing) $("editBtn").click();
  closeListForm();lmenuOpen=false;renderSwitch();
  $("eBk").textContent="";$("okBk").textContent="";bkConfirm=null;$("bkList").textContent="";$("bkShow").textContent="Show backups";
  $("bkPanel").hidden=false;$("todayView").hidden=true;$("qaWrap").hidden=true;setTools(true);
  $("bkShow").focus();
}
function closeBackups(){if($("bkPanel").hidden) return;$("bkPanel").hidden=true;$("todayView").hidden=false;$("qaWrap").hidden=false;setTools(false);render()}
function closeListForm(){if(!lform) return;if(inTab){showTab("tasks");return}lform=null;ldraft=null;$("listForm").hidden=true;$("todayView").hidden=false;$("qaWrap").hidden=false;$("editBtn").hidden=false;$("untickBtn").hidden=false}
$("bkClose").addEventListener("click",function(){closeBackups()});
$("lCancel").addEventListener("click",function(){closeListForm();render()});
$("listForm").addEventListener("submit",function(e){e.preventDefault();
  var n=$("lName").value.trim();if(!n){$("eL").textContent="Give the list a name.";return}
  if(ldraft.removing){$("eS").textContent="Finish or cancel removing that section first.";return}
  var others=listsArr().filter(function(l){return lform==="new"||l.id!==curList});
  if(others.some(function(l){return l.name.toLowerCase()===n.toLowerCase()})){$("eL").textContent="You already have a list with that name.";return}
  var c=(document.querySelector('input[name="lc"]:checked')||{}).value||LCOLORS[0];
  if(ldraft.off.days.length>=7){$("eOff").textContent="Leave at least one workday.";return}
  var off={days:ldraft.off.days.slice().sort(),dates:ldraft.off.dates.filter(function(d){return d>=today()}).sort()};var hu=((document.querySelector('input[name="lu"]:checked')||{}).value==="hide"),mn=true;
  var secs=ldraft.secs.map(function(s,i){return {id:s.id,name:s.name.trim()||"Section "+(i+1)}});
  if(!Array.isArray(state.lists)||!state.lists.length) state.lists=clone(DEFAULT_LISTS);
  if(lform==="new"){var id="l"+Date.now().toString(36);state.lists.push({id:id,name:n,color:c,secs:secs,off:off,hideUntil:hu,manual:mn,manualSince:mn?realToday():undefined});closeListForm();save();setCurList(id)}
  else{var L=state.lists.find(function(l){return l.id===curList});L.name=n;L.color=c;L.secs=secs;L.off=off;L.hideUntil=hu;if(mn){if(!L.manual) L.manualSince=realToday();L.manual=true}else{delete L.manual;delete L.manualSince}
    var mv=ldraft.moves;state.tasks.forEach(function(t){if(inList(t)){var sid=secIdOf(t);if(mv[sid]) t.section=mv[sid]}});
    closeListForm();save();resetForm();render()}
});

$("eSearch").addEventListener("input",function(){eQuery=this.value.trim().toLowerCase();moveOpen=null;renderEdit()});
$("selBtn").addEventListener("click",function(){guardForm(function(){closeForm(true);closeRow();closeMore();closeSearch2();selMode=true;selIds=[];bulkRmAsk=false;moveOpen=null;syncTools();renderEdit()})});
$("undoBtn").addEventListener("click",function(){if(!undoSnap) return;var s0=undoSnap;hideUndo();undoing=true;state=normalize(clone(s0));save();undoing=false;resetForm();render()});
var tQuery="";
$("tSearch").addEventListener("input",function(){tQuery=this.value.trim().toLowerCase();render()});
function closeTSearch(){$("sFold").classList.remove("open");$("tSearch").value="";$("tSearchBtn").setAttribute("aria-expanded","false");if(tQuery){tQuery="";render()}}
$("tSearchBtn").addEventListener("click",function(ev){ev.stopPropagation();if(!$("sFold").classList.contains("open")){$("sFold").classList.add("open");this.setAttribute("aria-expanded","true");setTimeout(function(){$("tSearch").focus()},60)}else closeTSearch()});
$("qaToggle").addEventListener("click",function(ev){ev.stopPropagation();var f=$("qaFold"),o=!f.classList.contains("open");f.classList.toggle("open",o);this.setAttribute("aria-expanded",String(o));if(o) setTimeout(function(){$("qaInput").focus()},60)});
$("tSearch").addEventListener("keydown",function(e){if(e.key==="Escape"){closeTSearch();$("tSearchBtn").focus()}});
function dayEndedToday(id){var d=DS(id).dayEnded;return !!(d&&d.date===today()&&Array.isArray(d.ids)&&d.ids.indexOf(id)>=0)}
function setDayEnded(id,on){var S=DS(id),t=dayOfList(id);if(!S.dayEnded||S.dayEnded.date!==t) S.dayEnded={date:t,ids:[]};var a=S.dayEnded.ids,i=a.indexOf(id);if(on&&i<0) a.push(id);if(!on&&i>=0) a.splice(i,1)}
function skipIds(){var s=DS().skipDay;return s&&s.date===today()&&Array.isArray(s.ids)?s.ids:[]}
function setSkip(ids){DS().skipDay={date:today(),ids:ids}}
function taskById(id){for(var i=0;i<state.tasks.length;i++){if(state.tasks[i].id===id) return state.tasks[i]}return null}
function dueTodayAll(){var t=today();return state.tasks.filter(function(x){if(idleList(x.list||"work")) return false;var base=isDue(x,t)||startedToday().indexOf(x.id)>=0||ticksToday().indexOf(x.id)>=0||doTodayIds().indexOf(x.id)>=0;if(!base) return false;if(offToday(x.list||"work")) return (!!x.quick&&singleDay(x,t))||doTodayIds().indexOf(x.id)>=0||ticksToday().indexOf(x.id)>=0;return true})}
function curOpenIds(){var tk=ticksToday(),st=startedToday(),sk=skipIds();return dueTodayAll().filter(function(x){return inList(x)&&tk.indexOf(x.id)<0&&st.indexOf(x.id)<0&&sk.indexOf(x.id)<0&&!(x.rule&&x.rule.type==="until")}).map(function(x){return x.id})}
function curSkipIds(){return skipIds().filter(function(id){var x=taskById(id);return x&&inList(x)})}
function syncTodayMenu(){var off=offToday(curList),ov=dayOverride(curList);
  $("offLbl").textContent=off?(ov==="off"?"Back to workday":"Work today anyway"):"Take today off";
  $("offSub").textContent=off?"Shows this list’s tasks again.":"Hides this list’s tasks for today.";
  var eb=document.querySelector('#todayMenu [data-a="early"]'),sk=dayEndedToday(curList)?1:0;
  eb.querySelector("b").textContent=sk?"Resume my day":"End day early";
  eb.querySelector("small").textContent=sk?"Brings skipped tasks back as Not started.":"Unfinished tasks count as skipped, not missed.";
  var ed=document.querySelector('#todayMenu [data-a="endday"]'),man=!!curL().manual;
  ed.hidden=true;eb.hidden=man;
  document.querySelector('#todayMenu [data-a="untick"]').disabled=!ticksToday().some(function(id){var x=taskById(id);return x&&inList(x)});
}
function closeTodayMenu(){ttClear();$("todayMenu").hidden=true;$("untickBtn").setAttribute("aria-expanded","false")}
document.addEventListener("click",closeTodayMenu);
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!$("todayMenu").hidden){closeTodayMenu();$("untickBtn").focus()}});
function closeAsk(){$("todayAsk").hidden=true;$("untickBtn").hidden=editing}
function todayAsk(q,yes,fn){fn();return;var a=$("todayAsk");a.textContent="";a.hidden=false;$("untickBtn").hidden=true;a.appendChild(document.createTextNode(q+" "));
  var y=mkBtn(yes,false,function(){closeAsk();fn()});y.classList.add("danger");a.appendChild(y);
  if(yes!=="OK") a.appendChild(mkBtn("No",false,function(){closeAsk();$("untickBtn").focus()}));y.focus()}
[].forEach.call(document.querySelectorAll("#todayMenu [data-a]"),function(b){b.addEventListener("click",function(ev){ev.stopPropagation();if(ttMenu(b,ev)) return;closeTodayMenu();var a=b.dataset.a;
  if(a==="settings"){openBackups();return}
  if(a==="endday"){endManualDay();return}
  if(a==="untick"){$("untickYes").click();return}
  if(a==="off"){var off=offToday(curList),ov=dayOverride(curList);
    if(off) (function(f){f()})(function(){withUndo(ov==="off"?"Back to a workday.":"Working on your day off.",function(){setDayMode(curList,ov==="off"?null:"work");save();render()})});
    else (function(f){f()})(function(){withUndo("Took today off.",function(){setDayMode(curList,"off");save();render()})});
    return}
  if(a==="early"){var sk=curSkipIds();
    if(dayEndedToday(curList)){withUndo("Resumed your day.",function(){setSkip(skipIds().filter(function(id){return sk.indexOf(id)<0}));setDayEnded(curList,false);save();render()});return}
    var open=curOpenIds();
    if(!open.length){todayAsk("Nothing left to skip. End your day anyway?","Yes, end my day",function(){withUndo("Ended the day early.",function(){setDayEnded(curList,true);save();render()})});return}
    (function(f){f()})(function(){withUndo("Ended the day early. "+open.length+" skipped.",function(){setSkip(skipIds().concat(open));setDayEnded(curList,true);save();render()})})}
})});
var TH_KEY="tb.daily-checklist-theme";
function cachedTheme(){try{var v=localStorage.getItem(TH_KEY);return v==="light"||v==="dark"?v:"auto"}catch(e){return "auto"}}
function applyTheme(v){v=v==="light"||v==="dark"?v:"auto";
  document.querySelectorAll(".themesw button").forEach(function(b){var on=b.dataset.th===v;b.setAttribute("aria-checked",String(on));b.tabIndex=on?0:-1});
  try{localStorage.setItem(TH_KEY,v)}catch(e){}ctx.theme(v)}
applyTheme(cachedTheme());
document.querySelectorAll(".themesw button").forEach(function(b,i,all){
  b.addEventListener("click",function(){applyTheme(b.dataset.th)});
  b.addEventListener("keydown",function(e){if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();var n=all[(i+(e.key==="ArrowRight"?1:all.length-1))%all.length];n.click();n.focus()}});
});
$("esMiss").addEventListener("click",function(){closeEndSheet();doEndDay("missed")});
$("esSkip").addEventListener("click",function(){closeEndSheet();doEndDay("skipped")});
$("esNo").addEventListener("click",closeEndSheet);
$("endSheet").addEventListener("click",function(e){if(e.target===$("endSheet")) closeEndSheet()});
document.addEventListener("keydown",function(e){if($("endSheet").hidden) return;if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();closeEndSheet()}else if(e.key==="Tab"){var a=[$("esMiss"),$("esSkip"),$("esNo")],i=a.indexOf(document.activeElement);e.preventDefault();a[(i+(e.shiftKey?a.length-1:1))%a.length].focus()}},true);
var cfmFn=null,cfmBack=null;
function askConfirm(title,text,yes,fn,no){$("cfmNo").textContent=no||"Cancel";cfmFn=fn;cfmBack=document.activeElement;$("cfmT").textContent=title;$("cfmP").textContent=text;$("cfmYes").textContent=yes;$("cfm").hidden=false;$("cfmNo").focus()}
function closeCfm(){$("cfm").hidden=true;cfmFn=null;if(cfmBack&&cfmBack.focus){try{cfmBack.focus()}catch(e){}}}
$("cfmNo").addEventListener("click",function(){var c=impPending;closeCfm();if(c){impPending=null;renderImp()}});
$("cfmYes").addEventListener("click",function(){var f=cfmFn;$("cfm").hidden=true;cfmFn=null;if(f) f()});
$("cfm").addEventListener("click",function(e){if(e.target===$("cfm")) $("cfmNo").click()});
document.addEventListener("keydown",function(e){if(!$("cfm").hidden){if(e.key==="Escape"){e.preventDefault();$("cfmNo").click()}else if(e.key==="Tab"){var a=[$("cfmNo"),$("cfmYes")],i=a.indexOf(document.activeElement);e.preventDefault();a[(i+(e.shiftKey?1:1))%2].focus()}}});
/* ---------- quick add ---------- */
function quickAdd(){
  $("eQa").textContent="";
  var v=$("qaInput").value.trim();
  if(!v){$("eQa").textContent="Type a task first.";return}
  state.tasks.push({id:"q"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name:v,notes:"",steps:[],due:"",section:(SECTIONS[1]||SECTIONS[0]).id,list:curList,rule:{type:"dates",dates:[today()]},quick:true});
  $("qaInput").value="";save();render();
}
$("qaBtn").addEventListener("click",quickAdd);
$("qaInput").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();quickAdd()}});
/* ---------- weekly score ---------- */
var wkSel=null, wkOpen=false, offShowDone=false, endShow=false;
function dayStats(r){r=recL(r);var due=r.due.filter(function(x){return (r.skip.indexOf(x.id)<0||r.done.indexOf(x.id)>=0)&&!(x.u&&r.done.indexOf(x.id)<0)}),done=r.done,late=r.late;
  var d=due.filter(function(x){return done.indexOf(x.id)>=0||late.indexOf(x.id)>=0}).length;return {total:due.length,done:d}}
function renderWeek(tv,t){
  var h=state.history||{}, mon=addDays(t,-((parse(t).getDay()+6)%7)), days=[], tot=0, dn=0, streak=0, best=0;
  for(var k=0;k<7;k++){var ds=addDays(mon,k),st=dayStats(h[ds]);days.push({d:ds,st:st,future:ds>t});
    if(st.total&&ds<=t){tot+=st.total;dn+=st.done;if(st.done===st.total){streak++;if(streak>best) best=streak}else streak=0}else if(ds<t&&!offOnDay(curList,ds,h[ds])) streak=0}
  wkPct=tot?Math.round(dn/tot*100):null;
  var box=document.createElement("section");box.className="wkcard";
  var h4=document.createElement("h4");h4.textContent=tot?"This week: "+Math.round(dn/tot*100)+"% done":"This week";box.appendChild(h4);
  var sub=document.createElement("p");sub.className="wsub";
  sub.textContent=tot?dn+" of "+tot+" tasks · "+(tot-dn)+" not done · Best streak: "+best+(best===1?" day":" days")+" all done":"Your weekly score fills in as you tick tasks each day.";
  box.appendChild(sub);
  var mc={},mn={};for(var q=0;q<7;q++){var dq=addDays(mon,q);if(dq>=t) break;var rq=recL(h[dq]);rq.due.forEach(function(x){if(rq.done.indexOf(x.id)<0&&rq.late.indexOf(x.id)<0&&rq.prog.indexOf(x.id)<0&&rq.skip.indexOf(x.id)<0){mc[x.id]=(mc[x.id]||0)+1;mn[x.id]=x.n}})}
  var often=Object.keys(mc).filter(function(id){return mc[id]>=3}).sort(function(a,b){return mc[b]-mc[a]});
  if(often.length){var om=document.createElement("p");om.className="oftenmiss";om.textContent="Often missed: "+often.map(function(id){return mn[id]+" ("+mc[id]+"×)"}).join(", ");box.appendChild(om)}
  var bars=document.createElement("div");bars.className="wbars";
  days.forEach(function(x){var b=document.createElement("button");b.type="button";b.setAttribute("aria-pressed",String(wkSel===x.d));
    var sp=document.createElement("span");
    if(!x.st.total||x.future){sp.className="none";sp.style.height="4%"}
    else{sp.style.height=Math.max(6,Math.round(x.st.done/x.st.total*100))+"%";if(x.d===t) sp.className="now";else if(x.st.done<x.st.total) sp.className="lo"}
    b.appendChild(sp);b.appendChild(document.createTextNode(DAYS[parse(x.d).getDay()]));
    b.setAttribute("aria-label",short(x.d)+": "+(x.st.total?x.st.done+" of "+x.st.total+" done":(offOnDay(curList,x.d,h[x.d])?"day off":"no record")));
    b.addEventListener("click",function(){wkSel=wkSel===x.d?null:x.d;render()});bars.appendChild(b)});
  box.appendChild(bars);
  if(wkSel){var r=recL(h[wkSel]),st=dayStats(h[wkSel]),wd=document.createElement("div");wd.className="wday";
    var tt=document.createElement("b");tt.textContent=short(wkSel)+(wkSel===t?" (today)":"")+": "+(st.total?st.done+" of "+st.total+" done":"no record");wd.appendChild(tt);
    if(st.total){wd.appendChild(groupedRec(r.due,r.done||[],r.late||[],r.prog||[],wkSel===t,r.skip||[]))}
    box.appendChild(wd)}
box.className="wkin";box.removeChild(h4);var wf=document.createElement("details");wf.className="upcoming";wf.open=wkOpen;wf.addEventListener("toggle",function(){wkOpen=wf.open});var wsu=document.createElement("summary");wsu.appendChild(document.createTextNode(h4.textContent));var we=document.createElement("em");we.textContent=tot?dn+" of "+tot+" tasks":"";wsu.appendChild(we);wf.appendChild(wsu);wf.appendChild(box);tv.appendChild(wf);
}
window.addEventListener("pagehide",flush);

/* ---------- standalone only: online status and update check ---------- */
if(window.__sa){
  function onl(){setOffline(!navigator.onLine);if(navigator.onLine&&dirty) flush()}
  window.addEventListener("online",onl);window.addEventListener("offline",onl);onl();
  var curVer=parseInt((($("updCheck").parentNode.textContent||"").match(/Version (\d+)/)||[])[1],10)||0,updLast=0;
  $("updCheck").hidden=false;
  var updBusy=false,updTag=null,updFull=0;
  function fullCheck(manual,done){
    if(manual) $("updMsg").textContent="Checking…";
    fetch("index.html?_="+Date.now(),{cache:"no-store"}).then(function(r){if(!r.ok) throw 0;return r.text()}).then(function(t){
      var m=/class="appver">Version (\d+)/.exec(t),v=m?+m[1]:0;updFull=Date.now();
      if(v>curVer){setUpd(true);if(manual) $("updMsg").textContent="A new version is ready. Tap Update now at the top of Settings."}
      else if(manual) $("updMsg").textContent="You’re on the latest version.";
      if(done) done(true)
    }).catch(function(){if(manual) $("updMsg").textContent="Couldn’t check. Are you online?";if(done) done(false)});
  }
  function checkUpdate(manual){fullCheck(!!manual)}
  function pollUpdate(force){
    if(document.hidden||!navigator.onLine||updBusy) return;
    if($("untickBtn").classList.contains("upd")) return;
    updBusy=true;
    fetch("index.html?_="+Date.now(),{method:"HEAD",cache:"no-store"}).then(function(r){
      if(!r.ok) throw 0;
      var tag=r.headers.get("etag")||r.headers.get("last-modified")||"",now=Date.now();
      if(!force&&tag&&tag===updTag) throw 2;
      if(!force&&!tag&&now-updFull<300000) throw 2;
      return new Promise(function(res){fullCheck(false,function(ok){if(ok) updTag=tag;res()})})
    }).catch(function(){}).then(function(){updBusy=false});
  }
  $("updCheck").addEventListener("click",function(){checkUpdate(true)});
  $("updNow").addEventListener("click",function(){var b=$("updNow");b.disabled=true;$("updMsg").textContent="Updating…";
    var fail=function(e){b.disabled=false;$("updMsg").textContent=e===1?"The new version is not ready yet. Try again in a minute.":"Couldn’t update. Are you online?"};
    var tm=setTimeout(function(){if(b.disabled) fail(0)},15000);
    fetch("index.html?apply="+Date.now(),{cache:"no-store"}).then(function(r){if(!r.ok) throw 0;return r.text()}).then(function(t){
      var m=/class="appver">Version (\d+)/.exec(t),v=m?+m[1]:0;if(v<=curVer) throw 1;
      if(!window.caches) return;
      return caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return /^tickly-/.test(k)}).map(function(k){return caches.open(k).then(function(c){var h={headers:{"Content-Type":"text/html; charset=utf-8"}};return Promise.all([c.put("./index.html",new Response(t,h)),c.put("./",new Response(t,h))])})}))})
    }).then(function(){clearTimeout(tm);location.reload()}).catch(function(e){clearTimeout(tm);fail(e)})});
  document.addEventListener("visibilitychange",function(){if(!document.hidden){pollUpdate(false);if(dirty&&navigator.onLine) flush()}});
  window.addEventListener("online",function(){pollUpdate(false)});
  setTimeout(function(){pollUpdate(true)},2500);
  setInterval(function(){pollUpdate(false)},15000);
}

if(window.__sa){
  ttBind($("signOutBtn"),"signout");
  if(window.history&&history.pushState){
    var leaving=false;
    function hn(){var st=history.state;return (st&&st.n)||0}
    function topUp(){try{var n=hn();while(n<4){n++;history.pushState({tk:"guard",n:n},"")}}catch(e){}}
    try{history.replaceState({tk:"root",n:0},"");history.pushState({tk:"guard",n:1},"")}catch(e){}
    /* Android drops history entries made without a tap, so extra guard entries are added on taps (never inside Back) */
    document.addEventListener("pointerup",topUp,true);document.addEventListener("click",topUp,true);
    window.addEventListener("popstate",function(){
      if(leaving) return;
      if(hn()===0){try{history.pushState({tk:"guard",n:1},"")}catch(e){}}
      if(closeTopLayer()) return;
      askConfirm("Exit Tickly?","Your list is saved.","Exit",function(){var n=hn();leaving=true;try{window.close()}catch(e){}history.go(-(n+1));setTimeout(function(){history.back()},60)},"Stay");
    });
  }
}
resetForm();
resetRemForm();
start();
/* ---- team additions, inside each person's Tickly ---- */
var foreign=null,showDone=false;
function el(tag,text,cls){var e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e}
function nameOf(id){return ctx.name(id)}
function sel(id,label){var s=el("select",null,"in");s.id=id;s.setAttribute("aria-label",label);return s}
(function(){
  var w=el("div",null,"two");[["fFrom","From"],["fFor","For"]].forEach(function(p){var f=el("div",null,"f"),l=el("label",p[1]);l.htmlFor=p[0];f.appendChild(l);f.appendChild(sel(p[0],p[1]));w.appendChild(f)});
  $("fName").closest(".f").after(w);
  var box=el("div");box.id="teamBox";$("todayView").after(box);
  $("fFor").addEventListener("change",forChanged);$("fFrom").addEventListener("change",updOpts);
  var s=$("fFor"),f=s.parentNode;s.style.display="none";f.querySelector("label").htmlFor="fForBtn";
  var b=el("button",null,"in pickbtn");b.type="button";b.id="fForBtn";b.setAttribute("aria-expanded","false");
  var list=el("div",null,"picklist");list.id="fForList";list.hidden=true;
  b.addEventListener("click",function(){showPicks(list.hidden)});
  f.appendChild(b);f.appendChild(list);
  var css=el("style");css.textContent=".pickbtn{display:block;text-align:left;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-right:30px;position:relative}.pickbtn::after{content:\"\";position:absolute;right:12px;top:15px;width:7px;height:7px;border-right:2px solid var(--muted);border-bottom:2px solid var(--muted);transform:rotate(45deg)}.picklist{margin-top:4px;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:4px;max-height:372px;overflow-y:auto}.picklist .pickrow{display:flex;align-items:center;gap:10px;min-height:38px;padding:0 9px;margin:0;font-weight:500;font-size:15px;cursor:pointer;border-radius:8px}.picklist .pickrow:hover{background:var(--field)}.picklist .pickrow:first-child{border-bottom:1px solid var(--line);border-radius:8px 8px 0 0}.picklist input{width:18px;height:18px;margin:0;accent-color:var(--accent);flex:none}.grp{background:var(--surface);border:1px solid var(--line);border-radius:12px;margin:8px 0;padding:0 14px}.grp>summary{cursor:pointer;padding:11px 0;list-style:none}.grp>summary::-webkit-details-marker{display:none}.grp .name{font-weight:600;overflow-wrap:anywhere}.grp .meta{font-size:14px;color:var(--muted)}.grp .meta b{color:var(--danger);font-weight:600}.grp .gp{display:flex;align-items:center;gap:10px;border-top:1px solid var(--line);padding:9px 0}.grp .gp .body{flex:1;min-width:0}.grp .gf{display:flex;flex-wrap:wrap;gap:8px;border-top:1px solid var(--line);padding:10px 0}.alsow{display:block;font-size:13px;color:var(--muted);margin-top:3px}";
  $("fName").getRootNode().appendChild(css);
})();
function fillSel(s,val){s.textContent="";ctx.people().forEach(function(p){var o=el("option",p.name);o.value=p.id;s.appendChild(o)});s.value=val}
/* For: a checklist, so one task can go to several people. The hidden select keeps the first other person, which the rest of the form reads. */
var picks=[PID],autoSelf=true;
function nameList(ids){
  var all=ctx.people();
  if(all.length>2&&all.every(function(p){return ids.indexOf(p.id)>=0})) return "Everyone";
  var n=all.filter(function(p){return ids.indexOf(p.id)>=0}).map(function(p){return p.name});
  return n.length>3?n.slice(0,2).join(", ")+" and "+(n.length-2)+" others":n.join(", ");
}
function firstOther(){return picks.filter(function(i){return i!==PID})[0]||PID}
function setPicks(ids){
  var all=ctx.people().map(function(p){return p.id});
  picks=all.filter(function(i){return ids.indexOf(i)>=0});
  if(!picks.length){picks=[PID];autoSelf=true}
  $("fFor").value=firstOther();drawPicks();
}
function drawPicks(){
  var b=$("fForBtn"),p=$("fForList");if(!b) return;
  b.textContent=nameList(picks)||nameOf(PID);
  p.textContent="";
  var all=ctx.people();
  function line(text,on,fn){var l=el("label",null,"pickrow"),c=el("input");c.type="checkbox";c.checked=on;c.addEventListener("change",function(){fn(c.checked)});l.appendChild(c);l.appendChild(el("span",text));p.appendChild(l);return c}
  line("Everyone",all.every(function(q){return picks.indexOf(q.id)>=0}),function(on){autoSelf=!on;changePicks(on?all.map(function(q){return q.id}):[])});
  all.forEach(function(q){line(q.name+(q.id===PID?" (you)":""),picks.indexOf(q.id)>=0,function(on){
    var next=picks.slice();
    if(on){if(autoSelf&&q.id!==PID&&next.length===1&&next[0]===PID) next=[];next.push(q.id);autoSelf=false}
    else next=next.filter(function(i){return i!==q.id});
    changePicks(next)})});
}
function changePicks(next){
  var was=firstOther(),at=$("fForList").scrollTop;setPicks(next);$("fForList").scrollTop=at;formDirty=true;
  if(firstOther()!==was) forChanged();else labels();
}
function showPicks(on){var p=$("fForList");if(!p) return;p.hidden=!on;$("fForBtn").setAttribute("aria-expanded",String(on))}
function alsoFill(){
  [].forEach.call($("todayView").getRootNode().querySelectorAll(".alsow"),function(n){
    var g=n.getAttribute("data-grp"),ids=ctx.people().filter(function(p){if(p.id===PID) return false;var d=ctx.board(p.id);return !!d&&(d.tasks||[]).some(function(t){return t.grp===g})}).map(function(p){return p.id});
    var txt=ids.length?"Also given to "+nameList(ids):"";if(n.textContent!==txt) n.textContent=txt;n.hidden=!ids.length;
  });
}
var untilText=null;
function sections(pid,keep){var mine=SECTIONS;if(pid!==PID){var secs=ctx.secs(pid);SECTIONS=secs.map(function(s,i){return {id:s.id,name:s.name,c:SECC[i%SECC.length]}})}buildSecRadios(keep);SECTIONS=mine}
function teamSec(){
  var f=$("fFor");if(!f) return;var box=$("taskForm").querySelector('.opt[data-o="sec"]');if(!box) return;
  var n=$("fFrom"),other=(!!f.value&&f.value!==PID)||(!!n&&!n.disabled&&!!n.value&&n.value!==PID),b=box.querySelector(".oh");b.disabled=other;box.classList.toggle("locked",other);
  if(other){$("oSec").textContent="Delegated tasks";if(box.classList.contains("open")) setOpt(null)}
}
function labels(){
  var other=$("fFor").value!==PID,o=$("fFreq").querySelector('option[value="until"]');
  if(untilText===null) untilText=o.textContent;
  o.textContent=untilText;
  var h=document.querySelector('.hint[data-for="until"]');if(h) h.style.display="";
  if(!editId) $("submitBtn").textContent=picks.length>1?"Give to "+picks.length+" people":other?"Give task":"Add task";
  var rs=$("fSection").querySelectorAll("input");if(rs.length&&!$("fSection").querySelector("input:checked")) rs[0].checked=true;
  updOpts();
}
function forChanged(){
  sections($("fFor").value);
  if(!editId) $("fFreq").value=$("fFor").value!==PID?"until":"daily";
  labels();showFields();updOpts();
}
function formDefaults(typing){if(!$("fFor")) return;var keep=typing&&!foreign&&!editId?picks.slice():null;foreign=null;fillSel($("fFrom"),PID);fillSel($("fFor"),PID);$("fFor").disabled=false;$("fForBtn").disabled=false;if(!keep) autoSelf=true;setPicks(keep||[PID]);if(!keep) showPicks(false);$("formTitle").textContent="Add a task";labels()}
function formEditing(x){if(!$("fFor")) return;var to=foreign?foreign.pid:PID;fillSel($("fFrom"),x.from||PID);fillSel($("fFor"),to);$("fFor").disabled=true;showPicks(false);setPicks(foreign&&foreign.group?foreign.group.map(function(m){return m.pid}):[to]);$("fForBtn").disabled=true;if(foreign) sections(to,x.section);labels()}
function newId(){return "t"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function toast(m){hideUndo();$("undoMsg").textContent=m;$("undoBtn").hidden=true;$("undoBar").hidden=false;setTimeout(function(){$("undoBar").hidden=true;$("undoBtn").hidden=false},4000)}
function give(to,t){var later="Saved. It goes to "+nameOf(to)+" when you\u2019re back online.";if(!navigator.onLine){ctx.send(to,t).catch(function(){});toast(later);return}ctx.send(to,t).then(function(){toast("Given to "+nameOf(to)+".")}).catch(function(){toast(later)})}
function giveMany(ids,base){
  var grp="g"+newId().slice(1),others=ids.filter(function(i){return i!==PID});
  if(ids.indexOf(PID)>=0){
    var sec=SECTIONS.some(function(s){return s.id===base.section})&&others.length===0?base.section:((SECTIONS.filter(function(s){return s.id==="during"})[0]||SECTIONS[0]||{}).id);
    state.tasks.push(Object.assign(clone(base),{id:newId(),grp:grp,section:sec,list:curList,placed:base.from===PID,mine:base.from!==PID}));
  }
  var sends=others.map(function(to){return ctx.send(to,Object.assign(clone(base),{id:newId(),grp:grp}))}),who=nameList(others);
  var later="Saved. It goes to "+who+" when you\u2019re back online.";
  if(!navigator.onLine){sends.forEach(function(p){p.catch(function(){})});toast(later);return}
  Promise.all(sends).then(function(){toast("Given to "+who+".")}).catch(function(){toast(later)});
}
function changeGroup(group,fields){
  setTimeout(function(){if(editing){window.__discardOk=1;$("editBtn").click();window.__discardOk=0}},400);
  delete fields.section;
  function apply(d,id){var x=d.tasks.find(function(z){return z.id===id});if(!x) return;var st=JSON.stringify(x.steps||[]);Object.assign(x,clone(fields));if(fields.rule.type!=="until") delete x.doneOn;if(JSON.stringify(fields.steps)!==st&&d.stepTicks&&d.stepTicks.map) delete d.stepTicks.map[x.id]}
  Promise.all(group.map(function(m){
    if(m.pid===PID){apply(state,m.id);save();render();return Promise.resolve()}
    return ctx.update(m.pid,function(d){apply(d,m.id)});
  })).then(function(){toast("Saved for everyone.")}).catch(function(){toast("That change didn\u2019t reach everyone. Try again.")});
}
function changeForeign(f,fields){if(f.group) return changeGroup(f.group,fields);setTimeout(function(){if(editing){window.__discardOk=1;$("editBtn").click();window.__discardOk=0}},400);ctx.update(f.pid,function(d){var x=d.tasks.find(function(z){return z.id===f.task.id});if(!x) return;var st=JSON.stringify(x.steps||[]);Object.assign(x,fields);if(fields.rule.type!=="until") delete x.doneOn;if(JSON.stringify(fields.steps)!==st&&d.stepTicks&&d.stepTicks.map) delete d.stepTicks.map[x.id]}).then(function(){toast("Saved on "+nameOf(f.pid)+"\u2019s list.")}).catch(function(){toast("That change didn\u2019t save.")})}
function editForeign(pid,task,group){
  if(!editing) $("editBtn").click();
  showTab("tasks");closeForm(true);closeRow();
  foreign={pid:pid,task:JSON.parse(JSON.stringify(task)),group:group||null};
  startChange(task.id);
  $("addSlotIn").appendChild($("taskForm"));$("addSlot").classList.add("open");formOpen=true;
  $("formTitle").textContent="Change "+nameOf(pid)+"\u2019s task";
  setTimeout(function(){$("addSlot").scrollIntoView({behavior:"smooth",block:"nearest"})},250);
}
function blockMine(id){var x=taskById(id);if(!x) return;ctx.askBlock(x,PID,function(b){var y=taskById(id);if(!y) return;if(b) y.blocked=b;else delete y.blocked;save();render()})}
/* where a task on someone's list stands today */
/* someone's current day: not started, open or ended */
api.dayInfo=function(d,list){
  var L=list||(d.lists&&d.lists[0]&&d.lists[0].id)||"work",h=d.hold&&d.hold[L],rt=realToday();
  var S=h||d,day=h?h.date:rt;
  var has=function(k){return !!(S[k]&&S[k].date===day&&S[k].ids&&S[k].ids.length)};
  var ended=!!(h&&h.ended)||!!(S.dayEnded&&S.dayEnded.date===day&&(S.dayEnded.ids||[]).indexOf(L)>=0);
  return {day:day,S:S,h:h,state:ended?"ended":h||has("ticks")||has("skipDay")||has("doToday")||(d.started||[]).length?"open":"none"};
};
api.lastDone=function(d,t){
  if(t.rule.type==="until") return t.doneOn||null;
  var i=api.dayInfo(d,t.list),k=i.S.ticks;if(k&&k.date===i.day&&(k.ids||[]).indexOf(t.id)>=0) return i.day;
  var h=d.history||{};return Object.keys(h).filter(function(x){var r=h[x]||{};return (r.done||[]).indexOf(t.id)>=0||(r.late||[]).indexOf(t.id)>=0}).sort().pop()||null;
};
/* mine: you added it yourself and only noted who asked for it */
function locked(x){return !!(x&&x.from&&x.from!==PID&&!x.mine)}
function dropLocked(){var bad=selIds.filter(function(i){return locked(taskById(i))});if(!bad.length) return false;selIds=selIds.filter(function(i){return bad.indexOf(i)<0});renderEdit();toast("Tasks from others can\u2019t be changed or deleted, so they were unselected.");return true}
function keepGiven(list){
  var cur=state.tasks,out=clone(list).map(function(t){var c=cur.find(function(z){return z.id===t.id});if(locked(c)){t.from=c.from;t.name=c.name;t.due=c.due;t.rule=clone(c.rule)}return t});
  return out.concat(cur.filter(function(c){return locked(c)&&!list.some(function(z){return z.id===c.id})}));
}
function lockForm(x){
  var f=$("taskForm");if(!f) return;
  ["fName","fDue","fFrom"].forEach(function(i){var n=$(i);if(n) n.disabled=!!x});if($("fFrom")) updOpts();
  ["due","rep"].forEach(function(o){var box=f.querySelector('.opt[data-o="'+o+'"]');if(!box) return;box.querySelector(".oh").disabled=!!x;box.classList.toggle("locked",!!x);if(x&&box.classList.contains("open")) setOpt(null)});
  var m=f.querySelector(".lockmsg");if(!x){if(m) m.remove();return}
  if(!m){m=document.createElement("p");m.className="hint lockmsg";f.insertBefore(m,f.firstChild)}
  m.textContent="From "+nameOf(x.from)+". The name, due date and repeat can\u2019t be changed.";
}
function givenNote(card){
  var rt=realToday(),by={};
  state.tasks.forEach(function(x){if(locked(x)&&(x.list||"work")===curList&&!x.doneOn&&isDue(x,rt)) (by[x.from]=by[x.from]||[]).push(x.name)});
  Object.keys(by).forEach(function(k){var p=document.createElement("p"),n=by[k].length;p.textContent=n+(n===1?" task":" tasks")+" from "+nameOf(k)+": "+by[k].join(", ");card.appendChild(p)});
}
/* added after that person ended their day */
api.isNew=function(d,t){var i=api.dayInfo(d,t.list),at=i.h&&i.h.endedAt,made=parseInt(String(t.id).slice(1,-4),36);return !!(i.state==="ended"&&at&&made>at&&made<at+4e10)};
/* what that person picks up next: important first, then the rest */
api.nextShift=function(d,owner){
  var day=api.dayInfo(d).day,rt=realToday(),nd=rt>day?rt:addDays(day,1),top=[],rest=[];
  var one=function(t){var k=t.rule.type;return k==="until"||k==="once"||k==="dates"},reps=(d.tasks||[]).filter(function(t){return !one(t)});
  for(var n=0;n<7&&reps.length&&!reps.some(function(t){return isDue(t,nd)});n++) nd=addDays(nd,1);
  (d.tasks||[]).forEach(function(t){
    if(t.rule.type==="until"&&t.doneOn) return;
    var st=api.statusOf(d,t);if(st==="Done"&&one(t)) return;
    var first=t.rule.start||t.rule.date||"",fresh=api.isNew(d,t)||(one(t)&&first>day),put=function(rank,label){top.push({t:t,s:label,rank:rank,fresh:!one(t)})};
    if(st==="Blocked") put(0,"Blocked");
    else if((d.started||[]).indexOf(t.id)>=0&&st!=="Done") put(1,"In progress");
    else if(fresh&&(isDue(t,nd)||t.rule.type==="until")) put(3,"New");
    else if(one(t)&&st==="Not done yet") put(2,"Not finished");
    else if(one(t)&&st==="Missed") put(2,"Missed");
    else if(isDue(t,nd)) rest.push({t:t,s:"Due",fresh:!one(t)});
  });
  top.sort(function(a,b){return a.rank-b.rank});
  return {top:top,rest:rest};
};
api.statusOf=function(d,t){
  var i=api.dayInfo(d,t.list),day=i.day,has=function(k){var v=i.S[k];return !!(v&&v.date===day&&v.ids&&v.ids.indexOf(t.id)>=0)};
  if(t.rule.type==="until"&&t.doneOn) return "Done";
  if(has("ticks")) return "Done";
  if(t.blocked) return "Blocked";
  if(has("skipDay")) return "Skipped";
  if((d.started||[]).indexOf(t.id)>=0) return "In progress";
  if(!isDue(t,day)&&!has("doToday")&&!nextDue(t,day)){var ld=api.lastDone(d,t),R=t.rule;if(ld&&(R.type==="once"||(R.type==="dates"&&ld>=R.dates.slice().sort().pop()))) return "Done"}
  if(isDue(t,day)||has("doToday")){
    if(i.state!=="ended") return "Not started";
    if(t.rule.type==="until") return "Not done yet";
    return i.h&&i.h.fate!=="skipped"?"Missed":"Skipped";
  }
  if(i.state==="ended"&&realToday()>day&&isDue(t,realToday())) return "Not started";
  var n=nextDue(t,day);return n?"Next "+short(n):"Not done";
};
api.backups=function(){closeTodayMenu();openBackups()};
api.today=function(){return realToday()};
api.normalize=function(x){return normalize(x)};
function dueLine(t){var r=t.rule||{};var a=[];if(r.dueDate)a.push(short(r.dueDate));if(t.due)a.push(t.due);return a.join(" ")}
function row(title,sub,btns){var r=el("div",null,"trow2"),b=el("div",null,"body");b.appendChild(el("div",title,"name"));b.appendChild(el("div",sub,"meta"));r.appendChild(b);btns.forEach(function(x){r.appendChild(x)});return r}
function btn(label,fn){var b=el("button",label,"btn small");b.type="button";b.addEventListener("click",function(){fn(b)});return b}
function danger(b){b.classList.add("danger");return b}
var openGrp={};
function twoTap(label,fn){return danger(btn(label,function(b){if(b.textContent===label){b.textContent="Tap again";b.classList.add("redfill");setTimeout(function(){if(b.isConnected){b.textContent=label;b.classList.remove("redfill")}},3000);return}fn()}))}
function removeCopies(list){
  list.forEach(function(g){
    if(g.p.id===PID){state.tasks=state.tasks.filter(function(z){return z.id!==g.t.id});save();render();return}
    ctx.update(g.p.id,function(d){d.tasks=d.tasks.filter(function(z){return z.id!==g.t.id})}).catch(function(){toast("That didn\u2019t save. Try again.")});
  });
}
function statusText(g){return (g.s==="Done"?(g.age<=0?"Completed today":"Completed "+short(g.on)):g.s==="Skipped"?"Not done yet":g.s)+(g.s==="Blocked"&&g.t.blocked.by===PID?", waiting on you":g.s==="Blocked"?", waiting on "+nameOf(g.t.blocked.by):"")}
function groupItem(k,m){
  var d=el("details",null,"grp"),s=el("summary"),t=(m.filter(function(g){return g.p.id!==PID})[0]||m[0]).t;d.open=!!openGrp[k];
  d.addEventListener("toggle",function(){openGrp[k]=d.open});
  var n=m.filter(function(g){return g.s==="Done"}).length,bl=m.filter(function(g){return g.s==="Blocked"}).length;
  s.appendChild(el("div",t.name,"name"));
  var meta=el("div","Given to "+nameList(m.map(function(g){return g.p.id}))+" \u00b7 "+n+" of "+m.length+" done","meta");
  if(bl) {meta.appendChild(document.createTextNode(" \u00b7 "));meta.appendChild(el("b",bl+" blocked"))}
  s.appendChild(meta);d.appendChild(s);
  m.forEach(function(g){var r=el("div",null,"gp"),b=el("div",null,"body");b.appendChild(el("div",g.p.name+(g.p.id===PID?" (you)":""),"name"));b.appendChild(el("div",statusText(g),"meta"));r.appendChild(b);r.appendChild(twoTap("Remove",function(){removeCopies([g])}));d.appendChild(r)});
  var foot=el("div",null,"gf"),first=m.filter(function(g){return g.p.id!==PID})[0];
  if(first) foot.appendChild(btn("Edit for everyone",function(){editForeign(first.p.id,first.t,m.map(function(g){return {pid:g.p.id,id:g.t.id}}))}));
  foot.appendChild(twoTap("Delete for everyone",function(){removeCopies(m)}));
  d.appendChild(foot);return d;
}
function teamBox(){
  var box=$("teamBox");if(!box) return;box.textContent="";box.style.display=editing?"none":"";var fbx=$("fbBox");if(fbx) fbx.style.display=editing?"none":"";
  if(mode==="loading"||!ctx.ready()) return;
  var given=[],waiting=[];
  ctx.people().forEach(function(p){if(p.id===PID) return;var d=ctx.board(p.id);if(!d) return;(d.tasks||[]).forEach(function(t){
    var s=api.statusOf(d,t);
    var w0=!!(t.blocked&&t.blocked.by===PID&&s==="Blocked");
    if((t.from||p.id)===PID&&!w0){var ld=s==="Done"?api.lastDone(d,t):null;given.push({p:p,t:t,s:s,on:ld,age:ld?dayNum(realToday())-dayNum(ld):0})}
    if(w0) waiting.push({p:p,t:t})})});
  if(waiting.length){box.appendChild(el("h2","Waiting on "+nameOf(PID),"th2 late"));waiting.forEach(function(w){
    box.appendChild(row(w.t.name,w.p.name+" is stuck"+(w.t.blocked.need?": "+w.t.blocked.need:""),[btn("Unblock",function(){ctx.update(w.p.id,function(d){var x=d.tasks.find(function(z){return z.id===w.t.id});if(x) delete x.blocked})})].concat((w.t.from||w.p.id)===PID?[btn("Edit",function(){editForeign(w.p.id,w.t)})]:[])))})}
  var order={"Blocked":0,"Missed":1,"In progress":1,"Not started":2,"Not done":3,"Done":5};
  var groups={},gids=[];
  function member(p,d,t){if(!t.grp||(t.from||p.id)!==PID) return;var s=api.statusOf(d,t),ld=s==="Done"?api.lastDone(d,t):null;if(!groups[t.grp]){groups[t.grp]=[];gids.push(t.grp)}groups[t.grp].push({p:p,t:t,s:s,on:ld,age:ld?dayNum(realToday())-dayNum(ld):0})}
  ctx.people().forEach(function(p){var d=p.id===PID?state:ctx.board(p.id);if(d) (d.tasks||[]).forEach(function(t){member(p,d,t)})});
  gids=gids.filter(function(k){var m=groups[k];return m.length>1});
  given=given.filter(function(g){return !g.t.grp||gids.indexOf(g.t.grp)<0});
  var allDone=function(m){return m.every(function(g){return g.s==="Done"})},newest=function(m){return Math.min.apply(null,m.map(function(g){return g.age}))};
  var older=gids.filter(function(k){var m=groups[k];return allDone(m)&&newest(m)>0&&newest(m)<7});
  var shown=gids.filter(function(k){var m=groups[k];return !allDone(m)||newest(m)<=0||(showDone&&newest(m)<7)});
  var done=older.length+given.filter(function(g){return g.s==="Done"&&g.age>0&&g.age<7}).length;
  var list=given.filter(function(g){return g.s!=="Done"||g.age<=0||(showDone&&g.age<7)}).sort(function(a,b){return String(a.p.name).localeCompare(String(b.p.name))||String(a.p.id).localeCompare(String(b.p.id))||(a.s in order?order[a.s]:4)-(b.s in order?order[b.s]:4)});
  if(list.length||shown.length||done){var h=el("h2","Given to others","th2");if(done){var sb=btn(showDone?"Hide older":"Show older ("+done+")",function(){showDone=!showDone;teamBox()});h.appendChild(sb)}box.appendChild(h);
    shown.forEach(function(k){box.appendChild(groupItem(k,groups[k]))});
    var prev=null;list.forEach(function(g){if(g.p.id!==prev){prev=g.p.id;var gh=el("div",g.p.name+" ("+list.filter(function(z){return z.p.id===prev}).length+")");gh.style.cssText="margin:12px 0 2px;font-weight:600;font-size:14px";box.appendChild(gh)}var sub=(g.s==="Done"?(g.age<=0?"Completed today":"Completed "+short(g.on)):g.s==="Skipped"?"Not done yet":g.s)+(g.s==="Blocked"&&g.t.blocked.by===PID?", waiting on you":g.s==="Blocked"?", waiting on "+nameOf(g.t.blocked.by):"")+(dueLine(g.t)?" \u00b7 due "+dueLine(g.t):"")+(g.t.rule.type!=="until"?" \u00b7 "+describe(g.t.rule):"");
      box.appendChild(row(g.t.name,sub,[btn("Edit",function(){editForeign(g.p.id,g.t)}),danger(btn("Delete",function(b){if(b.textContent==="Delete"){b.textContent="Tap again";b.classList.add("redfill");setTimeout(function(){if(b.isConnected){b.textContent="Delete";b.classList.remove("redfill")}},3000);return}ctx.update(g.p.id,function(d){d.tasks=d.tasks.filter(function(z){return z.id!==g.t.id})})}))]))})}
}
api.refresh=function(){teamBox();alsoFill();if(!formOpen&&mode!=="loading") formDefaults(formDirty);if(mode!=="loading"&&!editing) bg()};
var _render=render;render=function(){_render.apply(this,arguments);teamBox();alsoFill()};
/* KC only: quick form that adds coach feedback to the feedback section */
if(PID==="kc") (function(){
  var d=el("details",null,"upcoming"),b=el("div");d.id="fbBox";d.style.margin="8px 0 12px";d.appendChild(el("summary","Add coach feedback"));d.appendChild(b);b.style.paddingBottom="14px";
  function field(label,id,tag,type){var f=el("div",null,"f"),l=el("label",label),i=el(tag||"input",null,"in");i.id=id;l.htmlFor=id;if(type) i.type=type;if(!tag) i.autocomplete="off";f.appendChild(l);f.appendChild(i);b.appendChild(f);return i}
  var coach=field("Coach","fbCoach"),note=field("What they said","fbNote","textarea"),link=field("Discord link (optional)","fbLink",null,"url"),date=field("Date received","fbDate",null,"date"),st=field("Status","fbStatus","select");
  coach.maxLength=60;note.maxLength=1500;link.maxLength=400;link.placeholder="https://discord.com/channels/...";
  [["none","Not started"],["prog","In progress"],["done","Completed"]].forEach(function(o){var p=el("option",o[1]);p.value=o[0];st.appendChild(p)});
  date.value=realToday();
  var err=el("div",null,"err");err.setAttribute("role","alert");b.appendChild(err);
  var go=el("button","Add feedback","btn primary");go.type="button";b.appendChild(go);
  go.addEventListener("click",function(){
    var c=coach.value.trim(),n=note.value.trim(),u=link.value.trim(),day=date.value||realToday();err.textContent="";
    if(mode==="loading"||(mode==="account"&&!synced)){err.textContent="Still loading. Try again in a moment.";return}
    if(!c){err.textContent="Type the coach\u2019s name.";coach.focus();return}
    if(!n){err.textContent="Type what they said.";note.focus();return}
    if(u&&!/^https?:\/\/\S+$/i.test(u)){err.textContent="Paste the full link, starting with https://";link.focus();return}
    if(day>realToday()){err.textContent="Pick today or an earlier date.";date.focus();return}
    var one=n.replace(/\s+/g," "),full=c+": "+one,name=full.length<=110?full:full.slice(0,107).replace(/\s+\S*$/,"")+"...";
    var sec=SECTIONS.some(function(s){return s.id==="feedback"})?"feedback":SECTIONS[0].id,id=newId();
    state.tasks.push({id:id,name:name,notes:(name!==full||one!==n?n+"\n":"")+"Received "+day+(u?"\n"+u:""),steps:[],due:"",section:sec,list:curList,rule:{type:"until",start:day},from:PID,placed:true});
    if(st.value==="prog") state.started=startedToday().concat([id]);
    if(st.value==="done") toggle(id,true);else{save();render()}
    coach.value=note.value=link.value="";st.value="none";date.value=realToday();toast("Feedback added.");coach.focus();
  });
  $("todayView").before(d);
})();
/* KC only: open coach feedback grouped by date received, in columns */
if(PID==="kc") (function(){
  var opened={},css=el("style");
  css.textContent=".fbsec{grid-column:1/-1}.fbgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));gap:14px;align-items:start}.fbgrid .hday{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:0 12px;min-width:0}.fbgrid .item{background:var(--surface);flex-wrap:wrap;row-gap:8px}.fbgrid .item .t{flex:1 1 100%;margin-right:0}";
  document.body.appendChild(css);
  function group(){
    var by={},days=[],list=null;
    [].forEach.call(document.querySelectorAll("#todayView .rw[data-id]"),function(r){
      var t=taskById(r.dataset.id);if(!t||secIdOf(t)!=="feedback") return;
      var k=(t.rule&&t.rule.start)||"";if(!by[k]){by[k]=[];days.push(k)}by[k].push({r:r,t:t});list=list||r.parentNode});
    if(!list||!days.length) return;
    days.sort().reverse();var cut=addDays(realToday(),-7),all=[];
    function bar(label,on){var b=btn(label,function(){all.forEach(function(x){opened[x.k]=on;x.d.open=on})});return b}
    var tools=el("div");tools.style.cssText="display:flex;gap:8px;padding:4px 0 10px";tools.appendChild(bar("Open all",true));tools.appendChild(bar("Close all",false));list.appendChild(tools);
    var grid=el("div",null,"fbgrid");list.appendChild(grid);var sc=list.closest(".sec");if(sc) sc.classList.add("fbsec");
    days.forEach(function(k){
      var d=el("details",null,"hday"),s=el("summary"),c=el("span"),n=by[k].length,dn=by[k].filter(function(x){return ticksToday().indexOf(x.t.id)>=0}).length;
      d.open=tQuery?true:(k in opened?opened[k]:k>=cut);
      function mark(){c.textContent=d.open?"\u25be":"\u25b8"}mark();
      s.appendChild(c);s.appendChild(el("b",k?short(k):"No date"));s.appendChild(el("em",n+(n===1?" item":" items")+(dn?", "+dn+" done":"")));d.appendChild(s);
      d.addEventListener("toggle",function(){mark();if(!tQuery) opened[k]=d.open});
      by[k].forEach(function(x){if(x.r.getAnimations) x.r.getAnimations().forEach(function(a){a.cancel()});var h=x.r.querySelector(".handle");if(h) h.remove();d.appendChild(x.r)});
      all.push({k:k,d:d});grid.appendChild(d)});
  }
  var before=render;render=function(){before.apply(this,arguments);if(!dragging) group()};
})();
})();

})({
  getElementById:function(i){return root.getElementById(i)},
  querySelector:function(q){return root.querySelector(q)},
  querySelectorAll:function(q){return root.querySelectorAll(q)},
  createElement:function(t){return real.createElement(t)},
  createTextNode:function(t){return real.createTextNode(t)},
  createDocumentFragment:function(){return real.createDocumentFragment()},
  execCommand:function(c){return real.execCommand(c)},
  addEventListener:function(t,f,o){(t==="visibilitychange"?real:root).addEventListener(t,f,o)},
  get activeElement(){return root.activeElement},
  get hidden(){return real.hidden},
  body:inner,
  documentElement:host
});
return api;
}
/* ---- the board: tabs, Everyone, blocking ---- */
(function(){
"use strict";
window.TEAM=true;
function start(){
var main=document.querySelector("main");if(main) main.style.display="none";
[].forEach.call(document.querySelectorAll("style"),function(s){s.media="not all"});
var page=document.createElement("style");
page.textContent="html{scrollbar-width:none}html::-webkit-scrollbar{display:none}html[data-tb=light]{background:#EDF0F3;color-scheme:light}html[data-tb=dark]{background:#12171D;color-scheme:dark}body{margin:0}html[data-tb=light] body{background:#EDF0F3;color-scheme:light}html[data-tb=dark] body{background:#12171D;color-scheme:dark}html[data-pk][data-tb],html[data-pk][data-tb] body{background:#FFF2F7;color-scheme:light}";
document.head.appendChild(page);
var font=document.createElement("link");font.rel="stylesheet";font.href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&family=Figtree:wght@400;500;600&display=swap";document.head.appendChild(font);
var top=document.createElement("div"),views=document.createElement("div");top.style.cssText="position:relative;z-index:40";document.body.appendChild(top);document.body.appendChild(views);
var sr=top.attachShadow({mode:"open"});
sr.innerHTML="<style>"+CSS+SHELLCSS+"</style><div class='tk-body'><div class='shell'>"+
 "<div class='note' hidden></div>"+
 "<section class='who' hidden><h1>Who are you?</h1><p>Pick your name. You only do this once on this device.</p><div class='names'></div><button type='button' class='nolist'>I\u2019m not on the list</button><form class='addme' hidden><input class='in' maxlength='60' placeholder='Your name' aria-label='Your name'><button class='btn primary' type='submit'>Add me</button></form></section>"+
 "<section class='who lock' hidden><h1></h1><p>This list has a PIN.</p><form class='unlock'><input class='in' type='password' inputmode='numeric' maxlength='4' autocomplete='off' placeholder='4-digit PIN' aria-label='PIN'><button class='btn primary' type='submit'>Open</button><p class='renerr lockerr' hidden></p></form><form class='recover' hidden><p class='question'></p><input class='in rans' maxlength='80' autocomplete='off' placeholder='Your answer' aria-label='Your answer'><input class='in rnew' type='password' inputmode='numeric' maxlength='4' autocomplete='off' placeholder='New 4-digit PIN' aria-label='New PIN'><input class='in rrep' type='password' inputmode='numeric' maxlength='4' autocomplete='off' placeholder='Repeat PIN' aria-label='Repeat new PIN'><button class='btn primary' type='submit'>Save new PIN</button><p class='renerr recerr' hidden></p></form><p class='askfel' hidden>Ask Fel to reset your PIN.</p><button type='button' class='nolist forgot'>Forgot PIN?</button><button type='button' class='nolist back'>Not you? Pick another name</button></section>"+
 "<header class='hd' hidden><h1></h1><span class='net' hidden></span><button type='button' class='gear' aria-label='Settings' aria-expanded='false'>\u2699\uFE0E</button><div class='menu' hidden><span>Appearance</span><div class='themes'><button type='button' data-t='auto'>Auto</button><button type='button' data-t='light'>Light</button><button type='button' data-t='dark'>Dark</button><button type='button' data-t='pink'>Pink</button></div><button type='button' class='rename'>Edit name spelling</button><form class='renform' hidden><input class='in' maxlength='60' aria-label='Your name'><button class='btn primary' type='submit'>Save</button><p class='renerr' hidden></p></form><button type='button' class='pinbtn'>PIN lock: off</button><form class='pinform' hidden><input class='in pincur' type='password' inputmode='numeric' maxlength='4' autocomplete='off' placeholder='Current PIN' aria-label='Current PIN'><input class='in pinnew' type='password' inputmode='numeric' maxlength='4' autocomplete='off' placeholder='New 4-digit PIN' aria-label='New PIN'><input class='in pinrep' type='password' inputmode='numeric' maxlength='4' autocomplete='off' placeholder='Repeat PIN' aria-label='Repeat PIN'><input class='in pinq' maxlength='80' autocomplete='off' placeholder='Your own security question' aria-label='Security question'><input class='in pina' maxlength='80' autocomplete='off' placeholder='Answer' aria-label='Answer'><button class='btn primary' type='submit'></button><p class='renerr pinerr' hidden></p></form><button type='button' class='backups'>Backups and export</button><button type='button' class='change'>Change user</button><div class='verrow'><span class='ver'></span> <button type='button' class='updcheck'>Check for updates</button><p class='updmsg' hidden></p></div></div></header>"+
 "<nav class='modes' hidden><button type='button' data-v='mine'>My tasks</button><button type='button' data-v='team'>Team</button></nav><div class='all'></div></div>"+
 "<dialog class='blk'><form method='dialog'><h3>Who is blocking this?</h3><p></p><label>Waiting on<select class='in'></select></label><label>What do you need? (optional)<textarea class='in' maxlength='500'></textarea></label><div class='acts'><button class='btn' value='cancel' type='button' data-a='no'>Cancel</button><button class='btn' type='button' data-a='clear'>Unblock</button><button class='btn primary' type='button' data-a='ok'>Mark blocked</button></div></form></dialog></div>";
var $=function(q){return sr.querySelector(q)};
var XS=document.createElement("style");XS.textContent=".net{font-size:12px;line-height:1;padding:6px 10px;border-radius:12px;white-space:nowrap;background:#F6E2B8;color:#5A3B00}.net.ok{background:#D6EDC4;color:#1F4A0C}.net[hidden],.updmsg[hidden],.unsaved[hidden]{display:none}.unsaved,.testcopy{position:fixed;left:12px;right:12px;max-width:520px;margin:0 auto;z-index:1000;background:#B3261E;color:#fff;padding:10px 14px;border-radius:10px;font:600 14px system-ui,sans-serif;text-align:center}.unsaved{bottom:56px}.testcopy{top:8px;pointer-events:none}.menu{max-height:calc(100vh - 90px);overflow:auto}.menu .updmsg{margin:6px 0 0;font-size:13px}.verrow{border-top:1px solid var(--line);padding-top:8px;font-size:12px;text-align:center}.menu .verrow .updcheck{border:0;background:none;padding:4px;width:auto;text-decoration:underline;color:inherit;font-size:12px}.updated{position:fixed;left:12px;right:12px;bottom:56px;max-width:360px;margin:0 auto;z-index:999;background:#1F4A0C;color:#fff;padding:12px 14px;border-radius:10px;font:14px system-ui,sans-serif;text-align:center}";sr.appendChild(XS);
(function(){
  var net=$(".net"),was=false,okT=null,since=0;
  var warn=document.createElement("div");warn.className="unsaved";warn.setAttribute("role","alert");warn.hidden=true;sr.appendChild(warn);
  if(/--/.test(location.hostname)){var tc=document.createElement("div");tc.className="testcopy";tc.textContent="TEST COPY. Nothing here reaches the real board.";sr.appendChild(tc)}
  function watch(){
    var p=pending(),dead=!!(window.tbLost&&Object.keys(window.tbLost).length);
    if(!p&&!dead){since=0;warn.hidden=true;return}
    if(!since) since=Date.now();
    if(Date.now()-since<8000) return;
    warn.textContent=p?"Not saved to the board yet. Your changes are kept on this device and will send when it reconnects.":"Lost connection to the board. Trying again. What you see may be out of date.";warn.hidden=false}
  setInterval(watch,1000);
  function pending(){try{if(outbox().length) return true;return Object.keys(localStorage).some(function(k){return /^tb\.off\..*\.dirty$/.test(k)})}catch(e){return false}}
  function tick(){
    if(!navigator.onLine){was=true;clearTimeout(okT);okT=null;net.className="net";net.textContent="Offline, will sync";net.hidden=false;return}
    if(!was){if(window.tbSavedAt&&!pending()){net.className="net ok";net.textContent="Saved "+new Date(window.tbSavedAt).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});net.hidden=false}else net.hidden=true;return}
    if(pending()){net.className="net";net.textContent="Syncing\u2026";net.hidden=false;return}
    if(!okT){net.className="net ok";net.textContent="Synced";net.hidden=false;okT=setTimeout(function(){was=false;okT=null;net.hidden=true},3000)}
  }
  window.addEventListener("online",tick);window.addEventListener("offline",tick);setInterval(tick,1000);tick();
  /* the board updates itself: unsent work goes up first, and it never reloads while someone is busy */
  var cur=window.TB_VERSION||0,next=0,going=false,asked=false,touched=0;
  $(".ver").textContent="Version "+cur;
  function msg(m){var p=$(".updmsg");p.textContent=m||"";p.hidden=!m}
  ["pointerdown","keydown","touchstart","wheel","input"].forEach(function(n){window.addEventListener(n,function(){touched=Date.now()},{capture:true,passive:true})});
  function roots(){return [sr].concat([].map.call(views.querySelectorAll("*"),function(e){return e.shadowRoot}).filter(Boolean))}
  function busy(){
    var f=document.activeElement;while(f&&f.shadowRoot&&f.shadowRoot.activeElement) f=f.shadowRoot.activeElement;
    if(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)) return true;
    return roots().some(function(r){if(r.querySelector("dialog[open]")) return true;
      return [].some.call(r.querySelectorAll("textarea,input"),function(i){if(!i.getClientRects().length) return false;
        if(/^(checkbox|radio|file|date|time|number|submit|button)$/.test(i.type)) return false;
        return (i.type!=="password"&&i.type!=="search")||!!i.value})})}
  function unsent(){try{if(outbox().length) return true;return people.some(function(q){return localStorage.getItem("tb.off."+q.id+".dirty")==="1"})}catch(e){return false}}
  function apply(){
    if(!next||going||!navigator.onLine) return;
    if(!(gotP&&gotB&&gotL)) return;
    if(unsent()){if(asked) msg("Saving your changes first\u2026");return}
    if(busy()||(!asked&&Date.now()-touched<8000)){if(asked) msg("It will update when you\u2019re done.");return}
    var tried=0;try{if(sessionStorage.getItem("tb.tried")===String(next)) tried=+sessionStorage.getItem("tb.triedAt")}catch(e){}
    if(!asked&&Date.now()-tried<600000) return;
    going=true;msg("Updating\u2026");
    var go=window.tbUpdate?window.tbUpdate(cur):Promise.resolve();
    go.then(function(){
      /* something may have changed while downloading */
      if(unsent()||busy()){going=false;return}
      try{sessionStorage.setItem("tb.tried",String(next));sessionStorage.setItem("tb.triedAt",String(Date.now()));localStorage.setItem("tb.updated",String(next))}catch(e){}
      location.reload();
    }).catch(function(){going=false;if(asked) msg("Couldn\u2019t update. It will try again.")})}
  function latest(){return fetch("index.html?_="+Date.now(),{cache:"no-store"}).then(function(r){if(!r.ok) throw 0;return r.text()}).then(function(t){var m=/TB_VERSION=(\d+)/.exec(t);if(!m) throw 0;return +m[1]})}
  function check(manual){if(manual){asked=true;msg("Checking\u2026")}
    latest().then(function(v){next=v>cur?v:0;if(!next){if(manual) msg("You\u2019re on the latest version.");asked=false;return}apply()}).catch(function(){if(manual) msg("Couldn\u2019t check. Are you online?")})}
  $(".updcheck").addEventListener("click",function(){check(true)});
  function poll(){if(navigator.onLine) check(false)}
  document.addEventListener("visibilitychange",function(){if(!document.hidden){touched=0;poll()}});window.addEventListener("online",poll);setTimeout(poll,2500);setInterval(poll,60000);setInterval(apply,2000);
  /* one short note after an update */
  try{if(localStorage.getItem("tb.updated")===String(cur)){localStorage.removeItem("tb.updated");var d=document.createElement("div");d.className="updated";d.textContent="Updated to Version "+cur;d.setAttribute("role","status");sr.appendChild(d);setTimeout(function(){d.remove()},5000)}}catch(e){}
})();
var db=null,people=[],boards={},gotP=false,gotB=false,gotL=false,pins={},view="mine",apps={},blockCb=null,me="",open={};
try{me=localStorage.getItem("tb.me")||""}catch(e){}
var helper=null;
var pref="auto";try{pref=localStorage.getItem("tb.daily-checklist-theme")||"auto"}catch(e){}
var dark=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null;
function isPink(){try{return !!me&&localStorage.getItem("tb.pink."+me)==="1"}catch(e){return false}}
function paint(){var root=document.documentElement,v=pref==="light"||pref==="dark"?pref:root.getAttribute("data-theme")||(dark&&dark.matches?"dark":"light");
  var pk=isPink();if(pk) v="light";root.setAttribute("data-tb",v);if(pk) root.setAttribute("data-pk","");else root.removeAttribute("data-pk");[top].concat([].slice.call(views.children)).forEach(function(h){h.setAttribute("data-theme",v);if(pk) h.setAttribute("data-pink","");else h.removeAttribute("data-pink")})}
if(dark&&dark.addEventListener) dark.addEventListener("change",paint);
new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
paint();
var ctx={
  theme:function(v){pref=v;paint()},
  people:function(){return people},
  name:function(id){var p=people.find(function(q){return q.id===id});return p?p.name:"Someone"},
  board:function(id){return boards[id]||null},
  ready:function(){return gotP&&gotB},
  secs:function(id){var d=boards[id];return d&&d.lists&&d.lists[0]?d.lists[0].secs:DEFAULT_SECS},
  update:function(id,fn){var ref=db.doc("boards/"+id);return ref.get().then(function(s){var d=helper.normalize(s.exists?JSON.parse(JSON.stringify(s.data())):null);fn(d);return ref.set(d)})},
  /* a task given to someone is noted on this device first, so it is never lost without internet */
  send:function(to,t){var q=outbox();q.push({to:to,t:t});keepOut(q);return sendOne({to:to,t:t})},
  askBlock:function(task,owner,cb){var dlg=$("dialog"),s=dlg.querySelector("select");s.textContent="";people.forEach(function(p){if(p.id===owner) return;var o=document.createElement("option");o.value=p.id;o.textContent=p.name;s.appendChild(o)});
    dlg.querySelector("p").textContent=task.name;if(task.blocked) s.value=task.blocked.by;dlg.querySelector("textarea").value=task.blocked&&task.blocked.need||"";dlg.querySelector('[data-a="clear"]').hidden=!task.blocked;blockCb=cb;dlg.showModal()}
};
function outbox(){try{var q=JSON.parse(localStorage.getItem("tb.outbox")||"[]");return Array.isArray(q)?q:[]}catch(e){return []}}
function keepOut(q){try{localStorage.setItem("tb.outbox",JSON.stringify(q))}catch(e){}}
var sending={};
function sendOne(x){
  if(!navigator.onLine||!db||!helper) return Promise.reject(new Error("offline"));
  if(sending[x.t.id]) return sending[x.t.id];
  return sending[x.t.id]=ctx.update(x.to,function(d){if(d.tasks.some(function(z){return z.id===x.t.id})) return;var t=JSON.parse(JSON.stringify(x.t));if(d.lists&&d.lists[0]) t.list=d.lists[0].id;d.tasks.push(t)})
    .then(function(){keepOut(outbox().filter(function(z){return z.t.id!==x.t.id}));delete sending[x.t.id]},function(e){delete sending[x.t.id];throw e});
}
/* one at a time, so two tasks for the same person can\u2019t overwrite each other */
var draining=false;
function drain(){var q=outbox();if(draining||!q.length||!navigator.onLine||!db||!helper) return;draining=true;sendOne(q[0]).then(function(){draining=false;drain()},function(){draining=false})}
window.addEventListener("online",drain);setInterval(drain,5000);
$("dialog").addEventListener("click",function(e){var a=e.target.getAttribute&&e.target.getAttribute("data-a");if(!a) return;var dlg=$("dialog");
  if(a==="ok"){var by=dlg.querySelector("select").value;if(!by) return;blockCb({by:by,need:dlg.querySelector("textarea").value.trim()})}
  if(a==="clear") blockCb(null);dlg.close()});
function note(m){var n=$(".note");n.textContent=m||"";n.hidden=!m}
function accent(){var a=apps[me],n=a&&a.host.getAttribute("data-acc");if(n) top.setAttribute("data-acc",n);else top.removeAttribute("data-acc")}
new MutationObserver(accent).observe(views,{attributes:true,subtree:true,attributeFilter:["data-acc"]});
function mountFor(id){
  if(apps[id]) return apps[id];
  var host=document.createElement("div");host.hidden=true;views.appendChild(host);paint();
  var api=makeApp(host,db,id,ctx);apps[id]={host:host,api:api};return apps[id];
}
function todays(id){var d=boards[id],out={now:[],later:[],state:"open"};if(!d||!helper) return out;var info=helper.dayInfo(d),day=info.day;out.state=info.state;out.day=day;out.next=info.state==="ended"?helper.nextShift(d,id):null;
  (d.tasks||[]).forEach(function(t){if(t.rule.type==="until"&&t.doneOn&&t.doneOn!==day) return;var s=helper.statusOf(d,t);if(s==="Skipped") return;if(s==="Done"&&t.rule.type!=="until"&&helper.lastDone(d,t)!==day) return;
    if(info.state==="ended"&&(s==="Not started"||(s!=="Done"&&helper.isNew(d,t)))) return;
    if(s==="Done"||s==="Blocked"||s==="In progress"||s==="Not started"||s==="Missed"||s==="Not done yet") out.now.push({t:t,s:s}); else out.later.push({t:t,s:s})});
  var order={"Blocked":0,"Missed":1,"In progress":1,"Not started":2,"Not done yet":2,"Done":3};out.now.sort(function(a,b){return order[a.s]-order[b.s]});return out}
/* optional PIN: stops casual switching, not a security boundary */
function hash(t){var a=2166136261,b=5381;for(var i=0;i<t.length;i++){a=Math.imul(a^t.charCodeAt(i),16777619)>>>0;b=(Math.imul(b,33)+t.charCodeAt(i))>>>0}return a.toString(36)+"."+b.toString(36)}
function pinOk(id,v){var p=pins[id];return !!p&&hash(p.salt+":"+v)===p.hash}
function isLocked(id){var p=pins[id];if(!p||!p.hash) return false;try{return localStorage.getItem("tb.unlock."+id)!==p.salt}catch(e){return unlocked[id]!==p.salt}}
var unlocked={};
function tidy(v){return String(v).trim().replace(/\s+/g," ").toLowerCase()}
function newSalt(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}
function resetLock(){$(".unlock").reset();$(".recover").reset();$(".unlock").hidden=false;$(".recover").hidden=true;$(".askfel").hidden=true;$(".forgot").textContent="Forgot PIN?";say(".lockerr","");say(".recerr","")}
function remember(id,salt){unlocked[id]=salt;try{localStorage.setItem("tb.unlock."+id,salt)}catch(e){}}
function say(q,m){var p=$(q);p.textContent=m;p.hidden=!m}
function closePin(){var f=$(".pinform");f.hidden=true;f.reset();say(".pinerr","")}
function el(tag,text,cls){var e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e}
function setMe(id){$(".renform").hidden=true;closePin();resetLock();me=id;view="mine";try{localStorage.setItem("tb.me",id)}catch(e){}$(".menu").hidden=true;draw();window.scrollTo(0,0)}
function line(x){var r=el("div",null,"line"),a=el("span",x.t.name);if(x.t.from&&x.t.from!==x.owner) a.appendChild(el("small","From "+ctx.name(x.t.from)));
  var s=el("em",x.s==="Blocked"?"Blocked, waiting on "+ctx.name(x.t.blocked.by):x.s==="Done"?"Completed":x.s,x.s==="Blocked"||x.s==="Missed"?"bad":x.s==="Done"?"ok":null);r.appendChild(a);r.appendChild(s);return more(r,a,x)}
/* tap a task in Team view to read its details */
function more(r,a,x){
  var t=x.t,steps=Array.isArray(t.steps)?t.steps:[],need=x.s==="Blocked"&&t.blocked&&t.blocked.need;
  if(!t.notes&&!steps.length&&!t.due&&!need) return r;
  var key="t:"+x.owner+":"+t.id,box=el("div"),d=boards[x.owner],info=helper.dayInfo(d,t.list),st=info.S&&info.S.stepTicks;
  var ticked=t.rule.type==="until"?t.stepsDone:st&&st.date===info.day&&st.map&&st.map[t.id];ticked=Array.isArray(ticked)&&!x.fresh?ticked:[];
  box.style.cssText="padding:0 0 10px;font-size:14px;overflow-wrap:anywhere;white-space:pre-wrap;opacity:.85";
  function add(text){var p=el("div"),parts=String(text).split(/(https?:\/\/[^\s]+)/);parts.forEach(function(v,i){if(i%2){var l=el("a",v);l.href=v;l.target="_blank";l.rel="noopener noreferrer";l.style.color="inherit";p.appendChild(l)}else if(v) p.appendChild(document.createTextNode(v))});box.appendChild(p)}
  if(need) add("Needs: "+need);
  if(t.due) add("Due "+t.due);
  if(t.notes) add(t.notes);
  steps.forEach(function(v,i){add((x.s==="Done"||ticked.indexOf(i)>=0?"\u2611 ":"\u2610 ")+v)});
  var mark=el("span");mark.setAttribute("aria-hidden","true");a.insertBefore(mark,a.firstChild);
  function show(){box.hidden=!open[key];mark.textContent=open[key]?"\u25be ":"\u25b8 ";r.setAttribute("aria-expanded",String(!!open[key]))}
  function flip(){open[key]=!open[key];show()}
  r.setAttribute("role","button");r.tabIndex=0;r.style.cursor="pointer";
  r.addEventListener("click",flip);r.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();flip()}});
  show();var w=el("div");w.appendChild(r);w.appendChild(box);return w;
}
function when(day){return new Date(day+"T00:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}
function shiftView(c,p,g){
  var put=function(title,list){if(!list.length) return;c.appendChild(el("h4",title));list.forEach(function(x){x.owner=p.id;c.appendChild(line(x))})};
  put("Next shift",g.next.top);put(g.next.top.length?"Also next shift":"Next shift",g.next.rest);
  if(!g.next.top.length&&!g.next.rest.length) c.appendChild(el("p","Nothing lined up for the next shift."));
  var done=g.now.filter(function(x){return x.s==="Done"});if(!done.length) return;
  var key="done:"+p.id,b=el("button","Done "+when(g.day)+" ("+done.length+") "+(open[key]?"\u25be":"\u25b8"),"row");b.type="button";b.setAttribute("aria-expanded",String(!!open[key]));
  b.addEventListener("click",function(){open[key]=!open[key];drawTeam()});c.appendChild(b);
  if(open[key]) done.forEach(function(x){x.owner=p.id;c.appendChild(line(x))});
}
function drawTeam(){
  var all=$(".all");all.textContent="";if(view!=="team") return;
  people.forEach(function(p){var g=todays(p.id),done=g.now.filter(function(x){return x.s==="Done"}).length,bad=g.now.filter(function(x){return x.s==="Blocked"}).length;
    var c=el("section",null,"card"),h=el("button",null,"row");h.type="button";h.setAttribute("aria-expanded",String(!!open[p.id]));h.appendChild(el("b",p.id===me?p.name+" (you)":p.name));
    var sum=el("span");if(bad) sum.appendChild(el("i",bad+" blocked","bad"));sum.appendChild(el("i",g.state==="ended"?"Day ended "+when(g.day)+(g.now.length?" \u00b7 "+done+" of "+g.now.length+" done":""):g.state==="none"&&(g.now.length||g.later.length)?"Day not started":g.now.length?(g.day<helper.today()?"Started "+when(g.day)+" \u00b7 ":"")+done+" of "+g.now.length+" done":g.later.length?"Nothing today":"No tasks"));sum.appendChild(el("i",open[p.id]?"\u25be":"\u25b8"));h.appendChild(sum);
    h.addEventListener("click",function(){open[p.id]=!open[p.id];drawTeam()});c.appendChild(h);
    if(open[p.id]&&g.state==="ended") shiftView(c,p,g);else if(open[p.id]){[["Today",g.now],["Later",g.later]].forEach(function(k){if(!k[1].length) return;c.appendChild(el("h4",k[0]));k[1].forEach(function(x){x.owner=p.id;c.appendChild(line(x))})});
      if(!g.now.length&&!g.later.length) c.appendChild(el("p",g.state==="ended"?"Nothing was completed before the day ended.":"Nothing on this board yet."))}
    all.appendChild(c)});
}
var resumed=false;
function draw(){
  if(!gotP||!gotB||!gotL) return;
  people.forEach(function(q){try{if(localStorage.getItem("tb.off."+q.id+".dirty")==="1"){var v=JSON.parse(localStorage.getItem("tb.off."+q.id+".state"));if(v&&Array.isArray(v.tasks)) boards[q.id]=v}}catch(e){}});
  if(!resumed){resumed=true;people.forEach(function(q){try{if(q.id!==me&&localStorage.getItem("tb.off."+q.id+".dirty")==="1") mountFor(q.id)}catch(e){}})}
  var mine=people.find(function(p){return p.id===me});
  var lk=!!mine&&isLocked(me);$(".who").hidden=!!mine;$(".lock").hidden=!lk;$(".hd").hidden=!mine||lk;$(".modes").hidden=!mine||lk;
  if(lk){$(".lock h1").textContent="Enter "+mine.name+"\u2019s PIN";$(".menu").hidden=true;accent();paint();Object.keys(apps).forEach(function(k){apps[k].host.hidden=true});$(".all").textContent="";return}
  $(".pinbtn").textContent="PIN lock: "+(pins[me]&&pins[me].hash?"on":"off");
  if(!mine){var box=$(".names");box.textContent="";people.forEach(function(p){if(p.kind==="client") return;var b=el("button",p.name);b.type="button";b.addEventListener("click",function(){setMe(p.id)});box.appendChild(b)});view="mine"}
  else {$(".hd h1").textContent=mine.name;if(view==="mine") mountFor(me)}
  accent();paint();
  [].forEach.call(sr.querySelectorAll(".modes button"),function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-v")===view))});
  [].forEach.call(sr.querySelectorAll(".themes button"),function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-t")===(isPink()?"pink":pref)))});
  Object.keys(apps).forEach(function(k){apps[k].host.hidden=!(mine&&view==="mine"&&k===me)});
  drawTeam();
}
var t=null;function changed(){clearTimeout(t);t=setTimeout(function(){draw();Object.keys(apps).forEach(function(k){apps[k].api.refresh()})},60)}
$(".nolist").addEventListener("click",function(){$(".addme").hidden=false;$(".addme input").focus()});
$(".addme").addEventListener("submit",function(e){e.preventDefault();var i=$(".addme input"),n=i.value.trim().replace(/\s+/g," ");if(!n||!db) return;
  var same=people.find(function(p){return String(p.name).toLowerCase()===n.toLowerCase()});if(same){i.value="";$(".addme").hidden=true;setMe(same.id);return}
  var id="p"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  db.doc("people/"+id).set({name:n,kind:"staff",createdAt:Date.now()}).then(function(){i.value="";$(".addme").hidden=true;note("");setMe(id)}).catch(function(){note("Your name didn\u2019t save. Check your internet and try again.")})});
[].forEach.call(sr.querySelectorAll(".modes button"),function(b){b.addEventListener("click",function(){view=b.getAttribute("data-v");$(".menu").hidden=true;draw()})});
$(".gear").addEventListener("click",function(){var m=$(".menu");closePin();m.hidden=!m.hidden;this.setAttribute("aria-expanded",String(!m.hidden))});
[].forEach.call(sr.querySelectorAll(".themes button"),function(b){b.addEventListener("click",function(){var t=b.getAttribute("data-t");pref=t==="pink"?"auto":t;try{localStorage.setItem("tb.daily-checklist-theme",pref);if(t==="pink") localStorage.setItem("tb.pink."+me,"1");else localStorage.removeItem("tb.pink."+me)}catch(e){}paint();draw();Object.keys(apps).forEach(function(k){apps[k].api.refresh()})})});
document.addEventListener("click",function(e){var p=e.composedPath();if(p.indexOf($(".menu"))<0&&p.indexOf($(".gear"))<0){$(".menu").hidden=true;$(".gear").setAttribute("aria-expanded","false")}});
function renErr(m){var p=$(".renerr");p.textContent=m;p.hidden=!m}
$(".rename").addEventListener("click",function(){var f=$(".renform"),p=people.find(function(q){return q.id===me});if(!p) return;f.hidden=!f.hidden;renErr("");if(!f.hidden){var i=$(".renform input");i.value=p.name;i.focus()}});
$(".renform").addEventListener("submit",function(e){e.preventDefault();var p=people.find(function(q){return q.id===me}),n=$(".renform input").value.trim().replace(/\s+/g," ");if(!p||!db) return;
  if(!n){renErr("Type your name.");return}
  if(people.some(function(q){return q.id!==me&&String(q.name).toLowerCase()===n.toLowerCase()})){renErr("Someone else already has that name.");return}
  var data=Object.assign({},p,{name:n});delete data.id;
  db.doc("people/"+me).set(data).then(function(){$(".renform").hidden=true;$(".menu").hidden=true}).catch(function(){renErr("That didn\u2019t save. Check your internet and try again.")})});
$(".backups").addEventListener("click",function(){$(".menu").hidden=true;view="mine";draw();if(apps[me]){apps[me].api.backups();window.scrollTo(0,0)}});
$(".unlock").addEventListener("submit",function(e){e.preventDefault();var i=$(".unlock input");
  if(!pinOk(me,i.value)){say(".lockerr","That PIN isn\u2019t right.");i.value="";i.focus();return}
  remember(me,pins[me].salt);resetLock();draw()});
$(".forgot").addEventListener("click",function(){var open=$(".unlock").hidden||!$(".askfel").hidden;resetLock();if(open) return;var p=pins[me];this.textContent="Back to PIN";
  if(!p||!p.q){$(".askfel").hidden=false;return}
  $(".unlock").hidden=true;$(".recover").hidden=false;$(".question").textContent=p.q;$(".rans").focus()});
$(".recover").addEventListener("submit",function(e){e.preventDefault();var id=me,p=pins[id];if(!db||!p) return;var a=$(".rnew").value,b=$(".rrep").value;
  if(hash(p.asalt+":"+tidy($(".rans").value))!==p.ahash){say(".recerr","That answer isn\u2019t right. If you\u2019ve forgotten it, ask Fel.");return}
  if(!/^\d{4}$/.test(a)){say(".recerr","Use 4 numbers.");return}
  if(a!==b){say(".recerr","The two PINs don\u2019t match.");return}
  var salt=newSalt(),rec={salt:salt,hash:hash(salt+":"+a),q:p.q,asalt:p.asalt,ahash:p.ahash};
  db.doc("pins/"+id).set(rec).then(function(){pins[id]=rec;remember(id,salt);resetLock();draw()}).catch(function(){say(".recerr","That didn\u2019t save. Check your internet and try again.")})});
$(".back").addEventListener("click",function(){setMe("")});
$(".pinbtn").addEventListener("click",function(){var f=$(".pinform");if(!f.hidden){closePin();return}
  var on=!!(pins[me]&&pins[me].hash);f.hidden=false;$(".pincur").hidden=!on;$(".pinnew").hidden=on;$(".pinrep").hidden=on;$(".pinq").hidden=on;$(".pina").hidden=on;f.querySelector("button").textContent=on?"Turn off":"Turn on";(on?$(".pincur"):$(".pinnew")).focus()});
$(".pinform").addEventListener("submit",function(e){e.preventDefault();if(!db) return;var id=me,on=!!(pins[id]&&pins[id].hash),fail=function(){say(".pinerr","That didn\u2019t save. Check your internet and try again.")};
  if(on){if(!pinOk(id,$(".pincur").value)){say(".pinerr","That PIN isn\u2019t right.");return}
    db.doc("pins/"+id).set({off:true}).then(function(){delete pins[id];closePin();draw()}).catch(fail);return}
  var a=$(".pinnew").value,b=$(".pinrep").value;
  if(!/^\d{4}$/.test(a)){say(".pinerr","Use 4 numbers.");return}
  if(a!==b){say(".pinerr","The two PINs don\u2019t match.");return}
  var q=$(".pinq").value.trim(),ans=tidy($(".pina").value);
  if(!q){say(".pinerr","Type a security question.");return}
  if(!ans){say(".pinerr","Type the answer.");return}
  var salt=newSalt(),as=newSalt(),rec={salt:salt,hash:hash(salt+":"+a),q:q,asalt:as,ahash:hash(as+":"+ans)};
  remember(id,salt);db.doc("pins/"+id).set(rec).then(function(){pins[id]=rec;closePin();draw()}).catch(fail)});
$(".change").addEventListener("click",function(){setMe("")});
note("Loading…");
Promise.resolve(window.claude&&window.claude.use?window.claude.use("db"):null).then(function(d){
  if(!d){note("Open the board with the full link you were given.");return}
  db=d;
  /* a hidden copy that only supplies the date and repeat rules */
  var hh=document.createElement("div");hh.hidden=true;views.appendChild(hh);helper=makeApp(hh,null,"_",ctx);
  /* Fel Sr's saved sections and reminder carry over once */
  var ref=db.doc("boards/fel-sr");
  ref.get().then(function(s){if(s.exists||(s.metadata&&s.metadata.fromCache)) return;return db.doc("felsr/checklist").get().then(function(o){if(o.exists) return ref.set(o.data())})}).catch(function(){}).then(function(){
    var again=function(n){window.tbLost=window.tbLost||{};window.tbLost[n]=1;setTimeout(subs[n],10000)};
    var subs={};
    subs.people=function(){var n="people";db.collection("people").onSnapshot(function(s){if(!(s.metadata&&s.metadata.fromCache)&&window.tbLost) delete window.tbLost[n];people=s.docs.map(function(d){return Object.assign({id:d.id},d.data())}).sort(function(a,b){return (a.kind==="client")-(b.kind==="client")||String(a.name).localeCompare(String(b.name))});gotP=true;note("");changed()},function(){again(n)});};
    subs.pins=function(){var n="pins";db.collection("pins").onSnapshot(function(s){if(!(s.metadata&&s.metadata.fromCache)&&window.tbLost) delete window.tbLost[n];pins={};s.docs.forEach(function(d){pins[d.id]=d.data()});gotL=true;changed()},function(){again(n)});};
    subs.boards=function(){var n="boards";db.collection("boards").onSnapshot(function(s){if(!(s.metadata&&s.metadata.fromCache)&&window.tbLost) delete window.tbLost[n];boards={};s.docs.forEach(function(d){boards[d.id]=JSON.parse(JSON.stringify(d.data()))});gotB=true;changed()},function(){again(n)});};
    subs.people();subs.pins();subs.boards();
  });
});
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",start);else start();
})();

