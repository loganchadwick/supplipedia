/** The same look as the Deployment Playbook dashboard, so both read alike. */
export const ADMIN_STYLES = `@font-face{font-family:Archivo;src:url(/fonts/archivo-v25.woff2) format("woff2");font-weight:400 800;font-stretch:100% 125%;font-display:swap}
:root{color-scheme:light;--paper:#faf8f1;--surface:#fffdf8;--ink:#172c35;--muted:#526058;--green:#174d3f;--soft:#e7eee0;--line:#d5d9cd;--signal:#9c3517;
  --google:#17805f;--direct:#8d958a;--ai:#c9761a;--other:#4a63c8}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);font:400 16px/1.5 Archivo,Arial,sans-serif}
a{color:var(--green);text-underline-offset:.18em}
:focus-visible{outline:3px solid var(--ai);outline-offset:2px}
.shell{max-width:1200px;margin-inline:auto;padding-inline:clamp(16px,3vw,40px)}
.masthead{background:var(--green)}
.masthead .shell{display:flex;flex-wrap:wrap;align-items:center;gap:0 32px}
.brand{color:var(--paper);text-decoration:none;font-size:17px;font-weight:800;padding:14px 0}
.tabs{display:flex;flex-wrap:wrap;flex:1}
.tabs a{color:var(--paper);text-decoration:none;font-weight:650;padding:14px 16px}
.tabs a:hover{background:#0d352b}
.tabs a[aria-current]{background:var(--paper);color:var(--green)}
.tabs .ops{margin-left:auto}
main.shell{padding-block:34px 60px}
h1,h2,h3{color:var(--ink);line-height:1.15;text-wrap:balance}
h1{margin:0;max-width:780px;font-size:clamp(28px,4vw,42px);font-weight:800;letter-spacing:-.025em}
h2{margin:0;font-size:22px;font-weight:750;letter-spacing:-.01em}
h3{margin:22px 0 8px;font-size:16px;font-weight:700}
p{margin:6px 0 14px;max-width:72ch;color:var(--muted)}
main>*+*{margin-top:34px}
.hint{font-size:14px;margin:8px 0 0}
.page-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:18px 32px}
.page-head>div:first-child{flex:1 1 440px;min-width:0}
.page-head p{margin:10px 0 0}
.controls{display:flex;flex-direction:column;align-items:flex-end;gap:8px;max-width:100%}
.pills{display:inline-flex;max-width:100%;border:1px solid var(--ink)}
.pills a{padding:9px 14px;color:var(--ink);text-decoration:none;font-weight:650;white-space:nowrap}
.pills a:hover{background:var(--soft)}
.pills a[aria-current]{background:var(--ink);color:var(--paper)}
summary{cursor:pointer;color:var(--green);font-weight:650}
.filters form{display:flex;flex-wrap:wrap;align-items:end;gap:12px;margin-top:12px}
label{display:grid;gap:4px;color:var(--muted);font-size:14px}
input,select,button{font:inherit}
input,select{min-height:42px;max-width:100%;padding:6px 9px;color:var(--ink);background:var(--surface);border:1px solid var(--muted)}
button{min-height:42px;padding:6px 14px;color:var(--paper);background:var(--green);border:1px solid var(--green);cursor:pointer;font-weight:650}
.tiles{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:0 20px;border-top:2px solid var(--ink);border-bottom:1px solid var(--line);margin-bottom:0}
.tiles div{padding:14px 0 16px}
.tiles dt{font-weight:600;line-height:1.25}
.tiles dd{margin:4px 0 0;font-size:48px;line-height:1.05;font-weight:800;letter-spacing:-.03em;color:var(--green);font-variant-numeric:tabular-nums}
.tiles dd.note{font-size:14px;line-height:1.35;font-weight:400;letter-spacing:0;color:var(--muted)}
.columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:34px 48px;align-items:start}
.quad{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 36px}
.legend{display:flex;flex-wrap:wrap;gap:4px 18px;margin:8px 0 12px;font-size:14px;color:var(--ink)}
.legend i{display:inline-block;width:12px;height:12px;margin-right:7px;vertical-align:-1px}
.s-google{background:var(--google)}.s-direct{background:var(--direct)}.s-ai{background:var(--ai)}.s-other{background:var(--other)}
.trend{display:flex;gap:5px}
.trend-day{flex:1 1 0;min-width:0}
.trend-stack{height:220px;display:flex;flex-direction:column;justify-content:flex-end;gap:2px;border-bottom:1px solid var(--ink)}
.trend-stack b{text-align:center;font-size:13px;font-weight:650}
.trend-stack span{display:block;min-height:2px}
.trend-day.past .trend-stack>*{opacity:.5}
.trend-day em{display:block;min-height:22px;padding-top:5px;font-size:13px;line-height:1.2;font-style:normal;text-align:center;white-space:nowrap;color:var(--muted)}
.next{margin:10px 0 0;padding:0;list-style:none;counter-reset:n}
.next li{counter-increment:n;position:relative;padding:13px 0 13px 38px;border-top:1px solid var(--line)}
.next li::before{content:counter(n);position:absolute;left:0;top:7px;font-size:26px;font-weight:800;color:var(--green)}
.next p{margin:4px 0 0}
.bars{list-style:none;margin:10px 0 0;padding:0}
.bars li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:3px 12px;padding:7px 0}
.bar-label{overflow-wrap:anywhere}
.bars small{color:var(--muted);font-size:14px}
.bars b{font-variant-numeric:tabular-nums}
.bar{grid-column:1/-1;height:7px;background:var(--soft)}
.bar i{display:block;height:100%;min-width:2px;background:var(--green)}
.left-out{max-width:none;padding:14px 18px;background:var(--soft);color:var(--ink)}
.section-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 18px}
.panel{border-block:1px solid var(--line);padding:13px 0}
.panel+.panel{border-top:0;margin-top:0}
section>.panel{margin-top:16px}
.panel[open]>summary{margin-bottom:10px}
.panel .table+.table{margin-top:14px}
.rates{max-width:680px;margin:0}
.rates div{display:flex;justify-content:space-between;gap:16px;padding:7px 0;border-bottom:1px solid var(--line)}
.rates dd{margin:0;font-weight:700;text-align:right;font-variant-numeric:tabular-nums}
.table{max-width:100%;margin-top:12px;overflow:auto}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
th,td{padding:10px 20px 10px 0;text-align:left;vertical-align:top;border-bottom:1px solid var(--line);white-space:nowrap}
thead th{font-size:13px;font-weight:600;color:var(--muted);border-bottom:2px solid var(--ink)}
tbody th{font-weight:650}
.numbers td,.numbers thead th{text-align:right;padding-inline:9px}
.numbers thead th{white-space:normal;vertical-align:bottom;min-width:62px;line-height:1.25}
.numbers th:first-child{text-align:left;padding-left:0;min-width:180px;white-space:normal}
.numbers .text{text-align:left}
.numbers td.text{white-space:normal;min-width:180px}
.empty{max-width:none;padding:14px 0;border-block:1px solid var(--line)}
.funnel{list-style:none;margin:12px 0 0;padding:0;border-top:1px solid var(--line)}
.funnel li{display:grid;grid-template-columns:minmax(230px,1fr) minmax(90px,2fr) 70px;align-items:center;gap:8px 20px;padding:12px 0;border-bottom:1px solid var(--line)}
.funnel-head{display:flex;flex-direction:column}
.funnel-head span{color:var(--muted);font-size:14px}
.funnel-bar{height:14px;background:var(--soft)}
.funnel-bar span{display:block;height:100%;background:var(--green)}
.funnel-count{text-align:right;font-size:28px;line-height:1;font-weight:800;color:var(--green);font-variant-numeric:tabular-nums}
.sessions{border-top:2px solid var(--ink)}
.session{border-bottom:1px solid var(--line)}
.session>summary{display:grid;grid-template-columns:14px 132px 130px minmax(0,1fr) auto;align-items:baseline;gap:4px 14px;padding:11px 0;color:var(--ink);font-weight:400;list-style:none}
.session>summary::-webkit-details-marker{display:none}
.session>summary::before{content:"+";color:var(--green);font-weight:700}
.session[open]>summary::before{content:"\\2212"}
.session>summary:hover{background:var(--soft)}
.s-when{font-variant-numeric:tabular-nums;white-space:nowrap}
.s-origin{font-weight:650;overflow-wrap:anywhere}
.s-path{display:flex;flex-wrap:wrap;gap:2px 7px}
.s-path i{color:var(--muted);font-style:normal}
.s-meta{color:var(--muted);font-size:14px;text-align:right}
code{font:13px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--muted);overflow-wrap:anywhere}
.mark{padding:1px 8px;font-size:14px;font-weight:650;white-space:nowrap}
.mark-shop{color:var(--paper);background:var(--signal)}
.mark-out{color:var(--paper);background:var(--green)}
.session-detail{padding:2px 0 18px 28px}
.session-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px 20px;margin:8px 0 4px}
.session-facts dt{color:var(--muted);font-size:13px}
.session-facts dd{margin:0;overflow-wrap:anywhere}
.timeline{list-style:none;margin:14px 0 0;padding:0}
.timeline li{display:grid;grid-template-columns:128px minmax(0,1.4fr) minmax(0,1fr);gap:3px 14px;padding:8px 0;border-top:1px solid var(--line)}
.timeline time{color:var(--muted);font-size:14px;font-variant-numeric:tabular-nums}
.timeline small{display:block;font-size:14px;color:var(--muted)}
.event-click span{font-weight:650}
.signout{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 18px;border-top:1px solid var(--line);padding-top:16px}
.signout p{margin:0;font-size:14px}
.login{max-width:420px;margin:12vh auto;padding:0 20px}
.login h1{font-size:32px}
.login form{display:grid;gap:12px;margin-top:20px}
.error{color:var(--signal);font-weight:650}
@media (max-width:1200px){.tiles dt{min-height:2.5em}}
@media (max-width:960px){
  .tiles{grid-template-columns:repeat(3,minmax(0,1fr))}
  .columns{grid-template-columns:minmax(0,1fr)}
  .quad{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:760px){
  .controls{align-items:flex-start}
  .session>summary{grid-template-columns:14px auto minmax(0,1fr)}
  .s-origin{text-align:right}
  .s-path,.s-meta{grid-column:2/-1;text-align:left}
  .session-detail{padding-left:0}
  .timeline li{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:560px){
  .masthead .shell{padding-inline:0}
  .brand{padding-inline:16px}
  .tabs{flex-basis:100%}
  .tabs a{flex:1 1 auto;text-align:center;padding:11px 8px;font-size:15px}
  .tabs .ops{margin-left:0}
  .tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
  .tiles dd{font-size:40px}
  .quad{grid-template-columns:minmax(0,1fr)}
  .pills{display:flex}
  .pills a{flex:1;padding-inline:9px;text-align:center;font-size:15px}
  .trend{gap:2px}
  .trend-day em{font-size:12px}
  .funnel li{grid-template-columns:minmax(0,1fr) auto}
  .funnel-bar{grid-column:1/-1;order:3}
}
`;
