import { SQL } from "bun";
const PAGE = "<!DOCTYPE html>\n<html lang=\"ko\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"theme-color\" content=\"#142e35\">\n<title>Agent Commerce Lab | 에이전트 쇼핑 실험</title>\n<meta name=\"description\" content=\"자사몰을 입력하고 개인 에이전트를 연결하세요. 자동 조사 과정은 눈으로 확인하고, 분석 결과는 쉬운 보고서로 받아보세요.\">\n<style>\n:root{color-scheme:light;--ink:#152a32;--muted:#71838b;--soft:#eef4f3;--line:#e2eae9;--white:#fff;--green:#0b896c;--teal:#a8ead2;--night:#132e36;--gray:#a4acb4;--blue:#4d82be;--yellow:#cd9b52}\n*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f5f8f7;color:var(--ink);font:15px/1.64 -apple-system,BlinkMacSystemFont,\"Apple SD Gothic Neo\",\"Malgun Gothic\",\"Segoe UI\",sans-serif}button,input,select,textarea{font:inherit}button{cursor:pointer}button:disabled{cursor:not-allowed;opacity:.6}a{color:inherit}h1,h2,h3,h4,p{margin:0}h1{font-size:clamp(36px,5.2vw,63px);font-weight:780;letter-spacing:-2.7px;line-height:1.16}h2{font-size:clamp(24px,3vw,31px);line-height:1.3;letter-spacing:-.8px}h3{font-size:19px;letter-spacing:-.4px;line-height:1.4}h4{font-size:14px}small,.small{font-size:12px}\n.wrap{width:min(1130px,calc(100% - 48px));margin:0 auto}.nav{height:76px;display:flex;align-items:center;justify-content:space-between}.logo{display:flex;align-items:center;gap:11px;font-weight:820;letter-spacing:-.5px;font-size:18px}.logo-mark{width:39px;height:39px;display:grid;place-items:center;background:var(--night);border-radius:12px;color:#b6f5d9;font-weight:870}.nav-right{display:flex;align-items:center;gap:13px}.nav-note{font-size:12px;color:var(--muted)}.pill{display:inline-flex;align-items:center;gap:6px;border-radius:40px;padding:6px 12px;font-weight:740;font-size:11px;letter-spacing:.2px;background:#e5f4ed;color:#1e745d}.pill.d" +
"ark{background:#24474b;color:#c6f1df}.pill.gray{background:#e9ecef;color:#727b84}.pill.blue{background:#e9f1ff;color:#376ea4}.pill.gold{background:#fff4dc;color:#876a26}\n.hero{background:radial-gradient(ellipse at 90% 20%,#246359 0%,transparent 46%),linear-gradient(135deg,#10252e,#123c40 70%);color:white;position:relative;overflow:hidden}.hero:after{content:\"\";position:absolute;border:1px solid #a5e2c41c;width:650px;height:650px;border-radius:50%;right:-300px;top:-340px;pointer-events:none}.hero-inner{display:grid;grid-template-columns:1.1fr .9fr;align-items:center;gap:45px;padding:76px 0 83px}.hero h1{margin:22px 0}.hero h1 em{font-style:normal;color:#a6e5c8}.hero p{color:#bed6d4;line-height:1.92;font-size:16px;max-width:620px}.eyebrow{letter-spacing:2.2px;text-transform:uppercase;font-size:11px;font-weight:850;color:#2f9b7a}.hero .eyebrow{color:#9de8c5}.hero-path{display:flex;gap:9px;flex-wrap:wrap;margin-top:29px}.hero-path span{color:#d4e9e6;font-size:12px;border:1px solid #65817c;border-radius:9px;padding:10px 11px;background:#ffffff09}\n.hero-art{position:relative;z-index:1;background:#ffffff0d;border:1px solid #ffffff3d;border-radius:21px;padding:25px;box-shadow:0 20px 85px #071e2666;backdrop-filter:blur(5px)}.art-header{display:flex;align-items:center;justify-content:space-between;font-size:12px;letter-spacing:.5px;font-weight:700;padding-bottom:18px;border-bottom:1px solid #ffffff24}.art-row{display:flex;align-items:center;gap:13px;margin:17px 0}.art-icon{height:37px;width:37px;border-radius:11px;display:grid;place-items:center;color:#12453b;background:#b6f1d5;font-size:19px;flex:none}.art-icon.blue{background:#bdd9f2;color:#275a82}.art-icon.gold{background:#f8ddb0;color:#705722}.art-row strong{display:block;font-size:14px}.art-row span{font-size:12px;color:#b5c" +
"ece}.art-link{height:20px;border-left:1px dashed #78ac9b;margin:-2px 0 -1px 18px}.art-footer{margin-top:20px;padding:13px;border-radius:11px;background:#041d2266;color:#cee1dd;font-size:12px}\n.main{padding:53px 0 95px}.lead{margin-bottom:27px}.lead .eyebrow{margin-bottom:10px}.lead p{color:var(--muted);margin-top:11px;max-width:720px}.card{background:white;border:1px solid var(--line);border-radius:19px;padding:29px;box-shadow:0 10px 32px #173a3920}.card+ .card{margin-top:18px}.card-head{display:flex;justify-content:space-between;align-items:center;gap:13px;margin-bottom:19px}.card-head p{color:var(--muted);font-size:13px;margin-top:5px}.tag-no{width:36px;height:36px;flex:none;display:grid;place-items:center;border-radius:12px;color:#217258;background:#e4f6ed;font-weight:820}.muted{color:var(--muted)}.hint{color:#7d8e95;font-size:12px;margin-top:9px;line-height:1.7}.grid2{display:grid;grid-template-columns:1fr 1fr;gap:18px}.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}\nlabel{display:block;margin:14px 0 8px;font-size:13px;font-weight:720}input:not([type=checkbox]):not([type=range]),select,textarea{border:1px solid #d5e3e0;padding:13px 15px;width:100%;border-radius:11px;outline:0;background:#fff;color:var(--ink)}input:focus,select:focus,textarea:focus{border-color:#4aa98c;box-shadow:0 0 0 3px #4aa98c24}input[type=checkbox]{width:17px;height:17px;accent-color:var(--green);flex:none}input[type=range]{width:100%;accent-color:#2eaa87;cursor:pointer}textarea{min-height:145px;resize:vertical}\n.btn{border:0;border-radius:11px;display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#087e65;color:white;padding:13px 20px;font-weight:780;text-decoration:none;font-size:13px;min-height:44px}.btn:hover{background:#086b57}.btn.secondary{border" +
":1px solid #bddbd2;background:#f2faf6;color:#206853}.btn.secondary:hover{background:#e6f5ed}.btn.quiet{background:#eef4f5;color:#42616a}.btn.quiet:hover{background:#e2edef}.btn.compact{padding:8px 13px;min-height:34px;font-size:12px}.btn.dark{background:#19404c;color:#eefdf6;border:1px solid #396877}.actions{display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin-top:20px}.micro{color:#7a9090;font-size:11px}.notice{border:1px solid #d4e8dc;background:#edf8f1;color:#3f6f5b;padding:13px 16px;border-radius:12px;margin:0 0 21px;font-size:13px}.notice.warning{background:#fff8e9;border-color:#efe0c1;color:#7c663a}.notice.error{background:#fff0ed;border-color:#edd3d0;color:#a24b41}\n.steps{display:flex;gap:7px;align-items:center;flex-wrap:wrap;margin:22px 0 29px}.steps span{background:#fff;border:1px solid #dbeae6;border-radius:9px;padding:8px 12px;font-size:12px;color:#496660;font-weight:750}.steps i{color:#89b0a1;font-style:normal}.features{display:grid;grid-template-columns:repeat(3,1fr);gap:15px;margin-top:19px}.feature{border:1px solid #e2ebe8;background:#fff;border-radius:16px;padding:19px}.feature strong{display:block;margin-bottom:6px}.feature p{font-size:12px;color:#799092}.feature .feature-icon{display:grid;place-items:center;width:36px;height:36px;background:#e6f4ed;color:#2a8266;border-radius:11px;margin-bottom:16px;font-size:19px}\n.status-line{display:flex;align-items:center;gap:12px}.status-light{width:10px;height:10px;border-radius:50%;background:#a9bbc4;box-shadow:0 0 0 5px #e4eaeb}.status-light.done{background:#25a47f;box-shadow:0 0 0 5px #e2f7ed}.status-light.working{background:#539edf;box-shadow:0 0 0 5px #e8f4ff;animation:pulse 1.5s ease-in-out infinite}@keyframes pulse{50%{opacity:.45}}\n.connection{display:flex;gap:18px;flex-wrap:wrap;align-items:cen" +
"ter;margin-top:16px}.connection-item{background:#f5f9f8;border:1px solid #e4ecea;padding:9px 12px;border-radius:11px;min-width:145px}.connection-item label{margin:0;color:#80939a;font-size:11px}.connection-item strong{font-size:13px}.codebox{background:#142f39;color:#d9f4e8;border-radius:14px;padding:20px;white-space:pre-wrap;word-break:break-word;max-height:225px;overflow:auto;font:12px/1.7 ui-monospace,SFMono-Regular,Consolas,monospace;margin-top:17px}\ndetails{border:1px solid #e0e9e8;border-radius:13px;background:#fcfdfd;margin-top:16px;overflow:hidden}summary{padding:14px 17px;cursor:pointer;font-weight:730;font-size:13px;list-style-position:inside}details[open]>summary{border-bottom:1px solid #e7eded}details .inside{padding:16px 18px}summary::marker{color:#459c80}\n.lab{background:#0e2531;color:#f2f9fa;border-radius:19px;padding:26px;overflow:hidden;margin-top:20px}.lab-title{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}.lab-title p{margin-top:6px;color:#abc5cd;font-size:12px}.lab-metrics{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}.lab-metric{border:1px solid #34505b;background:#1b3641;border-radius:10px;padding:9px 13px;color:#c1d8dd;font-size:12px}.lab-metric strong{font-size:19px;color:white;margin-right:6px}.route{display:grid;grid-template-columns:180px 1fr;gap:12px;align-items:center;margin-top:16px}.route-head{display:flex;align-items:center;gap:10px}.route-head .bubble{width:29px;height:29px;border-radius:8px;flex:none;display:grid;place-items:center;background:#284d55;color:#bce3dc;font-size:13px}.route-head strong{font-size:12px;display:block;line-height:1.35}.route-head small{display:block;color:#95b2bd;word-break:break-word}.route-head .sub{font-size:10px;color:#9ab5c2}.route-track{height:26px;border" +
"-radius:7px;background:#1e3943;position:relative;overflow:hidden;border:1px solid #304a56}.route-bar{position:absolute;top:5px;height:14px;border-radius:5px;background:#4fc3a6;min-width:2px;transition:filter .18s}.route-bar.ended{background:#58bd9f}.route-bar.blocked{background:#828c94}.route-bar.redirect{background:#8c9eae}.route-bar.pending{background:#456c83}.route-line{position:absolute;top:0;bottom:0;left:0;width:2px;background:#fff;box-shadow:0 0 9px white;pointer-events:none;z-index:3}.route-time{margin:0 0 0 40px;font-size:11px;color:#bad0d8}\n.route-block{margin:20px 0 10px}.route-section-title{font-size:11px;font-weight:760;letter-spacing:.5px;color:#8eafb9;margin:17px 0 7px}.route-row{opacity:.46;transition:opacity .2s}.route-row.started{opacity:1}.route-row.current .route-head strong{color:#aff4d5}.route-row.finished .route-head strong{color:white}.route-row.blocked .route-head strong{color:#c7c9cf}.route-row.blocked .bubble{background:#45525b;color:#ced6d9}.route-controls{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-top:23px;border-top:1px solid #38505a;padding-top:19px}.route-controls .btn{color:white}.seek{flex:2;min-width:150px}.speed{display:flex;gap:9px;align-items:center;min-width:175px;font-size:12px;color:#c0d7d9}.speed input{width:105px}.route-clock{font:650 12px ui-monospace,SFMono-Regular,Consolas,monospace;color:#bfe9df}.route-note{color:#94afb8;font-size:11px;line-height:1.7;margin-top:14px}\n.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:21px 0}.stat{background:#f5f9f8;border:1px solid #e3eeea;padding:19px;border-radius:12px}.stat strong{font-size:30px;display:block;line-height:1.25}.stat span{font-size:12px;color:#82959d}.report-group{margin:29px 0 10px;display:flex;align-items:center;gap:11px}.site-ro" +
"w{border:1px solid #e3eeeb;padding:16px 18px;border-radius:13px;margin:9px 0;display:flex;justify-content:space-between;gap:14px;align-items:flex-start}.site-row h4{margin-bottom:4px}.site-row a{font-size:11px;color:#267d7a;display:inline-block;word-break:break-all}.site-row p{font-size:12px;margin-top:5px;color:#82969a;max-width:740px}.site-row.blocked{background:#f3f5f6;color:#7b8791;border-color:#e1e7e9}.site-row.blocked a{color:#7a858e}.site-row.blocked h4{color:#73808a}.site-row .site-right{text-align:right;white-space:nowrap}.site-row .duration{font:12px ui-monospace,Consolas,monospace;color:#758a91;margin-top:6px}.site-tag{border-radius:25px;padding:5px 9px;background:#e6f6ed;color:#1a805c;font-size:11px;font-weight:750;display:inline-block}.site-tag.blocked{background:#e0e4e7;color:#68747c}.site-tag.redirect{background:#e7edf4;color:#61788c}.site-tag.working{background:#e5f2ff;color:#3c7caf}\n.quicklog{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}.quicklog div{background:#f5f9f7;padding:14px;border:1px solid #e6efec;border-radius:11px}.quicklog b{font-size:12px}.quicklog p{font-size:11px;color:#85949c;margin-top:5px}.event{padding:12px 0;border-bottom:1px solid #e7efed}.event:last-child{border:0}.event time{color:#83969c;font-size:11px}.event strong{display:block;font-size:13px}.event-data{font-size:11px;line-height:1.7;color:#81939b;margin-top:4px;word-break:break-word}.key{background:#edf3f4;padding:4px 7px;border-radius:6px;color:#4d6e70;font-size:11px;display:inline-block;margin:3px}\n.privacy{display:flex;gap:7px;align-items:start;color:#758f95;font-size:11px;line-height:1.6;margin-top:13px}.footer{padding:26px 0 43px;border-top:1px solid #e2ebe7;color:#869698;font-size:11px}.footer .wrap{display:flex;justify-content:space-between;gap:13px;flex-wr" +
"ap:wrap}\n@media(max-width:900px){.hero-inner{grid-template-columns:1fr;padding:60px 0;gap:30px}.hero-art{max-width:600px}.grid3,.features{grid-template-columns:1fr}.grid2{grid-template-columns:1fr}.route{grid-template-columns:155px 1fr}.quicklog{grid-template-columns:1fr 1fr}}\n@media(max-width:600px){.wrap{width:calc(100% - 30px)}.nav{height:66px}.nav-note{display:none}.hero-inner{padding:51px 0}.hero h1{letter-spacing:-1.5px}.hero-art,.lab,.card{padding:19px}.main{padding:30px 0 60px}.card-head{align-items:start}.steps{gap:5px}.steps span{font-size:11px;padding:7px 8px}.route{grid-template-columns:120px 1fr;gap:6px}.route-head strong{font-size:11px}.route-head small{font-size:9px}.route-head .bubble{display:none}.route-controls{gap:9px}.quicklog{grid-template-columns:1fr}.site-row{display:block}.site-row .site-right{text-align:left;margin-top:9px}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001ms!important;transition-duration:.001ms!important}}\n</style>\n</head>\n<body>\n<header class=\"wrap nav\"><div class=\"logo\"><div class=\"logo-mark\">A</div><span>Agent Commerce Lab</span></div><div class=\"nav-right\"><span class=\"nav-note\">에이전트 쇼핑을 눈으로 확인하는 실험실</span><span class=\"pill\">● 무료 체험</span></div></header>\n<section class=\"hero\"><div class=\"wrap hero-inner\">\n<div><div class=\"eyebrow\">AI COMMERCE, MADE VISIBLE</div><h1>나의 AI가 쇼핑하는 과정,<br><em>눈으로 확인하세요.</em></h1>\n<p>어떤 상품이든 자사몰 주소를 입력하고 개인 에이전트를 연결해 보세요. 그다음부터는 자동입니다. AI가 받은 정보, 사이트 점검 순서와 결과를 한눈에 보여드립니다.</p>\n<div class=\"hero-path\"><span>① 쇼핑몰 입력</span><span>② 에이전트 연결</span><span>③ 자동 조사</span><span>④ 결과 보기</span></div></div>\n<div class=\"hero-art\"><div class=\"art-header\"><span>자동 조사 흐름</span><span class=\"pill dark\">실제 진행 기록</span></div>\n<div class=\"art-row\"><div class=\"art-icon\">◎</div><div><strong" +
">나의 AI 에이전트</strong><span>구매 목적·예산·선호를 승인받아 전달</span></div></div>\n<div class=\"art-link\"></div><div class=\"art-row\"><div class=\"art-icon blue\">⌁</div><div><strong>쇼핑몰 조사</strong><span>자사몰 먼저 확인 → 다른 사이트 병렬 확인</span></div></div>\n<div class=\"art-link\"></div><div class=\"art-row\"><div class=\"art-icon gold\">▤</div><div><strong>결과 한눈에</strong><span>경로 재생, 읽지 못한 사이트, 핵심 비교</span></div></div>\n<div class=\"art-footer\">현재는 공개 웹페이지 정보 수집 실험입니다. 실제 구매 AI의 판단·주문을 재현하는 단계는 아닙니다.</div>\n</div></div></section>\n<main class=\"wrap main\"><div id=\"workspace\"></div></main>\n<footer class=\"footer\"><div class=\"wrap\"><span>Agent Commerce Lab · 무료 실험 · 민감한 개인정보 원문은 받지 않습니다.</span><span>자동 주문 및 결제 기능 없음</span></div></footer>\n<script>\n(function(){\n\"use strict\";\nconst BASE=location.origin;\nlet key=localStorage.getItem(\"acl_key\");\nif(!key){key=crypto.randomUUID()+crypto.randomUUID();localStorage.setItem(\"acl_key\",key)}\nlet sessionId=localStorage.getItem(\"acl_lab_id\")||\"\";\nlet handoffToken=localStorage.getItem(\"acl_lab_secret\")||\"\";\nlet state=null,err=\"\",notice=\"\",busy=false;\nconst replay={playing:false,speed:1,time:0,last:0,end:1000};\nconst root=document.getElementById(\"workspace\");\nfunction esc(v){return String(v==null?\"\":v).replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c]))}\nfunction short(v,n=130){return esc(String(v||\"\").slice(0,n))}\nfunction $id(id){return document.getElementById(id)}\nasync function api(path,method,data){\n const r=await fetch(path,{method:method||\"GET\",headers:{\"content-type\":\"application/json\",\"x-workspace-key\":key},body:data===undefined?undefined:JSON.stringify(data)});\n const v=await r.json().catch(()=>({error:\"응답을 읽지 못했습니다.\"}));\n if(!r.ok)throw Error(v.error||\"요청에 실패했습니다. (HTTP \"+r.status+\")\");\n return v;\n}\nfunction fmt(ms){const s=Math.max" +
"(0,Number(ms||0))/1000;return (s>=100?s.toFixed(0):s.toFixed(1))+\"초\"}\nfunction prettyHost(url){try{return new URL(url).hostname.replace(/^www\\./,\"\")}catch{return String(url||\"\")}}\nfunction visitedPage(url){try{const u=new URL(url);return u.hostname.replace(/^www\\./,\"\")+u.pathname+(u.search?u.search.slice(0,35):\"\")}catch{return String(url||\"\")}}\nfunction siteState(x){return x===\"fetched\"?\"읽기 성공\":x===\"blocked\"?\"자동 접근 제한\":x===\"redirect\"?\"다른 주소로 이동\":x===\"unavailable\"?\"접속 불가\":x===\"non_html\"?\"웹문서 아님\":x===\"http_error\"?\"페이지 응답 오류\":\"확인 중\"}\nfunction siteStatusClass(x){return [\"blocked\",\"unavailable\",\"http_error\"].includes(x)?\"blocked\":x===\"redirect\"?\"redirect\":x===\"fetched\"?\"\":\"working\"}\nfunction roleTitle(x){return x===\"official\"?\"자사몰\":x===\"competitor\"?\"경쟁사\":x===\"retailer\"?\"유통사\":\"다른 사이트\"}\nfunction startView(){\n return '<div class=\"lead\"><div class=\"eyebrow\">1분 만에 시작하는 무료 실험</div><h2>쇼핑몰 주소 하나로 시작하세요.</h2><p>기저귀, 가전, 화장품, 운동화, 식품, 서비스까지 무엇이든 가능합니다. 에이전트가 연결되면 별도의 조작 없이 자동으로 조사가 시작됩니다.</p></div>'+\n '<div class=\"steps\"><span>① 사이트 입력</span><i>→</i><span>② 내 에이전트 연결</span><i>→</i><span>③ 조사 과정 보기</span><i>→</i><span>④ 결과 받기</span></div>'+\n '<section class=\"card\"><div class=\"card-head\"><div><h3>어떤 사이트를 살펴볼까요?</h3><p>상품 분야와 국가는 새 실험마다 에이전트가 확인합니다.</p></div><div class=\"tag-no\">01</div></div>'+\n '<form id=\"startForm\"><label>자사몰 또는 상품 페이지 주소 *</label><input name=\"site\" type=\"url\" required autocomplete=\"url\" placeholder=\"https://your-store.com\" />'+\n '<div class=\"notice\" style=\"margin:17px 0 0\">상품 분야·세부 유형·용량/크기·조사 국가는 이번 실험에서 에이전트가 확인합니다.</div>'+\n '<label style=\"display:flex;align-items:flex-start;gap:10px;font-weight:480;line-height:1.7;margin-top:21px\"><input type=\"checkbox\" name=\"approved\" required style=\"margin-top:3px\">나의 에이전트가 정리한 구매 목적과 선호를 확인하고, 승인한 내용만 전달하는 데 동의합니다.</label>'+\n '" +
"<div class=\"actions\"><button class=\"btn\" type=\"submit\">무료로 시작하기 <span>↗</span></button><span class=\"micro\">신용카드 불필요 · 7일간 최대 5회</span></div></form></section>'+\n '<div class=\"features\"><div class=\"feature\"><div class=\"feature-icon\">◇</div><strong>일반적인 쇼핑몰도 가능</strong><p>특정 브랜드나 상품군 전용이 아닙니다. 국가별 판매 채널을 자동으로 찾아 점검합니다.</p></div>'+\n '<div class=\"feature\"><div class=\"feature-icon\">↗</div><strong>연결 후 자동 진행</strong><p>에이전트가 승인받은 쇼핑 조건을 보내면 조사 버튼 없이 바로 실행됩니다.</p></div>'+\n '<div class=\"feature\"><div class=\"feature-icon\">▶</div><strong>한눈에 보는 움직임</strong><p>어떤 순서로 어디를 살펴봤는지, 얼마나 걸렸는지 재생해 볼 수 있습니다.</p></div></div>'+\n '<div class=\"notice warning\" style=\"margin-top:20px\">현재 실험은 사이트의 공개 HTML과 상품정보를 읽는 기술 검증입니다. AI가 상품을 직접 구매하거나 실제 구매 결정을 내리지는 않습니다. 자동 발견되지 않는 경쟁사도 있을 수 있습니다.</div>';\n}\nfunction promptText(){\n return \"Agent Commerce Lab의 새로운 쇼핑 실험입니다. 먼저 \"+BASE+\"/skill.md 를 읽어 주세요. 이 ID/토큰은 이번 실험 전용입니다.\\n\\n\"+\n \"session_id: \"+sessionId+\"\\nsession_token: \"+handoffToken+\"\\n전송 API: \"+BASE+\"/api/lab/context\\n\\n\"+\n \"중요: 이번 실험의 제품·국가는 새로 정해야 합니다. 이전 실험에서 선택한 제품·국가나 안내문 예시를 자동으로 재사용하지 마세요. 사용자가 이번 실험에서 이미 명확히 말했다면 다시 묻지 말고 확인만 받으세요.\\n\"+\n \"확인할 내용: (1) 상품 분야(product_category), (2) 세부 유형(product_subcategory: 예 양문형·드럼·빌트인), (3) 용량·크기·성능 등의 규격(product_specs[]: 예 800L 이상, 21kg), (4) 조사/구매 국가(country: KR, US, JP 등). 세부 유형이나 규격이 필요 없다면 비워도 됩니다.\\n\"+\n \"사용자에게 상품·국가·세부 유형·규격·구매 목적·선호를 짧게 보여주고 명시적 승인을 받으세요. 승인 후 session_id, session_token, consent:true, agent_name, context를 JSON POST하세요. context의 product_category와 country는 필수입니다. product_subcategory, product_specs[], shopping_goal, budget, preferences[], must_haves[], avoid[], brands[], notes는 해당될 때 추가합니다.\\n\"+\n \"POST가 성공하면 자동 조사가 시작됩니다. 실제 구매·결제를 하지 마세요. 이메일, 연락처, 원본 기억·일정, 주소, 카드·의료 정보, 비밀번호는 전송하지 마세요. POST가 불가능하면 승인된 context JSON만 반환해 주세요.\";\n}\nfunction k" +
"eyContext(k){return ({shopping_goal:\"구매 목적\",budget:\"예산\",preferences:\"중요하게 보는 점\",must_haves:\"꼭 필요한 조건\",avoid:\"피하고 싶은 점\",brands:\"관심 브랜드\",notes:\"추가 참고\",product_category:\"상품 분야\",product_subcategory:\"세부 유형\",product_specs:\"용량·크기·규격\",country:\"조사 국가\"})[k]||k}\nfunction eventTitle(x){return ({\n session_created:\"쇼핑 실험 시작\",comparison_candidates_selected:\"비교할 쇼핑몰 선정\",context_received:\"에이전트 연결 완료\",\n automatic_run_queued:\"자동 조사 준비\",inspection_started:\"웹사이트 조사 시작\",site_opened:\"사이트 방문 시도\",\n site_inspected:\"사이트 확인 완료\",comparison_recorded:\"결과 정리 완료\",error:\"조사 중 오류 발생\"\n})[x]||x}\nfunction summaryEvents(events){\n const types=[\"context_received\",\"inspection_started\",\"site_inspected\",\"comparison_recorded\",\"error\"];\n const selected=types.map(t=>events.filter(e=>e.kind===t).slice(-1)[0]).filter(Boolean);\n if(!selected.length)return '<div class=\"notice\">에이전트 연결을 기다리고 있습니다.</div>';\n return '<div class=\"quicklog\">'+selected.slice(-3).map(e=>'<div><b>'+esc(eventTitle(e.kind))+'</b><p>'+esc(new Date(e.created_at).toLocaleTimeString(\"ko-KR\"))+' · '+(e.kind===\"site_inspected\"?esc(siteState(e.detail?.status)):\"자동 기록\")+'</p></div>').join(\"\")+'</div>';\n}\nfunction eventDetail(e){\n const d=e.detail||{};\n const parts=Object.entries(d).filter(([k])=>![\"requestedBy\",\"visibleAt\",\"minimalData\"].includes(k)).slice(0,16);\n const labels={url:\"주소\",number:\"순서\",wave:\"동시 작업 그룹\",startedMs:\"시작 지점\",finishedMs:\"끝 지점\",elapsedMs:\"소요 시간\",durationMs:\"전체 시간\",status:\"상태\",httpStatus:\"응답 번호\",productsFound:\"상품정보 수\",evidenceScore:\"정보 추출 점수\",matchedPreferences:\"일치한 쇼핑 조건\",sites:\"사이트 수\",agent:\"에이전트\",concurrency:\"동시 조사 최대 수\",competitors:\"경쟁사 수\",retailers:\"유통사 수\",inspected:\"조사 완료\",accessible:\"읽을 수 있는 사이트\",blocked:\"접근 제한·실패\",method:\"선정 방법\",meaning:\"지표 설명\",message:\"오류\",fields:\"전달한 항목\"};\n return parts.map(([k,v])=>'<span class=\"key\">'+esc(" +
"labels[k]||k)+': '+short(Array.isArray(v)?v.join(\", \"):typeof v===\"object\"?JSON.stringify(v):k.endsWith(\"Ms\")?fmt(v):v,95)+'</span>').join(\"\");\n}\nfunction deriveTracks(){\n const s=state?.session||{},events=state?.events||[];\n const roles=Array.isArray(s.site_roles)?s.site_roles:[];\n const doneSites=Array.isArray(s.results?.sites)?s.results.sites:[];\n const urls=Array.isArray(s.sites)?s.sites:[];\n const tracks=urls.map((url,i)=>{\n  const role=roles.find(r=>r.url===url)||{},data=doneSites.find(r=>r.url===url)||{};\n  const opening=events.find(e=>e.kind===\"site_opened\"&&e.detail?.url===url);\n  const ending=events.find(e=>e.kind===\"site_inspected\"&&e.detail?.url===url);\n  // Older pilot runs logged wall-clock timestamps rather than measured HTTP spans.\n  const basis=events.find(e=>e.kind===\"inspection_started\")?.created_at||events[0]?.created_at;\n  const origin=basis?Date.parse(basis):0;\n  const oldStart=opening?Math.max(0,Date.parse(opening.created_at)-origin):0;\n  const oldFinish=ending?Math.max(0,Date.parse(ending.created_at)-origin):null;\n  const start=Number.isFinite(Number(data.startedMs))?Number(data.startedMs):opening?.detail?.startedMs!=null?Number(opening.detail.startedMs):oldStart;\n  const finish=Number.isFinite(Number(data.finishedMs))?Number(data.finishedMs):ending?.detail?.finishedMs!=null?Number(ending.detail.finishedMs):oldFinish;\n  const status=data.status||ending?.detail?.status||(opening?\"working\":\"waiting\");\n  return {url,i,kind:data.siteKind||role.kind||(i===0?\"official\":\"retailer\"),name:data.siteName||role.name||prettyHost(url),start,finish,status,wave:Number(data.wave||opening?.detail?.wave||1),elapsed:data.elapsedMs||ending?.detail?.elapsedMs||(oldFinish!=null?Math.max(1,oldFinish-oldStart):null),inspectedPath:data.inspectedPath||new URL(url).pathname" +
",detail:data};\n });\n const measured=Number(s.results?.summary?.durationMs||0);\n const eMax=Math.max(0,...tracks.map(t=>t.finish??t.start));\n const end=Math.max(800,measured,eMax+100);\n return {tracks,end,measured:measured||eMax,done:s.status===\"completed\"};\n}\nfunction replayView(){\n const {tracks,end,measured,done}=deriveTracks();\n replay.end=end;\n const read=tracks.filter(t=>t.status===\"fetched\").length,blocked=tracks.filter(t=>[\"blocked\",\"unavailable\",\"http_error\"].includes(t.status)).length;\n let html='<section class=\"lab\" id=\"routeLab\"><div class=\"lab-title\"><div><div class=\"eyebrow\" style=\"color:#a0dcc6\">자동 조사 지도</div><h3 style=\"font-size:22px;color:white;margin-top:5px\">AI가 어디부터 살펴봤을까요?</h3><p>자사몰을 먼저 확인하고, 나머지 사이트를 최대 3개씩 동시에 점검합니다.</p></div><span class=\"pill dark\">'+(done?\"조사 완료\":\"진행 상황 자동 갱신\")+'</span></div>';\n html+='<div class=\"lab-metrics\"><div class=\"lab-metric\"><strong>'+tracks.length+'</strong>대상 사이트</div><div class=\"lab-metric\"><strong>'+read+'</strong>읽기 성공</div><div class=\"lab-metric\"><strong>'+blocked+'</strong>차단·접근 실패</div><div class=\"lab-metric\"><strong>'+(done?fmt(measured):\"진행 중\")+'</strong>실제 소요</div></div>';\n if(!tracks.length)html+='<p class=\"route-note\">조사할 사이트가 준비되지 않았습니다.</p>';\n else{\n  const waveIds=[...new Set(tracks.map(x=>x.wave))].sort((a,b)=>a-b);\n  for(const wave of waveIds){\n   const waveTracks=tracks.filter(x=>x.wave===wave);\n   html+='<div class=\"route-block\"><div class=\"route-section-title\">'+(wave===1?\"STEP 1 · 자사몰부터 먼저\": \"STEP \"+wave+\" · \"+waveTracks.length+\"개 사이트 병렬 조사\")+'</div>';\n   for(const x of waveTracks){\n    const length=x.finish==null?3:Math.max(2,Math.round((x.finish-x.start)/end*100));\n    const left=Math.min(97,Math.max(0,x.start/end*100));\n    const kindClass=siteStatusClass(x.status);\n    html+='<div class=\"route " +
"route-row '+(kindClass===\"blocked\"?\"blocked \":\"\")+'\" data-route-index=\"'+x.i+'\"><div class=\"route-head\"><div class=\"bubble\">'+(x.kind===\"official\"?\"⌂\":x.kind===\"competitor\"?\"◈\":\"▦\")+'</div><div><strong>'+short(x.name,42)+'</strong><small>'+esc(roleTitle(x.kind))+' · '+short(visitedPage(x.url),65)+'</small></div></div>';\n    html+='<div class=\"route-track\"><div class=\"route-bar '+kindClass+'\" style=\"left:'+left.toFixed(2)+'%;width:'+length+'%\"></div><div class=\"route-line\" style=\"left:0%\"></div></div></div>';\n   }\n   html+='</div>';\n  }\n }\n html+='<div class=\"route-controls\"><button class=\"btn dark compact\" id=\"routePlay\">▶ 재생</button><button class=\"btn dark compact\" id=\"routeAll\">전체 보기</button><div class=\"seek\"><input type=\"range\" id=\"routeSeek\" min=\"0\" max=\"1000\" step=\"1\" value=\"0\" aria-label=\"재생 위치\"></div><span class=\"route-clock\" id=\"routeClock\">0.0초 / '+fmt(end)+'</span><label class=\"speed\" style=\"margin:0\">속도 <input type=\"range\" id=\"routeSpeed\" min=\"0.25\" max=\"4\" step=\"0.25\" value=\"'+replay.speed+'\" aria-label=\"재생 속도\"><span id=\"routeSpeedLabel\">'+replay.speed+'×</span></label></div>';\n html+='<p class=\"route-note\">초록색은 읽기 성공, 회색은 접근 거부·페이지 오류, 연한 파랑은 다른 주소로 이동한 상태입니다. 속도 슬라이더는 재생만 바꾸며 실제 소요 시간은 변하지 않습니다. 각 사이트의 입력된 URL 한 페이지를 확인한 것이며, 내부 화면 전체를 탐색하거나 클릭한 것은 아닙니다. 이전 버전의 조사 기록은 이벤트 시각을 기준으로 소요 시간을 복원합니다.</p>';\n html+='</section>';return html;\n}\nfunction updateReplayUI(){\n const seek=$id(\"routeSeek\");if(!seek)return;\n const {end,tracks}=deriveTracks();const t=Math.min(end,Math.max(0,replay.time));\n const portion=end?Math.max(0,Math.min(1,t/end)):0;\n seek.value=Math.round(portion*1000);\n const clock=$id(\"routeClock\");if(clock)clock.textContent=fmt(t)+\" / \"+fmt(end);\n const play=$id(\"routePlay\");if(play)play.textContent=replay.playing?\"Ⅱ 일시정지\":t>=end?\"↺ 다시 재생\":\"▶ 재생\";\n" +
" const speedLabel=$id(\"routeSpeedLabel\");if(speedLabel)speedLabel.textContent=replay.speed+\"×\";\n for(const item of tracks){\n  const row=root.querySelector('[data-route-index=\"'+item.i+'\"]');if(!row)continue;\n  row.classList.toggle(\"started\",t>=item.start);\n  row.classList.toggle(\"finished\",item.finish!=null&&t>=item.finish);\n  row.classList.toggle(\"current\",t>=item.start&&(item.finish==null||t<item.finish));\n  const line=row.querySelector(\".route-line\");\n  if(line)line.style.left=(portion*100).toFixed(2)+\"%\";\n }\n}\nfunction toggleReplay(){\n if(replay.playing){replay.playing=false;updateReplayUI();return}\n if(replay.time>=replay.end)replay.time=0;\n replay.playing=true;replay.last=performance.now();updateReplayUI();\n}\nfunction routeAll(){replay.playing=false;replay.time=replay.end;updateReplayUI()}\nfunction ticks(){\n if(!replay.playing)return;\n const now=performance.now(),dt=Math.min(250,Math.max(0,now-replay.last));\n replay.last=now;replay.time=Math.min(replay.end,replay.time+dt*replay.speed);\n if(replay.time>=replay.end)replay.playing=false;\n updateReplayUI();\n}\nfunction reportView(){\n const s=state?.session||{},sites=s.results?.sites||[];\n if(!Array.isArray(sites)||!sites.length)return \"\";\n const good=sites.filter(x=>x.status===\"fetched\"),blocked=sites.filter(x=>[\"blocked\",\"unavailable\",\"http_error\"].includes(x.status));\n let html='<section class=\"card\" style=\"margin-top:20px\" id=\"resultCard\"><div class=\"card-head\"><div><div class=\"eyebrow\" style=\"margin-bottom:7px\">자동 조사 결과</div><h2>어떤 사이트를 읽을 수 있었을까요?</h2><p>경쟁사와 유통사 정보는 여기에 모았습니다. 조사 전에 따로 설정할 필요가 없습니다.</p></div><span class=\"pill\">조사 완료</span></div>';\n html+='<div class=\"notice\" style=\"margin-top:16px\"><strong>이번 실험에서 정한 조건</strong><div class=\"connection\" style=\"margin-top:9px\">'+[\n  [\"상품 분야\",s.context?.product_categ" +
"ory||s.product_segment||\"미정\"],\n  [\"세부 유형\",s.context?.product_subcategory||\"지정 없음\"],\n  [\"용량·크기·규격\",Array.isArray(s.context?.product_specs)&&s.context.product_specs.length?s.context.product_specs.join(\", \"):\"지정 없음\"],\n  [\"국가\",s.country||\"미정\"]\n ].map(([label,value])=>'<div class=\"connection-item\"><label>'+esc(label)+'</label><strong>'+short(value,120)+'</strong></div>').join(\"\")+'</div></div>';\n html+='<div class=\"stats\"><div class=\"stat\"><strong>'+sites.length+'</strong><span>살펴본 사이트</span></div><div class=\"stat\"><strong>'+good.length+'</strong><span>읽기 성공</span></div><div class=\"stat\"><strong>'+blocked.length+'</strong><span>접근 제한·실패</span></div></div>';\n for(const kind of [\"official\",\"competitor\",\"retailer\"]){\n  const filtered=sites.filter((s,i)=>(s.siteKind||(i===0?\"official\":\"retailer\"))===kind);\n  if(!filtered.length)continue;\n  html+='<div class=\"report-group\"><h3>'+esc(roleTitle(kind))+'</h3><span class=\"pill gray\">'+filtered.length+'곳</span></div>';\n  for(const site of filtered){\n   const faded=[\"blocked\",\"unavailable\",\"http_error\"].includes(site.status);\n   html+='<div class=\"site-row '+(faded?\"blocked\":\"\")+'\"><div><h4>'+short(site.siteName||site.host,120)+'</h4><a href=\"'+esc(site.url)+'\" rel=\"noopener noreferrer\" target=\"_blank\">'+short(site.url,160)+' ↗</a>';\n   html+='<p>'+(site.title?short(site.title,150):short(site.notes?.[0]||\"확인 가능한 상품 정보를 점검했습니다.\",140))+'</p>';\n   if(site.products?.length)html+='<p>발견한 상품 정보: '+site.products.slice(0,3).map(x=>short(x.name,65)).join(\" · \")+'</p>';\n   if(site.matchedPreferences?.length)html+='<p>에이전트 선호에 맞는 표현: '+site.matchedPreferences.map(x=>short(x,40)).join(\", \")+'</p>';\n   html+='</div><div class=\"site-right\"><span class=\"site-tag '+siteStatusClass(site.status)+'\">'+esc(siteState(site.status))+'</span>';\n   if(Number.i" +
"sFinite(Number(site.elapsedMs)))html+='<div class=\"duration\">'+fmt(site.elapsedMs)+'</div>';\n   html+='</div></div>';\n  }\n }\n const kindData=sites.filter(x=>x.siteKind===\"competitor\").length;\n if(!kindData)html+='<div class=\"notice warning\" style=\"margin-top:18px\">이 상품군의 경쟁사 공식몰은 아직 신뢰할 수 있는 자동 후보가 없어 추가하지 않았습니다. 임의 사이트를 경쟁사로 표시하지 않습니다. 유통사 검색 경로만 확인했습니다.</div>';\n html+='<div class=\"notice warning\" style=\"margin-top:21px\">이 결과는 공개 웹페이지에서 확인한 정보의 접근성과 구조를 보여줍니다. 점수나 접근 성공 여부는 실제 소비자가 선택할 브랜드·판매처를 뜻하지 않습니다.</div></section>';\n return html;\n}\nfunction traceView(events){\n let html='<section class=\"card\" style=\"margin-top:20px\"><div class=\"card-head\"><div><h3>진행 과정 한눈에</h3><p>중요한 변화만 먼저 보여드립니다. 전체 기록은 펼쳐서 확인하세요.</p></div><span class=\"pill gray\">'+events.length+'건 기록</span></div>';\n html+=summaryEvents(events);\n html+='<details><summary>상세 진행 기록 '+events.length+'건 펼쳐보기</summary><div class=\"inside\">';\n if(!events.length)html+='<div class=\"muted small\">아직 기록이 없습니다.</div>';\n for(const event of events){\n  html+='<div class=\"event\"><time>'+esc(new Date(event.created_at).toLocaleTimeString(\"ko-KR\"))+'</time><strong>'+esc(eventTitle(event.kind))+'</strong><div class=\"event-data\">'+eventDetail(event)+'</div></div>';\n }\n html+='</div></details></section>';return html;\n}\nfunction detailsView(){\n const s=state?.session||{},events=state?.events||[],connected=!!s.context,done=s.status===\"completed\",working=s.status===\"running\";\n let html='<div class=\"lead\"><div class=\"eyebrow\">내 쇼핑 실험</div><div class=\"card-head\" style=\"margin:0\"><div><h2>'+short(s.product_segment||\"쇼핑몰 조사\",120)+'</h2><p>'+(connected?esc(s.country||\"KR\"):\"국가 확인 전\")+' · '+(connected?esc(s.agent_name||\"개인 에이전트\")+' 연결됨':\"에이전트 연결 대기\")+'</p></div><button class=\"btn secondary compact\" id=\"newBtn\">＋ 새로 시작</button></div></div>';\n c" +
"onst status=done?\"조사 완료, 결과를 확인해 주세요\":working?\"웹사이트 자동 조사 중\":\"개인 에이전트 연결을 기다리고 있습니다\";\n html+='<div class=\"notice\"><div class=\"status-line\"><span class=\"status-light '+(done?\"done\":working?\"working\":\"\")+'\"></span><strong>'+status+'</strong></div></div>';\n html+='<div class=\"steps\"><span>① 사이트 준비 ✓</span><i>→</i><span>② '+(connected?\"에이전트 연결 ✓\":\"에이전트 연결\")+'</span><i>→</i><span>③ '+(done?\"자동 조사 완료 ✓\":working?\"자동 조사 중\":\"자동 조사\")+'</span><i>→</i><span>④ '+(done?\"결과 보기 ✓\":\"결과 보기\")+'</span></div>';\n if(!connected){\n  html+='<section class=\"card\"><div class=\"card-head\"><div><h3>사용 중인 개인 에이전트를 연결하세요</h3><p>에이전트가 이번 실험의 상품·세부 유형·용량·국가를 확인해 보내면 자동 진행됩니다.</p></div><div class=\"tag-no\">02</div></div>';\n  html+='<div class=\"codebox\" id=\"agentPrompt\">'+esc(promptText())+'</div>';\n  html+='<div class=\"actions\"><button class=\"btn\" id=\"copyPrompt\">에이전트에 보낼 안내문 복사</button><a class=\"btn secondary\" href=\"/skill.md\" target=\"_blank\" rel=\"noopener\">연결 방법 자세히</a></div>';\n  html+='<details><summary>에이전트가 직접 연결되지 않나요? 수동으로 전달하기</summary><div class=\"inside\"><p class=\"hint\">에이전트가 승인받아 만든 쇼핑 조건 JSON만 입력하세요. 개인 메일·주소·결제정보는 넣지 않습니다.</p><textarea id=\"pasteContext\" placeholder='+\"'\"+'{\"product_category\":\"상품 분야\",\"product_subcategory\":\"세부 유형\",\"product_specs\":[\"용량·크기 등\"],\"country\":\"KR\",\"shopping_goal\":\"이번 상품 비교\"}'+\"'\"+'></textarea><label>사용한 에이전트</label><select id=\"agentName\"><option>OpenClaw</option><option>Instinct</option><option>Pickle</option><option>ChatGPT</option><option>Claude</option><option>기타</option></select><div class=\"actions\"><button class=\"btn\" id=\"sendContext\">내용 전달하고 자동 조사</button></div></div></details>';\n  html+='<p class=\"privacy\">◇ 연결 전에는 이메일·일정 등 민감한 원문을 보내지 않고 필요한 쇼핑 정보만 사용자 승인 후 전달합니다.</p></section>';\n }else{\n  html+='<section class=\"card\"><div class=\"card-head\"><div><h3>에이전트 연결 완료</" +
"h3><p>전달된 쇼핑 정보를 바탕으로 자동 조사가 시작되었습니다.</p></div><span class=\"pill\">✓ 연결됨</span></div>';\n  html+='<div class=\"connection\">'+Object.entries(s.context||{}).slice(0,5).map(([k,v])=>'<div class=\"connection-item\"><label>'+esc(keyContext(k))+'</label><strong>'+short(Array.isArray(v)?v.join(\", \"):v,120)+'</strong></div>').join(\"\")+'</div></section>';\n }\n if(connected||events.some(x=>x.kind===\"site_opened\")){\n  html+=replayView();\n }else{\n  html+='<section class=\"card\" style=\"margin-top:19px\"><h3>사이트 조사 화면</h3><div class=\"notice\" style=\"margin-top:13px\">에이전트가 연결되면 사이트의 방문 순서와 처리 시간을 영상처럼 재생할 수 있습니다.</div></section>';\n }\n if(done)html+=reportView();\n else if(connected)html+='<section class=\"card\" style=\"margin-top:19px\"><h3>결과 보고서</h3><p class=\"muted small\" style=\"margin-top:10px\">조사가 끝나면 자사몰, 경쟁사, 유통사별 결과가 이곳에 자동으로 정리됩니다.</p></section>';\n html+=traceView(events);\n html+='<div class=\"notice warning\" style=\"margin-top:20px\">현재는 사이트의 공개 웹문서 한 페이지와 상품정보를 자동으로 확인하는 파일럿입니다. 화면에서 보이는 움직임은 실제 접근 기록을 바탕으로 만든 재생 화면이며, 브라우저 클릭 영상이나 자율 구매 결정 영상은 아닙니다.</div>';\n return html;\n}\nfunction paint(){\n root.innerHTML=(err?'<div class=\"notice error\">'+esc(err)+'</div>':\"\")+(notice?'<div class=\"notice\">'+esc(notice)+'</div>':\"\")+(sessionId?detailsView():startView());\n $id(\"startForm\")?.addEventListener(\"submit\",createSession);\n $id(\"newBtn\")?.addEventListener(\"click\",newExperiment);\n $id(\"copyPrompt\")?.addEventListener(\"click\",()=>copy(promptText()));\n $id(\"sendContext\")?.addEventListener(\"click\",sendPasted);\n\n $id(\"routePlay\")?.addEventListener(\"click\",toggleReplay);\n $id(\"routeAll\")?.addEventListener(\"click\",routeAll);\n $id(\"routeSeek\")?.addEventListener(\"input\",e=>{replay.playing=false;replay.time=Number(e.target.value)/1000*replay.end;updateReplayUI()});\n $id(\"routeSpeed\")?.addEventListener(\"input\"" +
",e=>{replay.speed=Number(e.target.value);updateReplayUI()});\n if($id(\"routeLab\")){if(!replay.playing&&replay.time===0&&state?.session?.status===\"completed\")replay.time=replay.end;updateReplayUI()}\n}\nfunction copy(value){\n navigator.clipboard.writeText(value).then(()=>{notice=\"안내문을 복사했습니다. 에이전트에 붙여넣어 주세요.\";paint()}).catch(()=>window.prompt(\"아래 내용을 복사해 주세요.\",value));\n}\nasync function createSession(ev){\n ev.preventDefault();if(busy)return;\n const data=new FormData(ev.currentTarget),url=String(data.get(\"site\")||\"\").trim();\n if(!data.get(\"approved\")){err=\"안내 내용을 읽고 동의해 주세요.\";paint();return}\n if(!url){err=\"쇼핑몰 주소를 입력해 주세요.\";paint();return}\n busy=true;err=\"\";notice=\"\";\n try{\n  const r=await api(\"/api/lab/sessions\",\"POST\",{sites:[url],privacyApproved:true});\n  sessionId=r.session.id;handoffToken=r.handoffToken;\n  localStorage.setItem(\"acl_lab_id\",sessionId);localStorage.setItem(\"acl_lab_secret\",handoffToken);\n  state={session:r.session,events:[]};replay.time=0;replay.playing=false;\n  await refresh();\n }catch(ex){err=ex.message;paint()}finally{busy=false}\n}\nasync function refresh(){\n if(!sessionId)return;\n try{\n  const n=await api(\"/api/lab/sessions/\"+sessionId),changed=JSON.stringify(n)!==JSON.stringify(state);\n  state=n;const hadError=!!err;err=\"\";\n  if(changed||hadError)paint();\n }catch(ex){\n  err=ex.message;\n  if(/expired|not found/i.test(ex.message)){\n   sessionId=\"\";handoffToken=\"\";state=null;\n   localStorage.removeItem(\"acl_lab_id\");localStorage.removeItem(\"acl_lab_secret\");\n  }\n  paint();\n }\n}\nasync function sendPasted(){\n const input=$id(\"pasteContext\"),value=input?.value||\"\";\n if(!value){err=\"에이전트가 만든 내용을 먼저 붙여넣어 주세요.\";paint();return}\n try{\n  const data=JSON.parse(value),context=data.context||data,agent=$id(\"agentName\")?.value||\"개인 에이전트\";\n  const r=await api(\"/api/lab/" +
"context\",\"POST\",{session_id:sessionId,session_token:handoffToken,agent_name:agent,consent:true,context});\n  notice=r.autoStarted?\"연결 완료! 웹사이트 자동 조사가 시작됐습니다.\":\"에이전트 정보가 전달됐습니다.\";\n  replay.time=0;await refresh();\n }catch(ex){err=ex.message;paint()}\n}\nasync function sendSample(){\n if(!confirm(\"실제 개인 정보가 아닌 예시 쇼핑 정보를 전송하고 자동 분석을 테스트할까요?\"))return;\n try{\n  const r=await api(\"/api/lab/context\",\"POST\",{session_id:sessionId,session_token:handoffToken,agent_name:\"테스트용 예시 (실제 에이전트 아님)\",consent:true,context:{shopping_goal:\"온라인 쇼핑몰 공개 상품 정보 점검\",preferences:[\"품질\",\"가격\",\"빠른 배송\"],must_haves:[\"상품 정보가 명확함\"]}});\n  notice=r.autoStarted?\"예시 정보로 자동 조사가 시작됐습니다.\":\"예시 정보가 전달됐습니다.\";\n  replay.time=0;await refresh();\n }catch(ex){err=ex.message;paint()}\n}\nfunction newExperiment(){\n if(!confirm(\"새로운 조사를 시작할까요? 기존 결과는 이 브라우저에서 자동으로 다시 열리지 않습니다.\"))return;\n sessionId=\"\";handoffToken=\"\";state=null;err=\"\";notice=\"\";replay.playing=false;replay.time=0;\n localStorage.removeItem(\"acl_lab_id\");localStorage.removeItem(\"acl_lab_secret\");\n paint();window.scrollTo(0,0);\n}\nif(sessionId)refresh();else paint();\nsetInterval(()=>{ticks();if(sessionId&&document.visibilityState===\"visible\"&&state&&[\"waiting_context\",\"running\",\"ready\"].includes(state.session.status)&&!busy){\n if(!refresh._last||Date.now()-refresh._last>2600){refresh._last=Date.now();refresh()}\n}},80);\n})();\n</script></body></html>";
const PORT = Number(Bun.env.PORT || "3000");
const url = Bun.env.DATABASE_URL || "";
const db = url ? new SQL(url) : null;
let ready = false;
let initPromise = null;
async function ensureDb() {
  if (!db) throw Error("DATABASE_URL not configured");
  if (ready) return;
  if (!initPromise) initPromise = (async () => {
    await db.unsafe("CREATE TABLE IF NOT EXISTS acl_studies (id text primary key, owner_hash text not null, own_brand text not null, category text not null, official_url text, competitors jsonb not null, countries jsonb not null, created_at timestamptz default now())");
    await db.unsafe("CREATE TABLE IF NOT EXISTS acl_offers (id text primary key, study_id text not null references acl_studies(id) on delete cascade, brand text not null, product text not null, country text not null, channel text not null, price numeric, currency text, rating numeric, source_url text, created_at timestamptz default now())");
    await db.unsafe("CREATE TABLE IF NOT EXISTS acl_runs (id text primary key, study_id text not null references acl_studies(id) on delete cascade, country text not null, persona text not null, scenario text not null, status text not null, winner_brand text, trace jsonb not null, created_at timestamptz default now())");
    await db.unsafe("CREATE INDEX IF NOT EXISTS acl_studies_owner_idx ON acl_studies(owner_hash)");
    await db.unsafe("CREATE INDEX IF NOT EXISTS acl_runs_study_idx ON acl_runs(study_id)");
    await db.unsafe("CREATE TABLE IF NOT EXISTS acl_feedback (id text primary key, owner_hash text not null, score integer not null, interest text not null, price_band text not null, note text, created_at timestamptz default now())");
    await db.unsafe("CREATE INDEX IF NOT EXISTS acl_feedback_owner_idx ON acl_feedback(owner_hash)");

    await db.unsafe("CREATE TABLE IF NOT EXISTS acl_invites (id text primary key, code_hash text not null unique, source text not null default 'founder', parent_owner_hash text, used_count integer not null default 0, max_uses integer not null default 1, created_at timestamptz not null default now(), expires_at timestamptz)");
    await db.unsafe("CREATE INDEX IF NOT EXISTS acl_invites_parent_idx ON acl_invites(parent_owner_hash)");
    await db.unsafe("CREATE TABLE IF NOT EXISTS acl_members (owner_hash text primary key, invite_id text not null references acl_invites(id), referred_by_owner text, joined_at timestamptz not null default now())");
    await db.unsafe("ALTER TABLE acl_members ADD COLUMN IF NOT EXISTS email text");
    await db.unsafe("ALTER TABLE acl_members ADD COLUMN IF NOT EXISTS marketing_opt_in boolean NOT NULL DEFAULT false");
    await db.unsafe("ALTER TABLE acl_members ADD COLUMN IF NOT EXISTS terms_accepted_at timestamptz");
    await db.unsafe("CREATE UNIQUE INDEX IF NOT EXISTS acl_members_email_unique ON acl_members (lower(email)) WHERE email IS NOT NULL");
    await db.unsafe("CREATE TABLE IF NOT EXISTS acl_waitlist (id text primary key, email text not null, marketing_opt_in boolean not null default false, created_at timestamptz not null default now())");
    await db.unsafe("CREATE UNIQUE INDEX IF NOT EXISTS acl_waitlist_email_unique ON acl_waitlist (lower(email))");
    await db.unsafe("CREATE TABLE IF NOT EXISTS acl_lab_sessions (id text primary key, owner_hash text not null, handoff_hash text not null, product_segment text not null, country text not null, sites jsonb not null, context jsonb, agent_name text, context_received_at timestamptz, status text not null default 'waiting_context', results jsonb, run_count integer not null default 0, created_at timestamptz not null default now(), expires_at timestamptz not null default now()+interval '7 days', completed_at timestamptz)");
    await db.unsafe("CREATE INDEX IF NOT EXISTS acl_lab_sessions_owner_idx ON acl_lab_sessions(owner_hash,created_at DESC)");
    await db.unsafe("CREATE TABLE IF NOT EXISTS acl_lab_events (id text primary key, session_id text not null references acl_lab_sessions(id) on delete cascade, kind text not null, detail jsonb not null default '{}', created_at timestamptz not null default now())");
    await db.unsafe("CREATE INDEX IF NOT EXISTS acl_lab_events_session_idx ON acl_lab_events(session_id,created_at)");
    await db.unsafe("ALTER TABLE acl_lab_sessions ADD COLUMN IF NOT EXISTS site_roles jsonb");
    ready = true;
  })().catch(e => { initPromise=null; throw e; });
  await initPromise;
}
const headers={"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","referrer-policy":"no-referrer"};
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers})}
function error(message,status=400){return json({error:message},status)}
function safe(s,n=120){return String(s||"").trim().slice(0,n)}
function parseJsonArray(v){if(Array.isArray(v))return v;try{return JSON.parse(v)}catch{return []}}

async function hashString(value){const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value));return Array.from(new Uint8Array(buf),b=>b.toString(16).padStart(2,"0")).join("")}
function makeInviteCode(){const alphabet="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";const bytes=crypto.getRandomValues(new Uint8Array(16));return "ACL-"+Array.from(bytes,b=>alphabet[b%alphabet.length]).join("").match(/.{4}/g).join("-")}
const PILOT_MEMBER_CAP=40;
function normalizeEmail(v){return String(v||'').trim().toLowerCase().slice(0,255)}
function validEmail(v){return v.length<=254 && /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/.test(v)}

function cleanCountries(raw){let a=String(raw||"KR").split(",").map(x=>x.trim().toUpperCase()).filter(x=>/^[A-Z]{2}$/.test(x));return [...new Set(a)].slice(0,3)}
function validWeb(v){if(!v)return "";try{const u=new URL(v);return u.protocol==="https:"?u.toString().slice(0,500):""}catch{return ""}}
async function owner(req){let key=req.headers.get("x-workspace-key")||"";if(key.length<32||key.length>200)throw Error("Missing workspace token");const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(key));return [...new Uint8Array(bytes)].map(x=>x.toString(16).padStart(2,"0")).join("")}
async function input(req){let size=Number(req.headers.get("content-length")||0);if(size>25000)throw Error("Request body too large");return await req.json()}
async function getStudy(id,hash){let rs=await db.unsafe("SELECT * FROM acl_studies WHERE id=$1 AND owner_hash=$2",[id,hash]);if(!rs.length)throw Error("Study not found");return rs[0]}
async function getOffers(id){return await db.unsafe("SELECT * FROM acl_offers WHERE study_id=$1 ORDER BY created_at ASC",[id])}
async function getRuns(id){return await db.unsafe("SELECT * FROM acl_runs WHERE study_id=$1 ORDER BY created_at DESC LIMIT 250",[id])}

function labJson(v,fallback){if(typeof v==="string"){try{return JSON.parse(v)}catch{return fallback}}return v===null||v===undefined?fallback:v}
function labSites(raw){
 if(!Array.isArray(raw)||raw.length<1||raw.length>6)throw Error("Choose 1–6 public HTTPS URLs");
 const sites=raw.map(s=>{
  if(typeof s!=="string"||s.length>600)throw Error("Invalid website URL");
  let u;try{u=new URL(s)}catch{throw Error("Invalid website URL")}
  const h=u.hostname.toLowerCase();
  if(u.protocol!=="https:"||u.username||u.password||(u.port&&u.port!=="443")||!h.includes(".")||! /^[a-z0-9.-]+$/.test(h)||h.includes("..")||/^\d+\.\d+\.\d+\.\d+$/.test(h)||/\.(local|internal|localhost|test|example)$/.test(h))throw Error("Please use public HTTPS websites, not internal addresses");
  u.hash="";return u.toString();
 });
 if(new Set(sites).size!==sites.length)throw Error("Please enter different sites");
 return sites;
}

function labDiscovery(url,rawCategory,country,detail={}){
 const primary=labSites([url])[0],host=new URL(primary).hostname.toLowerCase();
 let segment=safe(rawCategory,120);
 const kinds=[
  {key:"baby",pattern:/(기저귀|diaper|napp|huggies|momq|pampers|mamypoko|하기스|마미포코|팸퍼스)/i,label:"아기 기저귀"},
  {key:"laundry",pattern:/(세탁기|washing machine|washer|laundry appliance)/i,label:"세탁기"},
  {key:"phones",pattern:/(스마트폰|휴대폰|smartphone|mobile phone)/i,label:"스마트폰"},
  {key:"beauty",pattern:/(화장품|스킨케어|skin ?care|cosmetics|beauty|serum)/i,label:"스킨케어"},
  {key:"shoes",pattern:/(운동화|러닝화|running shoe|sneaker|footwear)/i,label:"운동화"},
  {key:"coffee",pattern:/(커피머신|coffee machine|espresso maker)/i,label:"커피머신"},
  {key:"pet",pattern:/(반려동물|사료|pet food|dog food|cat food)/i,label:"반려동물 사료"},
  {key:"refrigerator",pattern:/(냉장고|refrigerator|fridge)/i,label:"냉장고"},
  {key:"air",pattern:/(에어컨|air conditioner|air conditioning)/i,label:"에어컨"},
  {key:"vacuum",pattern:/(청소기|vacuum cleaner|robot vacuum)/i,label:"청소기"},
  {key:"laptop",pattern:/(노트북|laptop|macbook|notebook computer)/i,label:"노트북"},
  {key:"television",pattern:/(텔레비전|television|\bTV\b)/i,label:"TV"},
  {key:"furniture",pattern:/(가구|소파|침대|mattress|sofa|furniture)/i,label:"가구"},
  {key:"fashion",pattern:/(옷|패션|의류|fashion|clothing|apparel)/i,label:"의류"},
  {key:"food",pattern:/(식품|과자|간식|food|snack|grocer)/i,label:"식품"},
  {key:"hotel",pattern:/(호텔|숙박|hotel|accommodation)/i,label:"호텔·숙박"},
  {key:"travel",pattern:/(항공권|비행기|flight|airline|travel booking)/i,label:"항공·여행"},
  {key:"wellness",pattern:/(건강관리|fitness|exercise|health app)/i,label:"운동·건강 관리"}
 ];
 let topic=kinds.find(x=>x.pattern.test(segment+" "+host));
 if(!topic&&/(^|\.)momq\.co\.kr$|(^|\.)pampers\.co\.kr$|(^|\.)mamypoko\.co\.kr$/.test(host))topic=kinds[0];
 if(!segment||segment.length>42&&topic)segment=topic?.label||"상품·서비스";
 const catalogs={
  baby:[
   {id:"huggies",host:/momq\.co\.kr|yuhan-kimberly/,name:"하기스 · 맘큐",url:"https://www.momq.co.kr/",kind:"competitor"},
   {id:"pampers",host:/pampers/,name:"팸퍼스 공식 사이트",url:"https://www.pampers.co.kr/",kind:"competitor"},
   {id:"mamypoko",host:/mamypoko/,name:"마미포코 공식 사이트",url:"https://mamypoko.co.kr/product/",kind:"competitor"}
  ],
  laundry:[
   {id:"lg",host:/lge\.co\.kr|lg\.com/,name:"LG전자 공식 사이트",url:"https://www.lge.co.kr/",kind:"competitor"},
   {id:"samsung",host:/samsung\.com/,name:"삼성전자 공식 사이트",url:"https://www.samsung.com/sec/",kind:"competitor"}
  ],
  phones:[
   {id:"samsung",host:/samsung\.com/,name:"삼성전자 공식 사이트",url:"https://www.samsung.com/sec/",kind:"competitor"},
   {id:"apple",host:/apple\.com/,name:"Apple 공식 사이트",url:"https://www.apple.com/kr/",kind:"competitor"}
  ]
 };
 const entries=country==="KR"?(catalogs[topic?.key]||[]):[];
 const own=entries.find(x=>x.host.test(host));
 const competitors=entries.filter(x=>x!==own).slice(0,2).map(x=>({
  name:x.name,url:x.url,kind:"competitor",siteType:"브랜드 공식 사이트 (직접 결제 가능 여부는 별도 확인)",source:"사전 등록된 후보 · 실시간 검색 아님"
 }));
 const base=topic?.key==="baby"?(own?.id==="pampers"?"팸퍼스 기저귀":own?.id==="mamypoko"?"마미포코 기저귀":"기저귀"):segment;
 const subtype=safe(detail?.product_subcategory,70);
 const specs=(Array.isArray(detail?.product_specs)?detail.product_specs:[]).slice(0,3).map(s=>safe(s,35)).filter(Boolean);
 const terms=[base,subtype,...specs].filter(Boolean).join(" ").slice(0,150);
 const query=encodeURIComponent(terms);
 const configs={
  KR:[
   {name:"쿠팡",url:"https://www.coupang.com/np/search?q="+query},
   {name:"네이버쇼핑",url:"https://search.shopping.naver.com/search/all?query="+query},
   {name:"G마켓",url:"https://www.gmarket.co.kr/n/search?keyword="+query}
  ],
  US:[
   {name:"Walmart",url:"https://www.walmart.com/search?q="+query},
   {name:"Target",url:"https://www.target.com/s?searchTerm="+query},
   {name:"eBay",url:"https://www.ebay.com/sch/i.html?_nkw="+query}
  ],
  JP:[
   {name:"라쿠텐",url:"https://search.rakuten.co.jp/search/mall/"+query+"/"},
   {name:"Yahoo! 쇼핑",url:"https://shopping.yahoo.co.jp/search?p="+query},
   {name:"Amazon 일본",url:"https://www.amazon.co.jp/s?k="+query}
  ],
  GB:[
   {name:"eBay 영국",url:"https://www.ebay.co.uk/sch/i.html?_nkw="+query},
   {name:"Argos",url:"https://www.argos.co.uk/search/"+query+"/"},
   {name:"Amazon 영국",url:"https://www.amazon.co.uk/s?k="+query}
  ],
  DE:[{name:"Otto",url:"https://www.otto.de/suche/"+query+"/"},{name:"eBay 독일",url:"https://www.ebay.de/sch/i.html?_nkw="+query},{name:"Amazon 독일",url:"https://www.amazon.de/s?k="+query}],
  FR:[{name:"Cdiscount",url:"https://www.cdiscount.com/search/10/"+query+".html"},{name:"Amazon 프랑스",url:"https://www.amazon.fr/s?k="+query},{name:"eBay 프랑스",url:"https://www.ebay.fr/sch/i.html?_nkw="+query}],
  AU:[{name:"Kmart",url:"https://www.kmart.com.au/search/?searchTerm="+query},{name:"eBay 호주",url:"https://www.ebay.com.au/sch/i.html?_nkw="+query},{name:"Amazon 호주",url:"https://www.amazon.com.au/s?k="+query}],
  SG:[{name:"Lazada",url:"https://www.lazada.sg/catalog/?q="+query},{name:"Shopee",url:"https://shopee.sg/search?keyword="+query},{name:"Amazon 싱가포르",url:"https://www.amazon.sg/s?k="+query}],
  CN:[{name:"JD",url:"https://search.jd.com/Search?keyword="+query}]
 };
 const retailers=(configs[country]||[]).slice(0,3).map(x=>({...x,kind:"retailer",siteType:"유통사 검색 결과 페이지",source:"국가별 검색 URL 구성 · 상품 결과 미검증"}));
 return {
  official:{url:primary,name:own?.name||host,kind:"official",siteType:"입력한 자사몰"},
  productSegment:segment,country,competitors,retailers,
  method:entries.length?"등록된 업종별 경쟁사 후보 + 국가별 유통사 검색":"국가별 유통사 검색",
  isLiveSearch:false,
  note:entries.length?"공식 사이트 후보는 사전 등록 목록입니다. 실시간 검색이나 가격 검증은 수행하지 않습니다.":"이 업종의 경쟁사 공식 사이트는 아직 자동 확정하지 않습니다. 유통사 검색 페이지를 조사하고 공식 경쟁몰 목록은 없는 그대로 표시합니다."
 };
}



function resolveMarket(v,fallback="KR"){
 const value=String(v==null?"":v).trim().toLowerCase();
 if(!value)return fallback;
 const names={
  "한국":"KR","대한민국":"KR","south korea":"KR","korea":"KR",
  "미국":"US","united states":"US","usa":"US",
  "일본":"JP","japan":"JP",
  "영국":"GB","united kingdom":"GB","uk":"GB",
  "독일":"DE","germany":"DE","프랑스":"FR","france":"FR",
  "중국":"CN","china":"CN","싱가포르":"SG","singapore":"SG","호주":"AU","australia":"AU"
 };
 const country=names[value]||value.toUpperCase();
 if(!/^[A-Z]{2}$/.test(country))throw Error("Invalid country code");
 return country;
}

function labInferCategoryFromAgent(context){
 const input=[context.product_category,context.product_subcategory,context.shopping_goal,...(Array.isArray(context.product_specs)?context.product_specs:[]),...(Array.isArray(context.brands)?context.brands:[]),...(Array.isArray(context.preferences)?context.preferences:[])].filter(x=>typeof x==="string").join(" ").slice(0,500);
 const matches=[
  [/(기저귀|diaper|nappy|huggies|pampers)/i,"아기 기저귀"],
  [/(세탁기|washing machine|washer)/i,"세탁기"],
  [/(냉장고|refrigerator|fridge)/i,"냉장고"],
  [/(에어컨|air conditioner)/i,"에어컨"],
  [/(청소기|vacuum)/i,"청소기"],
  [/(노트북|laptop|macbook)/i,"노트북"],
  [/(스마트폰|smartphone|mobile phone)/i,"스마트폰"],
  [/(스킨케어|화장품|skin care|serum|cosmetics)/i,"스킨케어"],
  [/(운동화|러닝화|running shoe|sneaker)/i,"운동화"],
  [/(커피머신|coffee machine|espresso machine)/i,"커피머신"],
  [/(반려동물 사료|pet food|dog food|cat food)/i,"반려동물 사료"],
  [/(가구|소파|매트리스|furniture|mattress|sofa)/i,"가구"],
  [/(의류|패션|clothing|apparel)/i,"의류"],
  [/(호텔|숙박|hotel|accommodation)/i,"호텔·숙박"],
  [/(항공권|flight booking|airline ticket)/i,"항공·여행"],
  [/(식품|과자|간식|groceries|snacks)/i,"식품"]
 ];
 return matches.find(x=>x[0].test(input))?.[1]||"";
}

function labContext(v){
 if(!v||typeof v!=="object"||Array.isArray(v))throw Error("Context must be a JSON object");
 const c={};
 for(const k of ["shopping_goal","product_category","product_subcategory","product_specs","country","budget","preferences","must_haves","avoid","brands","notes"]){
  const x=v[k];
  if(typeof x==="string")c[k]=safe(x,200);
  else if(Array.isArray(x))c[k]=x.slice(0,8).filter(y=>typeof y==="string").map(y=>safe(y,120));
 }
 const t=JSON.stringify(c);
 if(!Object.keys(c).length||t.length>2500)throw Error("Send a short shopping Context (not raw personal memory)");
 if(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(t)||/\b(?:\d[ -]*?){13,16}\b/.test(t))throw Error("Remove email and payment card numbers from Context");
 return c;
}
async function labEvent(id,kind,detail={}){
 await db.unsafe("INSERT INTO acl_lab_events (id,session_id,kind,detail) VALUES ($1,$2,$3,$4::jsonb)",[crypto.randomUUID(),id,kind,JSON.stringify(detail)]);
}
function labStrip(s){return String(s||"").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi," ").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi," ").replace(/<[^>]*>/g," ").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/\s+/g," ").trim()}
function labMeta(html,key){
 const tags=html.match(/<meta\b[^>]*>/gi)||[];
 for(const tag of tags){if(!tag.toLowerCase().includes(key.toLowerCase()))continue;const v=tag.match(/\bcontent\s*=\s*["']([^"']+)["']/i);if(v)return v[1].slice(0,240)}
 return "";
}
function labProducts(html){
 const out=[];const blocks=[...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].slice(0,12);
 function visit(v,n){if(n>4||!v||typeof v!=="object")return;if(Array.isArray(v)){v.slice(0,12).forEach(x=>visit(x,n+1));return}if(String(v["@type"]||"").toLowerCase().includes("product")){const o=Array.isArray(v.offers)?v.offers[0]||{}:v.offers||{};out.push({name:safe(v.name,120),price:safe(o.price,35),currency:safe(o.priceCurrency,6),availability:safe(o.availability,100).split("/").pop()})}if(v["@graph"])visit(v["@graph"],n+1)}
 for(const b of blocks){try{visit(JSON.parse(b[1]),0)}catch{}}
 return out.slice(0,5);
}
function labPublicIP(s){
 if(!/^\d+\.\d+\.\d+\.\d+$/.test(s))return false;
 const a=s.split(".").map(Number);
 if(a.some(x=>x>255)||a[0]===0||a[0]===10||a[0]===127||a[0]>=224||a[0]===169&&a[1]===254||a[0]===172&&a[1]>=16&&a[1]<=31||a[0]===192&&a[1]===168||a[0]===100&&a[1]>=64&&a[1]<=127||a[0]===192&&a[1]===0||a[0]===198&&[18,19].includes(a[1])||a[0]===198&&a[1]===51&&a[2]===100||a[0]===203&&a[1]===0&&a[2]===113)return false;
 return true;
}
async function labProbe(url,profile){
 const host=new URL(url).hostname;
 try{
  const dns=await import("node:dns/promises");const ipv4=await dns.resolve4(host);
  if(!ipv4.length||ipv4.some(x=>!labPublicIP(x)))throw Error("Public DNS validation failed");
  const resp=await fetch(url,{redirect:"manual",signal:AbortSignal.timeout(10000),headers:{"user-agent":"AgentCommerceLabPilot/0.1","accept":"text/html"}});
  if(resp.status>=300&&resp.status<400)return {url,host,status:"redirect",httpStatus:resp.status,score:null,notes:["Redirect not followed in this prototype"]};
  if(!resp.ok)return {url,host,status:[401,403,429].includes(resp.status)?"blocked":"http_error",httpStatus:resp.status,score:null,notes:["HTTP "+resp.status]};
  if(!/html/i.test(resp.headers.get("content-type")||""))return {url,host,status:"non_html",httpStatus:resp.status,score:null,notes:["Non-HTML response"]};
  const chunks=[],reader=resp.body?.getReader();let size=0;
  if(reader){while(true){const a=await reader.read();if(a.done)break;chunks.push(a.value);size+=a.value.length;if(size>350000){await reader.cancel();break}}}
  const bytes=new Uint8Array(Math.min(size,350000));let off=0;
  for(const x of chunks){const count=Math.min(x.length,bytes.length-off);if(count>0)bytes.set(x.subarray(0,count),off);off+=count;if(off>=bytes.length)break}
  const html=new TextDecoder().decode(bytes);
  const title=labStrip(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]).slice(0,160);
  const description=labMeta(html,"description"),products=labProducts(html);
  const terms=[...new Set([profile.product_category,profile.product_subcategory,...(Array.isArray(profile.product_specs)?profile.product_specs:[]),...(Array.isArray(profile.preferences)?profile.preferences:[]),...(Array.isArray(profile.must_haves)?profile.must_haves:[])].filter(x=>typeof x==="string").flatMap(x=>x.toLowerCase().split(/[\s,]+/)).filter(x=>x.length>=2))].slice(0,22);
  const text=labStrip(html).toLowerCase().slice(0,15000);
  const matchedPreferences=terms.filter(t=>text.includes(t)).slice(0,10);
  const score=Math.min(100,(title?12:0)+(description?14:0)+(products.length?32:0)+(products.some(p=>p.price)?28:0)+Math.min(14,matchedPreferences.length*3));
  return {url,host,status:"fetched",httpStatus:resp.status,title,description,products,matchedPreferences,score,bytesInspected:bytes.length,notes:products.length?["Product structured data detected"]:["No Product JSON-LD in inspected HTML"]};
 }catch(ex){return {url,host,status:"unavailable",score:null,notes:[safe(ex?.message||"Could not fetch website",160)]}}
}
async function labExecute(session){
 const startedAt=Date.now();
 try{
  const targets=session.sites||[],roles=labJson(session.site_roles,[]);
  await labEvent(session.id,"inspection_started",{engine:"live-http-site-probe",sites:targets.length,modelCalls:0,concurrency:3});
  const t0=performance.now(),sites=[];
  // At most three site requests in parallel. Each start and completion is recorded.
  const waves=[targets.slice(0,1)];
  for(let i=1;i<targets.length;i+=3)waves.push(targets.slice(i,i+3));
  let offset=0;
  for(let waveIndex=0;waveIndex<waves.length;waveIndex++){
   const wave=waveIndex+1,urls=waves[waveIndex];
   const gathered=await Promise.all(urls.map(async(url,j)=>{
    const startedMs=Math.round(performance.now()-t0),number=offset+j+1;
    await labEvent(session.id,"site_opened",{url,number,wave,startedMs,parallel:true});
    const fetchStart=performance.now();
    const r=await labProbe(url,session.context||{});
    const elapsedMs=Math.max(1,Math.round(performance.now()-fetchStart));
    const finishedMs=Math.round(performance.now()-t0);
    const role=roles.find(x=>x.url===url);
    if(role){r.siteName=role.name;r.siteKind=role.kind;r.siteType=role.siteType}
    r.startedMs=startedMs;r.finishedMs=finishedMs;r.elapsedMs=elapsedMs;r.wave=wave;
    r.inspectedUrl=url;r.inspectedPath=new URL(url).pathname||"/";
    await labEvent(session.id,"site_inspected",{url,number,wave,status:r.status,httpStatus:r.httpStatus||null,productsFound:r.products?.length||0,matchedPreferences:r.matchedPreferences||[],evidenceScore:r.score,startedMs,finishedMs,elapsedMs});
    return r;
   }));
   sites.push(...gathered);
   offset+=urls.length;
  }
  const durationMs=Math.round(performance.now()-t0);
  const ranked=sites.filter(x=>x.score!==null).sort((a,b)=>b.score-a.score);
  const summary={
   mostReadableSite:ranked[0]?.host||null,inspected:sites.length,
   accessible:sites.filter(x=>x.status==="fetched").length,
   blocked:sites.filter(x=>["blocked","unavailable","http_error"].includes(x.status)).length,
   durationMs,concurrency:3,
   meaning:"정보 추출 점수는 공개 페이지의 읽기 쉬움만 나타냅니다. 실제 고객의 구매 의사결정이 아닙니다."
  };
  await labEvent(session.id,"comparison_recorded",summary);
  await db.unsafe("UPDATE acl_lab_sessions SET status='completed',results=$2::jsonb,completed_at=now() WHERE id=$1",[session.id,JSON.stringify({sites,summary,startedAt})]);
 }catch(ex){
  await labEvent(session.id,"error",{message:safe(ex?.message||"Inspection failed",160)}).catch(()=>{});
  await db.unsafe("UPDATE acl_lab_sessions SET status='failed' WHERE id=$1",[session.id]).catch(()=>{});
 }
}

const PERSONAS=[
 ["Value seeker","I want the best value without hidden costs.","Low total price and flexibility"],
 ["Busy parent","The family schedule is packed; keep shopping simple.","Reliability and convenience"],
 ["Frequent traveler","I move between countries and need flexible plans.","Availability across markets"],
 ["Sustainability-focused","I prefer durable products that minimize waste.","Long-term quality"],
 ["Gift buyer","I have an upcoming birthday in my calendar.","Ease of gifting and service"],
 ["Premium buyer","I value a great experience more than the lowest price.","Trust and high quality"],
 ["Accessibility-focused","Simple operation and support matter to me.","Service and usability"],
 ["First-time buyer","I do not know the category well, so reduce risk.","Clear product information"],
 ["Existing customer","My order emails show I already own related products.","Compatibility and support"],
 ["Urgent buyer","My calendar shows a deadline this week.","Availability and fast fulfillment"],
 ["Subscription optimizer","I want to avoid long-term costs and overlapping subscriptions.","Total ownership cost"],
 ["Local shopper","I prefer sellers with dependable local service.","Local access and trust"]
];
function hashScore(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0)%1000}
function computeRun(study,offers,index){
 const countries=parseJsonArray(study.countries);const country=countries[index%countries.length]||"KR";
 const p=PERSONAS[Math.floor(index/countries.length)%PERSONAS.length];
 const valid=offers.filter(o=>o.country===country);
 const subject=safe(study.category);
 const scenario=p[1]+" Find the best "+subject+" offer for me in "+country+".";
 const context=p[2]+" | Synthetic profile with fabricated email, memory and calendar context only.";
 if(!valid.length)return {country,persona:p[0],scenario,status:"blocked",winner_brand:null,trace:{context,reason:"No user-provided offer exists in "+country+". This is a data availability blocker, not a verified retailer failure.",comparison:[],engine:"deterministic-sandbox"}};
 const currencies=[...new Set(valid.filter(o=>o.price!==null).map(o=>o.currency))];
 if(currencies.length>1)return {country,persona:p[0],scenario,status:"blocked",winner_brand:null,trace:{context,reason:"Different currencies in the same market cannot be compared until normalized by a verified FX source.",comparison:[],engine:"deterministic-sandbox"}};
 const priced=valid.filter(o=>o.price!==null&&Number(o.price)>=0);const floor=priced.length?Math.min(...priced.map(o=>Number(o.price))):null;
 const compared=valid.map(o=>{
   let valueScore=floor===null||o.price===null?15:Math.max(0,30-22*Math.min(2,((Number(o.price)-floor)/Math.max(1,floor))));
   let ratingScore=o.rating===null?9:Number(o.rating)*3.5;
   let channelScore=p[0]==="Urgent buyer"?(o.channel==="Retailer"?12:5):(o.channel==="Official Store"?10:7);
   let consistency=(hashScore(p[0]+o.id+country)%9);
   let score=Math.round(34+valueScore+ratingScore+channelScore+consistency);
   return {id:o.id,brand:o.brand,product:o.product,channel:o.channel,score,price:o.price,currency:o.currency}
 }).sort((a,b)=>b.score-a.score);
 const win=compared[0];
 return {country,persona:p[0],scenario,status:"selected",winner_brand:win.brand,trace:{context,reason:"Selected "+win.brand+" / "+win.product+" from "+win.channel+" using explicit scoring of supplied price, rating and channel plus seeded variation. This is not an AI recommendation.",comparison:compared,engine:"deterministic-sandbox",disclaimer:"No browsing or external model call. Scoring is illustrative, not predictive."}};
}
Bun.serve({port:PORT,fetch:async req=>{
 const u=new URL(req.url);const path=u.pathname;
 if(path==="/")return Response.redirect("https://agent-commerce-research-production.up.railway.app/",302);
 if(path==="/legacy")return new Response(PAGE,{headers:{"content-type":"text/html; charset=utf-8","x-content-type-options":"nosniff","referrer-policy":"no-referrer"}});
 if(path==="/api/health"){try{await ensureDb();const check=await db.unsafe("SELECT 1 AS ready");return json({ok:true,dbConfigured:!!db,dbReady:ready,dbQuery:Number(check[0]?.ready)===1,engine:"sandbox",paidProviders:false})}catch(e){console.error("Health database:",String(e).slice(0,160));return json({ok:false,dbConfigured:!!db,dbReady:false,engine:"sandbox",paidProviders:false},503)}}

 if(path==="/skill.md"||path==="/SKILL.md")return new Response("# Agent Commerce Lab — 새 쇼핑 실험 연결 안내\n\n버전 v0.4 · 무료 파일럿\nAPI: POST https://agent-commerce-web-production.up.railway.app/api/lab/context\nContent-Type: application/json\n\n## 이번 실험의 조건을 새로 확인\n\n웹사이트는 자사몰 URL만 받습니다. 나머지는 현재 연결된 개인 에이전트가 사용자에게 확인합니다. session_id와 session_token은 새 실험마다 발급됩니다.\n\n- **product_category** (필수): 이번에 조사할 상품 분야. 예: 냉장고, 세탁기, 화장품\n- **product_subcategory** (선택): 구체적인 유형. 예: 양문형 냉장고, 드럼 세탁기, 빌트인\n- **product_specs** (선택): 구체적인 조건의 배열. 예: [\"800L 이상\", \"에너지 효율 1등급\"] 또는 [\"21kg\", \"드럼형\"]\n- **country** (필수): 이번에 구매하거나 조사할 국가. KR, JP, US 등 ISO 코드\n- shopping_goal, budget, preferences[], must_haves[], avoid[], brands[], notes (선택)\n\n**지난 실험의 제품·국가를 자동 재사용하면 안 됩니다.** 다른 세션이나 이전 대화의 기본값, 이 안내문에 나온 예시를 그대로 쓰지 마세요. 사용자가 이번 실험에서 이미 명확히 지정했다면 중복 질문은 필요 없지만 내용을 확인받아야 합니다.\n\n값이 불분명하면 한 번에 이렇게 물어보세요.\n\"이번에는 어떤 제품을 조사할까요? 세부 종류·용량·크기 등의 조건이 있나요? 어느 국가에서 구매하실 예정인가요?\"\n\n승인받을 내용을 상품 분야·세부 유형·규격·국가·구매 목적 중심으로 간결하게 보여주고, 사용자가 명시적으로 동의하면 전송합니다.\n\n## 전송 형식\n\n```json\n{\n \"session_id\": \"<THIS_SESSION_ID>\",\n \"session_token\": \"<THIS_SESSION_TOKEN>\",\n \"consent\": true,\n \"agent_name\": \"개인 에이전트 이름\",\n \"context\": {\n   \"product_category\": \"<이번 실험에서 확인한 상품 분야>\",\n   \"product_subcategory\": \"<이번 실험의 세부 유형, 없으면 공백>\",\n   \"product_specs\": [\"<이번 실험에서 확인한 용량·크기·규격>\"],\n   \"country\": \"<이번 실험의 국가 코드>\",\n   \"shopping_goal\": \"<승인된 구매 목적>\",\n   \"budget\": \"\",\n   \"preferences\": [],\n   \"must_haves\": [],\n   \"avoid\": [],\n   \"brands\": [],\n   \"notes\": \"\"\n }\n}\n```\n\n여기 나온 꺾쇠 괄호의 글자는 설명용 자리표시자이며 실제 상품·국가 값으로 반드시 바꾸어야 합니다. product_subcategory는 선택, product_specs는 없으면 []입니다. country는 2자리 ISO 코드를 권장합니다.\n\n성공 시 HTTP 202와 autoStarted:true를 받고 서버가 공개 웹사이트 점검을 자동 시작합니다. 세부 유형·규격은 국가별 유통사 검색어와 해당 페이지의 조건 일치 검사에 반영됩니다. 조사 기록은 실제 구매 AI의 추천이 아닙니다.\n\n직접 POST할 수 없다면 사용자에게 승인된 context JSON만 반환해 사이트에 붙여넣게 하세요.\n\n## 보안 및 파일럿 한계\n민감한 기억, 메일/메시지 원문, 연락처, 일정, 주소, 카드번호, 의료정보, 비밀번호 등을 보내지 마세요. 승인된 비민감 쇼핑 조건만 전송합니다.\n자율 AI 구매 판단, 전체 브라우저 조작, 실시간 최저가 보장, 주문·결제는 지원하지 않습니다.\n",{headers:{"content-type":"text/markdown; charset=utf-8","cache-control":"public,max-age=300"}});
 if(!path.startsWith("/api/"))return new Response("Not found",{status:404});
 try{
   await ensureDb();

   if(path==="/api/lab/context" && req.method==="POST"){
     const b=await input(req);
     if(b.consent!==true)return error("User approval is required",400);
     const id=safe(b.session_id,40),token=safe(b.session_token,100);
     if(!/^[0-9a-f-]{36}$/i.test(id)||token.length<32)return error("Missing session credentials",400);
     const c=labContext(b.context);
     const rawCategory=safe(c.product_category||b.product_category||b.productSegment,120);
     const rawCountry=safe(c.country||b.country,100);
     const sessionCheck=await db.unsafe("SELECT product_segment,country FROM acl_lab_sessions WHERE id=$1 AND handoff_hash=$2 AND expires_at>now() AND context IS NULL",[id,await hashString(token)]);
     if(!sessionCheck.length)return error("Invalid or already used handoff session",403);
     const requiresSelection=sessionCheck[0].country==="ZZ"||sessionCheck[0].product_segment==="확인 전";
     if(requiresSelection&&(!rawCategory||!rawCountry))return error("이번 실험의 상품 분야(product_category)와 국가(country)를 먼저 확인하여 함께 보내 주세요.",422);
     const resolvedCountry=resolveMarket(rawCountry,requiresSelection?"ZZ":sessionCheck[0].country||"KR");
     if(resolvedCountry==="ZZ")return error("이번 실험의 국가(country)가 필요합니다.",422);
     const updated=await db.unsafe("UPDATE acl_lab_sessions SET context=$3::jsonb,agent_name=$4,context_received_at=now(),status='running',run_count=run_count+1 WHERE id=$1 AND handoff_hash=$2 AND expires_at>now() AND context IS NULL AND run_count=0 RETURNING id,sites,site_roles,context,product_segment,country",[id,await hashString(token),JSON.stringify(c),safe(b.agent_name||"Personal Agent",50)]);
     if(!updated.length)return error("Invalid or already used handoff session",403);
     // Collect product category and country from the connected agent, not the website form.
     // Existing agents without these fields remain compatible with default values.
     const row=updated[0];
     const category=rawCategory||labInferCategoryFromAgent(c)||safe(row.product_segment,120)||"상품·서비스";
     const country=resolvedCountry;
     const originalSites=labJson(row.sites,[]);
     const found=labDiscovery(originalSites[0],category,country,{product_subcategory:c.product_subcategory,product_specs:c.product_specs});
     const options=[...found.competitors.slice(0,2),...found.retailers.slice(0,3)];
     const candidates=[{url:originalSites[0],name:found.official.name,kind:"official",siteType:"입력한 자사몰"}];
     for(const item of options){if(candidates.some(x=>new URL(x.url).hostname===new URL(item.url).hostname))continue;candidates.push(item)}
     const targetUrls=labSites(candidates.map(x=>x.url).slice(0,6));
     const roles=targetUrls.map((url,i)=>({url,name:safe(candidates[i].name,100),kind:candidates[i].kind,siteType:safe(candidates[i].siteType,100)}));
     await db.unsafe("UPDATE acl_lab_sessions SET sites=$2::jsonb,site_roles=$3::jsonb,product_segment=$4,country=$5 WHERE id=$1",[id,JSON.stringify(targetUrls),JSON.stringify(roles),found.productSegment,country]);
     row.sites=targetUrls;row.site_roles=roles;row.product_segment=found.productSegment;row.country=country;
     await labEvent(id,"comparison_candidates_selected",{competitors:found.competitors.length,retailers:found.retailers.length,method:"이번 실험의 상품·세부 유형·규격·국가에 따라 자동 조사",country,productSegment:found.productSegment,productSubcategory:safe(c.product_subcategory,80),productSpecs:Array.isArray(c.product_specs)?c.product_specs.slice(0,5):[],visibleAt:"report"});
     await labEvent(id,"context_received",{agent:safe(b.agent_name||"Personal Agent",50),fields:Object.keys(c),minimalData:true,autoRun:true});
     await labEvent(id,"automatic_run_queued",{sites:labJson(updated[0].sites,[]).length,reason:"Agent context received",requestedBy:"system"});
     void labExecute({...updated[0],sites:labJson(updated[0].sites,[]),site_roles:labJson(updated[0].site_roles,[]),context:labJson(updated[0].context,{})});
     return json({ok:true,received:true,sessionId:id,autoStarted:true,status:"running",engine:"live-http-site-probe",modelCalls:0,realPurchase:false},202);
   }
   const hash=await owner(req);

   if(path==="/api/lab/discover" && req.method==="POST"){
     const b=await input(req),country=safe(b.country||"KR",2).toUpperCase();
     if(!/^[A-Z]{2}$/.test(country))return error("Invalid country code",400);
     return json({ok:true,...labDiscovery(b.url,b.productSegment,country)});
   }
   if(path==="/api/lab/sessions" && req.method==="POST"){
     await db.unsafe("DELETE FROM acl_lab_sessions WHERE expires_at<now()");
     const b=await input(req),requestedSites=labSites(b.sites);
     // Every new experiment begins without a product/country. These belong to the
     // current agent handoff, not previous experiments or the URL-only signup form.
     const segment="확인 전",country="ZZ";
     const unique=[{url:requestedSites[0],name:new URL(requestedSites[0]).hostname,kind:"official",siteType:"입력한 자사몰"}];
     const sites=labSites([requestedSites[0]]);
     if(b.privacyApproved!==true)return error("Please approve limited Context sharing",400);
     const current=await db.unsafe("SELECT count(*) AS n FROM acl_lab_sessions WHERE owner_hash=$1 AND created_at>now()-interval '7 days'",[hash]);
     if(Number(current[0].n)>=5)return error("Free limit: 5 experiments per browser per week",429);
     const id=crypto.randomUUID(),token=Array.from(crypto.getRandomValues(new Uint8Array(24)),x=>x.toString(16).padStart(2,"0")).join("");
     const selected=unique;
     const roles=sites.map((url,i)=>{let entry=selected.find(x=>x&&x.url===url)||{};return {url,name:safe(entry.name,100)||new URL(url).hostname,kind:["official","competitor","retailer"].includes(entry.kind)?entry.kind:(i===0?"official":"competitor"),siteType:safe(entry.siteType,100)}});
     await db.unsafe("INSERT INTO acl_lab_sessions (id,owner_hash,handoff_hash,product_segment,country,sites,site_roles) VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7::jsonb)",[id,hash,await hashString(token),segment,country,JSON.stringify(sites),JSON.stringify(roles)]);
     await labEvent(id,"session_created",{productSegment:"에이전트 확인 대기",country:"미정",sites:1,expiresInDays:7,requiresCurrentSelection:true});
     return json({ok:true,session:{id,productSegment:"확인 전",country:null,sites,status:"waiting_context",expiresInDays:7,automaticAfterAgent:true,requiresCurrentSelection:true},handoffToken:token,limits:{maxSessionsPerWeek:5,maxRuns:1,maxSites:6}},201);
   }
   const lm=path.match(/^\/api\/lab\/sessions\/([0-9a-f-]{36})(?:\/(run))?$/);
   if(lm){
     const id=lm[1],rows=await db.unsafe("SELECT id,product_segment,country,sites,site_roles,context,agent_name,context_received_at,status,results,run_count,created_at,expires_at,completed_at FROM acl_lab_sessions WHERE id=$1 AND owner_hash=$2 AND expires_at>now()",[id,hash]);
     if(!rows.length)return error("Experiment expired or not found in this browser",404);
     const s={...rows[0],sites:labJson(rows[0].sites,[]),context:labJson(rows[0].context,null),results:labJson(rows[0].results,null)};
     if(!lm[2]&&req.method==="GET"){
       // Resume previously connected sessions created before auto-execution was enabled.
       if(s.status==="ready"&&s.context&&Number(s.run_count)===0){
         const started=await db.unsafe("UPDATE acl_lab_sessions SET status='running',run_count=1 WHERE id=$1 AND owner_hash=$2 AND status='ready' AND run_count=0 RETURNING id,sites,site_roles,context,product_segment,country",[id,hash]);
         if(started.length){
           s.status="running";s.run_count=1;
           await labEvent(id,"automatic_run_queued",{reason:"Existing connected session resumed automatically",requestedBy:"system"});
           void labExecute({...started[0],sites:labJson(started[0].sites,[]),site_roles:labJson(started[0].site_roles,[]),context:labJson(started[0].context,{})});
         }
       }
       const events=await db.unsafe("SELECT kind,detail,created_at FROM acl_lab_events WHERE session_id=$1 ORDER BY created_at ASC LIMIT 120",[id]);
       return json({session:s,events:events.map(x=>({...x,detail:labJson(x.detail,{})})),limits:{maxRuns:1,maxSites:6,automaticAfterAgent:true}});
     }
     if(lm[2]==="run"&&req.method==="POST"){
       if(!s.context)return error("Provide your Personal Agent shopping Context first",409);
       if(s.status==="running")return error("Already running",409);
       if(Number(s.run_count)>=2)return error("Free limit: two runs for this experiment",429);
       const allowed=await db.unsafe("UPDATE acl_lab_sessions SET status='running',run_count=run_count+1,results=NULL WHERE id=$1 AND status<>'running' AND run_count<2 RETURNING id,sites,site_roles,context,product_segment,country",[id]);
       if(!allowed.length)return error("Unable to start",409);
       void labExecute({...allowed[0],sites:labJson(allowed[0].sites,[]),site_roles:labJson(allowed[0].site_roles,[]),context:labJson(allowed[0].context,{})});
       return json({ok:true,started:true,engine:"live-http-site-probe",modelCalls:0,realPurchase:false},202);
     }
   }


   if(path==="/api/feedback"&&req.method==="POST"){
     const b=await input(req),score=Math.round(Number(b.score)),interest=safe(b.interest,20),price=safe(b.price,25),note=safe(b.note,800);
     if(!(score>=1&&score<=5)||!["yes","maybe","no"].includes(interest)||!["unknown","under50","50to200","200to1000","enterprise"].includes(price))return error("Invalid pilot feedback");
     const ct=await db.unsafe("SELECT count(*) AS n FROM acl_feedback WHERE owner_hash=$1",[hash]);
     if(Number(ct[0].n)>=3)return error("Feedback already received for this pilot",429);
     await db.unsafe("INSERT INTO acl_feedback (id,owner_hash,score,interest,price_band,note) VALUES ($1,$2,$3,$4,$5,$6)",[crypto.randomUUID(),hash,score,interest,price,note]);
     return json({ok:true},201);
   }
   if(path==="/api/studies"&&req.method==="GET"){
     const data=await db.unsafe("SELECT s.*, (SELECT count(*) FROM acl_runs r WHERE r.study_id=s.id) AS run_count FROM acl_studies s WHERE s.owner_hash=$1 ORDER BY s.created_at DESC",[hash]);
     return json({studies:data.map(x=>({...x,run_count:Number(x.run_count)})),limits:{maxStudies:1,maxRuns:24}});
   }
   if(path==="/api/studies"&&req.method==="POST"){
     let b=await input(req);let count=await db.unsafe("SELECT count(*) AS total FROM acl_studies WHERE owner_hash=$1",[hash]);
     if(Number(count[0].total) >=1)return error("Free pilot limit: 1 study per workspace",429);
     let brand=safe(b.brand,100),category=safe(b.category,120),official=validWeb(b.official),competitors=String(b.competitors||"").split(",").map(x=>safe(x,100)).filter(Boolean).slice(0,12),countries=cleanCountries(b.countries);
     if(!brand||!category||!countries.length)return error("Brand, category and valid country code required");
     const id=crypto.randomUUID();
     await db.unsafe("INSERT INTO acl_studies (id,owner_hash,own_brand,category,official_url,competitors,countries) VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7::jsonb)",[id,hash,brand,category,official,JSON.stringify(competitors),JSON.stringify(countries)]);
     return json({study:(await getStudy(id,hash))},201);
   }
   if(path==="/api/demo"&&req.method==="POST"){
     let count=await db.unsafe("SELECT count(*) AS total FROM acl_studies WHERE owner_hash=$1",[hash]);
     if(Number(count[0].total) >=1)return error("Free pilot limit: 1 study",429);
     const id=crypto.randomUUID();
     await db.unsafe("INSERT INTO acl_studies (id,owner_hash,own_brand,category,official_url,competitors,countries) VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7::jsonb)",[id,hash,"Aster","Home care device","",JSON.stringify(["Northline","Orbis"]),JSON.stringify(["KR","US","JP"])]);
     const sample=[
       ["Aster","Aster Smart Care","KR","Official Store",245000,"KRW",4.3],
       ["Northline","Northline Care S","KR","Marketplace",219000,"KRW",4.5],
       ["Orbis","Orbis One","KR","Retailer",259000,"KRW",4.6],
       ["Aster","Aster Smart Care","US","Official Store",209,"USD",4.3],
       ["Northline","Northline Care S","US","Marketplace",189,"USD",4.5],
       ["Orbis","Orbis One","US","Retailer",229,"USD",4.6],
       ["Aster","Aster Smart Care","JP","Official Store",29500,"JPY",4.3],
       ["Northline","Northline Care S","JP","Marketplace",27400,"JPY",4.5],
       ["Orbis","Orbis One","JP","Retailer",31800,"JPY",4.6]
     ];
     for(let x of sample)await db.unsafe("INSERT INTO acl_offers (id,study_id,brand,product,country,channel,price,currency,rating,source_url) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)",[crypto.randomUUID(),id,...x,""]);
     return json({study:(await getStudy(id,hash)),sample:true},201);
   }
   const m=path.match(/^\/api\/studies\/([0-9a-f-]{36})(?:\/(offers|simulate))?$/);
   if(m){
     const s=await getStudy(m[1],hash);
     if(!m[2]&&req.method==="GET")return json({study:s,offers:await getOffers(s.id),runs:await getRuns(s.id)});
     if(m[2]==="offers"&&req.method==="POST"){
       let b=await input(req);const brand=safe(b.brand,100),product=safe(b.product,150),channel=safe(b.channel,50),country=safe(b.country,3).toUpperCase(),price=b.price===null||b.price===""?null:Number(b.price),rating=b.rating===null||b.rating===""?null:Number(b.rating),currency=safe(b.currency,3).toUpperCase(),source=validWeb(b.url);
       if(!brand||!product||!parseJsonArray(s.countries).includes(country))return error("Provide brand, product, and a market from this study");
       if(!["Official Store","Marketplace","Retailer","Booking Platform","Direct Sales","Other"].includes(channel))return error("Invalid commerce channel");
       if(price!==null&&(!Number.isFinite(price)||price<0||price>100000000000))return error("Invalid price");
       if(rating!==null&&(!Number.isFinite(rating)||rating<0||rating>5))return error("Invalid rating");
       let limit=await db.unsafe("SELECT count(*) AS total FROM acl_offers WHERE study_id=$1",[s.id]);if(Number(limit[0].total)>=120)return error("Offer limit reached",429);
       await db.unsafe("INSERT INTO acl_offers (id,study_id,brand,product,country,channel,price,currency,rating,source_url) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)",[crypto.randomUUID(),s.id,brand,product,country,channel,price,currency,rating,source]);
       return json({ok:true},201);
     }
     if(m[2]==="simulate"&&req.method==="POST"){
       const b=await input(req);const count=Math.round(Number(b.count||12));if(count<1||count>24)return error("Run count must be 1–24");
       const existing=await db.unsafe("SELECT count(*) AS total FROM acl_runs WHERE study_id=$1",[s.id]);if(Number(existing[0].total)+count>24)return error("Free pilot limit: 24 runs per study",429);
       const offers=await getOffers(s.id);if(!offers.length)return error("Add at least one offer first");
       const offset=Number(existing[0].total);
       const generated=[];
       for(let i=0;i<count;i++){
         const r=computeRun(s,offers,offset+i);
         await db.unsafe("INSERT INTO acl_runs (id,study_id,country,persona,scenario,status,winner_brand,trace) VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb)",[crypto.randomUUID(),s.id,r.country,r.persona,r.scenario,r.status,r.winner_brand,JSON.stringify(r.trace)]);
         generated.push(r);
       }
       return json({ok:true,engine:"deterministic-sandbox",created:generated.length,selected:generated.filter(x=>x.status==="selected").length,blocked:generated.filter(x=>x.status==="blocked").length});
     }
   }
   return error("Not found",404);
 }catch(e){const msg=String(e&&e.message||e);console.error("API error",msg.slice(0,250));return error(msg.includes("Study not found")?"Study not found":msg.includes("workspace token")?"Invalid session":msg.includes("DATABASE_URL")?"Database not configured":"Operation could not be completed",msg.includes("Study not found")?404:503)}
}});
console.log("Agent Commerce Lab server started",PORT);