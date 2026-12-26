var Pd=Object.defineProperty;var Dd=(i,e,t)=>e in i?Pd(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var T=(i,e,t)=>(Dd(i,typeof e!="symbol"?e+"":e,t),t),el=(i,e,t)=>{if(!e.has(i))throw TypeError("Cannot "+t)};var Oe=(i,e,t)=>(el(i,e,"read from private field"),t?t.call(i):e.get(i)),St=(i,e,t)=>{if(e.has(i))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(i):e.set(i,t)},Ke=(i,e,t,n)=>(el(i,e,"write to private field"),n?n.call(i,t):e.set(i,t),t);var tl=(i,e,t,n)=>({set _(s){Ke(i,e,s,t)},get _(){return Oe(i,e,n)}});(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();let ho="";const nl=i=>{ho=i},hs=i=>ho?`${i}:${ho}`:i;var j=(i=>(i[i.Air=0]="Air",i[i.Grass=1]="Grass",i[i.Dirt=2]="Dirt",i[i.Stone=3]="Stone",i[i.CoalOre=4]="CoalOre",i[i.IronOre=5]="IronOre",i[i.Bedrock=6]="Bedrock",i[i.OakLog=7]="OakLog",i[i.Leaves=8]="Leaves",i[i.TallGrass=9]="TallGrass",i[i.FlowerRose=10]="FlowerRose",i[i.FlowerDandelion=11]="FlowerDandelion",i[i.RedstoneLamp=12]="RedstoneLamp",i[i.StoneBrick=13]="StoneBrick",i[i.Water=14]="Water",i[i.Lava=15]="Lava",i[i.Sand=16]="Sand",i[i.Sandstone=17]="Sandstone",i[i.Gravel=18]="Gravel",i[i.SnowGrass=19]="SnowGrass",i[i.Snow=20]="Snow",i[i.SpruceLog=21]="SpruceLog",i[i.SpruceLeaves=22]="SpruceLeaves",i[i.BirchLog=23]="BirchLog",i[i.BirchLeaves=24]="BirchLeaves",i[i.Cactus=25]="Cactus",i[i.DeadBush=26]="DeadBush",i[i.GoldOre=27]="GoldOre",i[i.DiamondOre=28]="DiamondOre",i[i.SnowLayer=29]="SnowLayer",i[i.FlowingWater=200]="FlowingWater",i[i.FlowingLava=216]="FlowingLava",i))(j||{});const Tu=8,Io=7,le=i=>Number(i.toFixed(9));function G(i){const e=le(i),t=e<0,[n,s]=Math.abs(e).toFixed(9).split("."),r=s.replace(/0+$/,""),o=n.replace(/\B(?=(\d{3})+(?!\d))/g," ");return(t?"−":"")+o+(r?","+r:"")}const k=(i,e)=>Math.floor(Math.random()*(e-i+1))+i,Se=i=>i[Math.floor(Math.random()*i.length)];function Li(i){const e=[...i];for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}const Cu=(i,e)=>e===0?Math.abs(i):Cu(e,i%e),Qe=(i,e)=>`<span class="frac"><span>${i}</span><span>${e}</span></span>`;function da(i){const e=i.trim().replace(/[\s\u202f\u00a0]/g,"").replace(/[−–]/g,"-").replace(",",".").replace(/(mm|cm|dm|km|mL|ml|cL|cl|min|m|L|l|°|€|h|s)[²³23]?$/u,"");if(e==="")return NaN;const t=e.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);if(t){const n=Number(t[2]);return n===0?NaN:Number(t[1])/n}return/^-?(\d+\.?\d*|\.\d+)$/.test(e)?Number(e):NaN}const Ur=["zéro","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize","dix-sept","dix-huit","dix-neuf"],ha=["","dix","vingt","trente","quarante","cinquante","soixante","soixante","quatre-vingt","quatre-vingt"];function Id(i){if(i<20)return Ur[i];const e=Math.floor(i/10);let t=i%10;return(e===7||e===9)&&(t+=10),t===0?e===8?"quatre-vingts":ha[e]:(t===1||t===11)&&e!==8&&e!==9?`${ha[e]} et ${Ur[t]}`:`${ha[e]}-${Ur[t]}`}function fa(i,e){const t=Math.floor(i/100),n=i%100,s=[];if(t>0&&(t===1?s.push("cent"):s.push(`${Ur[t]} ${n===0&&e?"cents":"cent"}`)),n>0){let r=Id(n);!e&&r==="quatre-vingts"&&(r="quatre-vingt"),s.push(r)}return s.join(" ")}function il(i){if(i===0)return"zéro";const e=[{value:1e9,sg:"milliard",pl:"milliards"},{value:1e6,sg:"million",pl:"millions"},{value:1e3,sg:"mille",pl:"mille"}],t=[];let n=i;for(const s of e){const r=Math.floor(n/s.value);n%=s.value,r!==0&&(s.value===1e3?t.push(r===1?"mille":`${fa(r,!1)} mille`):t.push(`${fa(r,!0)} ${r>1?s.pl:s.sg}`))}return n>0&&t.push(fa(n,!0)),t.join(" ")}const ea='xmlns="http://www.w3.org/2000/svg" class="figure" font-family="sans-serif"';function sl(i,e,t){const r=i*22+40,o=d=>20+d*22,l=d=>20+(i-d)*22;let u=`<svg ${ea} viewBox="0 0 ${r} ${r}" width="${r}" height="${r}">`;for(let d=0;d<=i;d++)u+=`<line x1="${o(d)}" y1="${l(0)}" x2="${o(d)}" y2="${l(i)}" stroke="#bbb" stroke-width="0.6"/>`,u+=`<line x1="${o(0)}" y1="${l(d)}" x2="${o(i)}" y2="${l(d)}" stroke="#bbb" stroke-width="0.6"/>`,d%2===0&&(u+=`<text x="${o(d)}" y="${l(0)+14}" font-size="10" text-anchor="middle" fill="#555">${d}</text>`,d>0&&(u+=`<text x="${o(0)-8}" y="${l(d)+3}" font-size="10" text-anchor="middle" fill="#555">${d}</text>`));u+=`<line x1="${o(0)}" y1="${l(0)}" x2="${o(i)}" y2="${l(0)}" stroke="#333" stroke-width="1.4"/>`,u+=`<line x1="${o(0)}" y1="${l(0)}" x2="${o(0)}" y2="${l(i)}" stroke="#333" stroke-width="1.4"/>`,t&&(u+=t.vertical?`<line x1="${o(t.at)}" y1="${l(0)}" x2="${o(t.at)}" y2="${l(i)}" stroke="#d33" stroke-width="2" stroke-dasharray="5 3"/>`:`<line x1="${o(0)}" y1="${l(t.at)}" x2="${o(i)}" y2="${l(t.at)}" stroke="#d33" stroke-width="2" stroke-dasharray="5 3"/>`);for(const d of e)u+=`<circle cx="${o(d.x)}" cy="${l(d.y)}" r="4" fill="#1a5fd0"/>`,u+=`<text x="${o(d.x)+6}" y="${l(d.y)-6}" font-size="13" font-weight="bold" fill="#1a5fd0">${d.label}</text>`;return u+"</svg>"}function rl(i){const o=k(-10,10),l=o*Math.PI/180,u=(o+i)*Math.PI/180,d=[120+100*Math.cos(l),125-100*Math.sin(l)],f=[120+100*Math.cos(u),125-100*Math.sin(u)],a=26,c=[120+a*Math.cos(l),125-a*Math.sin(l)],h=[120+a*Math.cos(u),125-a*Math.sin(u)],g=i>180?1:0;return`<svg ${ea} viewBox="0 0 240 150" width="240" height="150">
    <line x1="120" y1="125" x2="${d[0]}" y2="${d[1]}" stroke="#222" stroke-width="2"/>
    <line x1="120" y1="125" x2="${f[0]}" y2="${f[1]}" stroke="#222" stroke-width="2"/>
    <path d="M ${c[0]} ${c[1]} A ${a} ${a} 0 ${g} 0 ${h[0]} ${h[1]}" fill="none" stroke="#d33" stroke-width="2"/>
    <text x="${120-4}" y="${125+18}" font-size="13" font-weight="bold">O</text>
  </svg>`}function Ud(i,e,t){const r=260/(t*i);let o=`<svg ${ea} viewBox="0 0 300 70" width="300" height="70">`;o+=`<line x1="20" y1="35" x2="${300-20+8}" y2="35" stroke="#222" stroke-width="1.5"/>`;for(let u=0;u<=t*i;u++){const d=20+u*r,f=u%i===0;o+=`<line x1="${d}" y1="${f?26:30}" x2="${d}" y2="${f?44:40}" stroke="#222" stroke-width="${f?1.6:1}"/>`,f&&(o+=`<text x="${d}" y="60" font-size="12" text-anchor="middle">${u/i}</text>`)}const l=20+e*r;return o+=`<path d="M ${l} 22 l -5 -9 h 10 z" fill="#1a5fd0"/>`,o+=`<text x="${l}" y="11" font-size="13" font-weight="bold" text-anchor="middle" fill="#1a5fd0">A</text>`,o+"</svg>"}function Nd(i,e,t){const s=i*40+60;let r=`<svg ${ea} viewBox="0 0 ${s+10} 66" width="${s+10}" height="66">`;for(let o=0;o<i;o++)r+=`<rect x="${5+o*40}" y="5" width="40" height="26" fill="#cfe3ff" stroke="#222"/>`,r+=`<text x="${25+o*40}" y="23" font-size="14" text-anchor="middle">?</text>`;return r+=`<rect x="${5+i*40}" y="5" width="60" height="26" fill="#ffe3b0" stroke="#222"/>`,r+=`<text x="${35+i*40}" y="23" font-size="14" text-anchor="middle">${e}</text>`,r+=`<path d="M 5 37 v 6 h ${s} v -6" fill="none" stroke="#222"/>`,r+=`<text x="${5+s/2}" y="59" font-size="14" text-anchor="middle">${t}</text>`,r+"</svg>"}const pa=["unités","dizaines","centaines","unités de mille","dizaines de mille","centaines de mille","unités de millions","dizaines de millions","centaines de millions","unités de milliards"],Fd=[i=>{let t=k(1e3,i===1?999999:i===2?999999999:99999999999);const n=t.toString().split("");for(let s=1;s<n.length-1;s++)Math.random()<.3&&(n[s]="0");return t=Number(n.join("")),{prompt:`Écris en chiffres :<br><em>« ${il(t)} »</em>`,kind:"number",answer:t,explanation:`${il(t)} s'écrit ${G(t)}.`}},i=>{const e=k(10**(3+i),10**(5+i)-1),t=k(0,Math.min(e.toString().length-1,pa.length-1)),n=Math.floor(e/10**t)%10;return{prompt:`Dans le nombre <b>${G(e)}</b>, quel est le chiffre des <b>${pa[t]}</b> ?`,kind:"number",answer:n,explanation:`Le chiffre des ${pa[t]} de ${G(e)} est ${n}.`}},i=>{const e=k(10**(3+i),10**(5+i)-1),t=Se([{v:100,name:"centaines"},{v:1e3,name:"milliers"},...i>1?[{v:1e6,name:"millions"}]:[]]).valueOf(),n=t.v===1e6?e*1e3+k(0,999):e,s=Math.floor(n/t.v);return{prompt:`Combien y a-t-il de <b>${t.name}</b> (en tout) dans <b>${G(n)}</b> ?`,kind:"number",answer:s,explanation:`${G(n)} = ${G(s)} ${t.name} et ${G(n%t.v)} unités.`}},()=>{const i=k(1,9),e=k(1,9),t=k(1,9),n=i*1e7+e*1e5+t*100;return{prompt:`Complète : ${i} dizaines de millions + ${e} centaines de mille + ${t} centaines = … `,kind:"number",answer:n,explanation:`${i} × 10 000 000 + ${e} × 100 000 + ${t} × 100 = ${G(n)}.`}}],Od=[i=>{const e=le(k(1,9999)/10**k(1,Math.min(4,i+2))),t=Se([{t:"× 10",f:10},{t:"× 100",f:100},{t:"× 1 000",f:1e3},{t:": 10",f:.1},{t:": 100",f:.01},{t:": 1 000",f:.001},{t:"× 0,1",f:.1},{t:"× 0,01",f:.01},{t:"× 0,5",f:.5}]),n=le(e*t.f);return{prompt:`Calcule mentalement : <b>${G(e)} ${t.t}</b>`,kind:"number",answer:n,explanation:t.t==="× 0,5"?`Multiplier par 0,5, c'est prendre la moitié : ${G(n)}.`:t.t.startsWith("× 0")?`Multiplier par ${t.t.slice(2)} revient à diviser par ${G(1/t.f)} : ${G(n)}.`:`Chaque chiffre change de rang : ${G(e)} ${t.t} = ${G(n)}.`}},()=>{const i=le(k(1e4,999999)/1e4),t=Se([{name:"dixièmes",p:1},{name:"centièmes",p:2},{name:"millièmes",p:3},{name:"dix-millièmes",p:4}]),n=Math.floor(le(i*10**t.p))%10;return{prompt:`Quel est le chiffre des <b>${t.name}</b> dans <b>${G(i)}</b> ?`,kind:"number",answer:n,explanation:`Dans ${G(i)}, le chiffre des ${t.name} est ${n}.`}},i=>{const e=le((k(1e4,99999)*10+k(1,9))/1e4),t=Se(i===1?[0,1]:[1,2,3]),n=["à l'unité","au dixième","au centième","au millième"],s=le(Math.floor(le(e*10**t))/10**t),r=le(s+10**-t),o=Math.random()<.5;return{prompt:`Encadre <b>${G(e)}</b> ${n[t]} près :<br>${o?"<b>?</b>":G(s)} &lt; ${G(e)} &lt; ${o?G(r):"<b>?</b>"}`,kind:"number",answer:o?s:r,explanation:`${G(s)} < ${G(e)} < ${G(r)}.`}},i=>{const e=i+1,t=le(k(10**e,10**(e+1)-2)/10**e),n=le(t+10**-e);return{prompt:`Donne un nombre décimal strictement compris entre <b>${G(t)}</b> et <b>${G(n)}</b>.`,kind:"number",answer:le(t+10**-(e+1)*5),check:s=>s>t&&s<n,hint:"Plusieurs réponses sont possibles.",explanation:`Par exemple ${G(le(t+5*10**-(e+1)))} : on ajoute un chiffre après ${G(t)}.`}},()=>{const i=k(1,9),e=Li([le(i+k(1,9)/10),le(i+k(10,99)/100),le(i+k(100,999)/1e3),le(i+k(1e3,9999)/1e4)]),t=[...new Set(e)],n=Math.max(...t);return{prompt:"Quel est le <b>plus grand</b> de ces nombres ?",kind:"choice",answer:G(n),choices:t.map(G),explanation:`On compare chiffre par chiffre : unités, puis dixièmes, puis centièmes… Le plus grand est ${G(n)}.`}},()=>{const i=k(1001,99999),e=Se([10,100,1e3,1e4]),t=le(i/e);return{prompt:`Écris sous forme décimale : ${Qe(G(i),G(e))}`,kind:"number",answer:t,explanation:`${G(i)} ${e===10?"dixièmes":e===100?"centièmes":e===1e3?"millièmes":"dix-millièmes"} = ${G(t)}.`}},()=>{const i=Se([0,1,2]),e=Se([1,2,3,4,6,7,8,9]),t=le((k(10,9999)*10+e)/10**(i+1)),n=le(Math.round(le(t*10**i))/10**i);return{prompt:`Donne la valeur arrondie <b>${["à l'unité","au dixième","au centième"][i]}</b> de <b>${G(t)}</b>.`,kind:"number",answer:n,explanation:`Le chiffre suivant est ${e} : on arrondit ${e<5?"en dessous":"au-dessus"}, soit ${G(n)}.`}}],kd=[()=>{const i=k(3,12),e=k(1,i*2);return Math.random()<.5?{prompt:`Complète : ${Qe(e,i)} × … = ${e}`,kind:"number",answer:i,explanation:`Par définition, ${Qe(e,i)} × ${i} = ${e}.`}:{prompt:`Calcule : ${Qe(e,i)} × ${i}`,kind:"number",answer:e,explanation:`${Qe(e,i)} est le nombre qui, multiplié par ${i}, donne ${e}.`}},i=>{const e=Se(i===1?[10,100,5,4]:[3,7,9,10,25,100]),t=k(1,e),n=k(1,e);return{prompt:`Calcule et donne le résultat sous forme d'une fraction : ${Qe(t,e)} + ${Qe(n,e)}`,kind:"number",answer:(t+n)/e,hint:"Écris par exemple 7/5.",explanation:`Même dénominateur : on ajoute les numérateurs. ${Qe(t,e)} + ${Qe(n,e)} = ${Qe(t+n,e)}.`}},i=>{const e=Se([2,3,4,5,10]),t=k(1,e-1||1),n=e*k(2,i===1?10:30),s=n/e*t;return{prompt:`Calcule ${Qe(t,e)} de <b>${G(n)}</b>.`,kind:"number",answer:s,explanation:`${G(n)} : ${e} = ${G(n/e)}, puis × ${t} = ${G(s)}.`}},()=>{const i=k(2,9),e=i*k(1,3)+k(1,i-1||1);return{prompt:`Complète l'égalité : ${i} × … = ${e}`,kind:"number",answer:e/i,hint:"Une fraction est acceptée (ex. 11/4).",explanation:`Le nombre cherché est le quotient ${Qe(e,i)}, car ${i} × ${Qe(e,i)} = ${e}.`}},i=>{const e=Se(i===1?[2,4,5]:[3,4,5,6,8]),t=2,n=k(1,t*e-1),s=Cu(n,e);return{prompt:`Quelle est l'abscisse du point A ?<br>${Ud(e,n,t)}`,kind:"number",answer:n/e,hint:"Réponds par une fraction, par exemple 3/4.",explanation:`L'unité est partagée en ${e} : A est à ${n} graduations, soit ${Qe(n,e)}${s>1?` = ${Qe(n/s,e/s)}`:""}.`}},()=>{const[i,e]=Se([[2,4],[3,6],[4,8],[5,10],[3,12]]),t=k(1,i*2),n=k(1,e*2),s=t*(e/i),r=s<n?"<":s>n?">":"=";return{prompt:`Quel signe convient ? &nbsp; ${Qe(t,i)} … ${Qe(n,e)}`,kind:"choice",answer:{"<":"est plus petit que",">":"est plus grand que","=":"est égal à"}[r],choices:["est plus petit que","est égal à","est plus grand que"],explanation:`${Qe(t,i)} = ${Qe(s,e)}, que l'on compare à ${Qe(n,e)}.`}}],Bd=[()=>{const i=k(2,20),e=k(2,9),t=k(2,9),n=k(0,2);if(n===0)return{prompt:`Calcule : <b>${i} + ${e} × ${t}</b>`,kind:"number",answer:i+e*t,explanation:`La multiplication est prioritaire : ${i} + ${e*t} = ${i+e*t}.`};if(n===1)return{prompt:`Calcule : <b>(${i} + ${e}) × ${t}</b>`,kind:"number",answer:(i+e)*t,explanation:`On commence par les parenthèses : ${i+e} × ${t} = ${(i+e)*t}.`};const s=k(1,Math.min(6,Math.floor(i*e/t))||1);return i*e<t*s?{prompt:`Calcule : <b>${i} + ${e} × ${t}</b>`,kind:"number",answer:i+e*t,explanation:`La multiplication est prioritaire : ${i} + ${e*t} = ${i+e*t}.`}:{prompt:`Calcule : <b>${i} × ${e} − ${t} × ${s}</b>`,kind:"number",answer:i*e-t*s,explanation:`${i*e} − ${t*s} = ${i*e-t*s}.`}},()=>{const i=k(11,49),e=k(2,8),t=k(0,2);return t===0?{prompt:`Calcule astucieusement : <b>${i} × ${e} + ${i} × ${10-e}</b>`,kind:"number",answer:i*10,explanation:`Distributivité : ${i} × (${e} + ${10-e}) = ${i} × 10 = ${i*10}.`}:t===1?{prompt:`Calcule astucieusement : <b>${i} × 11</b>`,kind:"number",answer:i*11,explanation:`${i} × 11 = ${i} × 10 + ${i} × 1 = ${i*10} + ${i} = ${i*11}.`}:{prompt:`Calcule astucieusement : <b>${i} × 19</b>`,kind:"number",answer:i*19,explanation:`${i} × 19 = ${i} × 20 − ${i} = ${i*20} − ${i} = ${i*19}.`}},i=>{const e=le(k(2,i===1?9:99)/10),t=le(k(2,9)/(i===1?10:Se([1,10]))),n=le(e*t);return{prompt:`Calcule : <b>${G(e)} × ${G(t)}</b>`,kind:"number",answer:n,explanation:`On calcule sans virgule puis on place autant de décimales qu'au total dans les facteurs : ${G(n)}.`}},()=>{const i=le(k(1e3,9999)/1e3),e=Se([[25,4],[50,2],[20,5],[125,8]]);return{prompt:`Calcule en regroupant : <b>${e[0]} × ${G(i)} × ${e[1]}</b>`,kind:"number",answer:le(i*e[0]*e[1]),explanation:`(${e[0]} × ${e[1]}) × ${G(i)} = ${e[0]*e[1]} × ${G(i)} = ${G(le(i*e[0]*e[1]))}.`}},()=>{const i=le(k(901,1099)/100),e=le(k(4001,5999)/100),t=le(i*e),n=Li([t,le(t/10),le(t*10),le(t/100)]);return{prompt:`Sans poser l'opération, trouve le résultat de <b>${G(i)} × ${G(e)}</b> grâce à un ordre de grandeur.`,kind:"choice",answer:G(t),choices:n.map(G),explanation:`${G(i)} ≈ 10 et ${G(e)} ≈ ${Math.round(e)}, donc le résultat est proche de ${10*Math.round(e)} : c'est ${G(t)}.`}},i=>{const e=i===1?k(3,9):k(11,40),t=k(4,25),n=k(0,e-1),s=e*t+n;return{prompt:`Effectue la <b>division euclidienne</b> de <b>${s}</b> par <b>${e}</b>.`,kind:"pair",answer:[t,n],hint:"Réponds sous la forme  quotient ; reste.",explanation:`${s} = ${e} × ${t} + ${n}, avec ${n} < ${e}.`}}],zd=[i=>{const e=le(k(11,i===1?50:450)/10),t=Se([2,4,5,10]),n=t*k(2,4)+(i>1&&t%2===0?Se([0,t/2]):0),s=Se(["cahiers","stylos","gâteaux","billes","tickets"]);return{prompt:`${t} ${s} identiques coûtent <b>${G(le(e*t))} €</b>. Combien coûtent <b>${n}</b> de ces ${s} (en €) ?`,kind:"number",answer:le(e*n),explanation:`1 objet coûte ${G(le(e*t))} : ${t} = ${G(e)} €, donc ${n} objets coûtent ${G(le(e*n))} €.`}},()=>{const e=Se([{n:"farine",q:200,u:"g"},{n:"beurre",q:40,u:"g"},{n:"sucre",q:60,u:"g"},{n:"lait",q:.75,u:"L"}]),t=Se([2,6,8,10,12]),n=le(e.q/4*t);return{prompt:`Recette de crêpes pour 4 personnes : ${G(e.q)} ${e.u} de ${e.n}.<br>Quelle quantité de ${e.n} (en ${e.u}) faut-il pour <b>${t} personnes</b> ?`,kind:"number",answer:n,explanation:`Pour 1 personne : ${G(e.q)} : 4 = ${G(le(e.q/4))} ${e.u}. Pour ${t} : ${G(n)} ${e.u}.`}},()=>{const i=Math.random()<.5,e=le(k(11,30)/10),t=[1,4,10],n=t.map(s=>le(s*e));return i||(n[2]=le(n[2]-Se([.2,.5,1]))),{prompt:`Le prix est-il proportionnel au nombre de pains ?<table class="tab"><tr><th>Pains</th>${t.map(s=>`<td>${s}</td>`).join("")}</tr><tr><th>Prix (€)</th>${n.map(s=>`<td>${G(s)}</td>`).join("")}</tr></table>`,kind:"choice",answer:i?"Oui":"Non",choices:["Oui","Non"],explanation:i?`Oui : on multiplie toujours par ${G(e)} (coefficient de proportionnalité).`:`Non : 1 pain coûte ${G(e)} €, donc 10 pains devraient coûter ${G(le(10*e))} €.`}},()=>{const i=Se([8,12,15,16,18,20,24]),e=Se([15,20,30,40,45,90,120]),t=le(i*e/60);return{prompt:`Un cycliste roule à vitesse constante de <b>${i} km/h</b>. Quelle distance (en km) parcourt-il en <b>${e} min</b> ?`,kind:"number",answer:t,tolerance:.05,explanation:`En 60 min il parcourt ${i} km, donc en ${e} min : ${i} × ${e} : 60 = ${G(t)} km.`}},()=>{const i=Se([100,200,500,1e3]),e=k(2,15),t=le(e*i/100);return{prompt:`Sur un plan à l'échelle ${Qe(1,G(i))}, une pièce mesure <b>${e} cm</b>. Quelle est sa longueur réelle en <b>mètres</b> ?`,kind:"number",answer:t,explanation:`${e} cm × ${G(i)} = ${G(e*i)} cm = ${G(t)} m.`}},()=>{const i=k(2,9);let e=k(2,12);return e===i&&e++,{prompt:`Un carré de côté <b>${i} cm</b> est agrandi : son côté devient <b>${e} cm</b>. Par quel nombre a-t-on multiplié les longueurs ?`,kind:"number",answer:e/i,tolerance:.01,hint:"Une fraction est acceptée.",explanation:`Le coefficient est ${Qe(e,i)} car ${i} × ${Qe(e,i)} = ${e}.`}}],Hd=[()=>{const i=Se([50,25,10,20,75]),e=Se([40,60,80,120,200,240,360,400]),t=e*i/100,n={50:"la moitié (on divise par 2)",25:"le quart (on divise par 4)",10:"le dixième (on divise par 10)",20:"2 × 10 %",75:"3 quarts"};return{prompt:`Calcule mentalement <b>${i} % de ${e}</b>.`,kind:"number",answer:t,explanation:`${i} % c'est ${n[i]} : ${G(t)}.`}},i=>{const e=k(i===1?2:11,i===1?9:49),t=Se([100,200,225,300,450,500,775,1200]),n=le(t*e/100);return{prompt:t*e%100===0&&Math.random()<.5?`Un collège compte ${t} élèves dont ${e} % sont externes. Combien d'élèves sont externes ?`:`Calcule <b>${e} % de ${G(t)} €</b> (en €).`,kind:"number",answer:n,explanation:`${e} % de ${t} = ${t} × ${e} : 100 = ${G(n)}.`}},()=>{const i=Se([20,40,80,100,160]);return{prompt:`Le quart de ${i}, ${Qe(1,4)} de ${i} et 25 % de ${i} : combien valent-ils ?`,kind:"number",answer:i/4,explanation:`Ce sont trois écritures du même calcul : ${i} : 4 = ${i/4}.`}}],Gd=[()=>{const i=k(1,9),e=k(1,59);return{prompt:`Convertis <b>${i} h ${e} min</b> en minutes.`,kind:"number",answer:i*60+e,explanation:`${i} × 60 + ${e} = ${i*60+e} min.`}},()=>{const i=k(70,600);return{prompt:`Convertis <b>${i} min</b> en heures et minutes.`,kind:"pair",answer:[Math.floor(i/60),i%60],hint:"Réponds sous la forme  heures ; minutes  (ex. 3 ; 25).",explanation:`${i} = 60 × ${Math.floor(i/60)} + ${i%60}, donc ${Math.floor(i/60)} h ${i%60} min.`}},()=>{const i=k(6,11),e=k(0,59),t=k(13,21),n=k(0,59),s=t*60+n-(i*60+e),r=o=>o.toString().padStart(2,"0");return{prompt:`Départ à <b>${i} h ${r(e)}</b>, arrivée à <b>${t} h ${r(n)}</b>. Combien de temps a duré le voyage ?`,kind:"pair",answer:[Math.floor(s/60),s%60],hint:"Réponds sous la forme  heures ; minutes.",explanation:`Durée : ${Math.floor(s/60)} h ${s%60} min.`}},()=>{const i=k(30,700);return{prompt:`Convertis <b>${i} h</b> en jours et heures.`,kind:"pair",answer:[Math.floor(i/24),i%24],hint:"Réponds sous la forme  jours ; heures.",explanation:`${i} = 24 × ${Math.floor(i/24)} + ${i%24}.`}}],$d=[i=>{const e=i===1?k(3,15):le(k(20,150)/10),t=i===1?k(2,10):le(k(10,90)/10);return Math.random()<.5?{prompt:`Calcule le <b>périmètre</b> (en cm) d'un rectangle de longueur ${G(e)} cm et de largeur ${G(t)} cm.`,kind:"number",answer:le(2*(e+t)),explanation:`P = 2 × (${G(e)} + ${G(t)}) = ${G(le(2*(e+t)))} cm.`}:{prompt:`Calcule l'<b>aire</b> (en cm²) d'un rectangle de longueur ${G(e)} cm et de largeur ${G(t)} cm.`,kind:"number",answer:le(e*t),explanation:`A = ${G(e)} × ${G(t)} = ${G(le(e*t))} cm².`}},()=>{const i=k(5,12),e=k(3,i),t=k(1,e-1);return{prompt:`Dans une plaque rectangulaire de <b>${i} cm</b> sur <b>${e} cm</b>, on découpe un carré de <b>${t} cm</b> de côté. Quelle est l'aire restante (en cm²) ?`,kind:"number",answer:i*e-t*t,explanation:`${i} × ${e} − ${t} × ${t} = ${i*e} − ${t*t} = ${i*e-t*t} cm².`}},()=>{const i=le(k(15,120)/10);return{prompt:`Un terrain carré a un périmètre de <b>${G(le(4*i))} m</b>. Quelle est la longueur de son côté (en m) ?`,kind:"number",answer:i,explanation:`${G(le(4*i))} : 4 = ${G(i)} m.`}},()=>{const i=Se([()=>{const e=le(k(11,99)/10);return{q:`${G(e)} km² = … m²`,a:e*1e6,e:"1 km² = 1 000 000 m²"}},()=>{const e=k(5,95);return{q:`${e} m² = … dam²`,a:le(e/100),e:"1 dam² = 100 m²"}},()=>{const e=k(15,95);return{q:`${e} cm² = … m²`,a:le(e/1e4),e:"1 m² = 10 000 cm²"}},()=>{const e=le(k(101,999)/100);return{q:`${G(e)} dm² = … cm²`,a:le(e*100),e:"1 dm² = 100 cm²"}},()=>{const e=k(5,95);return{q:`${e} mm² = … cm²`,a:le(e/100),e:"1 cm² = 100 mm²"}}])();return{prompt:`Convertis : <b>${i.q}</b>`,kind:"number",answer:i.a,explanation:`${i.e}, donc ${i.q.replace("…",G(i.a))}.`}},()=>{const i=k(5,12),e=i*k(2,8)+k(1,i-1);return{prompt:`Un rectangle a une longueur de <b>${i} cm</b> et une aire de <b>${e} cm²</b>. Quelle est sa largeur exacte (en cm) ?`,kind:"number",answer:e/i,tolerance:.001,hint:"Une fraction est acceptée.",explanation:`largeur = ${e} : ${i} = ${Qe(e,i)} cm.`}}],Vd=[i=>{const e=i===1?Se([1,2,5,10]):le(k(11,99)/10);return{prompt:`Calcule le <b>périmètre</b> d'un disque de <b>rayon ${G(e)} cm</b> (prends π ≈ 3,14).`,kind:"number",answer:le(2*3.14*e),tolerance:.02,explanation:`P ≈ 2 × 3,14 × ${G(e)} = ${G(le(2*3.14*e))} cm.`}},i=>{const e=i===1?Se([10,20,100]):le(k(11,99)/10);return{prompt:`Calcule le <b>périmètre</b> d'un disque de <b>diamètre ${G(e)} m</b> (π ≈ 3,14).`,kind:"number",answer:le(3.14*e),tolerance:.02,explanation:`P ≈ 3,14 × ${G(e)} = ${G(le(3.14*e))} m.`}},()=>{const i=2*k(1,10),e=le(3.14*i/2);return{prompt:`Une figure est un <b>demi-disque</b> de diamètre <b>${i} cm</b>. Calcule son périmètre, diamètre compris (π ≈ 3,14), en cm.`,kind:"number",answer:le(e+i),tolerance:.02,explanation:`Le demi-cercle mesure 3,14 × ${i} : 2 = ${G(e)} cm ; on ajoute le diamètre : ${G(e)} + ${i} = ${G(le(e+i))} cm.`}},()=>{const i=Se([5,10,15,20,50]);return{prompt:`Un cercle a un périmètre de <b>${G(le(2*3.14*i))} dm</b> (π ≈ 3,14). Quel est son rayon (en dm) ?`,kind:"number",answer:i,tolerance:.05,explanation:`r = P : (2 × 3,14) = ${G(le(2*3.14*i))} : 6,28 = ${i} dm.`}}],Wd=[i=>{const e=k(2,i===1?10:30),t=k(2,i===1?10:25),n=k(2,i===1?10:15);return{prompt:`Calcule le volume (en cm³) d'un pavé droit de dimensions <b>${e} cm × ${t} cm × ${n} cm</b>.`,kind:"number",answer:e*t*n,explanation:`V = ${e} × ${t} × ${n} = ${G(e*t*n)} cm³.`}},()=>{const i=k(2,12);return{prompt:`Quel est le volume (en cm³) d'un cube de <b>${i} cm</b> d'arête ?`,kind:"number",answer:i**3,explanation:`V = ${i} × ${i} × ${i} = ${G(i**3)} cm³.`}},()=>{const i=k(3,6),e=k(2,5),t=k(2,4),n=k(1,i-1),s=Math.random()<.5,r=i*e*t+(s?n:-n);return{prompt:`Avec des cubes de 1 cm³, on construit un pavé droit de ${i} cubes de long, ${e} de large et ${t} de haut, puis on ${s?"ajoute":"retire"} <b>${n} cube${n>1?"s":""}</b>. Quel est le volume de l'assemblage (en cm³) ?`,kind:"number",answer:r,explanation:`${i} × ${e} × ${t} = ${i*e*t} cubes, puis ${s?"+":"−"} ${n} : ${r} cm³.`}},()=>{const i=Se([1.5,2,2.5,3]),e=le(k(5,Math.round(i*10)-3)/10),t=Se([20,25,50,75]),n=le(e+t/100);return{prompt:`Un vase contient déjà <b>${G(e)} L</b> d'eau. On verse encore <b>${t} cL</b>. Combien de litres contient-il maintenant ?`,kind:"number",answer:n,explanation:`${t} cL = ${G(t/100)} L, donc ${G(e)} + ${G(t/100)} = ${G(n)} L.`}}],Xd=[()=>{const i=Se([k(20,80),90,k(100,165),180]),e=i<90?"Aigu":i===90?"Droit":i<180?"Obtus":"Plat";return{prompt:`Quelle est la nature de cet angle ?<br>${rl(i)}`,kind:"choice",answer:e,choices:["Aigu","Droit","Obtus","Plat"],explanation:`Aigu : moins de 90° ; droit : 90° ; obtus : entre 90° et 180° ; plat : 180°. Cet angle mesure environ ${i}°.`}},()=>{const i=Se([30,45,60,65,70,110,120,135,150]),e=Li([30,45,60,65,70,90,110,120,135,150,165].filter(t=>Math.abs(t-i)>=30)).slice(0,3);return{prompt:`Estime la mesure de cet angle :<br>${rl(i)}`,kind:"choice",answer:`${i}°`,choices:Li([i,...e]).map(t=>`${t}°`),explanation:`Compare avec l'angle droit (90°) : cet angle mesure ${i}°.`}},()=>{const i=Se([{t:"un angle droit",a:90},{t:"un angle plat",a:180},{t:"la moitié d'un angle droit",a:45},{t:"un tiers d'angle droit",a:30}]);return{prompt:`Combien de degrés mesure <b>${i.t}</b> ?`,kind:"number",answer:i.a,explanation:`${i.t[0].toUpperCase()+i.t.slice(1)} mesure ${i.a}°.`}},()=>{const i=k(25,90),e=k(25,150-i);return{prompt:`Dans un triangle, deux angles mesurent <b>${i}°</b> et <b>${e}°</b>. Combien mesure le troisième (en degrés) ?`,kind:"number",answer:180-i-e,explanation:`La somme des angles d'un triangle est 180° : 180 − ${i} − ${e} = ${180-i-e}°.`}},()=>{const i=k(20,80);return{prompt:`Un triangle est isocèle ; chacun des deux angles à la base mesure <b>${i}°</b>. Combien mesure l'angle au sommet principal (en degrés) ?`,kind:"number",answer:180-2*i,explanation:`Les angles à la base sont égaux : 180 − 2 × ${i} = ${180-2*i}°.`}},()=>{const i=k(10,85)*2;return Math.random()<.5?{prompt:`La <b>bissectrice</b> d'un angle de <b>${i}°</b> le partage en deux angles. Combien mesure chacun (en degrés) ?`,kind:"number",answer:i/2,explanation:`La bissectrice partage l'angle en deux angles égaux : ${i} : 2 = ${i/2}°.`}:{prompt:`Deux angles sont <b>supplémentaires</b>. L'un mesure <b>${i}°</b>. Combien mesure l'autre (en degrés) ?`,kind:"number",answer:180-i,explanation:`La somme de deux angles supplémentaires est 180° : 180 − ${i} = ${180-i}°.`}}],qd=[{q:"Les diagonales d'un rectangle…",a:"ont la même longueur et se coupent en leur milieu",wrong:["sont toujours perpendiculaires","ne se coupent pas","ont des longueurs différentes"],e:"Un rectangle a des diagonales de même longueur qui se coupent en leur milieu."},{q:"Les diagonales d'un losange…",a:"sont perpendiculaires et se coupent en leur milieu",wrong:["ont toujours la même longueur","sont parallèles","ne se coupent pas en leur milieu"],e:"Dans un losange, les diagonales se coupent en leur milieu et sont perpendiculaires : elles forment 4 triangles rectangles."},{q:"Deux droites perpendiculaires à une même droite sont…",a:"parallèles entre elles",wrong:["perpendiculaires entre elles","sécantes","confondues toujours"],e:"Si deux droites sont perpendiculaires à une même droite, alors elles sont parallèles."},{q:"Si deux droites sont parallèles, toute droite perpendiculaire à l'une est…",a:"perpendiculaire à l'autre",wrong:["parallèle à l'autre","confondue avec l'autre","sans lien avec l'autre"],e:"Si deux droites sont parallèles, toute perpendiculaire à l'une est perpendiculaire à l'autre."},{q:"La médiatrice d'un segment est…",a:"la droite perpendiculaire au segment en son milieu",wrong:["la droite qui passe par une extrémité","le milieu du segment","une droite parallèle au segment"],e:"La médiatrice d'un segment est la droite perpendiculaire à ce segment qui passe par son milieu."},{q:"Un point de la médiatrice de [AB] est…",a:"à égale distance de A et de B",wrong:["plus proche de A que de B","toujours sur [AB]","le milieu de [AB]"],e:"Tout point de la médiatrice d'un segment est équidistant de ses extrémités."},{q:"Un triangle isocèle en A a…",a:"deux côtés de même longueur issus de A",wrong:["trois côtés de même longueur","un angle droit en A","aucun côté égal"],e:"Triangle isocèle en A : AB = AC ; ses angles à la base ont la même mesure."},{q:"Un triangle équilatéral a…",a:"trois côtés de même longueur",wrong:["deux côtés de même longueur seulement","un angle droit","un angle obtus"],e:"Un triangle équilatéral a ses trois côtés de même longueur (et trois angles de même mesure)."},{q:"Le plus court chemin d'un point C à une droite (d) suit…",a:"la perpendiculaire à (d) passant par C",wrong:["une parallèle à (d)","n'importe quelle droite passant par C","la droite (d) elle-même"],e:"La distance d'un point à une droite se mesure sur la perpendiculaire à cette droite passant par ce point."},{q:"La symétrie axiale conserve…",a:"les longueurs, les angles et les aires",wrong:["seulement les longueurs","seulement l'orientation","rien du tout"],e:"Une figure et sa symétrique sont superposables : longueurs, angles, aires et périmètres sont conservés."},{q:"Un carré est…",a:"à la fois un rectangle et un losange",wrong:["un rectangle mais jamais un losange","un losange mais jamais un rectangle","un triangle particulier"],e:"Un carré a 4 angles droits (rectangle) et 4 côtés égaux (losange)."},{q:"Le diamètre d'un cercle mesure…",a:"le double du rayon",wrong:["la moitié du rayon","autant que le rayon","le triple du rayon"],e:"Le diamètre est le double du rayon : D = 2 × r."},{q:"Trois points sont alignés lorsque…",a:"ils appartiennent à une même droite",wrong:["ils forment un triangle","ils sont à égale distance","ils sont sur un même cercle"],e:"Des points alignés appartiennent à une même droite."},{q:"Un pavé droit possède…",a:"6 faces, 12 arêtes et 8 sommets",wrong:["6 faces, 8 arêtes et 12 sommets","4 faces, 6 arêtes et 4 sommets","8 faces, 12 arêtes et 6 sommets"],e:"Un pavé droit a 6 faces rectangulaires, 12 arêtes et 8 sommets."}],Yd=[()=>{const i=Se(qd);return{prompt:i.q,kind:"choice",answer:i.a,choices:Li([i.a,...Li(i.wrong).slice(0,3)]),explanation:i.e}},()=>{const i=le(k(20,90)/10);return{prompt:`Le point M appartient à la médiatrice du segment [AB] et <b>MA = ${G(i)} cm</b>. Combien mesure MB (en cm) ?`,kind:"number",answer:i,explanation:`M est sur la médiatrice de [AB] donc MA = MB = ${G(i)} cm.`}},()=>{const i=k(4,16);return{prompt:`I est le milieu du segment [AB] et <b>AB = ${i} cm</b>. Combien mesure IA (en cm) ?`,kind:"number",answer:i/2,explanation:`I est le milieu donc IA = IB = ${i} : 2 = ${G(i/2)} cm.`}},()=>{const i=le(k(15,80)/10);return Math.random()<.5?{prompt:`Un cercle a un rayon de <b>${G(i)} cm</b>. Combien mesure son diamètre (en cm) ?`,kind:"number",answer:le(2*i),explanation:`D = 2 × r = ${G(le(2*i))} cm.`}:{prompt:`Un cercle a un diamètre de <b>${G(le(2*i))} cm</b>. Combien mesure son rayon (en cm) ?`,kind:"number",answer:i,explanation:`r = D : 2 = ${G(i)} cm.`}}],Zd=[()=>{const i=k(1,9),e=k(1,9),t=Se(["A","B","M","P"]);return{prompt:`Quelles sont les coordonnées du point ${t} ?<br>${sl(10,[{x:i,y:e,label:t}])}`,kind:"pair",answer:[i,e],hint:"Réponds sous la forme  abscisse ; ordonnée  (ex. 4 ; 3).",explanation:`On lit d'abord l'abscisse (horizontal) puis l'ordonnée (vertical) : ${t}(${i} ; ${e}).`}},()=>{const i=Math.random()<.5,e=k(3,7),t=i?e+Se([-3,-2,-1,1,2,3]):k(1,9),n=i?k(1,9):e+Se([-3,-2,-1,1,2,3]),s=i?2*e-t:t,r=i?n:2*e-n;return{prompt:`Quelles sont les coordonnées du symétrique de A par rapport à la droite rouge ?<br>${sl(10,[{x:t,y:n,label:"A"}],{vertical:i,at:e})}`,kind:"pair",answer:[s,r],hint:"Réponds sous la forme  abscisse ; ordonnée.",explanation:`A est à ${Math.abs(i?t-e:n-e)} carreau(x) de l'axe : son symétrique est de l'autre côté, à la même distance, sur la perpendiculaire à l'axe : (${s} ; ${r}).`}},()=>{const i=["nord","est","sud","ouest"],e=[[0,1],[1,0],[0,-1],[-1,0]];let t=k(6,9),n=k(6,9);const s=t,r=n;let o=k(0,3);const l=o,u=[];for(let d=0;d<3;d++){const f=k(1,3);if(t+=e[o][0]*f,n+=e[o][1]*f,u.push(`avance de ${f}`),d<2){const a=Math.random()<.5;o=(o+(a?1:3))%4,u.push(`tourne à ${a?"droite":"gauche"}`)}}return{prompt:`Un robot est en (${s} ; ${r}), tourné vers ${l===3?"l'":"le "}<b>${i[l]}</b> (le nord est vers le haut, l'est vers la droite).<br>Programme : ${u.join(", ")}.<br>Quelles sont ses coordonnées d'arrivée ?`,kind:"pair",answer:[t,n],hint:"Réponds sous la forme  abscisse ; ordonnée.",explanation:`En suivant le programme pas à pas, le robot arrive en (${t} ; ${n}).`}}],jd=[()=>{const i=k(2,6),e=k(3,15),t=k(2,20);return{prompt:`${i} boîtes identiques et ${t} billes contiennent en tout <b>${i*e+t} billes</b>.<br>${Nd(i,String(t),i*e+t)}<br>Combien de billes y a-t-il dans une boîte ?`,kind:"number",answer:e,explanation:`On retire les ${t} billes : ${i*e+t} − ${t} = ${i*e}, puis on partage : ${i*e} : ${i} = ${e}.`}},()=>{const i=k(5,30),e=k(2,15),t=2*i+e;return{prompt:`Léa et Tom ont <b>${t} cartes</b> à eux deux. Léa en a <b>${e} de plus</b> que Tom. Combien Tom en a-t-il ?`,kind:"number",answer:i,explanation:`Sans les ${e} cartes en plus, ils en auraient autant : (${t} − ${e}) : 2 = ${i}.`}},i=>{const e=k(1,6),t=k(2,6),n=i===1?k(5,7):k(10,20),s=r=>e+t*(r-1);return{prompt:`Un motif de blocs grandit régulièrement : étape 1 → ${s(1)} ; étape 2 → ${s(2)} ; étape 3 → ${s(3)} ; étape 4 → ${s(4)}.<br>Combien de blocs faut-il à l'<b>étape ${n}</b> ?`,kind:"number",answer:s(n),explanation:`On ajoute ${t} blocs à chaque étape. De l'étape 1 à l'étape ${n}, on ajoute ${n-1} fois ${t} : ${e} + ${n-1} × ${t} = ${s(n)}.`}}],Kd=[()=>{const i=k(1,6),e=k(1,6),t=k(1,6),n=i+e+t,[s,r]=Se([["rouge",i],["verte",e],["bleue",t]]),o=l=>l>1?"s":"";return{prompt:`Un sac contient ${i} boule${o(i)} rouge${o(i)}, ${e} boule${o(e)} verte${o(e)} et ${t} boule${o(t)} bleue${o(t)}. On tire une boule au hasard. Quelle est la <b>probabilité</b> qu'elle soit <b>${s}</b> ?`,kind:"number",answer:r/n,hint:"Réponds par une fraction, un nombre décimal ou un pourcentage.",explanation:`${r} chance${o(r)} sur ${n}, soit ${Qe(r,n)}.`}},()=>{const i=Se([{t:"un nombre pair",k:3},{t:"le nombre 6",k:1},{t:"un nombre plus petit que 3",k:2},{t:"un multiple de 3",k:2},{t:"un nombre supérieur ou égal à 3",k:4},{t:"le nombre 7",k:0},{t:"un nombre inférieur à 10",k:6}]);return{prompt:`On lance un dé équilibré à 6 faces. Quelle est la <b>probabilité</b> d'obtenir <b>${i.t}</b> ?`,kind:"number",answer:i.k/6,hint:"Une probabilité est comprise entre 0 et 1. Fraction acceptée.",explanation:`${i.k} face${i.k>1?"s":""} sur 6 : ${Qe(i.k,6)}.`}},()=>{const i=Se([100,200,500,1e3]),e=`Environ ${i/2}`;return{prompt:`On lance <b>${i} fois</b> une pièce équilibrée. Combien de « pile » peut-on s'attendre à obtenir ?`,kind:"choice",answer:e,choices:Li([e,`Exactement ${i/2}, à coup sûr`,`Environ ${i/10}`,`${i}`]),explanation:`La probabilité de « pile » est ${Qe(1,2)} : sur un grand nombre de lancers, on s'approche de la moitié, sans certitude.`}},()=>{const i=[0,1,2,3].map(()=>k(3,15)),e=Se([{t:"élèves de 6e A",a:i[0]+i[1]},{t:"élèves de 6e B",a:i[2]+i[3]},{t:"élèves qui font du judo",a:i[0]+i[2]},{t:"élèves qui font du handball",a:i[1]+i[3]}]);return{prompt:`Voici les sports choisis par deux classes :<table class="tab"><tr><th></th><th>Judo</th><th>Handball</th></tr><tr><th>6e A</th><td>${i[0]}</td><td>${i[1]}</td></tr><tr><th>6e B</th><td>${i[2]}</td><td>${i[3]}</td></tr></table>Combien y a-t-il d'<b>${e.t}</b> ?`,kind:"number",answer:e.a,explanation:`On additionne les deux cases de la ligne ou de la colonne concernée : ${e.a}.`}}],Gt=(i,e)=>t=>({theme:i,...Se(e)(t)}),mi={entiers:{id:"entiers",name:"Grands nombres entiers",domain:"Nombres et calculs",generate:Gt("entiers",Fd)},decimaux:{id:"decimaux",name:"Nombres décimaux",domain:"Nombres et calculs",generate:Gt("decimaux",Od)},fractions:{id:"fractions",name:"Fractions",domain:"Nombres et calculs",generate:Gt("fractions",kd)},calcul:{id:"calcul",name:"Calcul mental et en ligne",domain:"Nombres et calculs",generate:Gt("calcul",Bd)},proportionnalite:{id:"proportionnalite",name:"Proportionnalité",domain:"Nombres et calculs",generate:Gt("proportionnalite",zd)},pourcentages:{id:"pourcentages",name:"Pourcentages",domain:"Nombres et calculs",generate:Gt("pourcentages",Hd)},durees:{id:"durees",name:"Durées",domain:"Grandeurs et mesures",generate:Gt("durees",Gd)},aires:{id:"aires",name:"Périmètres et aires",domain:"Grandeurs et mesures",generate:Gt("aires",$d)},cercle:{id:"cercle",name:"Cercle et disque",domain:"Grandeurs et mesures",generate:Gt("cercle",Vd)},volumes:{id:"volumes",name:"Volumes et contenances",domain:"Grandeurs et mesures",generate:Gt("volumes",Wd)},angles:{id:"angles",name:"Angles",domain:"Grandeurs et mesures",generate:Gt("angles",Xd)},geometrie:{id:"geometrie",name:"Figures et propriétés",domain:"Espace et géométrie",generate:Gt("geometrie",Yd)},reperage:{id:"reperage",name:"Repérage et symétrie",domain:"Espace et géométrie",generate:Gt("reperage",Zd)},algebre:{id:"algebre",name:"Nombres inconnus et motifs",domain:"Nombres et calculs",generate:Gt("algebre",jd)},donnees:{id:"donnees",name:"Données et probabilités",domain:"Données et probabilités",generate:Gt("donnees",Kd)}};function Jd(i,e){if(i.kind==="choice")return e===i.answer;if(i.kind==="pair"){const o=e.replace(/[()\s]/g,"").split(/[;/]/);if(o.length!==2)return null;const l=da(o[0]),u=da(o[1]);if(isNaN(l)||isNaN(u))return null;const[d,f]=i.answer;return Math.abs(l-d)<1e-6&&Math.abs(u-f)<1e-6}const t=i.theme==="donnees"&&/%\s*$/.test(e),n=da(e.replace(/%\s*$/,""))/(t?100:1);if(isNaN(n))return null;if(i.check)return i.check(n);const s=i.tolerance??1e-9;return Math.abs(n-i.answer)<=s}function al(i){if(i.kind==="choice")return i.answer;if(i.kind==="pair"){const[t,n]=i.answer;return`${G(t)} ; ${G(n)}`}const e=i.answer;if(Math.abs(e*1e7-Math.round(e*1e7))>1e-4)for(let t=2;t<=100;t++){const n=Math.round(e*t);if(Math.abs(e-n/t)<1e-12)return`${n}/${t}`}return G(e)}const bn=[{id:j.Dirt,name:"Terre",theme:"entiers",level:1},{id:j.Grass,name:"Herbe",theme:"calcul",level:1},{id:j.Stone,name:"Pierre",theme:"decimaux",level:1},{id:j.OakLog,name:"Bûche de chêne",theme:"fractions",level:2},{id:j.Leaves,name:"Feuillage",theme:"proportionnalite",level:2},{id:j.Sand,name:"Sable",theme:"durees",level:2},{id:j.StoneBrick,name:"Pierre taillée",theme:"aires",level:3},{id:j.Snow,name:"Neige",theme:"angles",level:3},{id:j.RedstoneLamp,name:"Lampe",theme:"pourcentages",level:3},{id:j.Sandstone,name:"Grès",theme:"cercle",level:4},{id:j.Water,name:"Eau",theme:"volumes",level:4},{id:j.BirchLog,name:"Bûche de bouleau",theme:"geometrie",level:4},{id:j.Gravel,name:"Gravier",theme:"reperage",level:5},{id:j.BirchLeaves,name:"Feuillage de bouleau",theme:"algebre",level:3},{id:j.SpruceLog,name:"Bûche de sapin",theme:"donnees",level:4}],kr={[j.CoalOre]:{name:"Charbon",xp:15},[j.IronOre]:{name:"Fer",xp:20},[j.GoldOre]:{name:"Or",xp:30},[j.DiamondOre]:{name:"Diamant",xp:50}},Ji=i=>{var e,t;return((e=bn.find(n=>n.id===i))==null?void 0:e.name)??((t=kr[i])==null?void 0:t.name)??"Bloc"},fo=i=>60*(i-1)*i/2,Br=()=>hs("mathcraft-progress-v1"),ys=i=>hs(`mathcraft-validated-${i}`),Ss=i=>hs(`mathcraft-placed-${i}`),Qd=i=>[Br(),Ss(i),ys(i)].map(e=>localStorage.getItem(e)),eh=(i,e)=>[Br(),Ss(i),ys(i)].forEach((t,n)=>{const s=e[n];s==null?localStorage.removeItem(t):localStorage.setItem(t,s)});class Uo{constructor(){T(this,"xp",0);T(this,"counts",new Map);T(this,"stats",{});T(this,"missions",[]);T(this,"missionsDone",0);T(this,"hotbar",[j.Dirt,j.Grass,j.Stone,null,null,null,null,null,null]);T(this,"streak",0);T(this,"bestStreak",0);T(this,"placed",new Set);T(this,"validated",new Set)}static load(){const e=new Uo;try{const t=localStorage.getItem(Br());if(t){const n=JSON.parse(t);e.xp=n.xp??0,e.counts=new Map(Object.entries(n.counts??{}).map(([s,r])=>[Number(s),r])),e.stats=n.stats??{},e.missions=(n.missions??[]).filter(s=>s.kind!=="point"||s.p.tx>=0&&s.p.tz>=0),e.missionsDone=n.missionsDone??0,Array.isArray(n.hotbar)&&n.hotbar.length===9&&(e.hotbar=n.hotbar),e.streak=n.streak??0,e.bestStreak=n.bestStreak??0}}catch{}return e}save(){const e={xp:this.xp,counts:Object.fromEntries(this.counts),stats:this.stats,missions:this.missions,missionsDone:this.missionsDone,hotbar:this.hotbar,streak:this.streak,bestStreak:this.bestStreak};try{localStorage.setItem(Br(),JSON.stringify(e))}catch{}}loadPlaced(e){try{const t=localStorage.getItem(Ss(e));this.placed=new Set(t?JSON.parse(t):[]);const n=localStorage.getItem(ys(e));this.validated=new Set(n?JSON.parse(n):[])}catch{this.placed=new Set,this.validated=new Set}}savePlaced(e){try{localStorage.setItem(Ss(e),JSON.stringify([...this.placed])),localStorage.setItem(ys(e),JSON.stringify([...this.validated]))}catch{}}clearPlaced(e){this.placed.clear(),this.validated.clear();try{localStorage.removeItem(Ss(e)),localStorage.removeItem(ys(e))}catch{}}get level(){let e=1;for(;this.xp>=fo(e+1);)e++;return e}count(e){return this.counts.get(e)??0}add(e,t){this.counts.set(e,this.count(e)+t)}take(e){const t=this.count(e);return t<=0?!1:(this.counts.set(e,t-1),!0)}isUnlocked(e){return this.level>=e.level}difficulty(e){const t=this.stats[e];return t?Math.min(3,1+Math.floor(t.ok/5)):1}unlockedThemes(){return bn.filter(e=>this.isUnlocked(e)).map(e=>e.theme)}record(e,t,n){const s=this.stats[e]??{ok:0,total:0};return s.total++,t&&s.ok++,this.stats[e]=s,t?(this.streak++,this.bestStreak=Math.max(this.bestStreak,this.streak),10+5*(n-1)+(this.streak>=3?5:0)):(this.streak=0,0)}blockReward(e){return 8+4*(e-1)+(this.streak>=3?4:0)}fillHotbar(){for(const e of bn){if(!this.isUnlocked(e)||this.hotbar.includes(e.id))continue;const t=this.hotbar.indexOf(null);if(t<0)return;this.hotbar[t]=e.id}}themeName(e){return mi[e].name}}const Lu="minicraft.renderDistance";function th(i){try{const e=Number(localStorage.getItem(Lu));return Number.isInteger(e)&&e>0?e:i}catch{return i}}function nh(i){try{localStorage.setItem(Lu,String(i))}catch{}}const Ru=1,ih="minicraft",Bn="meta",zn="chunks",ol="world",qs=i=>new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)}),ma=i=>new Promise((e,t)=>{i.oncomplete=()=>e(),i.onerror=()=>t(i.error),i.onabort=()=>t(i.error)});class Ei{constructor(e){this.db=e}static async open(){if(typeof indexedDB>"u")return new Ei(null);try{const e=indexedDB.open(hs(ih),1);return e.onupgradeneeded=()=>{const t=e.result;t.objectStoreNames.contains(Bn)||t.createObjectStore(Bn),t.objectStoreNames.contains(zn)||t.createObjectStore(zn)},new Ei(await qs(e))}catch(e){return console.warn("World storage unavailable, progress will not be saved",e),new Ei(null)}}get available(){return this.db!==null}close(){var e;(e=this.db)==null||e.close()}async loadMeta(){if(!this.db)return null;try{const e=this.db.transaction(Bn,"readonly"),t=await qs(e.objectStore(Bn).get(ol));return sh(t)?t:null}catch(e){return console.warn("Failed to load world metadata",e),null}}async saveMeta(e){if(this.db)try{const t=this.db.transaction(Bn,"readwrite");t.objectStore(Bn).put(e,ol),await ma(t)}catch(t){console.warn("Failed to save world metadata",t)}}async loadChunks(){const e=new Map;if(!this.db)return e;try{const n=this.db.transaction(zn,"readonly").objectStore(zn),[s,r]=await Promise.all([qs(n.getAllKeys()),qs(n.getAll())]);s.forEach((o,l)=>{const u=r[l];typeof o=="string"&&u instanceof Uint32Array&&e.set(o,u)})}catch(t){console.warn("Failed to load saved chunks",t)}return e}async saveChunks(e){if(this.db)try{const t=this.db.transaction(zn,"readwrite"),n=t.objectStore(zn);for(const[s,r]of e)r.length===0?n.delete(s):n.put(r,s);await ma(t)}catch(t){console.warn("Failed to save chunks",t)}}async clear(){if(this.db)try{const e=this.db.transaction([Bn,zn],"readwrite");e.objectStore(Bn).clear(),e.objectStore(zn).clear(),await ma(e)}catch(e){console.warn("Failed to clear world storage",e)}}}const sh=i=>{if(typeof i!="object"||i===null)return!1;const e=i;return e.version===Ru&&typeof e.seed=="number"&&Number.isFinite(e.seed)},rh=()=>{const i=new Uint32Array(1);return crypto.getRandomValues(i),i[0]>>>1};async function ah(){const i=await Ei.open(),e=await i.loadMeta(),t=await i.loadChunks();return i.close(),e?{meta:{...e,updatedAt:e.createdAt},chunks:[...t].map(([n,s])=>[n,Array.from(s)]),maths:Qd(e.seed)}:null}async function oh(i){const e=await Ei.open();await e.clear(),await e.saveChunks(i.chunks.map(([t,n])=>[t,Uint32Array.from(n)])),await e.saveMeta(i.meta),e.close(),eh(i.meta.seed,i.maths)}const po="mathcraft-monde",lh=39e4,Pu=i=>window[i],Du=async(i,e)=>new Response(new Blob([i]).stream().pipeThrough(new e("gzip"))).arrayBuffer(),ch=i=>{const e=new Uint8Array(i);let t="";for(let n=0;n<e.length;n+=8192)t+=String.fromCharCode(...e.subarray(n,n+8192));return btoa(t)},uh=()=>localStorage.getItem(hs("mathcraft-copie")),Iu=i=>localStorage.setItem(hs("mathcraft-copie"),i);async function dh(){var s;const i=window.Suivi;if(!i)return;const t=(s=(await i.appel("progress_get",{keys:[po]})).progress[po])==null?void 0:s.v;if(!t||t.id===uh())return;let n=t.j;if(t.z){const r=Pu("DecompressionStream");if(!r)throw new Error("Navigateur trop ancien pour lire la sauvegarde.");const o=Uint8Array.from(atob(t.z),l=>l.charCodeAt(0));n=JSON.parse(new TextDecoder().decode(await Du(o,r)))}n&&(await oh(n),Iu(t.id))}let ll="";async function cl(){const i=window.Suivi;if(!i)return!0;const e=await ah();if(!e)return!0;const t=JSON.stringify(e);if(t===ll)return!0;const n=`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,s=Pu("CompressionStream"),r=s?{id:n,z:ch(await Du(t,s))}:{id:n,j:e};return JSON.stringify(r).length>lh?!1:(await i.appel("progress_put",{k:po,v:r}),Iu(n),ll=t,!0)}const hh=()=>{try{return localStorage.getItem("suivi-exempt")==="1"}catch{return!1}},fh=i=>(i==null?void 0:i.status)??0,ph=30,mh=120,gh=45,zr=()=>new URL("../",location.href).href,_h=i=>{const e=Math.floor(i/60);return e>=60?`${Math.floor(e/60)} h ${String(e%60).padStart(2,"0")}`:e>=1?`${e} min`:`${Math.max(0,Math.ceil(i))} s`},vh=(i,e)=>`${i} ${e}${i>1?"s":""}`;class xh{constructor(){T(this,"prof",!1);T(this,"etat",null);T(this,"joue",!1);T(this,"reste",0);T(this,"depuisServeur",0);T(this,"depuisCopie",0);T(this,"prevenu",!1);T(this,"tropGros",!1);T(this,"enCours",!1);T(this,"partie",null);T(this,"voile",document.createElement("div"));T(this,"pastille",document.createElement("div"));T(this,"noms",null);T(this,"lancer",()=>{});this.voile.className="acces-voile",this.pastille.className="acces-temps",this.voile.style.display="none",this.pastille.style.display="none",document.body.append(this.pastille,this.voile)}get autorise(){var e;return this.prof||!!((e=this.etat)!=null&&e.acces)}async ouvrir(){var n;const e=((n=window.Suivi)==null?void 0:n.session())??null;if(!e&&hh()){this.prof=!0,nl("prof");return}if(!window.Suivi)return this.afficher("Mathcraft ne peut pas s'ouvrir","<p>Le site n'a pas répondu. Vérifie le réseau, puis recharge la page.</p>"),new Promise(()=>{});if(!e)return this.afficher("Connecte-toi pour jouer","<p>Mathcraft se débloque avec tes exercices : ton code est sur ta carte.</p>",[["👤 Me connecter",()=>{var s;return(s=window.Suivi)==null?void 0:s.ouvrir()}]]),new Promise(()=>{});nl(String(e.id)),await window.Suivi.flush().catch(()=>{});const t=new Promise(s=>this.lancer=s);for(this.verifier(),await t;;)try{await dh();break}catch(s){console.warn("Sauvegarde en ligne inaccessible",s),await new Promise(r=>this.afficher("Ton monde n'a pas pu être chargé","<p>Vérifie le réseau, puis réessaie. Rien n'est perdu.</p>",[["Réessayer",r]]))}this.fermer()}brancher(e){if(this.partie=e,this.prof)return;let t=performance.now();window.setInterval(()=>{const n=performance.now(),s=(n-t)/1e3;t=n,this.battre(s)},1e3),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&this.pause()}),this.peindre()}reprendre(){this.prof||this.joue||(this.joue=!0,this.depuisServeur=0,this.demander("joue"))}pause(){this.prof||!this.joue||(this.joue=!1,this.demander("pause"),this.copier())}battre(e){var t;if(!(!this.joue||!this.etat)){if(this.depuisServeur+=e,this.depuisCopie+=e,this.etat.libre||(this.reste=Math.max(0,this.reste-e),this.reste<=120&&!this.prevenu&&(this.prevenu=!0,(t=this.partie)==null||t.message("⏳ Encore 2 minutes de jeu. Valide un nouvel exercice pour en gagner 10 !"))),this.peindre(),this.depuisServeur>mh){this.bloquer("Connexion perdue","<p>Le jeu a besoin du réseau pour compter ton temps. Ton monde est gardé sur cet appareil.</p>");return}(this.depuisServeur>=ph||!this.etat.libre&&!this.reste)&&!this.enCours&&this.demander("joue"),this.depuisCopie>=gh&&this.copier()}}async demander(e){if(window.Suivi){this.enCours=!0;try{const t=await window.Suivi.appel("mathcraft",{etat:e});this.depuisServeur=0,this.etat=t,this.reste=t.reste,t.reste>120&&(this.prevenu=!1),this.peindre(),t.acces||this.expliquer(t)}catch(t){fh(t)===401?this.bloquer("Reconnecte-toi","<p>Ta connexion est terminée.</p>",[["👤 Me connecter",async()=>{var n;await((n=window.Suivi)==null?void 0:n.logout().catch(()=>{})),location.reload()}]]):e==="etat"&&this.bloquer("Pas de connexion","<p>Le serveur ne répond pas. Vérifie le réseau, puis réessaie.</p>")}finally{this.enCours=!1}}}async verifier(){var e;await this.demander("etat"),(e=this.etat)!=null&&e.acces&&(this.fermer(),this.lancer())}copier(){var e;this.depuisCopie=0,(e=this.partie)==null||e.enregistrer().then(cl).then(t=>{var n;!t&&!this.tropGros&&(this.tropGros=!0,(n=this.partie)==null||n.message("Ton monde est devenu très grand : il reste sur cet appareil, mais n'est plus copié en ligne."))}).catch(t=>console.warn("Copie en ligne reportée",t))}peindre(){const e=this.etat;this.pastille.style.display=e&&this.partie?"block":"none",e&&(this.pastille.classList.toggle("fin",!e.libre&&this.reste<=120),this.pastille.textContent=e.libre?e.raison==="seance"?"🔓 Ouvert pour la séance":"🔓 Jeu libre":`⏳ ${_h(this.reste)}`)}bloquer(e,t,n){const s=this.joue;this.joue=!1,this.partie&&this.partie.arreter().then(cl).catch(()=>{}),s&&(this.etat=null),this.afficher(e,t,n??[["Réessayer",()=>this.verifier()]])}expliquer(e){const t=["Vérifier à nouveau",async()=>{var n;await((n=window.Suivi)==null?void 0:n.flush().catch(()=>{})),this.verifier()}];if(e.raison==="ferme"){this.bloquer("🔒 Séance en cours","<p>Mathcraft est fermé pendant la séance. Ton professeur peut l'ouvrir.</p>",[t]);return}this.bloquer(e.jour?"⏳ Temps de jeu terminé":"Gagne ton temps de jeu",`<p><b>1 nouvel exercice validé aujourd'hui = 10 minutes de jeu aujourd'hui.</b> Les exercices déjà validés avant ne comptent pas.</p>
       <p>Pour valider : 4 bonnes réponses du premier coup, sans indice, sur 5 questions à la suite.</p>
       <p>Encore ${vh(e.manque.length,"exercice")} sur ${e.ouverts} et le jeu sera <b>libre</b> !</p>
       <ul class="acces-liste"></ul>`,[t]),this.lister(e.manque)}async lister(e){const t=this.voile.querySelector(".acces-liste");if(!t)return;const n=this.noms??(this.noms=await bh());t.innerHTML="";for(const s of e){const r=document.createElement("a");r.href=`${zr()}#/${s.ch}/${s.p}`,r.target="_top",r.textContent=n[s.k]??s.k;const o=document.createElement("li");o.append(r),t.append(o)}}fermer(){this.voile.style.display="none"}afficher(e,t,n=[]){const s=document.createElement("div");s.className="acces-boite",s.innerHTML=`<h2>${e}</h2>${t}`;const r=document.createElement("div");r.className="acces-boutons";for(const[l,u]of n){const d=document.createElement("button");d.type="button",d.className="math-btn primary",d.textContent=l,d.addEventListener("click",u),r.append(d)}const o=document.createElement("a");o.className="math-btn",o.href=zr(),o.target="_top",o.textContent="Retour au site",r.append(o),s.append(r),this.voile.replaceChildren(s),this.voile.style.display="flex"}}async function bh(){const i={};try{const t=[...(await(await fetch(zr())).text()).matchAll(/<script src="([^"':]+?\.js(?:\?[^"']*)?)"/g)].map(n=>n[1]);await Promise.all(t.map(async n=>{const s=await(await fetch(zr()+n)).text();for(const r of s.matchAll(/'([\w-]+)': *\{ *ch: *'[^']*'[^\n]*?label: *'((?:[^'\\]|\\.)*)'/g))i[r[1]]=r[2].replace(/\\(.)/g,"$1")}))}catch{}return i}/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const No="158",yh=0,ul=1,Sh=2,Uu=1,Mh=2,Rn=3,On=0,Wt=1,qt=2,ni=0,is=1,dl=2,hl=3,fl=4,Eh=5,vi=100,wh=101,Ah=102,pl=103,ml=104,Th=200,Ch=201,Lh=202,Rh=203,mo=204,go=205,Ph=206,Dh=207,Ih=208,Uh=209,Nh=210,Fh=211,Oh=212,kh=213,Bh=214,zh=0,Hh=1,Gh=2,Hr=3,$h=4,Vh=5,Wh=6,Xh=7,Nu=0,qh=1,Yh=2,ii=0,Zh=1,jh=2,Kh=3,Jh=4,Qh=5,Fu=300,ls=301,cs=302,_o=303,vo=304,ta=306,Ls=1e3,pn=1001,xo=1002,bt=1003,gl=1004,Nr=1005,on=1006,ef=1007,Rs=1008,Un=1009,tf=1010,nf=1011,Fo=1012,Ou=1013,Jn=1014,Qn=1015,Ps=1016,ku=1017,Bu=1018,wi=1020,sf=1021,ln=1023,rf=1024,af=1025,Ai=1026,us=1027,of=1028,zu=1029,lf=1030,Hu=1031,Gu=1033,ga=33776,_a=33777,va=33778,xa=33779,_l=35840,vl=35841,xl=35842,bl=35843,cf=36196,yl=37492,Sl=37496,Ml=37808,El=37809,wl=37810,Al=37811,Tl=37812,Cl=37813,Ll=37814,Rl=37815,Pl=37816,Dl=37817,Il=37818,Ul=37819,Nl=37820,Fl=37821,ba=36492,Ol=36494,kl=36495,uf=36283,Bl=36284,zl=36285,Hl=36286,$u=3e3,Ti=3001,df=3200,hf=3201,ff=0,pf=1,cn="",yt="srgb",kn="srgb-linear",Oo="display-p3",na="display-p3-linear",Gr="linear",rt="srgb",$r="rec709",Vr="p3",Ii=7680,Gl=519,mf=512,gf=513,_f=514,vf=515,xf=516,bf=517,yf=518,Sf=519,bo=35044,Mf=35048,Ds="300 es",yo=1035,In=2e3,Wr=2001;class Pi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $l=1234567;const Ms=Math.PI/180,Is=180/Math.PI;function Nn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function kt(i,e,t){return Math.max(e,Math.min(t,i))}function ko(i,e){return(i%e+e)%e}function Ef(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function wf(i,e,t){return i!==e?(t-i)/(e-i):0}function Es(i,e,t){return(1-t)*i+t*e}function Af(i,e,t,n){return Es(i,e,1-Math.exp(-t*n))}function Tf(i,e=1){return e-Math.abs(ko(i,e*2)-e)}function Cf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Rf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Pf(i,e){return i+Math.random()*(e-i)}function Df(i){return i*(.5-Math.random())}function If(i){i!==void 0&&($l=i);let e=$l+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Uf(i){return i*Ms}function Nf(i){return i*Is}function So(i){return(i&i-1)===0&&i!==0}function Ff(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xr(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Of(i,e,t,n,s){const r=Math.cos,o=Math.sin,l=r(t/2),u=o(t/2),d=r((e+n)/2),f=o((e+n)/2),a=r((e-n)/2),c=o((e-n)/2),h=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(l*f,u*a,u*c,l*d);break;case"YZY":i.set(u*c,l*f,u*a,l*d);break;case"ZXZ":i.set(u*a,u*c,l*f,l*d);break;case"XZX":i.set(l*f,u*g,u*h,l*d);break;case"YXY":i.set(u*h,l*f,u*g,l*d);break;case"ZYZ":i.set(u*g,u*h,l*f,l*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const mn={DEG2RAD:Ms,RAD2DEG:Is,generateUUID:Nn,clamp:kt,euclideanModulo:ko,mapLinear:Ef,inverseLerp:wf,lerp:Es,damp:Af,pingpong:Tf,smoothstep:Cf,smootherstep:Lf,randInt:Rf,randFloat:Pf,randFloatSpread:Df,seededRandom:If,degToRad:Uf,radToDeg:Nf,isPowerOfTwo:So,ceilPowerOfTwo:Ff,floorPowerOfTwo:Xr,setQuaternionFromProperEuler:Of,normalize:tt,denormalize:yn};class Ye{constructor(e=0,t=0){Ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $e{constructor(e,t,n,s,r,o,l,u,d){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,u,d)}set(e,t,n,s,r,o,l,u,d){const f=this.elements;return f[0]=e,f[1]=s,f[2]=l,f[3]=t,f[4]=r,f[5]=u,f[6]=n,f[7]=o,f[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],u=n[6],d=n[1],f=n[4],a=n[7],c=n[2],h=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],v=s[4],M=s[7],w=s[2],C=s[5],L=s[8];return r[0]=o*_+l*x+u*w,r[3]=o*m+l*v+u*C,r[6]=o*p+l*M+u*L,r[1]=d*_+f*x+a*w,r[4]=d*m+f*v+a*C,r[7]=d*p+f*M+a*L,r[2]=c*_+h*x+g*w,r[5]=c*m+h*v+g*C,r[8]=c*p+h*M+g*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],u=e[6],d=e[7],f=e[8];return t*o*f-t*l*d-n*r*f+n*l*u+s*r*d-s*o*u}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],u=e[6],d=e[7],f=e[8],a=f*o-l*d,c=l*u-f*r,h=d*r-o*u,g=t*a+n*c+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=a*_,e[1]=(s*d-f*n)*_,e[2]=(l*n-s*o)*_,e[3]=c*_,e[4]=(f*t-s*u)*_,e[5]=(s*r-l*t)*_,e[6]=h*_,e[7]=(n*u-d*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){const u=Math.cos(r),d=Math.sin(r);return this.set(n*u,n*d,-n*(u*o+d*l)+o+e,-s*d,s*u,-s*(-d*o+u*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(ya.makeScale(e,t)),this}rotate(e){return this.premultiply(ya.makeRotation(-e)),this}translate(e,t){return this.premultiply(ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ya=new $e;function Vu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kf(){const i=Us("canvas");return i.style.display="block",i}const Vl={};function ws(i){i in Vl||(Vl[i]=!0,console.warn(i))}const Wl=new $e().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Xl=new $e().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ys={[kn]:{transfer:Gr,primaries:$r,toReference:i=>i,fromReference:i=>i},[yt]:{transfer:rt,primaries:$r,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[na]:{transfer:Gr,primaries:Vr,toReference:i=>i.applyMatrix3(Xl),fromReference:i=>i.applyMatrix3(Wl)},[Oo]:{transfer:rt,primaries:Vr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Xl),fromReference:i=>i.applyMatrix3(Wl).convertLinearToSRGB()}},Bf=new Set([kn,na]),nt={enabled:!0,_workingColorSpace:kn,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(i){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!i},get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Bf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const n=Ys[e].toReference,s=Ys[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ys[i].primaries},getTransfer:function(i){return i===cn?Gr:Ys[i].transfer}};function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ui;class Wu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ui===void 0&&(Ui=Us("canvas")),Ui.width=e.width,Ui.height=e.height;const n=Ui.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ui}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Us("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ss(t[n]/255)*255):t[n]=ss(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zf=0;class Xu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Nn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Ma(s[o].image)):r.push(Ma(s[o]))}else r=Ma(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hf=0;class Yt extends Pi{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=pn,s=pn,r=on,o=Rs,l=ln,u=Un,d=Yt.DEFAULT_ANISOTROPY,f=cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Nn(),this.name="",this.source=new Xu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=u,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===Ti?yt:cn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case pn:e.x=e.x<0?0:1;break;case xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case pn:e.y=e.y<0?0:1;break;case xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===yt?Ti:$u}set encoding(e){ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ti?yt:cn}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Fu;Yt.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,n=0,s=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const u=e.elements,d=u[0],f=u[4],a=u[8],c=u[1],h=u[5],g=u[9],_=u[2],m=u[6],p=u[10];if(Math.abs(f-c)<.01&&Math.abs(a-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+c)<.1&&Math.abs(a+_)<.1&&Math.abs(g+m)<.1&&Math.abs(d+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(d+1)/2,M=(h+1)/2,w=(p+1)/2,C=(f+c)/4,L=(a+_)/4,$=(g+m)/4;return v>M&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=C/n,r=L/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=$/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=L/r,s=$/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(a-_)*(a-_)+(c-f)*(c-f));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(a-_)/x,this.z=(c-f)/x,this.w=Math.acos((d+h+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gf extends Pi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const s={width:e,height:t,depth:1};n.encoding!==void 0&&(ws("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ti?yt:cn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Yt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Xu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ri extends Gf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Bo extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $f extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let u=n[s+0],d=n[s+1],f=n[s+2],a=n[s+3];const c=r[o+0],h=r[o+1],g=r[o+2],_=r[o+3];if(l===0){e[t+0]=u,e[t+1]=d,e[t+2]=f,e[t+3]=a;return}if(l===1){e[t+0]=c,e[t+1]=h,e[t+2]=g,e[t+3]=_;return}if(a!==_||u!==c||d!==h||f!==g){let m=1-l;const p=u*c+d*h+f*g+a*_,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const w=Math.sqrt(v),C=Math.atan2(w,p*x);m=Math.sin(m*C)/w,l=Math.sin(l*C)/w}const M=l*x;if(u=u*m+c*M,d=d*m+h*M,f=f*m+g*M,a=a*m+_*M,m===1-l){const w=1/Math.sqrt(u*u+d*d+f*f+a*a);u*=w,d*=w,f*=w,a*=w}}e[t]=u,e[t+1]=d,e[t+2]=f,e[t+3]=a}static multiplyQuaternionsFlat(e,t,n,s,r,o){const l=n[s],u=n[s+1],d=n[s+2],f=n[s+3],a=r[o],c=r[o+1],h=r[o+2],g=r[o+3];return e[t]=l*g+f*a+u*h-d*c,e[t+1]=u*g+f*c+d*a-l*h,e[t+2]=d*g+f*h+l*c-u*a,e[t+3]=f*g-l*a-u*c-d*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){const n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,u=Math.sin,d=l(n/2),f=l(s/2),a=l(r/2),c=u(n/2),h=u(s/2),g=u(r/2);switch(o){case"XYZ":this._x=c*f*a+d*h*g,this._y=d*h*a-c*f*g,this._z=d*f*g+c*h*a,this._w=d*f*a-c*h*g;break;case"YXZ":this._x=c*f*a+d*h*g,this._y=d*h*a-c*f*g,this._z=d*f*g-c*h*a,this._w=d*f*a+c*h*g;break;case"ZXY":this._x=c*f*a-d*h*g,this._y=d*h*a+c*f*g,this._z=d*f*g+c*h*a,this._w=d*f*a-c*h*g;break;case"ZYX":this._x=c*f*a-d*h*g,this._y=d*h*a+c*f*g,this._z=d*f*g-c*h*a,this._w=d*f*a+c*h*g;break;case"YZX":this._x=c*f*a+d*h*g,this._y=d*h*a+c*f*g,this._z=d*f*g-c*h*a,this._w=d*f*a-c*h*g;break;case"XZY":this._x=c*f*a-d*h*g,this._y=d*h*a-c*f*g,this._z=d*f*g+c*h*a,this._w=d*f*a+c*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],u=t[9],d=t[2],f=t[6],a=t[10],c=n+l+a;if(c>0){const h=.5/Math.sqrt(c+1);this._w=.25/h,this._x=(f-u)*h,this._y=(r-d)*h,this._z=(o-s)*h}else if(n>l&&n>a){const h=2*Math.sqrt(1+n-l-a);this._w=(f-u)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+d)/h}else if(l>a){const h=2*Math.sqrt(1+l-n-a);this._w=(r-d)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(u+f)/h}else{const h=2*Math.sqrt(1+a-n-l);this._w=(o-s)/h,this._x=(r+d)/h,this._y=(u+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,u=t._y,d=t._z,f=t._w;return this._x=n*f+o*l+s*d-r*u,this._y=s*f+o*u+r*l-n*d,this._z=r*f+o*d+n*u-s*l,this._w=o*f-n*l-s*u-r*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let l=o*e._w+n*e._x+s*e._y+r*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const u=1-l*l;if(u<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this._onChangeCallback(),this}const d=Math.sqrt(u),f=Math.atan2(d,l),a=Math.sin((1-t)*f)/d,c=Math.sin(t*f)/d;return this._w=o*a+this._w*c,this._x=n*a+this._x*c,this._y=s*a+this._y*c,this._z=r*a+this._z*c,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ql.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,u=e.w,d=2*(o*s-l*n),f=2*(l*t-r*s),a=2*(r*n-o*t);return this.x=t+u*d+o*a-l*f,this.y=n+u*f+l*d-r*a,this.z=s+u*a+r*f-o*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,u=t.z;return this.x=s*u-r*l,this.y=r*o-n*u,this.z=n*l-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ea.copy(this).projectOnVector(e),this.sub(Ea)}reflect(e){return this.sub(Ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ea=new P,ql=new Gs;class ai{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,un):un.fromBufferAttribute(r,o),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(e.matrixWorld),this.union(Zs)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ms),js.subVectors(this.max,ms),Ni.subVectors(e.a,ms),Fi.subVectors(e.b,ms),Oi.subVectors(e.c,ms),Hn.subVectors(Fi,Ni),Gn.subVectors(Oi,Fi),ui.subVectors(Ni,Oi);let t=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-ui.z,ui.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,ui.z,0,-ui.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-ui.y,ui.x,0];return!wa(t,Ni,Fi,Oi,js)||(t=[1,0,0,0,1,0,0,0,1],!wa(t,Ni,Fi,Oi,js))?!1:(Ks.crossVectors(Hn,Gn),t=[Ks.x,Ks.y,Ks.z],wa(t,Ni,Fi,Oi,js))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const wn=[new P,new P,new P,new P,new P,new P,new P,new P],un=new P,Zs=new ai,Ni=new P,Fi=new P,Oi=new P,Hn=new P,Gn=new P,ui=new P,ms=new P,js=new P,Ks=new P,di=new P;function wa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){di.fromArray(i,r);const l=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),u=e.dot(di),d=t.dot(di),f=n.dot(di);if(Math.max(-Math.max(u,d,f),Math.min(u,d,f))>l)return!1}return!0}const Vf=new ai,gs=new P,Aa=new P;class Di{constructor(e=new P,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Vf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);const t=gs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Aa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(Aa)),this.expandByPoint(gs.copy(e.center).sub(Aa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const An=new P,Ta=new P,Js=new P,$n=new P,Ca=new P,Qs=new P,La=new P;class qu{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=An.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(An.copy(this.origin).addScaledVector(this.direction,t),An.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ta.copy(e).add(t).multiplyScalar(.5),Js.copy(t).sub(e).normalize(),$n.copy(this.origin).sub(Ta);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Js),l=$n.dot(this.direction),u=-$n.dot(Js),d=$n.lengthSq(),f=Math.abs(1-o*o);let a,c,h,g;if(f>0)if(a=o*u-l,c=o*l-u,g=r*f,a>=0)if(c>=-g)if(c<=g){const _=1/f;a*=_,c*=_,h=a*(a+o*c+2*l)+c*(o*a+c+2*u)+d}else c=r,a=Math.max(0,-(o*c+l)),h=-a*a+c*(c+2*u)+d;else c=-r,a=Math.max(0,-(o*c+l)),h=-a*a+c*(c+2*u)+d;else c<=-g?(a=Math.max(0,-(-o*r+l)),c=a>0?-r:Math.min(Math.max(-r,-u),r),h=-a*a+c*(c+2*u)+d):c<=g?(a=0,c=Math.min(Math.max(-r,-u),r),h=c*(c+2*u)+d):(a=Math.max(0,-(o*r+l)),c=a>0?r:Math.min(Math.max(-r,-u),r),h=-a*a+c*(c+2*u)+d);else c=o>0?-r:r,a=Math.max(0,-(o*c+l)),h=-a*a+c*(c+2*u)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,a),s&&s.copy(Ta).addScaledVector(Js,c),h}intersectSphere(e,t){An.subVectors(e.center,this.origin);const n=An.dot(this.direction),s=An.dot(An)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),l=n-o,u=n+o;return u<0?null:l<0?this.at(u,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,u;const d=1/this.direction.x,f=1/this.direction.y,a=1/this.direction.z,c=this.origin;return d>=0?(n=(e.min.x-c.x)*d,s=(e.max.x-c.x)*d):(n=(e.max.x-c.x)*d,s=(e.min.x-c.x)*d),f>=0?(r=(e.min.y-c.y)*f,o=(e.max.y-c.y)*f):(r=(e.max.y-c.y)*f,o=(e.min.y-c.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),a>=0?(l=(e.min.z-c.z)*a,u=(e.max.z-c.z)*a):(l=(e.max.z-c.z)*a,u=(e.min.z-c.z)*a),n>u||l>s)||((l>n||n!==n)&&(n=l),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,t,n,s,r){Ca.subVectors(t,e),Qs.subVectors(n,e),La.crossVectors(Ca,Qs);let o=this.direction.dot(La),l;if(o>0){if(s)return null;l=1}else if(o<0)l=-1,o=-o;else return null;$n.subVectors(this.origin,e);const u=l*this.direction.dot(Qs.crossVectors($n,Qs));if(u<0)return null;const d=l*this.direction.dot(Ca.cross($n));if(d<0||u+d>o)return null;const f=-l*$n.dot(La);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,t,n,s,r,o,l,u,d,f,a,c,h,g,_,m){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,u,d,f,a,c,h,g,_,m)}set(e,t,n,s,r,o,l,u,d,f,a,c,h,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=l,p[13]=u,p[2]=d,p[6]=f,p[10]=a,p[14]=c,p[3]=h,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ki.setFromMatrixColumn(e,0).length(),r=1/ki.setFromMatrixColumn(e,1).length(),o=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),u=Math.cos(s),d=Math.sin(s),f=Math.cos(r),a=Math.sin(r);if(e.order==="XYZ"){const c=o*f,h=o*a,g=l*f,_=l*a;t[0]=u*f,t[4]=-u*a,t[8]=d,t[1]=h+g*d,t[5]=c-_*d,t[9]=-l*u,t[2]=_-c*d,t[6]=g+h*d,t[10]=o*u}else if(e.order==="YXZ"){const c=u*f,h=u*a,g=d*f,_=d*a;t[0]=c+_*l,t[4]=g*l-h,t[8]=o*d,t[1]=o*a,t[5]=o*f,t[9]=-l,t[2]=h*l-g,t[6]=_+c*l,t[10]=o*u}else if(e.order==="ZXY"){const c=u*f,h=u*a,g=d*f,_=d*a;t[0]=c-_*l,t[4]=-o*a,t[8]=g+h*l,t[1]=h+g*l,t[5]=o*f,t[9]=_-c*l,t[2]=-o*d,t[6]=l,t[10]=o*u}else if(e.order==="ZYX"){const c=o*f,h=o*a,g=l*f,_=l*a;t[0]=u*f,t[4]=g*d-h,t[8]=c*d+_,t[1]=u*a,t[5]=_*d+c,t[9]=h*d-g,t[2]=-d,t[6]=l*u,t[10]=o*u}else if(e.order==="YZX"){const c=o*u,h=o*d,g=l*u,_=l*d;t[0]=u*f,t[4]=_-c*a,t[8]=g*a+h,t[1]=a,t[5]=o*f,t[9]=-l*f,t[2]=-d*f,t[6]=h*a+g,t[10]=c-_*a}else if(e.order==="XZY"){const c=o*u,h=o*d,g=l*u,_=l*d;t[0]=u*f,t[4]=-a,t[8]=d*f,t[1]=c*a+_,t[5]=o*f,t[9]=h*a-g,t[2]=g*a-h,t[6]=l*f,t[10]=_*a+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wf,e,Xf)}lookAt(e,t,n){const s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Vn.crossVectors(n,en),Vn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Vn.crossVectors(n,en)),Vn.normalize(),er.crossVectors(en,Vn),s[0]=Vn.x,s[4]=er.x,s[8]=en.x,s[1]=Vn.y,s[5]=er.y,s[9]=en.y,s[2]=Vn.z,s[6]=er.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],u=n[8],d=n[12],f=n[1],a=n[5],c=n[9],h=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],v=n[7],M=n[11],w=n[15],C=s[0],L=s[4],$=s[8],y=s[12],A=s[1],W=s[5],Q=s[9],ee=s[13],D=s[2],H=s[6],Z=s[10],q=s[14],se=s[3],Y=s[7],K=s[11],I=s[15];return r[0]=o*C+l*A+u*D+d*se,r[4]=o*L+l*W+u*H+d*Y,r[8]=o*$+l*Q+u*Z+d*K,r[12]=o*y+l*ee+u*q+d*I,r[1]=f*C+a*A+c*D+h*se,r[5]=f*L+a*W+c*H+h*Y,r[9]=f*$+a*Q+c*Z+h*K,r[13]=f*y+a*ee+c*q+h*I,r[2]=g*C+_*A+m*D+p*se,r[6]=g*L+_*W+m*H+p*Y,r[10]=g*$+_*Q+m*Z+p*K,r[14]=g*y+_*ee+m*q+p*I,r[3]=x*C+v*A+M*D+w*se,r[7]=x*L+v*W+M*H+w*Y,r[11]=x*$+v*Q+M*Z+w*K,r[15]=x*y+v*ee+M*q+w*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],u=e[9],d=e[13],f=e[2],a=e[6],c=e[10],h=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*u*a-s*d*a-r*l*c+n*d*c+s*l*h-n*u*h)+_*(+t*u*h-t*d*c+r*o*c-s*o*h+s*d*f-r*u*f)+m*(+t*d*a-t*l*h-r*o*a+n*o*h+r*l*f-n*d*f)+p*(-s*l*f-t*u*a+t*l*c+s*o*a-n*o*c+n*u*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],u=e[6],d=e[7],f=e[8],a=e[9],c=e[10],h=e[11],g=e[12],_=e[13],m=e[14],p=e[15],x=a*m*d-_*c*d+_*u*h-l*m*h-a*u*p+l*c*p,v=g*c*d-f*m*d-g*u*h+o*m*h+f*u*p-o*c*p,M=f*_*d-g*a*d+g*l*h-o*_*h-f*l*p+o*a*p,w=g*a*u-f*_*u-g*l*c+o*_*c+f*l*m-o*a*m,C=t*x+n*v+s*M+r*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/C;return e[0]=x*L,e[1]=(_*c*r-a*m*r-_*s*h+n*m*h+a*s*p-n*c*p)*L,e[2]=(l*m*r-_*u*r+_*s*d-n*m*d-l*s*p+n*u*p)*L,e[3]=(a*u*r-l*c*r-a*s*d+n*c*d+l*s*h-n*u*h)*L,e[4]=v*L,e[5]=(f*m*r-g*c*r+g*s*h-t*m*h-f*s*p+t*c*p)*L,e[6]=(g*u*r-o*m*r-g*s*d+t*m*d+o*s*p-t*u*p)*L,e[7]=(o*c*r-f*u*r+f*s*d-t*c*d-o*s*h+t*u*h)*L,e[8]=M*L,e[9]=(g*a*r-f*_*r-g*n*h+t*_*h+f*n*p-t*a*p)*L,e[10]=(o*_*r-g*l*r+g*n*d-t*_*d-o*n*p+t*l*p)*L,e[11]=(f*l*r-o*a*r-f*n*d+t*a*d+o*n*h-t*l*h)*L,e[12]=w*L,e[13]=(f*_*s-g*a*s+g*n*c-t*_*c-f*n*m+t*a*m)*L,e[14]=(g*l*s-o*_*s-g*n*u+t*_*u+o*n*m-t*l*m)*L,e[15]=(o*a*s-f*l*s+f*n*u-t*a*u-o*n*c+t*l*c)*L,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,u=e.z,d=r*o,f=r*l;return this.set(d*o+n,d*l-s*u,d*u+s*l,0,d*l+s*u,f*l+n,f*u-s*o,0,d*u-s*l,f*u+s*o,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,l=t._z,u=t._w,d=r+r,f=o+o,a=l+l,c=r*d,h=r*f,g=r*a,_=o*f,m=o*a,p=l*a,x=u*d,v=u*f,M=u*a,w=n.x,C=n.y,L=n.z;return s[0]=(1-(_+p))*w,s[1]=(h+M)*w,s[2]=(g-v)*w,s[3]=0,s[4]=(h-M)*C,s[5]=(1-(c+p))*C,s[6]=(m+x)*C,s[7]=0,s[8]=(g+v)*L,s[9]=(m-x)*L,s[10]=(1-(c+_))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ki.set(s[0],s[1],s[2]).length();const o=ki.set(s[4],s[5],s[6]).length(),l=ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],dn.copy(this);const d=1/r,f=1/o,a=1/l;return dn.elements[0]*=d,dn.elements[1]*=d,dn.elements[2]*=d,dn.elements[4]*=f,dn.elements[5]*=f,dn.elements[6]*=f,dn.elements[8]*=a,dn.elements[9]*=a,dn.elements[10]*=a,t.setFromRotationMatrix(dn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,o,l=In){const u=this.elements,d=2*r/(t-e),f=2*r/(n-s),a=(t+e)/(t-e),c=(n+s)/(n-s);let h,g;if(l===In)h=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(l===Wr)h=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=d,u[4]=0,u[8]=a,u[12]=0,u[1]=0,u[5]=f,u[9]=c,u[13]=0,u[2]=0,u[6]=0,u[10]=h,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=In){const u=this.elements,d=1/(t-e),f=1/(n-s),a=1/(o-r),c=(t+e)*d,h=(n+s)*f;let g,_;if(l===In)g=(o+r)*a,_=-2*a;else if(l===Wr)g=r*a,_=-1*a;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=2*d,u[4]=0,u[8]=0,u[12]=-c,u[1]=0,u[5]=2*f,u[9]=0,u[13]=-h,u[2]=0,u[6]=0,u[10]=_,u[14]=-g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ki=new P,dn=new gt,Wf=new P(0,0,0),Xf=new P(1,1,1),Vn=new P,er=new P,en=new P,Yl=new gt,Zl=new Gs;class si{constructor(e=0,t=0,n=0,s=si.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],l=s[8],u=s[1],d=s[5],f=s[9],a=s[2],c=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,d),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,h),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-a,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-a,h),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,h),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-f,d),this._y=Math.atan2(-a,r)):(this._x=0,this._y=Math.atan2(l,h));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,d),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zl.setFromEuler(this),this.setFromQuaternion(Zl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}si.DEFAULT_ORDER="XYZ";class Yu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qf=0;const jl=new P,Bi=new Gs,Tn=new gt,tr=new P,_s=new P,Yf=new P,Zf=new Gs,Kl=new P(1,0,0),Jl=new P(0,1,0),Ql=new P(0,0,1),jf={type:"added"},Kf={type:"removed"};class Zt extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new P,t=new si,n=new Gs,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new $e}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new Yu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(Kl,e)}rotateY(e){return this.rotateOnAxis(Jl,e)}rotateZ(e){return this.rotateOnAxis(Ql,e)}translateOnAxis(e,t){return jl.copy(e).applyQuaternion(this.quaternion),this.position.add(jl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kl,e)}translateY(e){return this.translateOnAxis(Jl,e)}translateZ(e){return this.translateOnAxis(Ql,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tr.copy(e):tr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(_s,tr,this.up):Tn.lookAt(tr,_s,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(Tn),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(jf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kf)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t){let n=[];this[e]===t&&n.push(this);for(let s=0,r=this.children.length;s<r;s++){const o=this.children[s].getObjectsByProperty(e,t);o.length>0&&(n=n.concat(o))}return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,Yf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,Zf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++){const r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++){const l=s[r];l.matrixWorldAutoUpdate===!0&&l.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()));function r(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const u=l.shapes;if(Array.isArray(u))for(let d=0,f=u.length;d<f;d++){const a=u[d];r(e.shapes,a)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let u=0,d=this.material.length;u<d;u++)l.push(r(e.materials,this.material[u]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const u=this.animations[l];s.animations.push(r(e.animations,u))}}if(t){const l=o(e.geometries),u=o(e.materials),d=o(e.textures),f=o(e.images),a=o(e.shapes),c=o(e.skeletons),h=o(e.animations),g=o(e.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),d.length>0&&(n.textures=d),f.length>0&&(n.images=f),a.length>0&&(n.shapes=a),c.length>0&&(n.skeletons=c),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(l){const u=[];for(const d in l){const f=l[d];delete f.metadata,u.push(f)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Zt.DEFAULT_UP=new P(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new P,Cn=new P,Ra=new P,Ln=new P,zi=new P,Hi=new P,ec=new P,Pa=new P,Da=new P,Ia=new P;let nr=!1;class fn{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hn.subVectors(e,t),s.cross(hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hn.subVectors(s,t),Cn.subVectors(n,t),Ra.subVectors(e,t);const o=hn.dot(hn),l=hn.dot(Cn),u=hn.dot(Ra),d=Cn.dot(Cn),f=Cn.dot(Ra),a=o*d-l*l;if(a===0)return r.set(-2,-1,-1);const c=1/a,h=(d*u-l*f)*c,g=(o*f-l*u)*c;return r.set(1-h-g,g,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ln),Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getUV(e,t,n,s,r,o,l,u){return nr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),nr=!0),this.getInterpolation(e,t,n,s,r,o,l,u)}static getInterpolation(e,t,n,s,r,o,l,u){return this.getBarycoord(e,t,n,s,Ln),u.setScalar(0),u.addScaledVector(r,Ln.x),u.addScaledVector(o,Ln.y),u.addScaledVector(l,Ln.z),u}static isFrontFacing(e,t,n,s){return hn.subVectors(n,t),Cn.subVectors(e,t),hn.cross(Cn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),hn.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return nr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),nr=!0),fn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return fn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,l;zi.subVectors(s,n),Hi.subVectors(r,n),Pa.subVectors(e,n);const u=zi.dot(Pa),d=Hi.dot(Pa);if(u<=0&&d<=0)return t.copy(n);Da.subVectors(e,s);const f=zi.dot(Da),a=Hi.dot(Da);if(f>=0&&a<=f)return t.copy(s);const c=u*a-f*d;if(c<=0&&u>=0&&f<=0)return o=u/(u-f),t.copy(n).addScaledVector(zi,o);Ia.subVectors(e,r);const h=zi.dot(Ia),g=Hi.dot(Ia);if(g>=0&&h<=g)return t.copy(r);const _=h*d-u*g;if(_<=0&&d>=0&&g<=0)return l=d/(d-g),t.copy(n).addScaledVector(Hi,l);const m=f*g-h*a;if(m<=0&&a-f>=0&&h-g>=0)return ec.subVectors(r,s),l=(a-f)/(a-f+(h-g)),t.copy(s).addScaledVector(ec,l);const p=1/(m+_+c);return o=_*p,l=c*p,t.copy(n).addScaledVector(zi,o).addScaledVector(Hi,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},ir={h:0,s:0,l:0};function Ua(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class be{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=ko(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ua(o,r,e+1/3),this.g=Ua(o,r,e),this.b=Ua(o,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){const n=Zu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return nt.fromWorkingColorSpace(Ot.copy(this),e),Math.round(kt(Ot.r*255,0,255))*65536+Math.round(kt(Ot.g*255,0,255))*256+Math.round(kt(Ot.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Ot.copy(this),t);const n=Ot.r,s=Ot.g,r=Ot.b,o=Math.max(n,s,r),l=Math.min(n,s,r);let u,d;const f=(l+o)/2;if(l===o)u=0,d=0;else{const a=o-l;switch(d=f<=.5?a/(o+l):a/(2-o-l),o){case n:u=(s-r)/a+(s<r?6:0);break;case s:u=(r-n)/a+2;break;case r:u=(n-s)/a+4;break}u/=6}return e.h=u,e.s=d,e.l=f,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=yt){nt.fromWorkingColorSpace(Ot.copy(this),e);const t=Ot.r,n=Ot.g,s=Ot.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(ir);const n=Es(Wn.h,ir.h,t),s=Es(Wn.s,ir.s,t),r=Es(Wn.l,ir.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new be;be.NAMES=Zu;let Jf=0;class $s extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=is,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mo,this.blendDst=go,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mo&&(n.blendSrc=this.blendSrc),this.blendDst!==go&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const l in r){const u=r[l];delete u.metadata,o.push(u)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Vs extends $s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xt=new P,sr=new Ye;class Ct{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bo,this.updateRange={offset:0,count:-1},this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix3(e),this.setXY(t,sr.x,sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),s=tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),s=tt(s,this.array),r=tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bo&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}}class ju extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ku extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class lt extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Qf=0;const an=new gt,Na=new Zt,Gi=new P,tn=new ai,vs=new ai,Tt=new P;class Bt extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vu(e)?Ku:ju)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Na.lookAt(e),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){const t=[];for(let n=0,s=e.length;n<s;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new lt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];vs.setFromBufferAttribute(l),this.morphTargetsRelative?(Tt.addVectors(tn.min,vs.min),tn.expandByPoint(Tt),Tt.addVectors(tn.max,vs.max),tn.expandByPoint(Tt)):(tn.expandByPoint(vs.min),tn.expandByPoint(vs.max))}tn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Tt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tt));if(t)for(let r=0,o=t.length;r<o;r++){const l=t[r],u=this.morphTargetsRelative;for(let d=0,f=l.count;d<f;d++)Tt.fromBufferAttribute(l,d),u&&(Gi.fromBufferAttribute(e,d),Tt.add(Gi)),s=Math.max(s,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,l=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*l),4));const u=this.getAttribute("tangent").array,d=[],f=[];for(let A=0;A<l;A++)d[A]=new P,f[A]=new P;const a=new P,c=new P,h=new P,g=new Ye,_=new Ye,m=new Ye,p=new P,x=new P;function v(A,W,Q){a.fromArray(s,A*3),c.fromArray(s,W*3),h.fromArray(s,Q*3),g.fromArray(o,A*2),_.fromArray(o,W*2),m.fromArray(o,Q*2),c.sub(a),h.sub(a),_.sub(g),m.sub(g);const ee=1/(_.x*m.y-m.x*_.y);isFinite(ee)&&(p.copy(c).multiplyScalar(m.y).addScaledVector(h,-_.y).multiplyScalar(ee),x.copy(h).multiplyScalar(_.x).addScaledVector(c,-m.x).multiplyScalar(ee),d[A].add(p),d[W].add(p),d[Q].add(p),f[A].add(x),f[W].add(x),f[Q].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let A=0,W=M.length;A<W;++A){const Q=M[A],ee=Q.start,D=Q.count;for(let H=ee,Z=ee+D;H<Z;H+=3)v(n[H+0],n[H+1],n[H+2])}const w=new P,C=new P,L=new P,$=new P;function y(A){L.fromArray(r,A*3),$.copy(L);const W=d[A];w.copy(W),w.sub(L.multiplyScalar(L.dot(W))).normalize(),C.crossVectors($,W);const ee=C.dot(f[A])<0?-1:1;u[A*4]=w.x,u[A*4+1]=w.y,u[A*4+2]=w.z,u[A*4+3]=ee}for(let A=0,W=M.length;A<W;++A){const Q=M[A],ee=Q.start,D=Q.count;for(let H=ee,Z=ee+D;H<Z;H+=3)y(n[H+0]),y(n[H+1]),y(n[H+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,h=n.count;c<h;c++)n.setXYZ(c,0,0,0);const s=new P,r=new P,o=new P,l=new P,u=new P,d=new P,f=new P,a=new P;if(e)for(let c=0,h=e.count;c<h;c+=3){const g=e.getX(c+0),_=e.getX(c+1),m=e.getX(c+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),f.subVectors(o,r),a.subVectors(s,r),f.cross(a),l.fromBufferAttribute(n,g),u.fromBufferAttribute(n,_),d.fromBufferAttribute(n,m),l.add(f),u.add(f),d.add(f),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(_,u.x,u.y,u.z),n.setXYZ(m,d.x,d.y,d.z)}else for(let c=0,h=t.count;c<h;c+=3)s.fromBufferAttribute(t,c+0),r.fromBufferAttribute(t,c+1),o.fromBufferAttribute(t,c+2),f.subVectors(o,r),a.subVectors(s,r),f.cross(a),n.setXYZ(c+0,f.x,f.y,f.z),n.setXYZ(c+1,f.x,f.y,f.z),n.setXYZ(c+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(l,u){const d=l.array,f=l.itemSize,a=l.normalized,c=new d.constructor(u.length*f);let h=0,g=0;for(let _=0,m=u.length;_<m;_++){l.isInterleavedBufferAttribute?h=u[_]*l.data.stride+l.offset:h=u[_]*f;for(let p=0;p<f;p++)c[g++]=d[h++]}return new Ct(c,f,a)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,n=this.index.array,s=this.attributes;for(const l in s){const u=s[l],d=e(u,n);t.setAttribute(l,d)}const r=this.morphAttributes;for(const l in r){const u=[],d=r[l];for(let f=0,a=d.length;f<a;f++){const c=d[f],h=e(c,n);u.push(h)}t.morphAttributes[l]=u}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,u=o.length;l<u;l++){const d=o[l];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const d in u)u[d]!==void 0&&(e[d]=u[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const d=n[u];e.data.attributes[u]=d.toJSON(e.data)}const s={};let r=!1;for(const u in this.morphAttributes){const d=this.morphAttributes[u],f=[];for(let a=0,c=d.length;a<c;a++){const h=d[a];f.push(h.toJSON(e.data))}f.length>0&&(s[u]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const d in s){const f=s[d];this.setAttribute(d,f.clone(t))}const r=e.morphAttributes;for(const d in r){const f=[],a=r[d];for(let c=0,h=a.length;c<h;c++)f.push(a[c].clone(t));this.morphAttributes[d]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let d=0,f=o.length;d<f;d++){const a=o[d];this.addGroup(a.start,a.count,a.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tc=new gt,hi=new qu,rr=new Di,nc=new P,$i=new P,Vi=new P,Wi=new P,Fa=new P,ar=new P,or=new Ye,lr=new Ye,cr=new Ye,ic=new P,sc=new P,rc=new P,ur=new P,dr=new P;class Lt extends Zt{constructor(e=new Bt,t=new Vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){ar.set(0,0,0);for(let u=0,d=r.length;u<d;u++){const f=l[u],a=r[u];f!==0&&(Fa.fromBufferAttribute(a,e),o?ar.addScaledVector(Fa,f):ar.addScaledVector(Fa.sub(t),f))}t.add(ar)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),hi.copy(e.ray).recast(e.near),!(rr.containsPoint(hi.origin)===!1&&(hi.intersectSphere(rr,nc)===null||hi.origin.distanceToSquared(nc)>(e.far-e.near)**2))&&(tc.copy(r).invert(),hi.copy(e.ray).applyMatrix4(tc),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,l=r.index,u=r.attributes.position,d=r.attributes.uv,f=r.attributes.uv1,a=r.attributes.normal,c=r.groups,h=r.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,_=c.length;g<_;g++){const m=c[g],p=o[m.materialIndex],x=Math.max(m.start,h.start),v=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let M=x,w=v;M<w;M+=3){const C=l.getX(M),L=l.getX(M+1),$=l.getX(M+2);s=hr(this,p,e,n,d,f,a,C,L,$),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){const x=l.getX(m),v=l.getX(m+1),M=l.getX(m+2);s=hr(this,o,e,n,d,f,a,x,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(o))for(let g=0,_=c.length;g<_;g++){const m=c[g],p=o[m.materialIndex],x=Math.max(m.start,h.start),v=Math.min(u.count,Math.min(m.start+m.count,h.start+h.count));for(let M=x,w=v;M<w;M+=3){const C=M,L=M+1,$=M+2;s=hr(this,p,e,n,d,f,a,C,L,$),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),_=Math.min(u.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){const x=m,v=m+1,M=m+2;s=hr(this,o,e,n,d,f,a,x,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function ep(i,e,t,n,s,r,o,l){let u;if(e.side===Wt?u=n.intersectTriangle(o,r,s,!0,l):u=n.intersectTriangle(s,r,o,e.side===On,l),u===null)return null;dr.copy(l),dr.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(dr);return d<t.near||d>t.far?null:{distance:d,point:dr.clone(),object:i}}function hr(i,e,t,n,s,r,o,l,u,d){i.getVertexPosition(l,$i),i.getVertexPosition(u,Vi),i.getVertexPosition(d,Wi);const f=ep(i,e,t,n,$i,Vi,Wi,ur);if(f){s&&(or.fromBufferAttribute(s,l),lr.fromBufferAttribute(s,u),cr.fromBufferAttribute(s,d),f.uv=fn.getInterpolation(ur,$i,Vi,Wi,or,lr,cr,new Ye)),r&&(or.fromBufferAttribute(r,l),lr.fromBufferAttribute(r,u),cr.fromBufferAttribute(r,d),f.uv1=fn.getInterpolation(ur,$i,Vi,Wi,or,lr,cr,new Ye),f.uv2=f.uv1),o&&(ic.fromBufferAttribute(o,l),sc.fromBufferAttribute(o,u),rc.fromBufferAttribute(o,d),f.normal=fn.getInterpolation(ur,$i,Vi,Wi,ic,sc,rc,new P),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const a={a:l,b:u,c:d,normal:new P,materialIndex:0};fn.getNormal($i,Vi,Wi,a.normal),f.face=a}return f}class oi extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const u=[],d=[],f=[],a=[];let c=0,h=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(a,2));function g(_,m,p,x,v,M,w,C,L,$,y){const A=M/L,W=w/$,Q=M/2,ee=w/2,D=C/2,H=L+1,Z=$+1;let q=0,se=0;const Y=new P;for(let K=0;K<Z;K++){const I=K*W-ee;for(let X=0;X<H;X++){const de=X*A-Q;Y[_]=de*x,Y[m]=I*v,Y[p]=D,d.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[p]=C>0?1:-1,f.push(Y.x,Y.y,Y.z),a.push(X/L),a.push(1-K/$),q+=1}}for(let K=0;K<$;K++)for(let I=0;I<L;I++){const X=c+I+H*K,de=c+I+H*(K+1),pe=c+(I+1)+H*(K+1),_e=c+(I+1)+H*K;u.push(X,de,_e),u.push(de,pe,_e),se+=6}l.addGroup(h,se,y),h+=se,c+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ds(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Vt(i){const e={};for(let t=0;t<i.length;t++){const n=ds(i[t]);for(const s in n)e[s]=n[s]}return e}function tp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ju(i){return i.getRenderTarget()===null?i.outputColorSpace:nt.workingColorSpace}const zo={clone:ds,merge:Vt};var np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jt extends $s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=tp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Ho extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=In}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class sn extends Ho{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const u=o.fullWidth,d=o.fullHeight;r+=o.offsetX*s/u,t-=o.offsetY*n/d,s*=o.width/u,n*=o.height/d}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Xi=-90,qi=1;class sp extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(Xi,qi,e,t);s.layers=this.layers,this.add(s);const r=new sn(Xi,qi,e,t);r.layers=this.layers,this.add(r);const o=new sn(Xi,qi,e,t);o.layers=this.layers,this.add(o);const l=new sn(Xi,qi,e,t);l.layers=this.layers,this.add(l);const u=new sn(Xi,qi,e,t);u.layers=this.layers,this.add(u);const d=new sn(Xi,qi,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,u]=t;for(const d of t)this.remove(d);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,l,u,d,f]=this.children,a=e.getRenderTarget(),c=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,l),e.setRenderTarget(n,3,s),e.render(t,u),e.setRenderTarget(n,4,s),e.render(t,d),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(a,c,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Qu extends Yt{constructor(e,t,n,s,r,o,l,u,d,f){e=e!==void 0?e:[],t=t!==void 0?t:ls,super(e,t,n,s,r,o,l,u,d,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rp extends Ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(ws("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ti?yt:cn),this.texture=new Qu(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:on}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new oi(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:ni});r.uniforms.tEquirect.value=t;const o=new Lt(s,r),l=t.minFilter;return t.minFilter===Rs&&(t.minFilter=on),new sp(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Oa=new P,ap=new P,op=new $e;class gi{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Oa.subVectors(n,t).cross(ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Oa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||op.getNormalMatrix(e),s=this.coplanarPoint(Oa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new Di,fr=new P;class ed{constructor(e=new gi,t=new gi,n=new gi,s=new gi,r=new gi,o=new gi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In){const n=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],d=s[4],f=s[5],a=s[6],c=s[7],h=s[8],g=s[9],_=s[10],m=s[11],p=s[12],x=s[13],v=s[14],M=s[15];if(n[0].setComponents(u-r,c-d,m-h,M-p).normalize(),n[1].setComponents(u+r,c+d,m+h,M+p).normalize(),n[2].setComponents(u+o,c+f,m+g,M+x).normalize(),n[3].setComponents(u-o,c-f,m-g,M-x).normalize(),n[4].setComponents(u-l,c-a,m-_,M-v).normalize(),t===In)n[5].setComponents(u+l,c+a,m+_,M+v).normalize();else if(t===Wr)n[5].setComponents(l,a,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(fr.x=s.normal.x>0?e.max.x:e.min.x,fr.y=s.normal.y>0?e.max.y:e.min.y,fr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function td(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lp(i,e){const t=e.isWebGL2,n=new WeakMap;function s(d,f){const a=d.array,c=d.usage,h=i.createBuffer();i.bindBuffer(f,h),i.bufferData(f,a,c),d.onUploadCallback();let g;if(a instanceof Float32Array)g=i.FLOAT;else if(a instanceof Uint16Array)if(d.isFloat16BufferAttribute)if(t)g=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=i.UNSIGNED_SHORT;else if(a instanceof Int16Array)g=i.SHORT;else if(a instanceof Uint32Array)g=i.UNSIGNED_INT;else if(a instanceof Int32Array)g=i.INT;else if(a instanceof Int8Array)g=i.BYTE;else if(a instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:h,type:g,bytesPerElement:a.BYTES_PER_ELEMENT,version:d.version}}function r(d,f,a){const c=f.array,h=f.updateRange;i.bindBuffer(a,d),h.count===-1?i.bufferSubData(a,0,c):(t?i.bufferSubData(a,h.offset*c.BYTES_PER_ELEMENT,c,h.offset,h.count):i.bufferSubData(a,h.offset*c.BYTES_PER_ELEMENT,c.subarray(h.offset,h.offset+h.count)),h.count=-1),f.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const f=n.get(d);f&&(i.deleteBuffer(f.buffer),n.delete(d))}function u(d,f){if(d.isGLBufferAttribute){const c=n.get(d);(!c||c.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}d.isInterleavedBufferAttribute&&(d=d.data);const a=n.get(d);a===void 0?n.set(d,s(d,f)):a.version<d.version&&(r(a.buffer,d,f),a.version=d.version)}return{get:o,remove:l,update:u}}class ia extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,l=Math.floor(n),u=Math.floor(s),d=l+1,f=u+1,a=e/l,c=t/u,h=[],g=[],_=[],m=[];for(let p=0;p<f;p++){const x=p*c-o;for(let v=0;v<d;v++){const M=v*a-r;g.push(M,-x,0),_.push(0,0,1),m.push(v/l),m.push(1-p/u)}}for(let p=0;p<u;p++)for(let x=0;x<l;x++){const v=x+d*p,M=x+d*(p+1),w=x+1+d*(p+1),C=x+1+d*p;h.push(v,M,C),h.push(M,w,C)}this.setIndex(h),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ia(e.width,e.height,e.widthSegments,e.heightSegments)}}var cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,up=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,yp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Rp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Pp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Dp=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Op="gl_FragColor = linearToOutputTexel( gl_FragColor );",kp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Bp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,em=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	anisotropyV /= material.anisotropy;
	material.anisotropy = saturate( material.anisotropy );
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x - tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x + tbn[ 0 ] * anisotropyV.y;
#endif`,am=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,om=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,um=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,fm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_m=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Wm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,Ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,fg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,pg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,mg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bg=`#include <common>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,yg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,wg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ag=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Tg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Pg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ig=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ug=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ng=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fg=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ke={alphahash_fragment:cp,alphahash_pars_fragment:up,alphamap_fragment:dp,alphamap_pars_fragment:hp,alphatest_fragment:fp,alphatest_pars_fragment:pp,aomap_fragment:mp,aomap_pars_fragment:gp,begin_vertex:_p,beginnormal_vertex:vp,bsdfs:xp,iridescence_fragment:bp,bumpmap_pars_fragment:yp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:Ep,clipping_planes_vertex:wp,color_fragment:Ap,color_pars_fragment:Tp,color_pars_vertex:Cp,color_vertex:Lp,common:Rp,cube_uv_reflection_fragment:Pp,defaultnormal_vertex:Dp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Up,emissivemap_fragment:Np,emissivemap_pars_fragment:Fp,colorspace_fragment:Op,colorspace_pars_fragment:kp,envmap_fragment:Bp,envmap_common_pars_fragment:zp,envmap_pars_fragment:Hp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:em,envmap_vertex:$p,fog_vertex:Vp,fog_pars_vertex:Wp,fog_fragment:Xp,fog_pars_fragment:qp,gradientmap_pars_fragment:Yp,lightmap_fragment:Zp,lightmap_pars_fragment:jp,lights_lambert_fragment:Kp,lights_lambert_pars_fragment:Jp,lights_pars_begin:Qp,lights_toon_fragment:tm,lights_toon_pars_fragment:nm,lights_phong_fragment:im,lights_phong_pars_fragment:sm,lights_physical_fragment:rm,lights_physical_pars_fragment:am,lights_fragment_begin:om,lights_fragment_maps:lm,lights_fragment_end:cm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:dm,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:fm,map_fragment:pm,map_pars_fragment:mm,map_particle_fragment:gm,map_particle_pars_fragment:_m,metalnessmap_fragment:vm,metalnessmap_pars_fragment:xm,morphcolor_vertex:bm,morphnormal_vertex:ym,morphtarget_pars_vertex:Sm,morphtarget_vertex:Mm,normal_fragment_begin:Em,normal_fragment_maps:wm,normal_pars_fragment:Am,normal_pars_vertex:Tm,normal_vertex:Cm,normalmap_pars_fragment:Lm,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Pm,clearcoat_pars_fragment:Dm,iridescence_pars_fragment:Im,opaque_fragment:Um,packing:Nm,premultiplied_alpha_fragment:Fm,project_vertex:Om,dithering_fragment:km,dithering_pars_fragment:Bm,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Gm,shadowmap_pars_vertex:$m,shadowmap_vertex:Vm,shadowmask_pars_fragment:Wm,skinbase_vertex:Xm,skinning_pars_vertex:qm,skinning_vertex:Ym,skinnormal_vertex:Zm,specularmap_fragment:jm,specularmap_pars_fragment:Km,tonemapping_fragment:Jm,tonemapping_pars_fragment:Qm,transmission_fragment:eg,transmission_pars_fragment:tg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:ag,background_frag:og,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:ug,cube_frag:dg,depth_vert:hg,depth_frag:fg,distanceRGBA_vert:pg,distanceRGBA_frag:mg,equirect_vert:gg,equirect_frag:_g,linedashed_vert:vg,linedashed_frag:xg,meshbasic_vert:bg,meshbasic_frag:yg,meshlambert_vert:Sg,meshlambert_frag:Mg,meshmatcap_vert:Eg,meshmatcap_frag:wg,meshnormal_vert:Ag,meshnormal_frag:Tg,meshphong_vert:Cg,meshphong_frag:Lg,meshphysical_vert:Rg,meshphysical_frag:Pg,meshtoon_vert:Dg,meshtoon_frag:Ig,points_vert:Ug,points_frag:Ng,shadow_vert:Fg,shadow_frag:Og,sprite_vert:kg,sprite_frag:Bg},ae={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Xt={basic:{uniforms:Vt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Vt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new be(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Vt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Vt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Vt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new be(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Vt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Vt([ae.points,ae.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Vt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Vt([ae.common,ae.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Vt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Vt([ae.sprite,ae.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Vt([ae.common,ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Vt([ae.lights,ae.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Xt.physical={uniforms:Vt([Xt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const pr={r:0,b:0,g:0};function zg(i,e,t,n,s,r,o){const l=new be(0);let u=r===!0?0:1,d,f,a=null,c=0,h=null;function g(m,p){let x=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?t:e).get(v)),v===null?_(l,u):v&&v.isColor&&(_(v,1),x=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===ta)?(f===void 0&&(f=new Lt(new oi(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:ds(Xt.backgroundCube.uniforms),vertexShader:Xt.backgroundCube.vertexShader,fragmentShader:Xt.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),f.material.uniforms.envMap.value=v,f.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,f.material.toneMapped=nt.getTransfer(v.colorSpace)!==rt,(a!==v||c!==v.version||h!==i.toneMapping)&&(f.material.needsUpdate=!0,a=v,c=v.version,h=i.toneMapping),f.layers.enableAll(),m.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(d===void 0&&(d=new Lt(new ia(2,2),new jt({name:"BackgroundMaterial",uniforms:ds(Xt.background.uniforms),vertexShader:Xt.background.vertexShader,fragmentShader:Xt.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=v,d.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,d.material.toneMapped=nt.getTransfer(v.colorSpace)!==rt,v.matrixAutoUpdate===!0&&v.updateMatrix(),d.material.uniforms.uvTransform.value.copy(v.matrix),(a!==v||c!==v.version||h!==i.toneMapping)&&(d.material.needsUpdate=!0,a=v,c=v.version,h=i.toneMapping),d.layers.enableAll(),m.unshift(d,d.geometry,d.material,0,0,null))}function _(m,p){m.getRGB(pr,Ju(i)),n.buffers.color.setClear(pr.r,pr.g,pr.b,p,o)}return{getClearColor:function(){return l},setClearColor:function(m,p=1){l.set(m),u=p,_(l,u)},getClearAlpha:function(){return u},setClearAlpha:function(m){u=m,_(l,u)},render:g}}function Hg(i,e,t,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,l={},u=m(null);let d=u,f=!1;function a(D,H,Z,q,se){let Y=!1;if(o){const K=_(q,Z,H);d!==K&&(d=K,h(d.object)),Y=p(D,q,Z,se),Y&&x(D,q,Z,se)}else{const K=H.wireframe===!0;(d.geometry!==q.id||d.program!==Z.id||d.wireframe!==K)&&(d.geometry=q.id,d.program=Z.id,d.wireframe=K,Y=!0)}se!==null&&t.update(se,i.ELEMENT_ARRAY_BUFFER),(Y||f)&&(f=!1,$(D,H,Z,q),se!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(se).buffer))}function c(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function h(D){return n.isWebGL2?i.bindVertexArray(D):r.bindVertexArrayOES(D)}function g(D){return n.isWebGL2?i.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function _(D,H,Z){const q=Z.wireframe===!0;let se=l[D.id];se===void 0&&(se={},l[D.id]=se);let Y=se[H.id];Y===void 0&&(Y={},se[H.id]=Y);let K=Y[q];return K===void 0&&(K=m(c()),Y[q]=K),K}function m(D){const H=[],Z=[],q=[];for(let se=0;se<s;se++)H[se]=0,Z[se]=0,q[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Z,attributeDivisors:q,object:D,attributes:{},index:null}}function p(D,H,Z,q){const se=d.attributes,Y=H.attributes;let K=0;const I=Z.getAttributes();for(const X in I)if(I[X].location>=0){const pe=se[X];let _e=Y[X];if(_e===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(_e=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(_e=D.instanceColor)),pe===void 0||pe.attribute!==_e||_e&&pe.data!==_e.data)return!0;K++}return d.attributesNum!==K||d.index!==q}function x(D,H,Z,q){const se={},Y=H.attributes;let K=0;const I=Z.getAttributes();for(const X in I)if(I[X].location>=0){let pe=Y[X];pe===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(pe=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(pe=D.instanceColor));const _e={};_e.attribute=pe,pe&&pe.data&&(_e.data=pe.data),se[X]=_e,K++}d.attributes=se,d.attributesNum=K,d.index=q}function v(){const D=d.newAttributes;for(let H=0,Z=D.length;H<Z;H++)D[H]=0}function M(D){w(D,0)}function w(D,H){const Z=d.newAttributes,q=d.enabledAttributes,se=d.attributeDivisors;Z[D]=1,q[D]===0&&(i.enableVertexAttribArray(D),q[D]=1),se[D]!==H&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,H),se[D]=H)}function C(){const D=d.newAttributes,H=d.enabledAttributes;for(let Z=0,q=H.length;Z<q;Z++)H[Z]!==D[Z]&&(i.disableVertexAttribArray(Z),H[Z]=0)}function L(D,H,Z,q,se,Y,K){K===!0?i.vertexAttribIPointer(D,H,Z,se,Y):i.vertexAttribPointer(D,H,Z,q,se,Y)}function $(D,H,Z,q){if(n.isWebGL2===!1&&(D.isInstancedMesh||q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();const se=q.attributes,Y=Z.getAttributes(),K=H.defaultAttributeValues;for(const I in Y){const X=Y[I];if(X.location>=0){let de=se[I];if(de===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(de=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(de=D.instanceColor)),de!==void 0){const pe=de.normalized,_e=de.itemSize,Ae=t.get(de);if(Ae===void 0)continue;const We=Ae.buffer,Pe=Ae.type,Fe=Ae.bytesPerElement,ct=n.isWebGL2===!0&&(Pe===i.INT||Pe===i.UNSIGNED_INT||de.gpuType===Ou);if(de.isInterleavedBufferAttribute){const ze=de.data,N=ze.stride,Kt=de.offset;if(ze.isInstancedInterleavedBuffer){for(let ye=0;ye<X.locationSize;ye++)w(X.location+ye,ze.meshPerAttribute);D.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ze.meshPerAttribute*ze.count)}else for(let ye=0;ye<X.locationSize;ye++)M(X.location+ye);i.bindBuffer(i.ARRAY_BUFFER,We);for(let ye=0;ye<X.locationSize;ye++)L(X.location+ye,_e/X.locationSize,Pe,pe,N*Fe,(Kt+_e/X.locationSize*ye)*Fe,ct)}else{if(de.isInstancedBufferAttribute){for(let ze=0;ze<X.locationSize;ze++)w(X.location+ze,de.meshPerAttribute);D.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ze=0;ze<X.locationSize;ze++)M(X.location+ze);i.bindBuffer(i.ARRAY_BUFFER,We);for(let ze=0;ze<X.locationSize;ze++)L(X.location+ze,_e/X.locationSize,Pe,pe,_e*Fe,_e/X.locationSize*ze*Fe,ct)}}else if(K!==void 0){const pe=K[I];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(X.location,pe);break;case 3:i.vertexAttrib3fv(X.location,pe);break;case 4:i.vertexAttrib4fv(X.location,pe);break;default:i.vertexAttrib1fv(X.location,pe)}}}}C()}function y(){Q();for(const D in l){const H=l[D];for(const Z in H){const q=H[Z];for(const se in q)g(q[se].object),delete q[se];delete H[Z]}delete l[D]}}function A(D){if(l[D.id]===void 0)return;const H=l[D.id];for(const Z in H){const q=H[Z];for(const se in q)g(q[se].object),delete q[se];delete H[Z]}delete l[D.id]}function W(D){for(const H in l){const Z=l[H];if(Z[D.id]===void 0)continue;const q=Z[D.id];for(const se in q)g(q[se].object),delete q[se];delete Z[D.id]}}function Q(){ee(),f=!0,d!==u&&(d=u,h(d.object))}function ee(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:a,reset:Q,resetDefaultState:ee,dispose:y,releaseStatesOfGeometry:A,releaseStatesOfProgram:W,initAttributes:v,enableAttribute:M,disableUnusedAttributes:C}}function Gg(i,e,t,n){const s=n.isWebGL2;let r;function o(d){r=d}function l(d,f){i.drawArrays(r,d,f),t.update(f,r,1)}function u(d,f,a){if(a===0)return;let c,h;if(s)c=i,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}c[h](r,d,f,a),t.update(f,r,a)}this.setMode=o,this.render=l,this.renderInstances=u}function $g(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let l=t.precision!==void 0?t.precision:"highp";const u=r(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=o||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,a=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),c=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=c>0,M=o||e.has("OES_texture_float"),w=v&&M,C=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:d,getMaxAnisotropy:s,getMaxPrecision:r,precision:l,logarithmicDepthBuffer:f,maxTextures:a,maxVertexTextures:c,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:x,vertexTextures:v,floatFragmentTextures:M,floatVertexTextures:w,maxSamples:C}}function Vg(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new gi,l=new $e,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(a,c){const h=a.length!==0||c||n!==0||s;return s=c,n=a.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(a,c){t=f(a,c,0)},this.setState=function(a,c,h){const g=a.clippingPlanes,_=a.clipIntersection,m=a.clipShadows,p=i.get(a);if(!s||g===null||g.length===0||r&&!m)r?f(null):d();else{const x=r?0:n,v=x*4;let M=p.clippingState||null;u.value=M,M=f(g,c,v,h);for(let w=0;w!==v;++w)M[w]=t[w];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function d(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(a,c,h,g){const _=a!==null?a.length:0;let m=null;if(_!==0){if(m=u.value,g!==!0||m===null){const p=h+_*4,x=c.matrixWorldInverse;l.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,M=h;v!==_;++v,M+=4)o.copy(a[v]).applyMatrix4(x,l),o.normal.toArray(m,M),m[M+3]=o.constant}u.value=m,u.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Wg(i){let e=new WeakMap;function t(o,l){return l===_o?o.mapping=ls:l===vo&&(o.mapping=cs),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const l=o.mapping;if(l===_o||l===vo)if(e.has(o)){const u=e.get(o).texture;return t(u,o.mapping)}else{const u=o.image;if(u&&u.height>0){const d=new rp(u.height/2);return d.fromEquirectangularTexture(i,o),e.set(o,d),o.addEventListener("dispose",s),t(d.texture,o.mapping)}else return null}}return o}function s(o){const l=o.target;l.removeEventListener("dispose",s);const u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Xg extends Ho{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,l=s+t,u=s-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,o=r+d*this.view.width,l-=f*this.view.offsetY,u=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Qi=4,ac=[.125,.215,.35,.446,.526,.582],xi=20,ka=new Xg,oc=new be;let Ba=null,za=0,Ha=0;const _i=(1+Math.sqrt(5))/2,Yi=1/_i,lc=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,_i,Yi),new P(0,_i,-Yi),new P(Yi,0,_i),new P(-Yi,0,_i),new P(_i,Yi,0),new P(-_i,Yi,0)];class cc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ba=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ba,za,Ha),e.scissorTest=!1,mr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ba=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Ps,format:ln,colorSpace:kn,depthBuffer:!1},s=uc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qg(r)),this._blurMaterial=Yg(r,e,t)}return s}_compileMaterial(e){const t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,ka)}_sceneToCubeUV(e,t,n,s){const l=new sn(90,1,t,n),u=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,a=f.autoClear,c=f.toneMapping;f.getClearColor(oc),f.toneMapping=ii,f.autoClear=!1;const h=new Vs({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),g=new Lt(new oi,h);let _=!1;const m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,_=!0):(h.color.copy(oc),_=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(l.up.set(0,u[p],0),l.lookAt(d[p],0,0)):x===1?(l.up.set(0,0,u[p]),l.lookAt(0,d[p],0)):(l.up.set(0,u[p],0),l.lookAt(0,0,d[p]));const v=this._cubeSize;mr(s,x*v,p>2?v:0,v,v),f.setRenderTarget(s),_&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=c,f.autoClear=a,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ls||e.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=e;const u=this._cubeSize;mr(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(o,ka)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=lc[(s-1)%lc.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,l){const u=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,a=new Lt(this._lodPlanes[s],d),c=d.uniforms,h=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*xi-1),_=r/g,m=isFinite(r)?1+Math.floor(f*_):xi;m>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);const p=[];let x=0;for(let L=0;L<xi;++L){const $=L/_,y=Math.exp(-$*$/2);p.push(y),L===0?x+=y:L<m&&(x+=2*y)}for(let L=0;L<p.length;L++)p[L]=p[L]/x;c.envMap.value=e.texture,c.samples.value=m,c.weights.value=p,c.latitudinal.value=o==="latitudinal",l&&(c.poleAxis.value=l);const{_lodMax:v}=this;c.dTheta.value=g,c.mipInt.value=v-n;const M=this._sizeLods[s],w=3*M*(s>v-Qi?s-v+Qi:0),C=4*(this._cubeSize-M);mr(t,w,C,3*M,2*M),u.setRenderTarget(t),u.render(a,ka)}}function qg(i){const e=[],t=[],n=[];let s=i;const r=i-Qi+1+ac.length;for(let o=0;o<r;o++){const l=Math.pow(2,s);t.push(l);let u=1/l;o>i-Qi?u=ac[o-i+Qi-1]:o===0&&(u=0),n.push(u);const d=1/(l-2),f=-d,a=1+d,c=[f,f,a,f,a,a,f,f,a,a,f,a],h=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*h),v=new Float32Array(m*g*h),M=new Float32Array(p*g*h);for(let C=0;C<h;C++){const L=C%3*2/3-1,$=C>2?0:-1,y=[L,$,0,L+2/3,$,0,L+2/3,$+1,0,L,$,0,L+2/3,$+1,0,L,$+1,0];x.set(y,_*g*C),v.set(c,m*g*C);const A=[C,C,C,C,C,C];M.set(A,p*g*C)}const w=new Bt;w.setAttribute("position",new Ct(x,_)),w.setAttribute("uv",new Ct(v,m)),w.setAttribute("faceIndex",new Ct(M,p)),e.push(w),s>Qi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function uc(i,e,t){const n=new Ri(i,e,t);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Yg(i,e,t){const n=new Float32Array(xi),s=new P(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function dc(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function hc(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Go(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Zg(i){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){const u=l.mapping,d=u===_o||u===vo,f=u===ls||u===cs;if(d||f)if(l.isRenderTargetTexture&&l.needsPMREMUpdate===!0){l.needsPMREMUpdate=!1;let a=e.get(l);return t===null&&(t=new cc(i)),a=d?t.fromEquirectangular(l,a):t.fromCubemap(l,a),e.set(l,a),a.texture}else{if(e.has(l))return e.get(l).texture;{const a=l.image;if(d&&a&&a.height>0||f&&a&&s(a)){t===null&&(t=new cc(i));const c=d?t.fromEquirectangular(l):t.fromCubemap(l);return e.set(l,c),l.addEventListener("dispose",r),c.texture}else return null}}}return l}function s(l){let u=0;const d=6;for(let f=0;f<d;f++)l[f]!==void 0&&u++;return u===d}function r(l){const u=l.target;u.removeEventListener("dispose",r);const d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function jg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Kg(i,e,t,n){const s={},r=new WeakMap;function o(a){const c=a.target;c.index!==null&&e.remove(c.index);for(const g in c.attributes)e.remove(c.attributes[g]);for(const g in c.morphAttributes){const _=c.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}c.removeEventListener("dispose",o),delete s[c.id];const h=r.get(c);h&&(e.remove(h),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function l(a,c){return s[c.id]===!0||(c.addEventListener("dispose",o),s[c.id]=!0,t.memory.geometries++),c}function u(a){const c=a.attributes;for(const g in c)e.update(c[g],i.ARRAY_BUFFER);const h=a.morphAttributes;for(const g in h){const _=h[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],i.ARRAY_BUFFER)}}function d(a){const c=[],h=a.index,g=a.attributes.position;let _=0;if(h!==null){const x=h.array;_=h.version;for(let v=0,M=x.length;v<M;v+=3){const w=x[v+0],C=x[v+1],L=x[v+2];c.push(w,C,C,L,L,w)}}else if(g!==void 0){const x=g.array;_=g.version;for(let v=0,M=x.length/3-1;v<M;v+=3){const w=v+0,C=v+1,L=v+2;c.push(w,C,C,L,L,w)}}else return;const m=new(Vu(c)?Ku:ju)(c,1);m.version=_;const p=r.get(a);p&&e.remove(p),r.set(a,m)}function f(a){const c=r.get(a);if(c){const h=a.index;h!==null&&c.version<h.version&&d(a)}else d(a);return r.get(a)}return{get:l,update:u,getWireframeAttribute:f}}function Jg(i,e,t,n){const s=n.isWebGL2;let r;function o(c){r=c}let l,u;function d(c){l=c.type,u=c.bytesPerElement}function f(c,h){i.drawElements(r,h,l,c*u),t.update(h,r,1)}function a(c,h,g){if(g===0)return;let _,m;if(s)_=i,m="drawElementsInstanced";else if(_=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",_===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[m](r,h,l,c*u,g),t.update(h,r,g)}this.setMode=o,this.setIndex=d,this.render=f,this.renderInstances=a}function Qg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function e_(i,e){return i[0]-e[0]}function t_(i,e){return Math.abs(e[1])-Math.abs(i[1])}function n_(i,e,t){const n={},s=new Float32Array(8),r=new WeakMap,o=new ot,l=[];for(let d=0;d<8;d++)l[d]=[d,0];function u(d,f,a){const c=d.morphTargetInfluences;if(e.isWebGL2===!0){const h=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,g=h!==void 0?h.length:0;let _=r.get(f);if(_===void 0||_.count!==g){let D=function(){Q.dispose(),r.delete(f),f.removeEventListener("dispose",D)};_!==void 0&&_.texture.dispose();const x=f.morphAttributes.position!==void 0,v=f.morphAttributes.normal!==void 0,M=f.morphAttributes.color!==void 0,w=f.morphAttributes.position||[],C=f.morphAttributes.normal||[],L=f.morphAttributes.color||[];let $=0;x===!0&&($=1),v===!0&&($=2),M===!0&&($=3);let y=f.attributes.position.count*$,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const W=new Float32Array(y*A*4*g),Q=new Bo(W,y,A,g);Q.type=Qn,Q.needsUpdate=!0;const ee=$*4;for(let H=0;H<g;H++){const Z=w[H],q=C[H],se=L[H],Y=y*A*4*H;for(let K=0;K<Z.count;K++){const I=K*ee;x===!0&&(o.fromBufferAttribute(Z,K),W[Y+I+0]=o.x,W[Y+I+1]=o.y,W[Y+I+2]=o.z,W[Y+I+3]=0),v===!0&&(o.fromBufferAttribute(q,K),W[Y+I+4]=o.x,W[Y+I+5]=o.y,W[Y+I+6]=o.z,W[Y+I+7]=0),M===!0&&(o.fromBufferAttribute(se,K),W[Y+I+8]=o.x,W[Y+I+9]=o.y,W[Y+I+10]=o.z,W[Y+I+11]=se.itemSize===4?o.w:1)}}_={count:g,texture:Q,size:new Ye(y,A)},r.set(f,_),f.addEventListener("dispose",D)}let m=0;for(let x=0;x<c.length;x++)m+=c[x];const p=f.morphTargetsRelative?1:1-m;a.getUniforms().setValue(i,"morphTargetBaseInfluence",p),a.getUniforms().setValue(i,"morphTargetInfluences",c),a.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{const h=c===void 0?0:c.length;let g=n[f.id];if(g===void 0||g.length!==h){g=[];for(let v=0;v<h;v++)g[v]=[v,0];n[f.id]=g}for(let v=0;v<h;v++){const M=g[v];M[0]=v,M[1]=c[v]}g.sort(t_);for(let v=0;v<8;v++)v<h&&g[v][1]?(l[v][0]=g[v][0],l[v][1]=g[v][1]):(l[v][0]=Number.MAX_SAFE_INTEGER,l[v][1]=0);l.sort(e_);const _=f.morphAttributes.position,m=f.morphAttributes.normal;let p=0;for(let v=0;v<8;v++){const M=l[v],w=M[0],C=M[1];w!==Number.MAX_SAFE_INTEGER&&C?(_&&f.getAttribute("morphTarget"+v)!==_[w]&&f.setAttribute("morphTarget"+v,_[w]),m&&f.getAttribute("morphNormal"+v)!==m[w]&&f.setAttribute("morphNormal"+v,m[w]),s[v]=C,p+=C):(_&&f.hasAttribute("morphTarget"+v)===!0&&f.deleteAttribute("morphTarget"+v),m&&f.hasAttribute("morphNormal"+v)===!0&&f.deleteAttribute("morphNormal"+v),s[v]=0)}const x=f.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",x),a.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:u}}function i_(i,e,t,n){let s=new WeakMap;function r(u){const d=n.render.frame,f=u.geometry,a=e.get(u,f);if(s.get(a)!==d&&(e.update(a),s.set(a,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==d&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,d))),u.isSkinnedMesh){const c=u.skeleton;s.get(c)!==d&&(c.update(),s.set(c,d))}return a}function o(){s=new WeakMap}function l(u){const d=u.target;d.removeEventListener("dispose",l),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}const nd=new Yt,id=new Bo,sd=new $f,rd=new Qu,fc=[],pc=[],mc=new Float32Array(16),gc=new Float32Array(9),_c=new Float32Array(4);function fs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=fc[s];if(r===void 0&&(r=new Float32Array(s),fc[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function Mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sa(i,e){let t=pc[e];t===void 0&&(t=new Int32Array(e),pc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function s_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function r_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function a_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function o_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function l_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,n))return;_c.set(n),i.uniformMatrix2fv(this.addr,!1,_c),Et(t,n)}}function c_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,n))return;gc.set(n),i.uniformMatrix3fv(this.addr,!1,gc),Et(t,n)}}function u_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,n))return;mc.set(n),i.uniformMatrix4fv(this.addr,!1,mc),Et(t,n)}}function d_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function h_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function f_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function p_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function m_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function g_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function __(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function v_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function x_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2D(e||nd,s)}function b_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sd,s)}function y_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||rd,s)}function S_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||id,s)}function M_(i){switch(i){case 5126:return s_;case 35664:return r_;case 35665:return a_;case 35666:return o_;case 35674:return l_;case 35675:return c_;case 35676:return u_;case 5124:case 35670:return d_;case 35667:case 35671:return h_;case 35668:case 35672:return f_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return __;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return S_}}function E_(i,e){i.uniform1fv(this.addr,e)}function w_(i,e){const t=fs(e,this.size,2);i.uniform2fv(this.addr,t)}function A_(i,e){const t=fs(e,this.size,3);i.uniform3fv(this.addr,t)}function T_(i,e){const t=fs(e,this.size,4);i.uniform4fv(this.addr,t)}function C_(i,e){const t=fs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function L_(i,e){const t=fs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function R_(i,e){const t=fs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function P_(i,e){i.uniform1iv(this.addr,e)}function D_(i,e){i.uniform2iv(this.addr,e)}function I_(i,e){i.uniform3iv(this.addr,e)}function U_(i,e){i.uniform4iv(this.addr,e)}function N_(i,e){i.uniform1uiv(this.addr,e)}function F_(i,e){i.uniform2uiv(this.addr,e)}function O_(i,e){i.uniform3uiv(this.addr,e)}function k_(i,e){i.uniform4uiv(this.addr,e)}function B_(i,e,t){const n=this.cache,s=e.length,r=sa(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||nd,r[o])}function z_(i,e,t){const n=this.cache,s=e.length,r=sa(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||sd,r[o])}function H_(i,e,t){const n=this.cache,s=e.length,r=sa(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||rd,r[o])}function G_(i,e,t){const n=this.cache,s=e.length,r=sa(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||id,r[o])}function $_(i){switch(i){case 5126:return E_;case 35664:return w_;case 35665:return A_;case 35666:return T_;case 35674:return C_;case 35675:return L_;case 35676:return R_;case 5124:case 35670:return P_;case 35667:case 35671:return D_;case 35668:case 35672:return I_;case 35669:case 35673:return U_;case 5125:return N_;case 36294:return F_;case 36295:return O_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return G_}}class V_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.setValue=M_(t.type)}}class W_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.size=t.size,this.setValue=$_(t.type)}}class X_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const l=s[r];l.setValue(e,t[l.id],n)}}}const Ga=/(\w+)(\])?(\[|\.)?/g;function vc(i,e){i.seq.push(e),i.map[e.id]=e}function q_(i,e,t){const n=i.name,s=n.length;for(Ga.lastIndex=0;;){const r=Ga.exec(n),o=Ga.lastIndex;let l=r[1];const u=r[2]==="]",d=r[3];if(u&&(l=l|0),d===void 0||d==="["&&o+2===s){vc(t,d===void 0?new V_(l,i,e):new W_(l,i,e));break}else{let a=t.map[l];a===void 0&&(a=new X_(l),vc(t,a)),t=a}}}class Fr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);q_(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const l=t[r],u=n[l.id];u.needsUpdate!==!1&&l.setValue(e,u.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function xc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Y_=37297;let Z_=0;function j_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}function K_(i){const e=nt.getPrimaries(nt.workingColorSpace),t=nt.getPrimaries(i);let n;switch(e===t?n="":e===Vr&&t===$r?n="LinearDisplayP3ToLinearSRGB":e===$r&&t===Vr&&(n="LinearSRGBToLinearDisplayP3"),i){case kn:case na:return[n,"LinearTransferOETF"];case yt:case Oo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function bc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+j_(i.getShaderSource(e),o)}else return s}function J_(i,e){const t=K_(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Q_(i,e){let t;switch(e){case Zh:t="Linear";break;case jh:t="Reinhard";break;case Kh:t="OptimizedCineon";break;case Jh:t="ACESFilmic";break;case Qh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ev(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(bs).join(`
`)}function tv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function bs(i){return i!==""}function yc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mo(i){return i.replace(iv,rv)}const sv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function rv(i,e){let t=ke[e];if(t===void 0){const n=sv.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Mo(t)}const av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mc(i){return i.replace(av,ov)}function ov(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ec(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function lv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(e="SHADOWMAP_TYPE_VSM"),e}function cv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:e="ENVMAP_TYPE_CUBE";break;case ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function uv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cs:e="ENVMAP_MODE_REFRACTION";break}return e}function dv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nu:e="ENVMAP_BLENDING_MULTIPLY";break;case qh:e="ENVMAP_BLENDING_MIX";break;case Yh:e="ENVMAP_BLENDING_ADD";break}return e}function hv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function fv(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,l=t.fragmentShader;const u=lv(t),d=cv(t),f=uv(t),a=dv(t),c=hv(t),h=t.isWebGL2?"":ev(t),g=tv(r),_=s.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(bs).join(`
`),m.length>0&&(m+=`
`),p=[h,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(bs).join(`
`),p.length>0&&(p+=`
`)):(m=[Ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),p=[h,Ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMap?"#define "+a:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?ke.tonemapping_pars_fragment:"",t.toneMapping!==ii?Q_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,J_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bs).join(`
`)),o=Mo(o),o=yc(o,t),o=Sc(o,t),l=Mo(l),l=yc(l,t),l=Sc(l,t),o=Mc(o),l=Mc(l),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Ds?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ds?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=x+m+o,M=x+p+l,w=xc(s,s.VERTEX_SHADER,v),C=xc(s,s.FRAGMENT_SHADER,M);s.attachShader(_,w),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function L(W){if(i.debug.checkShaderErrors){const Q=s.getProgramInfoLog(_).trim(),ee=s.getShaderInfoLog(w).trim(),D=s.getShaderInfoLog(C).trim();let H=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,C);else{const q=bc(s,w,"vertex"),se=bc(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Program Info Log: `+Q+`
`+q+`
`+se)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(ee===""||D==="")&&(Z=!1);Z&&(W.diagnostics={runnable:H,programLog:Q,vertexShader:{log:ee,prefix:m},fragmentShader:{log:D,prefix:p}})}s.deleteShader(w),s.deleteShader(C),$=new Fr(s,_),y=nv(s,_)}let $;this.getUniforms=function(){return $===void 0&&L(this),$};let y;this.getAttributes=function(){return y===void 0&&L(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,Y_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Z_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=C,this}let pv=0;class mv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new gv(e),t.set(e,n)),n}}class gv{constructor(e){this.id=pv++,this.code=e,this.usedTimes=0}}function _v(i,e,t,n,s,r,o){const l=new Yu,u=new mv,d=[],f=s.isWebGL2,a=s.logarithmicDepthBuffer,c=s.vertexTextures;let h=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return y===0?"uv":`uv${y}`}function m(y,A,W,Q,ee){const D=Q.fog,H=ee.geometry,Z=y.isMeshStandardMaterial?Q.environment:null,q=(y.isMeshStandardMaterial?t:e).get(y.envMap||Z),se=q&&q.mapping===ta?q.image.height:null,Y=g[y.type];y.precision!==null&&(h=s.getMaxPrecision(y.precision),h!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",h,"instead."));const K=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,I=K!==void 0?K.length:0;let X=0;H.morphAttributes.position!==void 0&&(X=1),H.morphAttributes.normal!==void 0&&(X=2),H.morphAttributes.color!==void 0&&(X=3);let de,pe,_e,Ae;if(Y){const _t=Xt[Y];de=_t.vertexShader,pe=_t.fragmentShader}else de=y.vertexShader,pe=y.fragmentShader,u.update(y),_e=u.getVertexShaderID(y),Ae=u.getFragmentShaderID(y);const We=i.getRenderTarget(),Pe=ee.isInstancedMesh===!0,Fe=!!y.map,ct=!!y.matcap,ze=!!q,N=!!y.aoMap,Kt=!!y.lightMap,ye=!!y.bumpMap,De=!!y.normalMap,Re=!!y.displacementMap,ut=!!y.emissiveMap,He=!!y.metalnessMap,Ge=!!y.roughnessMap,it=y.anisotropy>0,wt=y.clearcoat>0,Nt=y.iridescence>0,E=y.sheen>0,b=y.transmission>0,F=it&&!!y.anisotropyMap,ne=wt&&!!y.clearcoatMap,J=wt&&!!y.clearcoatNormalMap,ie=wt&&!!y.clearcoatRoughnessMap,ve=Nt&&!!y.iridescenceMap,ce=Nt&&!!y.iridescenceThicknessMap,he=E&&!!y.sheenColorMap,Te=E&&!!y.sheenRoughnessMap,Ze=!!y.specularMap,te=!!y.specularColorMap,et=!!y.specularIntensityMap,Ie=b&&!!y.transmissionMap,Ce=b&&!!y.thicknessMap,Me=!!y.gradientMap,me=!!y.alphaMap,qe=y.alphaTest>0,R=!!y.alphaHash,ue=!!y.extensions,re=!!H.attributes.uv1,V=!!H.attributes.uv2,oe=!!H.attributes.uv3;let Ee=ii;return y.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(Ee=i.toneMapping),{isWebGL2:f,shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:de,fragmentShader:pe,defines:y.defines,customVertexShaderID:_e,customFragmentShaderID:Ae,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:h,instancing:Pe,instancingColor:Pe&&ee.instanceColor!==null,supportsVertexTextures:c,outputColorSpace:We===null?i.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:kn,map:Fe,matcap:ct,envMap:ze,envMapMode:ze&&q.mapping,envMapCubeUVHeight:se,aoMap:N,lightMap:Kt,bumpMap:ye,normalMap:De,displacementMap:c&&Re,emissiveMap:ut,normalMapObjectSpace:De&&y.normalMapType===pf,normalMapTangentSpace:De&&y.normalMapType===ff,metalnessMap:He,roughnessMap:Ge,anisotropy:it,anisotropyMap:F,clearcoat:wt,clearcoatMap:ne,clearcoatNormalMap:J,clearcoatRoughnessMap:ie,iridescence:Nt,iridescenceMap:ve,iridescenceThicknessMap:ce,sheen:E,sheenColorMap:he,sheenRoughnessMap:Te,specularMap:Ze,specularColorMap:te,specularIntensityMap:et,transmission:b,transmissionMap:Ie,thicknessMap:Ce,gradientMap:Me,opaque:y.transparent===!1&&y.blending===is,alphaMap:me,alphaTest:qe,alphaHash:R,combine:y.combine,mapUv:Fe&&_(y.map.channel),aoMapUv:N&&_(y.aoMap.channel),lightMapUv:Kt&&_(y.lightMap.channel),bumpMapUv:ye&&_(y.bumpMap.channel),normalMapUv:De&&_(y.normalMap.channel),displacementMapUv:Re&&_(y.displacementMap.channel),emissiveMapUv:ut&&_(y.emissiveMap.channel),metalnessMapUv:He&&_(y.metalnessMap.channel),roughnessMapUv:Ge&&_(y.roughnessMap.channel),anisotropyMapUv:F&&_(y.anisotropyMap.channel),clearcoatMapUv:ne&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:J&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:he&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Te&&_(y.sheenRoughnessMap.channel),specularMapUv:Ze&&_(y.specularMap.channel),specularColorMapUv:te&&_(y.specularColorMap.channel),specularIntensityMapUv:et&&_(y.specularIntensityMap.channel),transmissionMapUv:Ie&&_(y.transmissionMap.channel),thicknessMapUv:Ce&&_(y.thicknessMap.channel),alphaMapUv:me&&_(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(De||it),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,vertexUv1s:re,vertexUv2s:V,vertexUv3s:oe,pointsUvs:ee.isPoints===!0&&!!H.attributes.uv&&(Fe||me),fog:!!D,useFog:y.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:a,skinning:ee.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:X,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Fe&&y.map.isVideoTexture===!0&&nt.getTransfer(y.map.colorSpace)===rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===qt,flipSided:y.side===Wt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:ue&&y.extensions.derivatives===!0,extensionFragDepth:ue&&y.extensions.fragDepth===!0,extensionDrawBuffers:ue&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:ue&&y.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:f||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function p(y){const A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(const W in y.defines)A.push(W),A.push(y.defines[W]);return y.isRawShaderMaterial===!1&&(x(A,y),v(A,y),A.push(i.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function x(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function v(y,A){l.disableAll(),A.isWebGL2&&l.enable(0),A.supportsVertexTextures&&l.enable(1),A.instancing&&l.enable(2),A.instancingColor&&l.enable(3),A.matcap&&l.enable(4),A.envMap&&l.enable(5),A.normalMapObjectSpace&&l.enable(6),A.normalMapTangentSpace&&l.enable(7),A.clearcoat&&l.enable(8),A.iridescence&&l.enable(9),A.alphaTest&&l.enable(10),A.vertexColors&&l.enable(11),A.vertexAlphas&&l.enable(12),A.vertexUv1s&&l.enable(13),A.vertexUv2s&&l.enable(14),A.vertexUv3s&&l.enable(15),A.vertexTangents&&l.enable(16),A.anisotropy&&l.enable(17),A.alphaHash&&l.enable(18),y.push(l.mask),l.disableAll(),A.fog&&l.enable(0),A.useFog&&l.enable(1),A.flatShading&&l.enable(2),A.logarithmicDepthBuffer&&l.enable(3),A.skinning&&l.enable(4),A.morphTargets&&l.enable(5),A.morphNormals&&l.enable(6),A.morphColors&&l.enable(7),A.premultipliedAlpha&&l.enable(8),A.shadowMapEnabled&&l.enable(9),A.useLegacyLights&&l.enable(10),A.doubleSided&&l.enable(11),A.flipSided&&l.enable(12),A.useDepthPacking&&l.enable(13),A.dithering&&l.enable(14),A.transmission&&l.enable(15),A.sheen&&l.enable(16),A.opaque&&l.enable(17),A.pointsUvs&&l.enable(18),A.decodeVideoTexture&&l.enable(19),y.push(l.mask)}function M(y){const A=g[y.type];let W;if(A){const Q=Xt[A];W=zo.clone(Q.uniforms)}else W=y.uniforms;return W}function w(y,A){let W;for(let Q=0,ee=d.length;Q<ee;Q++){const D=d[Q];if(D.cacheKey===A){W=D,++W.usedTimes;break}}return W===void 0&&(W=new fv(i,A,y,r),d.push(W)),W}function C(y){if(--y.usedTimes===0){const A=d.indexOf(y);d[A]=d[d.length-1],d.pop(),y.destroy()}}function L(y){u.remove(y)}function $(){u.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:w,releaseProgram:C,releaseShaderCache:L,programs:d,dispose:$}}function vv(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,l){i.get(r)[o]=l}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function xv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function wc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ac(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(a,c,h,g,_,m){let p=i[e];return p===void 0?(p={id:a.id,object:a,geometry:c,material:h,groupOrder:g,renderOrder:a.renderOrder,z:_,group:m},i[e]=p):(p.id=a.id,p.object=a,p.geometry=c,p.material=h,p.groupOrder=g,p.renderOrder=a.renderOrder,p.z=_,p.group=m),e++,p}function l(a,c,h,g,_,m){const p=o(a,c,h,g,_,m);h.transmission>0?n.push(p):h.transparent===!0?s.push(p):t.push(p)}function u(a,c,h,g,_,m){const p=o(a,c,h,g,_,m);h.transmission>0?n.unshift(p):h.transparent===!0?s.unshift(p):t.unshift(p)}function d(a,c){t.length>1&&t.sort(a||xv),n.length>1&&n.sort(c||wc),s.length>1&&s.sort(c||wc)}function f(){for(let a=e,c=i.length;a<c;a++){const h=i[a];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:u,finish:f,sort:d}}function bv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Ac,i.set(n,[o])):s>=r.length?(o=new Ac,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function yv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new be};break;case"SpotLight":t={position:new P,direction:new P,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Sv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Mv=0;function Ev(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wv(i,e){const t=new yv,n=Sv(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)s.probe.push(new P);const r=new P,o=new gt,l=new gt;function u(f,a){let c=0,h=0,g=0;for(let Q=0;Q<9;Q++)s.probe[Q].set(0,0,0);let _=0,m=0,p=0,x=0,v=0,M=0,w=0,C=0,L=0,$=0,y=0;f.sort(Ev);const A=a===!0?Math.PI:1;for(let Q=0,ee=f.length;Q<ee;Q++){const D=f[Q],H=D.color,Z=D.intensity,q=D.distance,se=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=H.r*Z*A,h+=H.g*Z*A,g+=H.b*Z*A;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(D.sh.coefficients[Y],Z);y++}else if(D.isDirectionalLight){const Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity*A),D.castShadow){const K=D.shadow,I=n.get(D);I.shadowBias=K.bias,I.shadowNormalBias=K.normalBias,I.shadowRadius=K.radius,I.shadowMapSize=K.mapSize,s.directionalShadow[_]=I,s.directionalShadowMap[_]=se,s.directionalShadowMatrix[_]=D.shadow.matrix,M++}s.directional[_]=Y,_++}else if(D.isSpotLight){const Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(H).multiplyScalar(Z*A),Y.distance=q,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,s.spot[p]=Y;const K=D.shadow;if(D.map&&(s.spotLightMap[L]=D.map,L++,K.updateMatrices(D),D.castShadow&&$++),s.spotLightMatrix[p]=K.matrix,D.castShadow){const I=n.get(D);I.shadowBias=K.bias,I.shadowNormalBias=K.normalBias,I.shadowRadius=K.radius,I.shadowMapSize=K.mapSize,s.spotShadow[p]=I,s.spotShadowMap[p]=se,C++}p++}else if(D.isRectAreaLight){const Y=t.get(D);Y.color.copy(H).multiplyScalar(Z),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),s.rectArea[x]=Y,x++}else if(D.isPointLight){const Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity*A),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){const K=D.shadow,I=n.get(D);I.shadowBias=K.bias,I.shadowNormalBias=K.normalBias,I.shadowRadius=K.radius,I.shadowMapSize=K.mapSize,I.shadowCameraNear=K.camera.near,I.shadowCameraFar=K.camera.far,s.pointShadow[m]=I,s.pointShadowMap[m]=se,s.pointShadowMatrix[m]=D.shadow.matrix,w++}s.point[m]=Y,m++}else if(D.isHemisphereLight){const Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(Z*A),Y.groundColor.copy(D.groundColor).multiplyScalar(Z*A),s.hemi[v]=Y,v++}}x>0&&(e.isWebGL2||i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ae.LTC_FLOAT_1,s.rectAreaLTC2=ae.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ae.LTC_HALF_1,s.rectAreaLTC2=ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=c,s.ambient[1]=h,s.ambient[2]=g;const W=s.hash;(W.directionalLength!==_||W.pointLength!==m||W.spotLength!==p||W.rectAreaLength!==x||W.hemiLength!==v||W.numDirectionalShadows!==M||W.numPointShadows!==w||W.numSpotShadows!==C||W.numSpotMaps!==L||W.numLightProbes!==y)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=x,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=w,s.pointShadowMap.length=w,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=w,s.spotLightMatrix.length=C+L-$,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=$,s.numLightProbes=y,W.directionalLength=_,W.pointLength=m,W.spotLength=p,W.rectAreaLength=x,W.hemiLength=v,W.numDirectionalShadows=M,W.numPointShadows=w,W.numSpotShadows=C,W.numSpotMaps=L,W.numLightProbes=y,s.version=Mv++)}function d(f,a){let c=0,h=0,g=0,_=0,m=0;const p=a.matrixWorldInverse;for(let x=0,v=f.length;x<v;x++){const M=f[x];if(M.isDirectionalLight){const w=s.directional[c];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),c++}else if(M.isSpotLight){const w=s.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),g++}else if(M.isRectAreaLight){const w=s.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),l.identity(),o.copy(M.matrixWorld),o.premultiply(p),l.extractRotation(o),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(l),w.halfHeight.applyMatrix4(l),_++}else if(M.isPointLight){const w=s.point[h];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),h++}else if(M.isHemisphereLight){const w=s.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:u,setupView:d,state:s}}function Tc(i,e){const t=new wv(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(a){n.push(a)}function l(a){s.push(a)}function u(a){t.setup(n,a)}function d(a){t.setupView(n,a)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:u,setupLightsView:d,pushLight:o,pushShadow:l}}function Av(i,e){let t=new WeakMap;function n(r,o=0){const l=t.get(r);let u;return l===void 0?(u=new Tc(i,e),t.set(r,[u])):o>=l.length?(u=new Tc(i,e),l.push(u)):u=l[o],u}function s(){t=new WeakMap}return{get:n,dispose:s}}class Tv extends $s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cv extends $s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Pv(i,e,t){let n=new ed;const s=new Ye,r=new Ye,o=new ot,l=new Tv({depthPacking:hf}),u=new Cv,d={},f=t.maxTextureSize,a={[On]:Wt,[Wt]:On,[qt]:qt},c=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:Lv,fragmentShader:Rv}),h=c.clone();h.defines.HORIZONTAL_PASS=1;const g=new Bt;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Lt(g,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uu;let p=this.type;this.render=function(w,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const $=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),W=i.state;W.setBlending(ni),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const Q=p!==Rn&&this.type===Rn,ee=p===Rn&&this.type!==Rn;for(let D=0,H=w.length;D<H;D++){const Z=w[D],q=Z.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const se=q.getFrameExtents();if(s.multiply(se),r.copy(q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/se.x),s.x=r.x*se.x,q.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/se.y),s.y=r.y*se.y,q.mapSize.y=r.y)),q.map===null||Q===!0||ee===!0){const K=this.type!==Rn?{minFilter:bt,magFilter:bt}:{};q.map!==null&&q.map.dispose(),q.map=new Ri(s.x,s.y,K),q.map.texture.name=Z.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const Y=q.getViewportCount();for(let K=0;K<Y;K++){const I=q.getViewport(K);o.set(r.x*I.x,r.y*I.y,r.x*I.z,r.y*I.w),W.viewport(o),q.updateMatrices(Z,K),n=q.getFrustum(),M(C,L,q.camera,Z,this.type)}q.isPointLightShadow!==!0&&this.type===Rn&&x(q,L),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget($,y,A)};function x(w,C){const L=e.update(_);c.defines.VSM_SAMPLES!==w.blurSamples&&(c.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,c.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ri(s.x,s.y)),c.uniforms.shadow_pass.value=w.map.texture,c.uniforms.resolution.value=w.mapSize,c.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,L,c,_,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,L,h,_,null)}function v(w,C,L,$){let y=null;const A=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)y=A;else if(y=L.isPointLight===!0?u:l,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const W=y.uuid,Q=C.uuid;let ee=d[W];ee===void 0&&(ee={},d[W]=ee);let D=ee[Q];D===void 0&&(D=y.clone(),ee[Q]=D),y=D}if(y.visible=C.visible,y.wireframe=C.wireframe,$===Rn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:a[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const W=i.properties.get(y);W.light=L}return y}function M(w,C,L,$,y){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Rn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const Q=e.update(w),ee=w.material;if(Array.isArray(ee)){const D=Q.groups;for(let H=0,Z=D.length;H<Z;H++){const q=D[H],se=ee[q.materialIndex];if(se&&se.visible){const Y=v(w,se,$,y);i.renderBufferDirect(L,null,Q,Y,w,q)}}}else if(ee.visible){const D=v(w,ee,$,y);i.renderBufferDirect(L,null,Q,D,w,null)}}const W=w.children;for(let Q=0,ee=W.length;Q<ee;Q++)M(W[Q],C,L,$,y)}}function Dv(i,e,t){const n=t.isWebGL2;function s(){let R=!1;const ue=new ot;let re=null;const V=new ot(0,0,0,0);return{setMask:function(oe){re!==oe&&!R&&(i.colorMask(oe,oe,oe,oe),re=oe)},setLocked:function(oe){R=oe},setClear:function(oe,Ee,je,_t,rn){rn===!0&&(oe*=_t,Ee*=_t,je*=_t),ue.set(oe,Ee,je,_t),V.equals(ue)===!1&&(i.clearColor(oe,Ee,je,_t),V.copy(ue))},reset:function(){R=!1,re=null,V.set(-1,0,0,0)}}}function r(){let R=!1,ue=null,re=null,V=null;return{setTest:function(oe){oe?Fe(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(oe){ue!==oe&&!R&&(i.depthMask(oe),ue=oe)},setFunc:function(oe){if(re!==oe){switch(oe){case zh:i.depthFunc(i.NEVER);break;case Hh:i.depthFunc(i.ALWAYS);break;case Gh:i.depthFunc(i.LESS);break;case Hr:i.depthFunc(i.LEQUAL);break;case $h:i.depthFunc(i.EQUAL);break;case Vh:i.depthFunc(i.GEQUAL);break;case Wh:i.depthFunc(i.GREATER);break;case Xh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=oe}},setLocked:function(oe){R=oe},setClear:function(oe){V!==oe&&(i.clearDepth(oe),V=oe)},reset:function(){R=!1,ue=null,re=null,V=null}}}function o(){let R=!1,ue=null,re=null,V=null,oe=null,Ee=null,je=null,_t=null,rn=null;return{setTest:function(st){R||(st?Fe(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(st){ue!==st&&!R&&(i.stencilMask(st),ue=st)},setFunc:function(st,zt,gn){(re!==st||V!==zt||oe!==gn)&&(i.stencilFunc(st,zt,gn),re=st,V=zt,oe=gn)},setOp:function(st,zt,gn){(Ee!==st||je!==zt||_t!==gn)&&(i.stencilOp(st,zt,gn),Ee=st,je=zt,_t=gn)},setLocked:function(st){R=st},setClear:function(st){rn!==st&&(i.clearStencil(st),rn=st)},reset:function(){R=!1,ue=null,re=null,V=null,oe=null,Ee=null,je=null,_t=null,rn=null}}}const l=new s,u=new r,d=new o,f=new WeakMap,a=new WeakMap;let c={},h={},g=new WeakMap,_=[],m=null,p=!1,x=null,v=null,M=null,w=null,C=null,L=null,$=null,y=new be(0,0,0),A=0,W=!1,Q=null,ee=null,D=null,H=null,Z=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let se=!1,Y=0;const K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(K)[1]),se=Y>=1):K.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),se=Y>=2);let I=null,X={};const de=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),_e=new ot().fromArray(de),Ae=new ot().fromArray(pe);function We(R,ue,re,V){const oe=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(R,Ee),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<re;je++)n&&(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)?i.texImage3D(ue,0,i.RGBA,1,1,V,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(ue+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return Ee}const Pe={};Pe[i.TEXTURE_2D]=We(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=We(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Pe[i.TEXTURE_2D_ARRAY]=We(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=We(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),Fe(i.DEPTH_TEST),u.setFunc(Hr),He(!1),Ge(ul),Fe(i.CULL_FACE),Re(ni);function Fe(R){c[R]!==!0&&(i.enable(R),c[R]=!0)}function ct(R){c[R]!==!1&&(i.disable(R),c[R]=!1)}function ze(R,ue){return h[R]!==ue?(i.bindFramebuffer(R,ue),h[R]=ue,n&&(R===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ue),R===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ue)),!0):!1}function N(R,ue){let re=_,V=!1;if(R)if(re=g.get(ue),re===void 0&&(re=[],g.set(ue,re)),R.isWebGLMultipleRenderTargets){const oe=R.texture;if(re.length!==oe.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,je=oe.length;Ee<je;Ee++)re[Ee]=i.COLOR_ATTACHMENT0+Ee;re.length=oe.length,V=!0}}else re[0]!==i.COLOR_ATTACHMENT0&&(re[0]=i.COLOR_ATTACHMENT0,V=!0);else re[0]!==i.BACK&&(re[0]=i.BACK,V=!0);V&&(t.isWebGL2?i.drawBuffers(re):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(re))}function Kt(R){return m!==R?(i.useProgram(R),m=R,!0):!1}const ye={[vi]:i.FUNC_ADD,[wh]:i.FUNC_SUBTRACT,[Ah]:i.FUNC_REVERSE_SUBTRACT};if(n)ye[pl]=i.MIN,ye[ml]=i.MAX;else{const R=e.get("EXT_blend_minmax");R!==null&&(ye[pl]=R.MIN_EXT,ye[ml]=R.MAX_EXT)}const De={[Th]:i.ZERO,[Ch]:i.ONE,[Lh]:i.SRC_COLOR,[mo]:i.SRC_ALPHA,[Nh]:i.SRC_ALPHA_SATURATE,[Ih]:i.DST_COLOR,[Ph]:i.DST_ALPHA,[Rh]:i.ONE_MINUS_SRC_COLOR,[go]:i.ONE_MINUS_SRC_ALPHA,[Uh]:i.ONE_MINUS_DST_COLOR,[Dh]:i.ONE_MINUS_DST_ALPHA,[Fh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[kh]:i.CONSTANT_ALPHA,[Bh]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(R,ue,re,V,oe,Ee,je,_t,rn,st){if(R===ni){p===!0&&(ct(i.BLEND),p=!1);return}if(p===!1&&(Fe(i.BLEND),p=!0),R!==Eh){if(R!==x||st!==W){if((v!==vi||C!==vi)&&(i.blendEquation(i.FUNC_ADD),v=vi,C=vi),st)switch(R){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}M=null,w=null,L=null,$=null,y.set(0,0,0),A=0,x=R,W=st}return}oe=oe||ue,Ee=Ee||re,je=je||V,(ue!==v||oe!==C)&&(i.blendEquationSeparate(ye[ue],ye[oe]),v=ue,C=oe),(re!==M||V!==w||Ee!==L||je!==$)&&(i.blendFuncSeparate(De[re],De[V],De[Ee],De[je]),M=re,w=V,L=Ee,$=je),(_t.equals(y)===!1||rn!==A)&&(i.blendColor(_t.r,_t.g,_t.b,rn),y.copy(_t),A=rn),x=R,W=!1}function ut(R,ue){R.side===qt?ct(i.CULL_FACE):Fe(i.CULL_FACE);let re=R.side===Wt;ue&&(re=!re),He(re),R.blending===is&&R.transparent===!1?Re(ni):Re(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),u.setFunc(R.depthFunc),u.setTest(R.depthTest),u.setMask(R.depthWrite),l.setMask(R.colorWrite);const V=R.stencilWrite;d.setTest(V),V&&(d.setMask(R.stencilWriteMask),d.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),d.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),wt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Fe(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(R){Q!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),Q=R)}function Ge(R){R!==yh?(Fe(i.CULL_FACE),R!==ee&&(R===ul?i.cullFace(i.BACK):R===Sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),ee=R}function it(R){R!==D&&(se&&i.lineWidth(R),D=R)}function wt(R,ue,re){R?(Fe(i.POLYGON_OFFSET_FILL),(H!==ue||Z!==re)&&(i.polygonOffset(ue,re),H=ue,Z=re)):ct(i.POLYGON_OFFSET_FILL)}function Nt(R){R?Fe(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function E(R){R===void 0&&(R=i.TEXTURE0+q-1),I!==R&&(i.activeTexture(R),I=R)}function b(R,ue,re){re===void 0&&(I===null?re=i.TEXTURE0+q-1:re=I);let V=X[re];V===void 0&&(V={type:void 0,texture:void 0},X[re]=V),(V.type!==R||V.texture!==ue)&&(I!==re&&(i.activeTexture(re),I=re),i.bindTexture(R,ue||Pe[R]),V.type=R,V.texture=ue)}function F(){const R=X[I];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ne(){try{i.compressedTexImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ie(){try{i.texSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ve(){try{i.texSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ce(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function he(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Te(){try{i.texStorage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ze(){try{i.texStorage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function te(){try{i.texImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function et(){try{i.texImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ie(R){_e.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),_e.copy(R))}function Ce(R){Ae.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),Ae.copy(R))}function Me(R,ue){let re=a.get(ue);re===void 0&&(re=new WeakMap,a.set(ue,re));let V=re.get(R);V===void 0&&(V=i.getUniformBlockIndex(ue,R.name),re.set(R,V))}function me(R,ue){const V=a.get(ue).get(R);f.get(ue)!==V&&(i.uniformBlockBinding(ue,V,R.__bindingPointIndex),f.set(ue,V))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},I=null,X={},h={},g=new WeakMap,_=[],m=null,p=!1,x=null,v=null,M=null,w=null,C=null,L=null,$=null,y=new be(0,0,0),A=0,W=!1,Q=null,ee=null,D=null,H=null,Z=null,_e.set(0,0,i.canvas.width,i.canvas.height),Ae.set(0,0,i.canvas.width,i.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:Fe,disable:ct,bindFramebuffer:ze,drawBuffers:N,useProgram:Kt,setBlending:Re,setMaterial:ut,setFlipSided:He,setCullFace:Ge,setLineWidth:it,setPolygonOffset:wt,setScissorTest:Nt,activeTexture:E,bindTexture:b,unbindTexture:F,compressedTexImage2D:ne,compressedTexImage3D:J,texImage2D:te,texImage3D:et,updateUBOMapping:Me,uniformBlockBinding:me,texStorage2D:Te,texStorage3D:Ze,texSubImage2D:ie,texSubImage3D:ve,compressedTexSubImage2D:ce,compressedTexSubImage3D:he,scissor:Ie,viewport:Ce,reset:qe}}function Iv(i,e,t,n,s,r,o){const l=s.isWebGL2,u=s.maxTextures,d=s.maxCubemapSize,f=s.maxTextureSize,a=s.maxSamples,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap;let _;const m=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,b){return p?new OffscreenCanvas(E,b):Us("canvas")}function v(E,b,F,ne){let J=1;if((E.width>ne||E.height>ne)&&(J=ne/Math.max(E.width,E.height)),J<1||b===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){const ie=b?Xr:Math.floor,ve=ie(J*E.width),ce=ie(J*E.height);_===void 0&&(_=x(ve,ce));const he=F?x(ve,ce):_;return he.width=ve,he.height=ce,he.getContext("2d").drawImage(E,0,0,ve,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+ve+"x"+ce+")."),he}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function M(E){return So(E.width)&&So(E.height)}function w(E){return l?!1:E.wrapS!==pn||E.wrapT!==pn||E.minFilter!==bt&&E.minFilter!==on}function C(E,b){return E.generateMipmaps&&b&&E.minFilter!==bt&&E.minFilter!==on}function L(E){i.generateMipmap(E)}function $(E,b,F,ne,J=!1){if(l===!1)return b;if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ie=b;if(b===i.RED&&(F===i.FLOAT&&(ie=i.R32F),F===i.HALF_FLOAT&&(ie=i.R16F),F===i.UNSIGNED_BYTE&&(ie=i.R8)),b===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(ie=i.R8UI),F===i.UNSIGNED_SHORT&&(ie=i.R16UI),F===i.UNSIGNED_INT&&(ie=i.R32UI),F===i.BYTE&&(ie=i.R8I),F===i.SHORT&&(ie=i.R16I),F===i.INT&&(ie=i.R32I)),b===i.RG&&(F===i.FLOAT&&(ie=i.RG32F),F===i.HALF_FLOAT&&(ie=i.RG16F),F===i.UNSIGNED_BYTE&&(ie=i.RG8)),b===i.RGBA){const ve=J?Gr:nt.getTransfer(ne);F===i.FLOAT&&(ie=i.RGBA32F),F===i.HALF_FLOAT&&(ie=i.RGBA16F),F===i.UNSIGNED_BYTE&&(ie=ve===rt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(E,b,F){return C(E,F)===!0||E.isFramebufferTexture&&E.minFilter!==bt&&E.minFilter!==on?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function A(E){return E===bt||E===gl||E===Nr?i.NEAREST:i.LINEAR}function W(E){const b=E.target;b.removeEventListener("dispose",W),ee(b),b.isVideoTexture&&g.delete(b)}function Q(E){const b=E.target;b.removeEventListener("dispose",Q),H(b)}function ee(E){const b=n.get(E);if(b.__webglInit===void 0)return;const F=E.source,ne=m.get(F);if(ne){const J=ne[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&D(E),Object.keys(ne).length===0&&m.delete(F)}n.remove(E)}function D(E){const b=n.get(E);i.deleteTexture(b.__webglTexture);const F=E.source,ne=m.get(F);delete ne[b.__cacheKey],o.memory.textures--}function H(E){const b=E.texture,F=n.get(E),ne=n.get(b);if(ne.__webglTexture!==void 0&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(F.__webglFramebuffer[J]))for(let ie=0;ie<F.__webglFramebuffer[J].length;ie++)i.deleteFramebuffer(F.__webglFramebuffer[J][ie]);else i.deleteFramebuffer(F.__webglFramebuffer[J]);F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer[J])}else{if(Array.isArray(F.__webglFramebuffer))for(let J=0;J<F.__webglFramebuffer.length;J++)i.deleteFramebuffer(F.__webglFramebuffer[J]);else i.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&i.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let J=0;J<F.__webglColorRenderbuffer.length;J++)F.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(F.__webglColorRenderbuffer[J]);F.__webglDepthRenderbuffer&&i.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let J=0,ie=b.length;J<ie;J++){const ve=n.get(b[J]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(b[J])}n.remove(b),n.remove(E)}let Z=0;function q(){Z=0}function se(){const E=Z;return E>=u&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+u),Z+=1,E}function Y(E){const b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function K(E,b){const F=n.get(E);if(E.isVideoTexture&&wt(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){const ne=E.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(F,E,b);return}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+b)}function I(E,b){const F=n.get(E);if(E.version>0&&F.__version!==E.version){Fe(F,E,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+b)}function X(E,b){const F=n.get(E);if(E.version>0&&F.__version!==E.version){Fe(F,E,b);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+b)}function de(E,b){const F=n.get(E);if(E.version>0&&F.__version!==E.version){ct(F,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+b)}const pe={[Ls]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},_e={[bt]:i.NEAREST,[gl]:i.NEAREST_MIPMAP_NEAREST,[Nr]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[ef]:i.LINEAR_MIPMAP_NEAREST,[Rs]:i.LINEAR_MIPMAP_LINEAR},Ae={[mf]:i.NEVER,[Sf]:i.ALWAYS,[gf]:i.LESS,[vf]:i.LEQUAL,[_f]:i.EQUAL,[yf]:i.GEQUAL,[xf]:i.GREATER,[bf]:i.NOTEQUAL};function We(E,b,F){if(F?(i.texParameteri(E,i.TEXTURE_WRAP_S,pe[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,pe[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,pe[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,_e[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,_e[b.minFilter])):(i.texParameteri(E,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(E,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(b.wrapS!==pn||b.wrapT!==pn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(E,i.TEXTURE_MAG_FILTER,A(b.magFilter)),i.texParameteri(E,i.TEXTURE_MIN_FILTER,A(b.minFilter)),b.minFilter!==bt&&b.minFilter!==on&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const ne=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===bt||b.minFilter!==Nr&&b.minFilter!==Rs||b.type===Qn&&e.has("OES_texture_float_linear")===!1||l===!1&&b.type===Ps&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(i.texParameterf(E,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function Pe(E,b){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",W));const ne=b.source;let J=m.get(ne);J===void 0&&(J={},m.set(ne,J));const ie=Y(b);if(ie!==E.__cacheKey){J[ie]===void 0&&(J[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),J[ie].usedTimes++;const ve=J[E.__cacheKey];ve!==void 0&&(J[E.__cacheKey].usedTimes--,ve.usedTimes===0&&D(b)),E.__cacheKey=ie,E.__webglTexture=J[ie].texture}return F}function Fe(E,b,F){let ne=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ne=i.TEXTURE_3D);const J=Pe(E,b),ie=b.source;t.bindTexture(ne,E.__webglTexture,i.TEXTURE0+F);const ve=n.get(ie);if(ie.version!==ve.__version||J===!0){t.activeTexture(i.TEXTURE0+F);const ce=nt.getPrimaries(nt.workingColorSpace),he=b.colorSpace===cn?null:nt.getPrimaries(b.colorSpace),Te=b.colorSpace===cn||ce===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const Ze=w(b)&&M(b.image)===!1;let te=v(b.image,Ze,!1,f);te=Nt(b,te);const et=M(te)||l,Ie=r.convert(b.format,b.colorSpace);let Ce=r.convert(b.type),Me=$(b.internalFormat,Ie,Ce,b.colorSpace,b.isVideoTexture);We(ne,b,et);let me;const qe=b.mipmaps,R=l&&b.isVideoTexture!==!0,ue=ve.__version===void 0||J===!0,re=y(b,te,et);if(b.isDepthTexture)Me=i.DEPTH_COMPONENT,l?b.type===Qn?Me=i.DEPTH_COMPONENT32F:b.type===Jn?Me=i.DEPTH_COMPONENT24:b.type===wi?Me=i.DEPTH24_STENCIL8:Me=i.DEPTH_COMPONENT16:b.type===Qn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Ai&&Me===i.DEPTH_COMPONENT&&b.type!==Fo&&b.type!==Jn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Jn,Ce=r.convert(b.type)),b.format===us&&Me===i.DEPTH_COMPONENT&&(Me=i.DEPTH_STENCIL,b.type!==wi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=wi,Ce=r.convert(b.type))),ue&&(R?t.texStorage2D(i.TEXTURE_2D,1,Me,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Me,te.width,te.height,0,Ie,Ce,null));else if(b.isDataTexture)if(qe.length>0&&et){R&&ue&&t.texStorage2D(i.TEXTURE_2D,re,Me,qe[0].width,qe[0].height);for(let V=0,oe=qe.length;V<oe;V++)me=qe[V],R?t.texSubImage2D(i.TEXTURE_2D,V,0,0,me.width,me.height,Ie,Ce,me.data):t.texImage2D(i.TEXTURE_2D,V,Me,me.width,me.height,0,Ie,Ce,me.data);b.generateMipmaps=!1}else R?(ue&&t.texStorage2D(i.TEXTURE_2D,re,Me,te.width,te.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,te.width,te.height,Ie,Ce,te.data)):t.texImage2D(i.TEXTURE_2D,0,Me,te.width,te.height,0,Ie,Ce,te.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){R&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,Me,qe[0].width,qe[0].height,te.depth);for(let V=0,oe=qe.length;V<oe;V++)me=qe[V],b.format!==ln?Ie!==null?R?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,me.width,me.height,te.depth,Ie,me.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,Me,me.width,me.height,te.depth,0,me.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?t.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,me.width,me.height,te.depth,Ie,Ce,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,V,Me,me.width,me.height,te.depth,0,Ie,Ce,me.data)}else{R&&ue&&t.texStorage2D(i.TEXTURE_2D,re,Me,qe[0].width,qe[0].height);for(let V=0,oe=qe.length;V<oe;V++)me=qe[V],b.format!==ln?Ie!==null?R?t.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,me.width,me.height,Ie,me.data):t.compressedTexImage2D(i.TEXTURE_2D,V,Me,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?t.texSubImage2D(i.TEXTURE_2D,V,0,0,me.width,me.height,Ie,Ce,me.data):t.texImage2D(i.TEXTURE_2D,V,Me,me.width,me.height,0,Ie,Ce,me.data)}else if(b.isDataArrayTexture)R?(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,Me,te.width,te.height,te.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Ie,Ce,te.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,te.width,te.height,te.depth,0,Ie,Ce,te.data);else if(b.isData3DTexture)R?(ue&&t.texStorage3D(i.TEXTURE_3D,re,Me,te.width,te.height,te.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Ie,Ce,te.data)):t.texImage3D(i.TEXTURE_3D,0,Me,te.width,te.height,te.depth,0,Ie,Ce,te.data);else if(b.isFramebufferTexture){if(ue)if(R)t.texStorage2D(i.TEXTURE_2D,re,Me,te.width,te.height);else{let V=te.width,oe=te.height;for(let Ee=0;Ee<re;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,Me,V,oe,0,Ie,Ce,null),V>>=1,oe>>=1}}else if(qe.length>0&&et){R&&ue&&t.texStorage2D(i.TEXTURE_2D,re,Me,qe[0].width,qe[0].height);for(let V=0,oe=qe.length;V<oe;V++)me=qe[V],R?t.texSubImage2D(i.TEXTURE_2D,V,0,0,Ie,Ce,me):t.texImage2D(i.TEXTURE_2D,V,Me,Ie,Ce,me);b.generateMipmaps=!1}else R?(ue&&t.texStorage2D(i.TEXTURE_2D,re,Me,te.width,te.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Ce,te)):t.texImage2D(i.TEXTURE_2D,0,Me,Ie,Ce,te);C(b,et)&&L(ne),ve.__version=ie.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ct(E,b,F){if(b.image.length!==6)return;const ne=Pe(E,b),J=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);const ie=n.get(J);if(J.version!==ie.__version||ne===!0){t.activeTexture(i.TEXTURE0+F);const ve=nt.getPrimaries(nt.workingColorSpace),ce=b.colorSpace===cn?null:nt.getPrimaries(b.colorSpace),he=b.colorSpace===cn||ve===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Te=b.isCompressedTexture||b.image[0].isCompressedTexture,Ze=b.image[0]&&b.image[0].isDataTexture,te=[];for(let V=0;V<6;V++)!Te&&!Ze?te[V]=v(b.image[V],!1,!0,d):te[V]=Ze?b.image[V].image:b.image[V],te[V]=Nt(b,te[V]);const et=te[0],Ie=M(et)||l,Ce=r.convert(b.format,b.colorSpace),Me=r.convert(b.type),me=$(b.internalFormat,Ce,Me,b.colorSpace),qe=l&&b.isVideoTexture!==!0,R=ie.__version===void 0||ne===!0;let ue=y(b,et,Ie);We(i.TEXTURE_CUBE_MAP,b,Ie);let re;if(Te){qe&&R&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,me,et.width,et.height);for(let V=0;V<6;V++){re=te[V].mipmaps;for(let oe=0;oe<re.length;oe++){const Ee=re[oe];b.format!==ln?Ce!==null?qe?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,oe,0,0,Ee.width,Ee.height,Ce,Ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,oe,me,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,oe,0,0,Ee.width,Ee.height,Ce,Me,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,oe,me,Ee.width,Ee.height,0,Ce,Me,Ee.data)}}}else{re=b.mipmaps,qe&&R&&(re.length>0&&ue++,t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,me,te[0].width,te[0].height));for(let V=0;V<6;V++)if(Ze){qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,te[V].width,te[V].height,Ce,Me,te[V].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,me,te[V].width,te[V].height,0,Ce,Me,te[V].data);for(let oe=0;oe<re.length;oe++){const je=re[oe].image[V].image;qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,oe+1,0,0,je.width,je.height,Ce,Me,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,oe+1,me,je.width,je.height,0,Ce,Me,je.data)}}else{qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,Ce,Me,te[V]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,me,Ce,Me,te[V]);for(let oe=0;oe<re.length;oe++){const Ee=re[oe];qe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,oe+1,0,0,Ce,Me,Ee.image[V]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,oe+1,me,Ce,Me,Ee.image[V])}}}C(b,Ie)&&L(i.TEXTURE_CUBE_MAP),ie.__version=J.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ze(E,b,F,ne,J,ie){const ve=r.convert(F.format,F.colorSpace),ce=r.convert(F.type),he=$(F.internalFormat,ve,ce,F.colorSpace);if(!n.get(b).__hasExternalTextures){const Ze=Math.max(1,b.width>>ie),te=Math.max(1,b.height>>ie);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,ie,he,Ze,te,b.depth,0,ve,ce,null):t.texImage2D(J,ie,he,Ze,te,0,ve,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),it(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,J,n.get(F).__webglTexture,0,Ge(b)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,J,n.get(F).__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function N(E,b,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer&&!b.stencilBuffer){let ne=l===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(F||it(b)){const J=b.depthTexture;J&&J.isDepthTexture&&(J.type===Qn?ne=i.DEPTH_COMPONENT32F:J.type===Jn&&(ne=i.DEPTH_COMPONENT24));const ie=Ge(b);it(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,ne,b.width,b.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,ne,b.width,b.height)}else i.renderbufferStorage(i.RENDERBUFFER,ne,b.width,b.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,E)}else if(b.depthBuffer&&b.stencilBuffer){const ne=Ge(b);F&&it(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,i.DEPTH24_STENCIL8,b.width,b.height):it(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,i.DEPTH24_STENCIL8,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,E)}else{const ne=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let J=0;J<ne.length;J++){const ie=ne[J],ve=r.convert(ie.format,ie.colorSpace),ce=r.convert(ie.type),he=$(ie.internalFormat,ve,ce,ie.colorSpace),Te=Ge(b);F&&it(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,he,b.width,b.height):it(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,he,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,he,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Kt(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K(b.depthTexture,0);const ne=n.get(b.depthTexture).__webglTexture,J=Ge(b);if(b.depthTexture.format===Ai)it(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(b.depthTexture.format===us)it(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function ye(E){const b=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Kt(b.__webglFramebuffer,E)}else if(F){b.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ne]),b.__webglDepthbuffer[ne]=i.createRenderbuffer(),N(b.__webglDepthbuffer[ne],E,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=i.createRenderbuffer(),N(b.__webglDepthbuffer,E,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(E,b,F){const ne=n.get(E);b!==void 0&&ze(ne.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&ye(E)}function Re(E){const b=E.texture,F=n.get(E),ne=n.get(b);E.addEventListener("dispose",Q),E.isWebGLMultipleRenderTargets!==!0&&(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=b.version,o.memory.textures++);const J=E.isWebGLCubeRenderTarget===!0,ie=E.isWebGLMultipleRenderTargets===!0,ve=M(E)||l;if(J){F.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(l&&b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer[ce]=[];for(let he=0;he<b.mipmaps.length;he++)F.__webglFramebuffer[ce][he]=i.createFramebuffer()}else F.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(l&&b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer=[];for(let ce=0;ce<b.mipmaps.length;ce++)F.__webglFramebuffer[ce]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ie)if(s.drawBuffers){const ce=E.texture;for(let he=0,Te=ce.length;he<Te;he++){const Ze=n.get(ce[he]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(l&&E.samples>0&&it(E)===!1){const ce=ie?b:[b];F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let he=0;he<ce.length;he++){const Te=ce[he];F.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[he]);const Ze=r.convert(Te.format,Te.colorSpace),te=r.convert(Te.type),et=$(Te.internalFormat,Ze,te,Te.colorSpace,E.isXRRenderTarget===!0),Ie=Ge(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,et,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,F.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),N(F.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),We(i.TEXTURE_CUBE_MAP,b,ve);for(let ce=0;ce<6;ce++)if(l&&b.mipmaps&&b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)ze(F.__webglFramebuffer[ce][he],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,he);else ze(F.__webglFramebuffer[ce],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);C(b,ve)&&L(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){const ce=E.texture;for(let he=0,Te=ce.length;he<Te;he++){const Ze=ce[he],te=n.get(Ze);t.bindTexture(i.TEXTURE_2D,te.__webglTexture),We(i.TEXTURE_2D,Ze,ve),ze(F.__webglFramebuffer,E,Ze,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,0),C(Ze,ve)&&L(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(l?ce=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ce,ne.__webglTexture),We(ce,b,ve),l&&b.mipmaps&&b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)ze(F.__webglFramebuffer[he],E,b,i.COLOR_ATTACHMENT0,ce,he);else ze(F.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,ce,0);C(b,ve)&&L(ce),t.unbindTexture()}E.depthBuffer&&ye(E)}function ut(E){const b=M(E)||l,F=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let ne=0,J=F.length;ne<J;ne++){const ie=F[ne];if(C(ie,b)){const ve=E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ce=n.get(ie).__webglTexture;t.bindTexture(ve,ce),L(ve),t.unbindTexture()}}}function He(E){if(l&&E.samples>0&&it(E)===!1){const b=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],F=E.width,ne=E.height;let J=i.COLOR_BUFFER_BIT;const ie=[],ve=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(E),he=E.isWebGLMultipleRenderTargets===!0;if(he)for(let Te=0;Te<b.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Te=0;Te<b.length;Te++){ie.push(i.COLOR_ATTACHMENT0+Te),E.depthBuffer&&ie.push(ve);const Ze=ce.__ignoreDepthValues!==void 0?ce.__ignoreDepthValues:!1;if(Ze===!1&&(E.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),he&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Te]),Ze===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ve]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ve])),he){const te=n.get(b[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,F,ne,0,0,F,ne,J,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Te=0;Te<b.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Te]);const Ze=n.get(b[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}}function Ge(E){return Math.min(a,E.samples)}function it(E){const b=n.get(E);return l&&E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(E){const b=o.render.frame;g.get(E)!==b&&(g.set(E,b),E.update())}function Nt(E,b){const F=E.colorSpace,ne=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===yo||F!==kn&&F!==cn&&(nt.getTransfer(F)===rt?l===!1?e.has("EXT_sRGB")===!0&&ne===ln?(E.format=yo,E.minFilter=on,E.generateMipmaps=!1):b=Wu.sRGBToLinear(b):(ne!==ln||J!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),b}this.allocateTextureUnit=se,this.resetTextureUnits=q,this.setTexture2D=K,this.setTexture2DArray=I,this.setTexture3D=X,this.setTextureCube=de,this.rebindTextures=De,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=it}function Uv(i,e,t){const n=t.isWebGL2;function s(r,o=cn){let l;const u=nt.getTransfer(o);if(r===Un)return i.UNSIGNED_BYTE;if(r===ku)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Bu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===tf)return i.BYTE;if(r===nf)return i.SHORT;if(r===Fo)return i.UNSIGNED_SHORT;if(r===Ou)return i.INT;if(r===Jn)return i.UNSIGNED_INT;if(r===Qn)return i.FLOAT;if(r===Ps)return n?i.HALF_FLOAT:(l=e.get("OES_texture_half_float"),l!==null?l.HALF_FLOAT_OES:null);if(r===sf)return i.ALPHA;if(r===ln)return i.RGBA;if(r===rf)return i.LUMINANCE;if(r===af)return i.LUMINANCE_ALPHA;if(r===Ai)return i.DEPTH_COMPONENT;if(r===us)return i.DEPTH_STENCIL;if(r===yo)return l=e.get("EXT_sRGB"),l!==null?l.SRGB_ALPHA_EXT:null;if(r===of)return i.RED;if(r===zu)return i.RED_INTEGER;if(r===lf)return i.RG;if(r===Hu)return i.RG_INTEGER;if(r===Gu)return i.RGBA_INTEGER;if(r===ga||r===_a||r===va||r===xa)if(u===rt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===ga)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_a)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===va)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===xa)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===ga)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_a)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===va)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===xa)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===_l||r===vl||r===xl||r===bl)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===_l)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===vl)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===xl)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===bl)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===cf)return l=e.get("WEBGL_compressed_texture_etc1"),l!==null?l.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===yl||r===Sl)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===yl)return u===rt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Sl)return u===rt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ml||r===El||r===wl||r===Al||r===Tl||r===Cl||r===Ll||r===Rl||r===Pl||r===Dl||r===Il||r===Ul||r===Nl||r===Fl)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Ml)return u===rt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===El)return u===rt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===wl)return u===rt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Al)return u===rt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Tl)return u===rt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Cl)return u===rt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ll)return u===rt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Rl)return u===rt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Pl)return u===rt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Dl)return u===rt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Il)return u===rt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ul)return u===rt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Nl)return u===rt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Fl)return u===rt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ba||r===Ol||r===kl)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===ba)return u===rt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ol)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===kl)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===uf||r===Bl||r===zl||r===Hl)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===ba)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Bl)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===zl)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Hl)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===wi?n?i.UNSIGNED_INT_24_8:(l=e.get("WEBGL_depth_texture"),l!==null?l.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}class Nv extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ei extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fv={type:"move"};class $a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const l=this._targetRay,u=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(d,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=d.joints["index-finger-tip"],a=d.joints["thumb-tip"],c=f.position.distanceTo(a.position),h=.02,g=.005;d.inputState.pinching&&c>h+g?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&c<=h-g&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Fv)))}return l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ov extends Yt{constructor(e,t,n,s,r,o,l,u,d,f){if(f=f!==void 0?f:Ai,f!==Ai&&f!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Ai&&(n=Jn),n===void 0&&f===us&&(n=wi),super(null,s,r,o,l,u,f,n,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:bt,this.minFilter=u!==void 0?u:bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class kv extends Pi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,l="local-floor",u=1,d=null,f=null,a=null,c=null,h=null,g=null;const _=t.getContextAttributes();let m=null,p=null;const x=[],v=[],M=new sn;M.layers.enable(1),M.viewport=new ot;const w=new sn;w.layers.enable(2),w.viewport=new ot;const C=[M,w],L=new Nv;L.layers.enable(1),L.layers.enable(2);let $=null,y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let X=x[I];return X===void 0&&(X=new $a,x[I]=X),X.getTargetRaySpace()},this.getControllerGrip=function(I){let X=x[I];return X===void 0&&(X=new $a,x[I]=X),X.getGripSpace()},this.getHand=function(I){let X=x[I];return X===void 0&&(X=new $a,x[I]=X),X.getHandSpace()};function A(I){const X=v.indexOf(I.inputSource);if(X===-1)return;const de=x[X];de!==void 0&&(de.update(I.inputSource,I.frame,d||o),de.dispatchEvent({type:I.type,data:I.inputSource}))}function W(){s.removeEventListener("select",A),s.removeEventListener("selectstart",A),s.removeEventListener("selectend",A),s.removeEventListener("squeeze",A),s.removeEventListener("squeezestart",A),s.removeEventListener("squeezeend",A),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Q);for(let I=0;I<x.length;I++){const X=v[I];X!==null&&(v[I]=null,x[I].disconnect(X))}$=null,y=null,e.setRenderTarget(m),h=null,c=null,a=null,s=null,p=null,K.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){l=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(I){d=I},this.getBaseLayer=function(){return c!==null?c:h},this.getBinding=function(){return a},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",A),s.addEventListener("selectstart",A),s.addEventListener("selectend",A),s.addEventListener("squeeze",A),s.addEventListener("squeezestart",A),s.addEventListener("squeezeend",A),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await t.makeXRCompatible(),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const X={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:h}),p=new Ri(h.framebufferWidth,h.framebufferHeight,{format:ln,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let X=null,de=null,pe=null;_.depth&&(pe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=_.stencil?us:Ai,de=_.stencil?wi:Jn);const _e={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};a=new XRWebGLBinding(s,t),c=a.createProjectionLayer(_e),s.updateRenderState({layers:[c]}),p=new Ri(c.textureWidth,c.textureHeight,{format:ln,type:Un,depthTexture:new Ov(c.textureWidth,c.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});const Ae=e.properties.get(p);Ae.__ignoreDepthValues=c.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(u),d=null,o=await s.requestReferenceSpace(l),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function Q(I){for(let X=0;X<I.removed.length;X++){const de=I.removed[X],pe=v.indexOf(de);pe>=0&&(v[pe]=null,x[pe].disconnect(de))}for(let X=0;X<I.added.length;X++){const de=I.added[X];let pe=v.indexOf(de);if(pe===-1){for(let Ae=0;Ae<x.length;Ae++)if(Ae>=v.length){v.push(de),pe=Ae;break}else if(v[Ae]===null){v[Ae]=de,pe=Ae;break}if(pe===-1)break}const _e=x[pe];_e&&_e.connect(de)}}const ee=new P,D=new P;function H(I,X,de){ee.setFromMatrixPosition(X.matrixWorld),D.setFromMatrixPosition(de.matrixWorld);const pe=ee.distanceTo(D),_e=X.projectionMatrix.elements,Ae=de.projectionMatrix.elements,We=_e[14]/(_e[10]-1),Pe=_e[14]/(_e[10]+1),Fe=(_e[9]+1)/_e[5],ct=(_e[9]-1)/_e[5],ze=(_e[8]-1)/_e[0],N=(Ae[8]+1)/Ae[0],Kt=We*ze,ye=We*N,De=pe/(-ze+N),Re=De*-ze;X.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(Re),I.translateZ(De),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert();const ut=We+De,He=Pe+De,Ge=Kt-Re,it=ye+(pe-Re),wt=Fe*Pe/He*ut,Nt=ct*Pe/He*ut;I.projectionMatrix.makePerspective(Ge,it,wt,Nt,ut,He),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}function Z(I,X){X===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(X.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;L.near=w.near=M.near=I.near,L.far=w.far=M.far=I.far,($!==L.near||y!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),$=L.near,y=L.far);const X=I.parent,de=L.cameras;Z(L,X);for(let pe=0;pe<de.length;pe++)Z(de[pe],X);de.length===2?H(L,M,w):L.projectionMatrix.copy(M.projectionMatrix),q(I,L,X)};function q(I,X,de){de===null?I.matrix.copy(X.matrixWorld):(I.matrix.copy(de.matrixWorld),I.matrix.invert(),I.matrix.multiply(X.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(X.projectionMatrix),I.projectionMatrixInverse.copy(X.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Is*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(c===null&&h===null))return u},this.setFoveation=function(I){u=I,c!==null&&(c.fixedFoveation=I),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=I)};let se=null;function Y(I,X){if(f=X.getViewerPose(d||o),g=X,f!==null){const de=f.views;h!==null&&(e.setRenderTargetFramebuffer(p,h.framebuffer),e.setRenderTarget(p));let pe=!1;de.length!==L.cameras.length&&(L.cameras.length=0,pe=!0);for(let _e=0;_e<de.length;_e++){const Ae=de[_e];let We=null;if(h!==null)We=h.getViewport(Ae);else{const Fe=a.getViewSubImage(c,Ae);We=Fe.viewport,_e===0&&(e.setRenderTargetTextures(p,Fe.colorTexture,c.ignoreDepthValues?void 0:Fe.depthStencilTexture),e.setRenderTarget(p))}let Pe=C[_e];Pe===void 0&&(Pe=new sn,Pe.layers.enable(_e),Pe.viewport=new ot,C[_e]=Pe),Pe.matrix.fromArray(Ae.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Ae.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(We.x,We.y,We.width,We.height),_e===0&&(L.matrix.copy(Pe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),pe===!0&&L.cameras.push(Pe)}}for(let de=0;de<x.length;de++){const pe=v[de],_e=x[de];pe!==null&&_e!==void 0&&_e.update(pe,X,d||o)}se&&se(I,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}const K=new td;K.setAnimationLoop(Y),this.setAnimationLoop=function(I){se=I},this.dispose=function(){}}}function Bv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ju(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,v,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),a(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p)):p.isMeshStandardMaterial?(r(m,p),c(m,p),p.isMeshPhysicalMaterial&&h(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?u(m,p,x,v):p.isSpriteMaterial?d(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p).envMap;if(x&&(m.envMap.value=x,m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;const v=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*v,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function u(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function a(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function c(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zv(i,e,t,n){let s={},r={},o=[];const l=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function u(x,v){const M=v.program;n.uniformBlockBinding(x,M)}function d(x,v){let M=s[x.id];M===void 0&&(g(x),M=f(x),s[x.id]=M,x.addEventListener("dispose",m));const w=v.program;n.updateUBOMapping(x,w);const C=e.render.frame;r[x.id]!==C&&(c(x),r[x.id]=C)}function f(x){const v=a();x.__bindingPointIndex=v;const M=i.createBuffer(),w=x.__size,C=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,M),M}function a(){for(let x=0;x<l;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(x){const v=s[x.id],M=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let C=0,L=M.length;C<L;C++){const $=M[C];if(h($,C,w)===!0){const y=$.__offset,A=Array.isArray($.value)?$.value:[$.value];let W=0;for(let Q=0;Q<A.length;Q++){const ee=A[Q],D=_(ee);typeof ee=="number"?($.__data[0]=ee,i.bufferSubData(i.UNIFORM_BUFFER,y+W,$.__data)):ee.isMatrix3?($.__data[0]=ee.elements[0],$.__data[1]=ee.elements[1],$.__data[2]=ee.elements[2],$.__data[3]=ee.elements[0],$.__data[4]=ee.elements[3],$.__data[5]=ee.elements[4],$.__data[6]=ee.elements[5],$.__data[7]=ee.elements[0],$.__data[8]=ee.elements[6],$.__data[9]=ee.elements[7],$.__data[10]=ee.elements[8],$.__data[11]=ee.elements[0]):(ee.toArray($.__data,W),W+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,y,$.__data)}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,v,M){const w=x.value;if(M[v]===void 0){if(typeof w=="number")M[v]=w;else{const C=Array.isArray(w)?w:[w],L=[];for(let $=0;$<C.length;$++)L.push(C[$].clone());M[v]=L}return!0}else if(typeof w=="number"){if(M[v]!==w)return M[v]=w,!0}else{const C=Array.isArray(M[v])?M[v]:[M[v]],L=Array.isArray(w)?w:[w];for(let $=0;$<C.length;$++){const y=C[$];if(y.equals(L[$])===!1)return y.copy(L[$]),!0}}return!1}function g(x){const v=x.uniforms;let M=0;const w=16;let C=0;for(let L=0,$=v.length;L<$;L++){const y=v[L],A={boundary:0,storage:0},W=Array.isArray(y.value)?y.value:[y.value];for(let Q=0,ee=W.length;Q<ee;Q++){const D=W[Q],H=_(D);A.boundary+=H.boundary,A.storage+=H.storage}if(y.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=M,L>0){C=M%w;const Q=w-C;C!==0&&Q-A.boundary<0&&(M+=w-C,y.__offset=M)}M+=A.storage}return C=M%w,C>0&&(M+=w-C),x.__size=M,x.__cache={},this}function _(x){const v={boundary:0,storage:0};return typeof x=="number"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){const v=x.target;v.removeEventListener("dispose",m);const M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:u,update:d,dispose:p}}class ad{constructor(e={}){const{canvas:t=kf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:a=!1}=e;this.isWebGLRenderer=!0;let c;n!==null?c=n.getContextAttributes().alpha:c=o;const h=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const p=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yt,this._useLegacyLights=!1,this.toneMapping=ii,this.toneMappingExposure=1;const v=this;let M=!1,w=0,C=0,L=null,$=-1,y=null;const A=new ot,W=new ot;let Q=null;const ee=new be(0);let D=0,H=t.width,Z=t.height,q=1,se=null,Y=null;const K=new ot(0,0,H,Z),I=new ot(0,0,H,Z);let X=!1;const de=new ed;let pe=!1,_e=!1,Ae=null;const We=new gt,Pe=new Ye,Fe=new P,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ze(){return L===null?q:1}let N=n;function Kt(S,U){for(let O=0;O<S.length;O++){const B=S[O],z=t.getContext(B,U);if(z!==null)return z}return null}try{const S={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:a};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${No}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",R,!1),t.addEventListener("webglcontextcreationerror",ue,!1),N===null){const U=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&U.shift(),N=Kt(U,S),N===null)throw Kt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ye,De,Re,ut,He,Ge,it,wt,Nt,E,b,F,ne,J,ie,ve,ce,he,Te,Ze,te,et,Ie,Ce;function Me(){ye=new jg(N),De=new $g(N,ye,e),ye.init(De),et=new Uv(N,ye,De),Re=new Dv(N,ye,De),ut=new Qg(N),He=new vv,Ge=new Iv(N,ye,Re,He,De,et,ut),it=new Wg(v),wt=new Zg(v),Nt=new lp(N,De),Ie=new Hg(N,ye,Nt,De),E=new Kg(N,Nt,ut,Ie),b=new i_(N,E,Nt,ut),Te=new n_(N,De,Ge),ve=new Vg(He),F=new _v(v,it,wt,ye,De,Ie,ve),ne=new Bv(v,He),J=new bv,ie=new Av(ye,De),he=new zg(v,it,wt,Re,b,c,u),ce=new Pv(v,b,De),Ce=new zv(N,ut,De,Re),Ze=new Gg(N,ye,ut,De),te=new Jg(N,ye,ut,De),ut.programs=F.programs,v.capabilities=De,v.extensions=ye,v.properties=He,v.renderLists=J,v.shadowMap=ce,v.state=Re,v.info=ut}Me();const me=new kv(v,N);this.xr=me,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const S=ye.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ye.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(H,Z,!1))},this.getSize=function(S){return S.set(H,Z)},this.setSize=function(S,U,O=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,Z=U,t.width=Math.floor(S*q),t.height=Math.floor(U*q),O===!0&&(t.style.width=S+"px",t.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(H*q,Z*q).floor()},this.setDrawingBufferSize=function(S,U,O){H=S,Z=U,q=O,t.width=Math.floor(S*O),t.height=Math.floor(U*O),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(A)},this.getViewport=function(S){return S.copy(K)},this.setViewport=function(S,U,O,B){S.isVector4?K.set(S.x,S.y,S.z,S.w):K.set(S,U,O,B),Re.viewport(A.copy(K).multiplyScalar(q).floor())},this.getScissor=function(S){return S.copy(I)},this.setScissor=function(S,U,O,B){S.isVector4?I.set(S.x,S.y,S.z,S.w):I.set(S,U,O,B),Re.scissor(W.copy(I).multiplyScalar(q).floor())},this.getScissorTest=function(){return X},this.setScissorTest=function(S){Re.setScissorTest(X=S)},this.setOpaqueSort=function(S){se=S},this.setTransparentSort=function(S){Y=S},this.getClearColor=function(S){return S.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor.apply(he,arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha.apply(he,arguments)},this.clear=function(S=!0,U=!0,O=!0){let B=0;if(S){let z=!1;if(L!==null){const fe=L.texture.format;z=fe===Gu||fe===Hu||fe===zu}if(z){const fe=L.texture.type,xe=fe===Un||fe===Jn||fe===Fo||fe===wi||fe===ku||fe===Bu,we=he.getClearColor(),Le=he.getClearAlpha(),Be=we.r,Ue=we.g,Ne=we.b;xe?(h[0]=Be,h[1]=Ue,h[2]=Ne,h[3]=Le,N.clearBufferuiv(N.COLOR,0,h)):(g[0]=Be,g[1]=Ue,g[2]=Ne,g[3]=Le,N.clearBufferiv(N.COLOR,0,g))}else B|=N.COLOR_BUFFER_BIT}U&&(B|=N.DEPTH_BUFFER_BIT),O&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",R,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),J.dispose(),ie.dispose(),He.dispose(),it.dispose(),wt.dispose(),b.dispose(),Ie.dispose(),Ce.dispose(),F.dispose(),me.dispose(),me.removeEventListener("sessionstart",rn),me.removeEventListener("sessionend",st),Ae&&(Ae.dispose(),Ae=null),zt.stop()};function qe(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function R(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const S=ut.autoReset,U=ce.enabled,O=ce.autoUpdate,B=ce.needsUpdate,z=ce.type;Me(),ut.autoReset=S,ce.enabled=U,ce.autoUpdate=O,ce.needsUpdate=B,ce.type=z}function ue(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function re(S){const U=S.target;U.removeEventListener("dispose",re),V(U)}function V(S){oe(S),He.remove(S)}function oe(S){const U=He.get(S).programs;U!==void 0&&(U.forEach(function(O){F.releaseProgram(O)}),S.isShaderMaterial&&F.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,O,B,z,fe){U===null&&(U=ct);const xe=z.isMesh&&z.matrixWorld.determinant()<0,we=Td(S,U,O,B,z);Re.setMaterial(B,xe);let Le=O.index,Be=1;if(B.wireframe===!0){if(Le=E.getWireframeAttribute(O),Le===void 0)return;Be=2}const Ue=O.drawRange,Ne=O.attributes.position;let ft=Ue.start*Be,Jt=(Ue.start+Ue.count)*Be;fe!==null&&(ft=Math.max(ft,fe.start*Be),Jt=Math.min(Jt,(fe.start+fe.count)*Be)),Le!==null?(ft=Math.max(ft,0),Jt=Math.min(Jt,Le.count)):Ne!=null&&(ft=Math.max(ft,0),Jt=Math.min(Jt,Ne.count));const At=Jt-ft;if(At<0||At===1/0)return;Ie.setup(z,B,we,O,Le);let En,dt=Ze;if(Le!==null&&(En=Nt.get(Le),dt=te,dt.setIndex(En)),z.isMesh)B.wireframe===!0?(Re.setLineWidth(B.wireframeLinewidth*ze()),dt.setMode(N.LINES)):dt.setMode(N.TRIANGLES);else if(z.isLine){let Ve=B.linewidth;Ve===void 0&&(Ve=1),Re.setLineWidth(Ve*ze()),z.isLineSegments?dt.setMode(N.LINES):z.isLineLoop?dt.setMode(N.LINE_LOOP):dt.setMode(N.LINE_STRIP)}else z.isPoints?dt.setMode(N.POINTS):z.isSprite&&dt.setMode(N.TRIANGLES);if(z.isInstancedMesh)dt.renderInstances(ft,At,z.count);else if(O.isInstancedBufferGeometry){const Ve=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,oa=Math.min(O.instanceCount,Ve);dt.renderInstances(ft,At,oa)}else dt.render(ft,At)};function Ee(S,U,O){S.transparent===!0&&S.side===qt&&S.forceSinglePass===!1?(S.side=Wt,S.needsUpdate=!0,Xs(S,U,O),S.side=On,S.needsUpdate=!0,Xs(S,U,O),S.side=qt):Xs(S,U,O)}this.compile=function(S,U,O=null){O===null&&(O=S),m=ie.get(O),m.init(),x.push(m),O.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),S!==O&&S.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights(v._useLegacyLights);const B=new Set;return S.traverse(function(z){const fe=z.material;if(fe)if(Array.isArray(fe))for(let xe=0;xe<fe.length;xe++){const we=fe[xe];Ee(we,O,z),B.add(we)}else Ee(fe,O,z),B.add(fe)}),x.pop(),m=null,B},this.compileAsync=function(S,U,O=null){const B=this.compile(S,U,O);return new Promise(z=>{function fe(){if(B.forEach(function(xe){He.get(xe).currentProgram.isReady()&&B.delete(xe)}),B.size===0){z(S);return}setTimeout(fe,10)}ye.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let je=null;function _t(S){je&&je(S)}function rn(){zt.stop()}function st(){zt.start()}const zt=new td;zt.setAnimationLoop(_t),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(S){je=S,me.setAnimationLoop(S),S===null?zt.stop():zt.start()},me.addEventListener("sessionstart",rn),me.addEventListener("sessionend",st),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(U),U=me.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,U,L),m=ie.get(S,x.length),m.init(),x.push(m),We.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),de.setFromProjectionMatrix(We),_e=this.localClippingEnabled,pe=ve.init(this.clippingPlanes,_e),_=J.get(S,p.length),_.init(),p.push(_),gn(S,U,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(se,Y),this.info.render.frame++,pe===!0&&ve.beginShadows();const O=m.state.shadowsArray;if(ce.render(O,S,U),pe===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset(),he.render(_,S),m.setupLights(v._useLegacyLights),U.isArrayCamera){const B=U.cameras;for(let z=0,fe=B.length;z<fe;z++){const xe=B[z];Yo(_,S,xe,xe.viewport)}}else Yo(_,S,U);L!==null&&(Ge.updateMultisampleRenderTarget(L),Ge.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(v,S,U),Ie.resetDefaultState(),$=-1,y=null,x.pop(),x.length>0?m=x[x.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function gn(S,U,O,B){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)O=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||de.intersectsSprite(S)){B&&Fe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(We);const xe=b.update(S),we=S.material;we.visible&&_.push(S,xe,we,O,Fe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||de.intersectsObject(S))){const xe=b.update(S),we=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Fe.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Fe.copy(xe.boundingSphere.center)),Fe.applyMatrix4(S.matrixWorld).applyMatrix4(We)),Array.isArray(we)){const Le=xe.groups;for(let Be=0,Ue=Le.length;Be<Ue;Be++){const Ne=Le[Be],ft=we[Ne.materialIndex];ft&&ft.visible&&_.push(S,xe,ft,O,Fe.z,Ne)}}else we.visible&&_.push(S,xe,we,O,Fe.z,null)}}const fe=S.children;for(let xe=0,we=fe.length;xe<we;xe++)gn(fe[xe],U,O,B)}function Yo(S,U,O,B){const z=S.opaque,fe=S.transmissive,xe=S.transparent;m.setupLightsView(O),pe===!0&&ve.setGlobalState(v.clippingPlanes,O),fe.length>0&&Ad(z,fe,U,O),B&&Re.viewport(A.copy(B)),z.length>0&&Ws(z,U,O),fe.length>0&&Ws(fe,U,O),xe.length>0&&Ws(xe,U,O),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Ad(S,U,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;const fe=De.isWebGL2;Ae===null&&(Ae=new Ri(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")?Ps:Un,minFilter:Rs,samples:fe?4:0})),v.getDrawingBufferSize(Pe),fe?Ae.setSize(Pe.x,Pe.y):Ae.setSize(Xr(Pe.x),Xr(Pe.y));const xe=v.getRenderTarget();v.setRenderTarget(Ae),v.getClearColor(ee),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear();const we=v.toneMapping;v.toneMapping=ii,Ws(S,O,B),Ge.updateMultisampleRenderTarget(Ae),Ge.updateRenderTargetMipmap(Ae);let Le=!1;for(let Be=0,Ue=U.length;Be<Ue;Be++){const Ne=U[Be],ft=Ne.object,Jt=Ne.geometry,At=Ne.material,En=Ne.group;if(At.side===qt&&ft.layers.test(B.layers)){const dt=At.side;At.side=Wt,At.needsUpdate=!0,Zo(ft,O,B,Jt,At,En),At.side=dt,At.needsUpdate=!0,Le=!0}}Le===!0&&(Ge.updateMultisampleRenderTarget(Ae),Ge.updateRenderTargetMipmap(Ae)),v.setRenderTarget(xe),v.setClearColor(ee,D),v.toneMapping=we}function Ws(S,U,O){const B=U.isScene===!0?U.overrideMaterial:null;for(let z=0,fe=S.length;z<fe;z++){const xe=S[z],we=xe.object,Le=xe.geometry,Be=B===null?xe.material:B,Ue=xe.group;we.layers.test(O.layers)&&Zo(we,U,O,Le,Be,Ue)}}function Zo(S,U,O,B,z,fe){S.onBeforeRender(v,U,O,B,z,fe),S.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(v,U,O,B,S,fe),z.transparent===!0&&z.side===qt&&z.forceSinglePass===!1?(z.side=Wt,z.needsUpdate=!0,v.renderBufferDirect(O,U,B,z,S,fe),z.side=On,z.needsUpdate=!0,v.renderBufferDirect(O,U,B,z,S,fe),z.side=qt):v.renderBufferDirect(O,U,B,z,S,fe),S.onAfterRender(v,U,O,B,z,fe)}function Xs(S,U,O){U.isScene!==!0&&(U=ct);const B=He.get(S),z=m.state.lights,fe=m.state.shadowsArray,xe=z.state.version,we=F.getParameters(S,z.state,fe,U,O),Le=F.getProgramCacheKey(we);let Be=B.programs;B.environment=S.isMeshStandardMaterial?U.environment:null,B.fog=U.fog,B.envMap=(S.isMeshStandardMaterial?wt:it).get(S.envMap||B.environment),Be===void 0&&(S.addEventListener("dispose",re),Be=new Map,B.programs=Be);let Ue=Be.get(Le);if(Ue!==void 0){if(B.currentProgram===Ue&&B.lightsStateVersion===xe)return Ko(S,we),Ue}else we.uniforms=F.getUniforms(S),S.onBuild(O,we,v),S.onBeforeCompile(we,v),Ue=F.acquireProgram(we,Le),Be.set(Le,Ue),B.uniforms=we.uniforms;const Ne=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ne.clippingPlanes=ve.uniform),Ko(S,we),B.needsLights=Ld(S),B.lightsStateVersion=xe,B.needsLights&&(Ne.ambientLightColor.value=z.state.ambient,Ne.lightProbe.value=z.state.probe,Ne.directionalLights.value=z.state.directional,Ne.directionalLightShadows.value=z.state.directionalShadow,Ne.spotLights.value=z.state.spot,Ne.spotLightShadows.value=z.state.spotShadow,Ne.rectAreaLights.value=z.state.rectArea,Ne.ltc_1.value=z.state.rectAreaLTC1,Ne.ltc_2.value=z.state.rectAreaLTC2,Ne.pointLights.value=z.state.point,Ne.pointLightShadows.value=z.state.pointShadow,Ne.hemisphereLights.value=z.state.hemi,Ne.directionalShadowMap.value=z.state.directionalShadowMap,Ne.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ne.spotShadowMap.value=z.state.spotShadowMap,Ne.spotLightMatrix.value=z.state.spotLightMatrix,Ne.spotLightMap.value=z.state.spotLightMap,Ne.pointShadowMap.value=z.state.pointShadowMap,Ne.pointShadowMatrix.value=z.state.pointShadowMatrix),B.currentProgram=Ue,B.uniformsList=null,Ue}function jo(S){if(S.uniformsList===null){const U=S.currentProgram.getUniforms();S.uniformsList=Fr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Ko(S,U){const O=He.get(S);O.outputColorSpace=U.outputColorSpace,O.instancing=U.instancing,O.instancingColor=U.instancingColor,O.skinning=U.skinning,O.morphTargets=U.morphTargets,O.morphNormals=U.morphNormals,O.morphColors=U.morphColors,O.morphTargetsCount=U.morphTargetsCount,O.numClippingPlanes=U.numClippingPlanes,O.numIntersection=U.numClipIntersection,O.vertexAlphas=U.vertexAlphas,O.vertexTangents=U.vertexTangents,O.toneMapping=U.toneMapping}function Td(S,U,O,B,z){U.isScene!==!0&&(U=ct),Ge.resetTextureUnits();const fe=U.fog,xe=B.isMeshStandardMaterial?U.environment:null,we=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:kn,Le=(B.isMeshStandardMaterial?wt:it).get(B.envMap||xe),Be=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ue=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ne=!!O.morphAttributes.position,ft=!!O.morphAttributes.normal,Jt=!!O.morphAttributes.color;let At=ii;B.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(At=v.toneMapping);const En=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,dt=En!==void 0?En.length:0,Ve=He.get(B),oa=m.state.lights;if(pe===!0&&(_e===!0||S!==y)){const Qt=S===y&&B.id===$;ve.setState(B,S,Qt)}let vt=!1;B.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==oa.state.version||Ve.outputColorSpace!==we||z.isInstancedMesh&&Ve.instancing===!1||!z.isInstancedMesh&&Ve.instancing===!0||z.isSkinnedMesh&&Ve.skinning===!1||!z.isSkinnedMesh&&Ve.skinning===!0||z.isInstancedMesh&&Ve.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ve.instancingColor===!1&&z.instanceColor!==null||Ve.envMap!==Le||B.fog===!0&&Ve.fog!==fe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ve.numPlanes||Ve.numIntersection!==ve.numIntersection)||Ve.vertexAlphas!==Be||Ve.vertexTangents!==Ue||Ve.morphTargets!==Ne||Ve.morphNormals!==ft||Ve.morphColors!==Jt||Ve.toneMapping!==At||De.isWebGL2===!0&&Ve.morphTargetsCount!==dt)&&(vt=!0):(vt=!0,Ve.__version=B.version);let li=Ve.currentProgram;vt===!0&&(li=Xs(B,U,z));let Jo=!1,ps=!1,la=!1;const Ht=li.getUniforms(),ci=Ve.uniforms;if(Re.useProgram(li.program)&&(Jo=!0,ps=!0,la=!0),B.id!==$&&($=B.id,ps=!0),Jo||y!==S){Ht.setValue(N,"projectionMatrix",S.projectionMatrix),Ht.setValue(N,"viewMatrix",S.matrixWorldInverse);const Qt=Ht.map.cameraPosition;Qt!==void 0&&Qt.setValue(N,Fe.setFromMatrixPosition(S.matrixWorld)),De.logarithmicDepthBuffer&&Ht.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Ht.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,ps=!0,la=!0)}if(z.isSkinnedMesh){Ht.setOptional(N,z,"bindMatrix"),Ht.setOptional(N,z,"bindMatrixInverse");const Qt=z.skeleton;Qt&&(De.floatVertexTextures?(Qt.boneTexture===null&&Qt.computeBoneTexture(),Ht.setValue(N,"boneTexture",Qt.boneTexture,Ge),Ht.setValue(N,"boneTextureSize",Qt.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const ca=O.morphAttributes;if((ca.position!==void 0||ca.normal!==void 0||ca.color!==void 0&&De.isWebGL2===!0)&&Te.update(z,O,li),(ps||Ve.receiveShadow!==z.receiveShadow)&&(Ve.receiveShadow=z.receiveShadow,Ht.setValue(N,"receiveShadow",z.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(ci.envMap.value=Le,ci.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),ps&&(Ht.setValue(N,"toneMappingExposure",v.toneMappingExposure),Ve.needsLights&&Cd(ci,la),fe&&B.fog===!0&&ne.refreshFogUniforms(ci,fe),ne.refreshMaterialUniforms(ci,B,q,Z,Ae),Fr.upload(N,jo(Ve),ci,Ge)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Fr.upload(N,jo(Ve),ci,Ge),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Ht.setValue(N,"center",z.center),Ht.setValue(N,"modelViewMatrix",z.modelViewMatrix),Ht.setValue(N,"normalMatrix",z.normalMatrix),Ht.setValue(N,"modelMatrix",z.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const Qt=B.uniformsGroups;for(let ua=0,Rd=Qt.length;ua<Rd;ua++)if(De.isWebGL2){const Qo=Qt[ua];Ce.update(Qo,li),Ce.bind(Qo,li)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return li}function Cd(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Ld(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,U,O){He.get(S.texture).__webglTexture=U,He.get(S.depthTexture).__webglTexture=O;const B=He.get(S);B.__hasExternalTextures=!0,B.__hasExternalTextures&&(B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,U){const O=He.get(S);O.__webglFramebuffer=U,O.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,O=0){L=S,w=U,C=O;let B=!0,z=null,fe=!1,xe=!1;if(S){const Le=He.get(S);Le.__useDefaultFramebuffer!==void 0?(Re.bindFramebuffer(N.FRAMEBUFFER,null),B=!1):Le.__webglFramebuffer===void 0?Ge.setupRenderTarget(S):Le.__hasExternalTextures&&Ge.rebindTextures(S,He.get(S.texture).__webglTexture,He.get(S.depthTexture).__webglTexture);const Be=S.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(xe=!0);const Ue=He.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ue[U])?z=Ue[U][O]:z=Ue[U],fe=!0):De.isWebGL2&&S.samples>0&&Ge.useMultisampledRTT(S)===!1?z=He.get(S).__webglMultisampledFramebuffer:Array.isArray(Ue)?z=Ue[O]:z=Ue,A.copy(S.viewport),W.copy(S.scissor),Q=S.scissorTest}else A.copy(K).multiplyScalar(q).floor(),W.copy(I).multiplyScalar(q).floor(),Q=X;if(Re.bindFramebuffer(N.FRAMEBUFFER,z)&&De.drawBuffers&&B&&Re.drawBuffers(S,z),Re.viewport(A),Re.scissor(W),Re.setScissorTest(Q),fe){const Le=He.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,Le.__webglTexture,O)}else if(xe){const Le=He.get(S.texture),Be=U||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Le.__webglTexture,O||0,Be)}$=-1},this.readRenderTargetPixels=function(S,U,O,B,z,fe,xe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=He.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){Re.bindFramebuffer(N.FRAMEBUFFER,we);try{const Le=S.texture,Be=Le.format,Ue=Le.type;if(Be!==ln&&et.convert(Be)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ne=Ue===Ps&&(ye.has("EXT_color_buffer_half_float")||De.isWebGL2&&ye.has("EXT_color_buffer_float"));if(Ue!==Un&&et.convert(Ue)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ue===Qn&&(De.isWebGL2||ye.has("OES_texture_float")||ye.has("WEBGL_color_buffer_float")))&&!Ne){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-B&&O>=0&&O<=S.height-z&&N.readPixels(U,O,B,z,et.convert(Be),et.convert(Ue),fe)}finally{const Le=L!==null?He.get(L).__webglFramebuffer:null;Re.bindFramebuffer(N.FRAMEBUFFER,Le)}}},this.copyFramebufferToTexture=function(S,U,O=0){const B=Math.pow(2,-O),z=Math.floor(U.image.width*B),fe=Math.floor(U.image.height*B);Ge.setTexture2D(U,0),N.copyTexSubImage2D(N.TEXTURE_2D,O,0,0,S.x,S.y,z,fe),Re.unbindTexture()},this.copyTextureToTexture=function(S,U,O,B=0){const z=U.image.width,fe=U.image.height,xe=et.convert(O.format),we=et.convert(O.type);Ge.setTexture2D(O,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,O.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,O.unpackAlignment),U.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,B,S.x,S.y,z,fe,xe,we,U.image.data):U.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,B,S.x,S.y,U.mipmaps[0].width,U.mipmaps[0].height,xe,U.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,B,S.x,S.y,xe,we,U.image),B===0&&O.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),Re.unbindTexture()},this.copyTextureToTexture3D=function(S,U,O,B,z=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const fe=S.max.x-S.min.x+1,xe=S.max.y-S.min.y+1,we=S.max.z-S.min.z+1,Le=et.convert(B.format),Be=et.convert(B.type);let Ue;if(B.isData3DTexture)Ge.setTexture3D(B,0),Ue=N.TEXTURE_3D;else if(B.isDataArrayTexture)Ge.setTexture2DArray(B,0),Ue=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);const Ne=N.getParameter(N.UNPACK_ROW_LENGTH),ft=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Jt=N.getParameter(N.UNPACK_SKIP_PIXELS),At=N.getParameter(N.UNPACK_SKIP_ROWS),En=N.getParameter(N.UNPACK_SKIP_IMAGES),dt=O.isCompressedTexture?O.mipmaps[0]:O.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,dt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,dt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,S.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,S.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,S.min.z),O.isDataTexture||O.isData3DTexture?N.texSubImage3D(Ue,z,U.x,U.y,U.z,fe,xe,we,Le,Be,dt.data):O.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(Ue,z,U.x,U.y,U.z,fe,xe,we,Le,dt.data)):N.texSubImage3D(Ue,z,U.x,U.y,U.z,fe,xe,we,Le,Be,dt),N.pixelStorei(N.UNPACK_ROW_LENGTH,Ne),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Jt),N.pixelStorei(N.UNPACK_SKIP_ROWS,At),N.pixelStorei(N.UNPACK_SKIP_IMAGES,En),z===0&&B.generateMipmaps&&N.generateMipmap(Ue),Re.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?Ge.setTextureCube(S,0):S.isData3DTexture?Ge.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ge.setTexture2DArray(S,0):Ge.setTexture2D(S,0),Re.unbindTexture()},this.resetState=function(){w=0,C=0,L=null,Re.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Oo?"display-p3":"srgb",t.unpackColorSpace=nt.workingColorSpace===na?"display-p3":"srgb"}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(e){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!e}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===yt?Ti:$u}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ti?yt:kn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class Hv extends ad{}Hv.prototype.isWebGL1Renderer=!0;class od extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class Gv{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bo,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $t=new P;class ti{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),s=tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),s=tt(s,this.array),r=tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ti(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $v extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}class ld extends $s{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Cc=new P,Lc=new P,Rc=new gt,Va=new qu,gr=new Di;class Vv extends Zt{constructor(e=new Bt,t=new ld){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Cc.fromBufferAttribute(t,s-1),Lc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Cc.distanceTo(Lc);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(s),gr.radius+=r,e.ray.intersectsSphere(gr)===!1)return;Rc.copy(s).invert(),Va.copy(e.ray).applyMatrix4(Rc);const l=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=l*l,d=new P,f=new P,a=new P,c=new P,h=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){const p=Math.max(0,o.start),x=Math.min(g.count,o.start+o.count);for(let v=p,M=x-1;v<M;v+=h){const w=g.getX(v),C=g.getX(v+1);if(d.fromBufferAttribute(m,w),f.fromBufferAttribute(m,C),Va.distanceSqToSegment(d,f,c,a)>u)continue;c.applyMatrix4(this.matrixWorld);const $=e.ray.origin.distanceTo(c);$<e.near||$>e.far||t.push({distance:$,point:a.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{const p=Math.max(0,o.start),x=Math.min(m.count,o.start+o.count);for(let v=p,M=x-1;v<M;v+=h){if(d.fromBufferAttribute(m,v),f.fromBufferAttribute(m,v+1),Va.distanceSqToSegment(d,f,c,a)>u)continue;c.applyMatrix4(this.matrixWorld);const C=e.ray.origin.distanceTo(c);C<e.near||C>e.far||t.push({distance:C,point:a.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}const Pc=new P,Dc=new P;class Wv extends Vv{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Pc.fromBufferAttribute(t,s),Dc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pc.distanceTo(Dc);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $o extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const u=Math.min(o+l,Math.PI);let d=0;const f=[],a=new P,c=new P,h=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],v=p/n;let M=0;p===0&&o===0?M=.5/t:p===n&&u===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){const C=w/t;a.x=-e*Math.cos(s+C*r)*Math.sin(o+v*l),a.y=e*Math.cos(o+v*l),a.z=e*Math.sin(s+C*r)*Math.sin(o+v*l),g.push(a.x,a.y,a.z),c.copy(a).normalize(),_.push(c.x,c.y,c.z),m.push(C+M,1-v),x.push(d++)}f.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const v=f[p][x+1],M=f[p][x],w=f[p+1][x],C=f[p+1][x+1];(p!==0||o>0)&&h.push(v,M,C),(p!==n-1||u<Math.PI)&&h.push(M,w,C)}this.setIndex(h),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $o(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Xv extends Bt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,s=new P,r=new P;if(e.index!==null){const o=e.attributes.position,l=e.index;let u=e.groups;u.length===0&&(u=[{start:0,count:l.count,materialIndex:0}]);for(let d=0,f=u.length;d<f;++d){const a=u[d],c=a.start,h=a.count;for(let g=c,_=c+h;g<_;g+=3)for(let m=0;m<3;m++){const p=l.getX(g+m),x=l.getX(g+(m+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,x),Ic(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let l=0,u=o.count/3;l<u;l++)for(let d=0;d<3;d++){const f=3*l+d,a=3*l+(d+1)%3;s.fromBufferAttribute(o,f),r.fromBufferAttribute(o,a),Ic(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new lt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Ic(i,e,t){const n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}const Uc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class qv{constructor(e,t,n){const s=this;let r=!1,o=0,l=0,u;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,l),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return u?u(f):f},this.setURLModifier=function(f){return u=f,this},this.addHandler=function(f,a){return d.push(f,a),this},this.removeHandler=function(f){const a=d.indexOf(f);return a!==-1&&d.splice(a,2),this},this.getHandler=function(f){for(let a=0,c=d.length;a<c;a+=2){const h=d[a],g=d[a+1];if(h.global&&(h.lastIndex=0),h.test(f))return g}return null}}}const Yv=new qv;class Vo{constructor(e){this.manager=e!==void 0?e:Yv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Vo.DEFAULT_MATERIAL_NAME="__DEFAULT";class cd extends Vo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Uc.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const l=Us("img");function u(){f(),Uc.add(e,this),t&&t(this),r.manager.itemEnd(e)}function d(a){f(),s&&s(a),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){l.removeEventListener("load",u,!1),l.removeEventListener("error",d,!1)}return l.addEventListener("load",u,!1),l.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),r.manager.itemStart(e),l.src=e,l}}class ud extends Vo{constructor(e){super(e)}load(e,t,n,s){const r=new Yt,o=new cd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class dd extends Bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Zv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Nc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Nc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Nc(){return(typeof performance>"u"?Date:performance).now()}class Eo extends Gv{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Fc=new P,_r=new P;class jv{constructor(e=new P,t=new P){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Fc.subVectors(e,this.start),_r.subVectors(this.end,this.start);const n=_r.dot(_r);let r=_r.dot(Fc)/n;return t&&(r=kt(r,0,1)),r}closestPointToPoint(e,t,n){const s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const vr=new P,ht=new Ho;class Kv extends Wv{constructor(e){const t=new Bt,n=new ld({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],o={};l("n1","n2"),l("n2","n4"),l("n4","n3"),l("n3","n1"),l("f1","f2"),l("f2","f4"),l("f4","f3"),l("f3","f1"),l("n1","f1"),l("n2","f2"),l("n3","f3"),l("n4","f4"),l("p","n1"),l("p","n2"),l("p","n3"),l("p","n4"),l("u1","u2"),l("u2","u3"),l("u3","u1"),l("c","t"),l("p","c"),l("cn1","cn2"),l("cn3","cn4"),l("cf1","cf2"),l("cf3","cf4");function l(g,_){u(g),u(_)}function u(g){s.push(0,0,0),r.push(0,0,0),o[g]===void 0&&(o[g]=[]),o[g].push(s.length/3-1)}t.setAttribute("position",new lt(s,3)),t.setAttribute("color",new lt(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();const d=new be(16755200),f=new be(16711680),a=new be(43775),c=new be(16777215),h=new be(3355443);this.setColors(d,f,a,c,h)}setColors(e,t,n,s,r){const l=this.geometry.getAttribute("color");l.setXYZ(0,e.r,e.g,e.b),l.setXYZ(1,e.r,e.g,e.b),l.setXYZ(2,e.r,e.g,e.b),l.setXYZ(3,e.r,e.g,e.b),l.setXYZ(4,e.r,e.g,e.b),l.setXYZ(5,e.r,e.g,e.b),l.setXYZ(6,e.r,e.g,e.b),l.setXYZ(7,e.r,e.g,e.b),l.setXYZ(8,e.r,e.g,e.b),l.setXYZ(9,e.r,e.g,e.b),l.setXYZ(10,e.r,e.g,e.b),l.setXYZ(11,e.r,e.g,e.b),l.setXYZ(12,e.r,e.g,e.b),l.setXYZ(13,e.r,e.g,e.b),l.setXYZ(14,e.r,e.g,e.b),l.setXYZ(15,e.r,e.g,e.b),l.setXYZ(16,e.r,e.g,e.b),l.setXYZ(17,e.r,e.g,e.b),l.setXYZ(18,e.r,e.g,e.b),l.setXYZ(19,e.r,e.g,e.b),l.setXYZ(20,e.r,e.g,e.b),l.setXYZ(21,e.r,e.g,e.b),l.setXYZ(22,e.r,e.g,e.b),l.setXYZ(23,e.r,e.g,e.b),l.setXYZ(24,t.r,t.g,t.b),l.setXYZ(25,t.r,t.g,t.b),l.setXYZ(26,t.r,t.g,t.b),l.setXYZ(27,t.r,t.g,t.b),l.setXYZ(28,t.r,t.g,t.b),l.setXYZ(29,t.r,t.g,t.b),l.setXYZ(30,t.r,t.g,t.b),l.setXYZ(31,t.r,t.g,t.b),l.setXYZ(32,n.r,n.g,n.b),l.setXYZ(33,n.r,n.g,n.b),l.setXYZ(34,n.r,n.g,n.b),l.setXYZ(35,n.r,n.g,n.b),l.setXYZ(36,n.r,n.g,n.b),l.setXYZ(37,n.r,n.g,n.b),l.setXYZ(38,s.r,s.g,s.b),l.setXYZ(39,s.r,s.g,s.b),l.setXYZ(40,r.r,r.g,r.b),l.setXYZ(41,r.r,r.g,r.b),l.setXYZ(42,r.r,r.g,r.b),l.setXYZ(43,r.r,r.g,r.b),l.setXYZ(44,r.r,r.g,r.b),l.setXYZ(45,r.r,r.g,r.b),l.setXYZ(46,r.r,r.g,r.b),l.setXYZ(47,r.r,r.g,r.b),l.setXYZ(48,r.r,r.g,r.b),l.setXYZ(49,r.r,r.g,r.b),l.needsUpdate=!0}update(){const e=this.geometry,t=this.pointMap,n=1,s=1;ht.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),pt("c",t,e,ht,0,0,-1),pt("t",t,e,ht,0,0,1),pt("n1",t,e,ht,-n,-s,-1),pt("n2",t,e,ht,n,-s,-1),pt("n3",t,e,ht,-n,s,-1),pt("n4",t,e,ht,n,s,-1),pt("f1",t,e,ht,-n,-s,1),pt("f2",t,e,ht,n,-s,1),pt("f3",t,e,ht,-n,s,1),pt("f4",t,e,ht,n,s,1),pt("u1",t,e,ht,n*.7,s*1.1,-1),pt("u2",t,e,ht,-n*.7,s*1.1,-1),pt("u3",t,e,ht,0,s*2,-1),pt("cf1",t,e,ht,-n,0,1),pt("cf2",t,e,ht,n,0,1),pt("cf3",t,e,ht,0,-s,1),pt("cf4",t,e,ht,0,s,1),pt("cn1",t,e,ht,-n,0,-1),pt("cn2",t,e,ht,n,0,-1),pt("cn3",t,e,ht,0,-s,-1),pt("cn4",t,e,ht,0,s,-1),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}function pt(i,e,t,n,s,r,o){vr.set(s,r,o).unproject(n);const l=e[i];if(l!==void 0){const u=t.getAttribute("position");for(let d=0,f=l.length;d<f;d++)u.setXYZ(l[d],vr.x,vr.y,vr.z)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:No}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=No);var As=function(){var i=0,e=document.createElement("div");e.style.cssText="position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000",e.addEventListener("click",function(f){f.preventDefault(),n(++i%e.children.length)},!1);function t(f){return e.appendChild(f.dom),f}function n(f){for(var a=0;a<e.children.length;a++)e.children[a].style.display=a===f?"block":"none";i=f}var s=(performance||Date).now(),r=s,o=0,l=t(new As.Panel("FPS","#0ff","#002")),u=t(new As.Panel("MS","#0f0","#020"));if(self.performance&&self.performance.memory)var d=t(new As.Panel("MB","#f08","#201"));return n(0),{REVISION:16,dom:e,addPanel:t,showPanel:n,begin:function(){s=(performance||Date).now()},end:function(){o++;var f=(performance||Date).now();if(u.update(f-s,200),f>=r+1e3&&(l.update(o*1e3/(f-r),100),r=f,o=0,d)){var a=performance.memory;d.update(a.usedJSHeapSize/1048576,a.jsHeapSizeLimit/1048576)}return f},update:function(){s=this.end()},domElement:e,setMode:n}};As.Panel=function(i,e,t){var n=1/0,s=0,r=Math.round,o=r(window.devicePixelRatio||1),l=80*o,u=48*o,d=3*o,f=2*o,a=3*o,c=15*o,h=74*o,g=30*o,_=document.createElement("canvas");_.width=l,_.height=u,_.style.cssText="width:80px;height:48px";var m=_.getContext("2d");return m.font="bold "+9*o+"px Helvetica,Arial,sans-serif",m.textBaseline="top",m.fillStyle=t,m.fillRect(0,0,l,u),m.fillStyle=e,m.fillText(i,d,f),m.fillRect(a,c,h,g),m.fillStyle=t,m.globalAlpha=.9,m.fillRect(a,c,h,g),{dom:_,update:function(p,x){n=Math.min(n,p),s=Math.max(s,p),m.fillStyle=t,m.globalAlpha=1,m.fillRect(0,0,l,c),m.fillStyle=e,m.fillText(r(p)+" "+i+" ("+r(n)+"-"+r(s)+")",d,f),m.drawImage(_,a+o,c,h-o,g,a,c,h-o,g),m.fillRect(a+h-o,c,o,g),m.fillStyle=t,m.globalAlpha=.9,m.fillRect(a+h-o,c,o,r((1-p/x)*g))}}};const Jv=As,Qv=20,e0=12.5,t0=3,Oc=5,n0=250,i0=6;class s0{constructor(e,t){T(this,"current");T(this,"sum",0);T(this,"count",0);T(this,"elapsed",0);T(this,"settle",Oc);this.max=e,this.onChange=t,this.current=e}setMax(e){this.max=e,this.reset(),this.current>e?this.apply(e):this.current<e&&(this.settle=0)}update(e,t){const n=e*1e3;if(!t||n>n0){this.reset();return}if(this.settle>0){this.settle-=e;return}if(this.sum+=n,this.count++,this.elapsed+=e,this.elapsed<t0)return;const s=this.sum/this.count;this.reset(),s>Qv&&this.current>i0?this.apply(this.current-1):s<e0&&this.current<this.max&&this.apply(this.current+1)}apply(e){this.current=e,this.settle=Oc,this.onChange(e)}reset(){this.sum=0,this.count=0,this.elapsed=0}}var xs=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},ra={};/*!
 *  howler.js v2.2.4
 *  howlerjs.com
 *
 *  (c) 2013-2020, James Simpson of GoldFire Studios
 *  goldfirestudios.com
 *
 *  MIT License
 */(function(i){(function(){var e=function(){this.init()};e.prototype={init:function(){var a=this||t;return a._counter=1e3,a._html5AudioPool=[],a.html5PoolSize=10,a._codecs={},a._howls=[],a._muted=!1,a._volume=1,a._canPlayEvent="canplaythrough",a._navigator=typeof window<"u"&&window.navigator?window.navigator:null,a.masterGain=null,a.noAudio=!1,a.usingWebAudio=!0,a.autoSuspend=!0,a.ctx=null,a.autoUnlock=!0,a._setup(),a},volume:function(a){var c=this||t;if(a=parseFloat(a),c.ctx||f(),typeof a<"u"&&a>=0&&a<=1){if(c._volume=a,c._muted)return c;c.usingWebAudio&&c.masterGain.gain.setValueAtTime(a,t.ctx.currentTime);for(var h=0;h<c._howls.length;h++)if(!c._howls[h]._webAudio)for(var g=c._howls[h]._getSoundIds(),_=0;_<g.length;_++){var m=c._howls[h]._soundById(g[_]);m&&m._node&&(m._node.volume=m._volume*a)}return c}return c._volume},mute:function(a){var c=this||t;c.ctx||f(),c._muted=a,c.usingWebAudio&&c.masterGain.gain.setValueAtTime(a?0:c._volume,t.ctx.currentTime);for(var h=0;h<c._howls.length;h++)if(!c._howls[h]._webAudio)for(var g=c._howls[h]._getSoundIds(),_=0;_<g.length;_++){var m=c._howls[h]._soundById(g[_]);m&&m._node&&(m._node.muted=a?!0:m._muted)}return c},stop:function(){for(var a=this||t,c=0;c<a._howls.length;c++)a._howls[c].stop();return a},unload:function(){for(var a=this||t,c=a._howls.length-1;c>=0;c--)a._howls[c].unload();return a.usingWebAudio&&a.ctx&&typeof a.ctx.close<"u"&&(a.ctx.close(),a.ctx=null,f()),a},codecs:function(a){return(this||t)._codecs[a.replace(/^x-/,"")]},_setup:function(){var a=this||t;if(a.state=a.ctx&&a.ctx.state||"suspended",a._autoSuspend(),!a.usingWebAudio)if(typeof Audio<"u")try{var c=new Audio;typeof c.oncanplaythrough>"u"&&(a._canPlayEvent="canplay")}catch{a.noAudio=!0}else a.noAudio=!0;try{var c=new Audio;c.muted&&(a.noAudio=!0)}catch{}return a.noAudio||a._setupCodecs(),a},_setupCodecs:function(){var a=this||t,c=null;try{c=typeof Audio<"u"?new Audio:null}catch{return a}if(!c||typeof c.canPlayType!="function")return a;var h=c.canPlayType("audio/mpeg;").replace(/^no$/,""),g=a._navigator?a._navigator.userAgent:"",_=g.match(/OPR\/(\d+)/g),m=_&&parseInt(_[0].split("/")[1],10)<33,p=g.indexOf("Safari")!==-1&&g.indexOf("Chrome")===-1,x=g.match(/Version\/(.*?) /),v=p&&x&&parseInt(x[1],10)<15;return a._codecs={mp3:!!(!m&&(h||c.canPlayType("audio/mp3;").replace(/^no$/,""))),mpeg:!!h,opus:!!c.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/,""),ogg:!!c.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),oga:!!c.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),wav:!!(c.canPlayType('audio/wav; codecs="1"')||c.canPlayType("audio/wav")).replace(/^no$/,""),aac:!!c.canPlayType("audio/aac;").replace(/^no$/,""),caf:!!c.canPlayType("audio/x-caf;").replace(/^no$/,""),m4a:!!(c.canPlayType("audio/x-m4a;")||c.canPlayType("audio/m4a;")||c.canPlayType("audio/aac;")).replace(/^no$/,""),m4b:!!(c.canPlayType("audio/x-m4b;")||c.canPlayType("audio/m4b;")||c.canPlayType("audio/aac;")).replace(/^no$/,""),mp4:!!(c.canPlayType("audio/x-mp4;")||c.canPlayType("audio/mp4;")||c.canPlayType("audio/aac;")).replace(/^no$/,""),weba:!!(!v&&c.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),webm:!!(!v&&c.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),dolby:!!c.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/,""),flac:!!(c.canPlayType("audio/x-flac;")||c.canPlayType("audio/flac;")).replace(/^no$/,"")},a},_unlockAudio:function(){var a=this||t;if(!(a._audioUnlocked||!a.ctx)){a._audioUnlocked=!1,a.autoUnlock=!1,!a._mobileUnloaded&&a.ctx.sampleRate!==44100&&(a._mobileUnloaded=!0,a.unload()),a._scratchBuffer=a.ctx.createBuffer(1,1,22050);var c=function(h){for(;a._html5AudioPool.length<a.html5PoolSize;)try{var g=new Audio;g._unlocked=!0,a._releaseHtml5Audio(g)}catch{a.noAudio=!0;break}for(var _=0;_<a._howls.length;_++)if(!a._howls[_]._webAudio)for(var m=a._howls[_]._getSoundIds(),p=0;p<m.length;p++){var x=a._howls[_]._soundById(m[p]);x&&x._node&&!x._node._unlocked&&(x._node._unlocked=!0,x._node.load())}a._autoResume();var v=a.ctx.createBufferSource();v.buffer=a._scratchBuffer,v.connect(a.ctx.destination),typeof v.start>"u"?v.noteOn(0):v.start(0),typeof a.ctx.resume=="function"&&a.ctx.resume(),v.onended=function(){v.disconnect(0),a._audioUnlocked=!0,document.removeEventListener("touchstart",c,!0),document.removeEventListener("touchend",c,!0),document.removeEventListener("click",c,!0),document.removeEventListener("keydown",c,!0);for(var M=0;M<a._howls.length;M++)a._howls[M]._emit("unlock")}};return document.addEventListener("touchstart",c,!0),document.addEventListener("touchend",c,!0),document.addEventListener("click",c,!0),document.addEventListener("keydown",c,!0),a}},_obtainHtml5Audio:function(){var a=this||t;if(a._html5AudioPool.length)return a._html5AudioPool.pop();var c=new Audio().play();return c&&typeof Promise<"u"&&(c instanceof Promise||typeof c.then=="function")&&c.catch(function(){console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")}),new Audio},_releaseHtml5Audio:function(a){var c=this||t;return a._unlocked&&c._html5AudioPool.push(a),c},_autoSuspend:function(){var a=this;if(!(!a.autoSuspend||!a.ctx||typeof a.ctx.suspend>"u"||!t.usingWebAudio)){for(var c=0;c<a._howls.length;c++)if(a._howls[c]._webAudio){for(var h=0;h<a._howls[c]._sounds.length;h++)if(!a._howls[c]._sounds[h]._paused)return a}return a._suspendTimer&&clearTimeout(a._suspendTimer),a._suspendTimer=setTimeout(function(){if(a.autoSuspend){a._suspendTimer=null,a.state="suspending";var g=function(){a.state="suspended",a._resumeAfterSuspend&&(delete a._resumeAfterSuspend,a._autoResume())};a.ctx.suspend().then(g,g)}},3e4),a}},_autoResume:function(){var a=this;if(!(!a.ctx||typeof a.ctx.resume>"u"||!t.usingWebAudio))return a.state==="running"&&a.ctx.state!=="interrupted"&&a._suspendTimer?(clearTimeout(a._suspendTimer),a._suspendTimer=null):a.state==="suspended"||a.state==="running"&&a.ctx.state==="interrupted"?(a.ctx.resume().then(function(){a.state="running";for(var c=0;c<a._howls.length;c++)a._howls[c]._emit("resume")}),a._suspendTimer&&(clearTimeout(a._suspendTimer),a._suspendTimer=null)):a.state==="suspending"&&(a._resumeAfterSuspend=!0),a}};var t=new e,n=function(a){var c=this;if(!a.src||a.src.length===0){console.error("An array of source files must be passed with any new Howl.");return}c.init(a)};n.prototype={init:function(a){var c=this;return t.ctx||f(),c._autoplay=a.autoplay||!1,c._format=typeof a.format!="string"?a.format:[a.format],c._html5=a.html5||!1,c._muted=a.mute||!1,c._loop=a.loop||!1,c._pool=a.pool||5,c._preload=typeof a.preload=="boolean"||a.preload==="metadata"?a.preload:!0,c._rate=a.rate||1,c._sprite=a.sprite||{},c._src=typeof a.src!="string"?a.src:[a.src],c._volume=a.volume!==void 0?a.volume:1,c._xhr={method:a.xhr&&a.xhr.method?a.xhr.method:"GET",headers:a.xhr&&a.xhr.headers?a.xhr.headers:null,withCredentials:a.xhr&&a.xhr.withCredentials?a.xhr.withCredentials:!1},c._duration=0,c._state="unloaded",c._sounds=[],c._endTimers={},c._queue=[],c._playLock=!1,c._onend=a.onend?[{fn:a.onend}]:[],c._onfade=a.onfade?[{fn:a.onfade}]:[],c._onload=a.onload?[{fn:a.onload}]:[],c._onloaderror=a.onloaderror?[{fn:a.onloaderror}]:[],c._onplayerror=a.onplayerror?[{fn:a.onplayerror}]:[],c._onpause=a.onpause?[{fn:a.onpause}]:[],c._onplay=a.onplay?[{fn:a.onplay}]:[],c._onstop=a.onstop?[{fn:a.onstop}]:[],c._onmute=a.onmute?[{fn:a.onmute}]:[],c._onvolume=a.onvolume?[{fn:a.onvolume}]:[],c._onrate=a.onrate?[{fn:a.onrate}]:[],c._onseek=a.onseek?[{fn:a.onseek}]:[],c._onunlock=a.onunlock?[{fn:a.onunlock}]:[],c._onresume=[],c._webAudio=t.usingWebAudio&&!c._html5,typeof t.ctx<"u"&&t.ctx&&t.autoUnlock&&t._unlockAudio(),t._howls.push(c),c._autoplay&&c._queue.push({event:"play",action:function(){c.play()}}),c._preload&&c._preload!=="none"&&c.load(),c},load:function(){var a=this,c=null;if(t.noAudio){a._emit("loaderror",null,"No audio support.");return}typeof a._src=="string"&&(a._src=[a._src]);for(var h=0;h<a._src.length;h++){var g,_;if(a._format&&a._format[h])g=a._format[h];else{if(_=a._src[h],typeof _!="string"){a._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");continue}g=/^data:audio\/([^;,]+);/i.exec(_),g||(g=/\.([^.]+)$/.exec(_.split("?",1)[0])),g&&(g=g[1].toLowerCase())}if(g||console.warn('No file extension was found. Consider using the "format" property or specify an extension.'),g&&t.codecs(g)){c=a._src[h];break}}if(!c){a._emit("loaderror",null,"No codec support for selected audio sources.");return}return a._src=c,a._state="loading",window.location.protocol==="https:"&&c.slice(0,5)==="http:"&&(a._html5=!0,a._webAudio=!1),new s(a),a._webAudio&&o(a),a},play:function(a,c){var h=this,g=null;if(typeof a=="number")g=a,a=null;else{if(typeof a=="string"&&h._state==="loaded"&&!h._sprite[a])return null;if(typeof a>"u"&&(a="__default",!h._playLock)){for(var _=0,m=0;m<h._sounds.length;m++)h._sounds[m]._paused&&!h._sounds[m]._ended&&(_++,g=h._sounds[m]._id);_===1?a=null:g=null}}var p=g?h._soundById(g):h._inactiveSound();if(!p)return null;if(g&&!a&&(a=p._sprite||"__default"),h._state!=="loaded"){p._sprite=a,p._ended=!1;var x=p._id;return h._queue.push({event:"play",action:function(){h.play(x)}}),x}if(g&&!p._paused)return c||h._loadQueue("play"),p._id;h._webAudio&&t._autoResume();var v=Math.max(0,p._seek>0?p._seek:h._sprite[a][0]/1e3),M=Math.max(0,(h._sprite[a][0]+h._sprite[a][1])/1e3-v),w=M*1e3/Math.abs(p._rate),C=h._sprite[a][0]/1e3,L=(h._sprite[a][0]+h._sprite[a][1])/1e3;p._sprite=a,p._ended=!1;var $=function(){p._paused=!1,p._seek=v,p._start=C,p._stop=L,p._loop=!!(p._loop||h._sprite[a][2])};if(v>=L){h._ended(p);return}var y=p._node;if(h._webAudio){var A=function(){h._playLock=!1,$(),h._refreshBuffer(p);var D=p._muted||h._muted?0:p._volume;y.gain.setValueAtTime(D,t.ctx.currentTime),p._playStart=t.ctx.currentTime,typeof y.bufferSource.start>"u"?p._loop?y.bufferSource.noteGrainOn(0,v,86400):y.bufferSource.noteGrainOn(0,v,M):p._loop?y.bufferSource.start(0,v,86400):y.bufferSource.start(0,v,M),w!==1/0&&(h._endTimers[p._id]=setTimeout(h._ended.bind(h,p),w)),c||setTimeout(function(){h._emit("play",p._id),h._loadQueue()},0)};t.state==="running"&&t.ctx.state!=="interrupted"?A():(h._playLock=!0,h.once("resume",A),h._clearTimer(p._id))}else{var W=function(){y.currentTime=v,y.muted=p._muted||h._muted||t._muted||y.muted,y.volume=p._volume*t.volume(),y.playbackRate=p._rate;try{var D=y.play();if(D&&typeof Promise<"u"&&(D instanceof Promise||typeof D.then=="function")?(h._playLock=!0,$(),D.then(function(){h._playLock=!1,y._unlocked=!0,c?h._loadQueue():h._emit("play",p._id)}).catch(function(){h._playLock=!1,h._emit("playerror",p._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."),p._ended=!0,p._paused=!0})):c||(h._playLock=!1,$(),h._emit("play",p._id)),y.playbackRate=p._rate,y.paused){h._emit("playerror",p._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");return}a!=="__default"||p._loop?h._endTimers[p._id]=setTimeout(h._ended.bind(h,p),w):(h._endTimers[p._id]=function(){h._ended(p),y.removeEventListener("ended",h._endTimers[p._id],!1)},y.addEventListener("ended",h._endTimers[p._id],!1))}catch(H){h._emit("playerror",p._id,H)}};y.src==="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"&&(y.src=h._src,y.load());var Q=window&&window.ejecta||!y.readyState&&t._navigator.isCocoonJS;if(y.readyState>=3||Q)W();else{h._playLock=!0,h._state="loading";var ee=function(){h._state="loaded",W(),y.removeEventListener(t._canPlayEvent,ee,!1)};y.addEventListener(t._canPlayEvent,ee,!1),h._clearTimer(p._id)}}return p._id},pause:function(a){var c=this;if(c._state!=="loaded"||c._playLock)return c._queue.push({event:"pause",action:function(){c.pause(a)}}),c;for(var h=c._getSoundIds(a),g=0;g<h.length;g++){c._clearTimer(h[g]);var _=c._soundById(h[g]);if(_&&!_._paused&&(_._seek=c.seek(h[g]),_._rateSeek=0,_._paused=!0,c._stopFade(h[g]),_._node))if(c._webAudio){if(!_._node.bufferSource)continue;typeof _._node.bufferSource.stop>"u"?_._node.bufferSource.noteOff(0):_._node.bufferSource.stop(0),c._cleanBuffer(_._node)}else(!isNaN(_._node.duration)||_._node.duration===1/0)&&_._node.pause();arguments[1]||c._emit("pause",_?_._id:null)}return c},stop:function(a,c){var h=this;if(h._state!=="loaded"||h._playLock)return h._queue.push({event:"stop",action:function(){h.stop(a)}}),h;for(var g=h._getSoundIds(a),_=0;_<g.length;_++){h._clearTimer(g[_]);var m=h._soundById(g[_]);m&&(m._seek=m._start||0,m._rateSeek=0,m._paused=!0,m._ended=!0,h._stopFade(g[_]),m._node&&(h._webAudio?m._node.bufferSource&&(typeof m._node.bufferSource.stop>"u"?m._node.bufferSource.noteOff(0):m._node.bufferSource.stop(0),h._cleanBuffer(m._node)):(!isNaN(m._node.duration)||m._node.duration===1/0)&&(m._node.currentTime=m._start||0,m._node.pause(),m._node.duration===1/0&&h._clearSound(m._node))),c||h._emit("stop",m._id))}return h},mute:function(a,c){var h=this;if(h._state!=="loaded"||h._playLock)return h._queue.push({event:"mute",action:function(){h.mute(a,c)}}),h;if(typeof c>"u")if(typeof a=="boolean")h._muted=a;else return h._muted;for(var g=h._getSoundIds(c),_=0;_<g.length;_++){var m=h._soundById(g[_]);m&&(m._muted=a,m._interval&&h._stopFade(m._id),h._webAudio&&m._node?m._node.gain.setValueAtTime(a?0:m._volume,t.ctx.currentTime):m._node&&(m._node.muted=t._muted?!0:a),h._emit("mute",m._id))}return h},volume:function(){var a=this,c=arguments,h,g;if(c.length===0)return a._volume;if(c.length===1||c.length===2&&typeof c[1]>"u"){var _=a._getSoundIds(),m=_.indexOf(c[0]);m>=0?g=parseInt(c[0],10):h=parseFloat(c[0])}else c.length>=2&&(h=parseFloat(c[0]),g=parseInt(c[1],10));var p;if(typeof h<"u"&&h>=0&&h<=1){if(a._state!=="loaded"||a._playLock)return a._queue.push({event:"volume",action:function(){a.volume.apply(a,c)}}),a;typeof g>"u"&&(a._volume=h),g=a._getSoundIds(g);for(var x=0;x<g.length;x++)p=a._soundById(g[x]),p&&(p._volume=h,c[2]||a._stopFade(g[x]),a._webAudio&&p._node&&!p._muted?p._node.gain.setValueAtTime(h,t.ctx.currentTime):p._node&&!p._muted&&(p._node.volume=h*t.volume()),a._emit("volume",p._id))}else return p=g?a._soundById(g):a._sounds[0],p?p._volume:0;return a},fade:function(a,c,h,g){var _=this;if(_._state!=="loaded"||_._playLock)return _._queue.push({event:"fade",action:function(){_.fade(a,c,h,g)}}),_;a=Math.min(Math.max(0,parseFloat(a)),1),c=Math.min(Math.max(0,parseFloat(c)),1),h=parseFloat(h),_.volume(a,g);for(var m=_._getSoundIds(g),p=0;p<m.length;p++){var x=_._soundById(m[p]);if(x){if(g||_._stopFade(m[p]),_._webAudio&&!x._muted){var v=t.ctx.currentTime,M=v+h/1e3;x._volume=a,x._node.gain.setValueAtTime(a,v),x._node.gain.linearRampToValueAtTime(c,M)}_._startFadeInterval(x,a,c,h,m[p],typeof g>"u")}}return _},_startFadeInterval:function(a,c,h,g,_,m){var p=this,x=c,v=h-c,M=Math.abs(v/.01),w=Math.max(4,M>0?g/M:g),C=Date.now();a._fadeTo=h,a._interval=setInterval(function(){var L=(Date.now()-C)/g;C=Date.now(),x+=v*L,x=Math.round(x*100)/100,v<0?x=Math.max(h,x):x=Math.min(h,x),p._webAudio?a._volume=x:p.volume(x,a._id,!0),m&&(p._volume=x),(h<c&&x<=h||h>c&&x>=h)&&(clearInterval(a._interval),a._interval=null,a._fadeTo=null,p.volume(h,a._id),p._emit("fade",a._id))},w)},_stopFade:function(a){var c=this,h=c._soundById(a);return h&&h._interval&&(c._webAudio&&h._node.gain.cancelScheduledValues(t.ctx.currentTime),clearInterval(h._interval),h._interval=null,c.volume(h._fadeTo,a),h._fadeTo=null,c._emit("fade",a)),c},loop:function(){var a=this,c=arguments,h,g,_;if(c.length===0)return a._loop;if(c.length===1)if(typeof c[0]=="boolean")h=c[0],a._loop=h;else return _=a._soundById(parseInt(c[0],10)),_?_._loop:!1;else c.length===2&&(h=c[0],g=parseInt(c[1],10));for(var m=a._getSoundIds(g),p=0;p<m.length;p++)_=a._soundById(m[p]),_&&(_._loop=h,a._webAudio&&_._node&&_._node.bufferSource&&(_._node.bufferSource.loop=h,h&&(_._node.bufferSource.loopStart=_._start||0,_._node.bufferSource.loopEnd=_._stop,a.playing(m[p])&&(a.pause(m[p],!0),a.play(m[p],!0)))));return a},rate:function(){var a=this,c=arguments,h,g;if(c.length===0)g=a._sounds[0]._id;else if(c.length===1){var _=a._getSoundIds(),m=_.indexOf(c[0]);m>=0?g=parseInt(c[0],10):h=parseFloat(c[0])}else c.length===2&&(h=parseFloat(c[0]),g=parseInt(c[1],10));var p;if(typeof h=="number"){if(a._state!=="loaded"||a._playLock)return a._queue.push({event:"rate",action:function(){a.rate.apply(a,c)}}),a;typeof g>"u"&&(a._rate=h),g=a._getSoundIds(g);for(var x=0;x<g.length;x++)if(p=a._soundById(g[x]),p){a.playing(g[x])&&(p._rateSeek=a.seek(g[x]),p._playStart=a._webAudio?t.ctx.currentTime:p._playStart),p._rate=h,a._webAudio&&p._node&&p._node.bufferSource?p._node.bufferSource.playbackRate.setValueAtTime(h,t.ctx.currentTime):p._node&&(p._node.playbackRate=h);var v=a.seek(g[x]),M=(a._sprite[p._sprite][0]+a._sprite[p._sprite][1])/1e3-v,w=M*1e3/Math.abs(p._rate);(a._endTimers[g[x]]||!p._paused)&&(a._clearTimer(g[x]),a._endTimers[g[x]]=setTimeout(a._ended.bind(a,p),w)),a._emit("rate",p._id)}}else return p=a._soundById(g),p?p._rate:a._rate;return a},seek:function(){var a=this,c=arguments,h,g;if(c.length===0)a._sounds.length&&(g=a._sounds[0]._id);else if(c.length===1){var _=a._getSoundIds(),m=_.indexOf(c[0]);m>=0?g=parseInt(c[0],10):a._sounds.length&&(g=a._sounds[0]._id,h=parseFloat(c[0]))}else c.length===2&&(h=parseFloat(c[0]),g=parseInt(c[1],10));if(typeof g>"u")return 0;if(typeof h=="number"&&(a._state!=="loaded"||a._playLock))return a._queue.push({event:"seek",action:function(){a.seek.apply(a,c)}}),a;var p=a._soundById(g);if(p)if(typeof h=="number"&&h>=0){var x=a.playing(g);x&&a.pause(g,!0),p._seek=h,p._ended=!1,a._clearTimer(g),!a._webAudio&&p._node&&!isNaN(p._node.duration)&&(p._node.currentTime=h);var v=function(){x&&a.play(g,!0),a._emit("seek",g)};if(x&&!a._webAudio){var M=function(){a._playLock?setTimeout(M,0):v()};setTimeout(M,0)}else v()}else if(a._webAudio){var w=a.playing(g)?t.ctx.currentTime-p._playStart:0,C=p._rateSeek?p._rateSeek-p._seek:0;return p._seek+(C+w*Math.abs(p._rate))}else return p._node.currentTime;return a},playing:function(a){var c=this;if(typeof a=="number"){var h=c._soundById(a);return h?!h._paused:!1}for(var g=0;g<c._sounds.length;g++)if(!c._sounds[g]._paused)return!0;return!1},duration:function(a){var c=this,h=c._duration,g=c._soundById(a);return g&&(h=c._sprite[g._sprite][1]/1e3),h},state:function(){return this._state},unload:function(){for(var a=this,c=a._sounds,h=0;h<c.length;h++)c[h]._paused||a.stop(c[h]._id),a._webAudio||(a._clearSound(c[h]._node),c[h]._node.removeEventListener("error",c[h]._errorFn,!1),c[h]._node.removeEventListener(t._canPlayEvent,c[h]._loadFn,!1),c[h]._node.removeEventListener("ended",c[h]._endFn,!1),t._releaseHtml5Audio(c[h]._node)),delete c[h]._node,a._clearTimer(c[h]._id);var g=t._howls.indexOf(a);g>=0&&t._howls.splice(g,1);var _=!0;for(h=0;h<t._howls.length;h++)if(t._howls[h]._src===a._src||a._src.indexOf(t._howls[h]._src)>=0){_=!1;break}return r&&_&&delete r[a._src],t.noAudio=!1,a._state="unloaded",a._sounds=[],a=null,null},on:function(a,c,h,g){var _=this,m=_["_on"+a];return typeof c=="function"&&m.push(g?{id:h,fn:c,once:g}:{id:h,fn:c}),_},off:function(a,c,h){var g=this,_=g["_on"+a],m=0;if(typeof c=="number"&&(h=c,c=null),c||h)for(m=0;m<_.length;m++){var p=h===_[m].id;if(c===_[m].fn&&p||!c&&p){_.splice(m,1);break}}else if(a)g["_on"+a]=[];else{var x=Object.keys(g);for(m=0;m<x.length;m++)x[m].indexOf("_on")===0&&Array.isArray(g[x[m]])&&(g[x[m]]=[])}return g},once:function(a,c,h){var g=this;return g.on(a,c,h,1),g},_emit:function(a,c,h){for(var g=this,_=g["_on"+a],m=_.length-1;m>=0;m--)(!_[m].id||_[m].id===c||a==="load")&&(setTimeout((function(p){p.call(this,c,h)}).bind(g,_[m].fn),0),_[m].once&&g.off(a,_[m].fn,_[m].id));return g._loadQueue(a),g},_loadQueue:function(a){var c=this;if(c._queue.length>0){var h=c._queue[0];h.event===a&&(c._queue.shift(),c._loadQueue()),a||h.action()}return c},_ended:function(a){var c=this,h=a._sprite;if(!c._webAudio&&a._node&&!a._node.paused&&!a._node.ended&&a._node.currentTime<a._stop)return setTimeout(c._ended.bind(c,a),100),c;var g=!!(a._loop||c._sprite[h][2]);if(c._emit("end",a._id),!c._webAudio&&g&&c.stop(a._id,!0).play(a._id),c._webAudio&&g){c._emit("play",a._id),a._seek=a._start||0,a._rateSeek=0,a._playStart=t.ctx.currentTime;var _=(a._stop-a._start)*1e3/Math.abs(a._rate);c._endTimers[a._id]=setTimeout(c._ended.bind(c,a),_)}return c._webAudio&&!g&&(a._paused=!0,a._ended=!0,a._seek=a._start||0,a._rateSeek=0,c._clearTimer(a._id),c._cleanBuffer(a._node),t._autoSuspend()),!c._webAudio&&!g&&c.stop(a._id,!0),c},_clearTimer:function(a){var c=this;if(c._endTimers[a]){if(typeof c._endTimers[a]!="function")clearTimeout(c._endTimers[a]);else{var h=c._soundById(a);h&&h._node&&h._node.removeEventListener("ended",c._endTimers[a],!1)}delete c._endTimers[a]}return c},_soundById:function(a){for(var c=this,h=0;h<c._sounds.length;h++)if(a===c._sounds[h]._id)return c._sounds[h];return null},_inactiveSound:function(){var a=this;a._drain();for(var c=0;c<a._sounds.length;c++)if(a._sounds[c]._ended)return a._sounds[c].reset();return new s(a)},_drain:function(){var a=this,c=a._pool,h=0,g=0;if(!(a._sounds.length<c)){for(g=0;g<a._sounds.length;g++)a._sounds[g]._ended&&h++;for(g=a._sounds.length-1;g>=0;g--){if(h<=c)return;a._sounds[g]._ended&&(a._webAudio&&a._sounds[g]._node&&a._sounds[g]._node.disconnect(0),a._sounds.splice(g,1),h--)}}},_getSoundIds:function(a){var c=this;if(typeof a>"u"){for(var h=[],g=0;g<c._sounds.length;g++)h.push(c._sounds[g]._id);return h}else return[a]},_refreshBuffer:function(a){var c=this;return a._node.bufferSource=t.ctx.createBufferSource(),a._node.bufferSource.buffer=r[c._src],a._panner?a._node.bufferSource.connect(a._panner):a._node.bufferSource.connect(a._node),a._node.bufferSource.loop=a._loop,a._loop&&(a._node.bufferSource.loopStart=a._start||0,a._node.bufferSource.loopEnd=a._stop||0),a._node.bufferSource.playbackRate.setValueAtTime(a._rate,t.ctx.currentTime),c},_cleanBuffer:function(a){var c=this,h=t._navigator&&t._navigator.vendor.indexOf("Apple")>=0;if(!a.bufferSource)return c;if(t._scratchBuffer&&a.bufferSource&&(a.bufferSource.onended=null,a.bufferSource.disconnect(0),h))try{a.bufferSource.buffer=t._scratchBuffer}catch{}return a.bufferSource=null,c},_clearSound:function(a){var c=/MSIE |Trident\//.test(t._navigator&&t._navigator.userAgent);c||(a.src="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")}};var s=function(a){this._parent=a,this.init()};s.prototype={init:function(){var a=this,c=a._parent;return a._muted=c._muted,a._loop=c._loop,a._volume=c._volume,a._rate=c._rate,a._seek=0,a._paused=!0,a._ended=!0,a._sprite="__default",a._id=++t._counter,c._sounds.push(a),a.create(),a},create:function(){var a=this,c=a._parent,h=t._muted||a._muted||a._parent._muted?0:a._volume;return c._webAudio?(a._node=typeof t.ctx.createGain>"u"?t.ctx.createGainNode():t.ctx.createGain(),a._node.gain.setValueAtTime(h,t.ctx.currentTime),a._node.paused=!0,a._node.connect(t.masterGain)):t.noAudio||(a._node=t._obtainHtml5Audio(),a._errorFn=a._errorListener.bind(a),a._node.addEventListener("error",a._errorFn,!1),a._loadFn=a._loadListener.bind(a),a._node.addEventListener(t._canPlayEvent,a._loadFn,!1),a._endFn=a._endListener.bind(a),a._node.addEventListener("ended",a._endFn,!1),a._node.src=c._src,a._node.preload=c._preload===!0?"auto":c._preload,a._node.volume=h*t.volume(),a._node.load()),a},reset:function(){var a=this,c=a._parent;return a._muted=c._muted,a._loop=c._loop,a._volume=c._volume,a._rate=c._rate,a._seek=0,a._rateSeek=0,a._paused=!0,a._ended=!0,a._sprite="__default",a._id=++t._counter,a},_errorListener:function(){var a=this;a._parent._emit("loaderror",a._id,a._node.error?a._node.error.code:0),a._node.removeEventListener("error",a._errorFn,!1)},_loadListener:function(){var a=this,c=a._parent;c._duration=Math.ceil(a._node.duration*10)/10,Object.keys(c._sprite).length===0&&(c._sprite={__default:[0,c._duration*1e3]}),c._state!=="loaded"&&(c._state="loaded",c._emit("load"),c._loadQueue()),a._node.removeEventListener(t._canPlayEvent,a._loadFn,!1)},_endListener:function(){var a=this,c=a._parent;c._duration===1/0&&(c._duration=Math.ceil(a._node.duration*10)/10,c._sprite.__default[1]===1/0&&(c._sprite.__default[1]=c._duration*1e3),c._ended(a)),a._node.removeEventListener("ended",a._endFn,!1)}};var r={},o=function(a){var c=a._src;if(r[c]){a._duration=r[c].duration,d(a);return}if(/^data:[^;]+;base64,/.test(c)){for(var h=atob(c.split(",")[1]),g=new Uint8Array(h.length),_=0;_<h.length;++_)g[_]=h.charCodeAt(_);u(g.buffer,a)}else{var m=new XMLHttpRequest;m.open(a._xhr.method,c,!0),m.withCredentials=a._xhr.withCredentials,m.responseType="arraybuffer",a._xhr.headers&&Object.keys(a._xhr.headers).forEach(function(p){m.setRequestHeader(p,a._xhr.headers[p])}),m.onload=function(){var p=(m.status+"")[0];if(p!=="0"&&p!=="2"&&p!=="3"){a._emit("loaderror",null,"Failed loading audio file with status: "+m.status+".");return}u(m.response,a)},m.onerror=function(){a._webAudio&&(a._html5=!0,a._webAudio=!1,a._sounds=[],delete r[c],a.load())},l(m)}},l=function(a){try{a.send()}catch{a.onerror()}},u=function(a,c){var h=function(){c._emit("loaderror",null,"Decoding audio data failed.")},g=function(_){_&&c._sounds.length>0?(r[c._src]=_,d(c,_)):h()};typeof Promise<"u"&&t.ctx.decodeAudioData.length===1?t.ctx.decodeAudioData(a).then(g).catch(h):t.ctx.decodeAudioData(a,g,h)},d=function(a,c){c&&!a._duration&&(a._duration=c.duration),Object.keys(a._sprite).length===0&&(a._sprite={__default:[0,a._duration*1e3]}),a._state!=="loaded"&&(a._state="loaded",a._emit("load"),a._loadQueue())},f=function(){if(t.usingWebAudio){try{typeof AudioContext<"u"?t.ctx=new AudioContext:typeof webkitAudioContext<"u"?t.ctx=new webkitAudioContext:t.usingWebAudio=!1}catch{t.usingWebAudio=!1}t.ctx||(t.usingWebAudio=!1);var a=/iP(hone|od|ad)/.test(t._navigator&&t._navigator.platform),c=t._navigator&&t._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),h=c?parseInt(c[1],10):null;if(a&&h&&h<9){var g=/safari/.test(t._navigator&&t._navigator.userAgent.toLowerCase());t._navigator&&!g&&(t.usingWebAudio=!1)}t.usingWebAudio&&(t.masterGain=typeof t.ctx.createGain>"u"?t.ctx.createGainNode():t.ctx.createGain(),t.masterGain.gain.setValueAtTime(t._muted?0:t._volume,t.ctx.currentTime),t.masterGain.connect(t.ctx.destination)),t._setup()}};i.Howler=t,i.Howl=n,typeof xs<"u"?(xs.HowlerGlobal=e,xs.Howler=t,xs.Howl=n,xs.Sound=s):typeof window<"u"&&(window.HowlerGlobal=e,window.Howler=t,window.Howl=n,window.Sound=s)})();/*!
 *  Spatial Plugin - Adds support for stereo and 3D audio where Web Audio is supported.
 *  
 *  howler.js v2.2.4
 *  howlerjs.com
 *
 *  (c) 2013-2020, James Simpson of GoldFire Studios
 *  goldfirestudios.com
 *
 *  MIT License
 */(function(){HowlerGlobal.prototype._pos=[0,0,0],HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0],HowlerGlobal.prototype.stereo=function(t){var n=this;if(!n.ctx||!n.ctx.listener)return n;for(var s=n._howls.length-1;s>=0;s--)n._howls[s].stereo(t);return n},HowlerGlobal.prototype.pos=function(t,n,s){var r=this;if(!r.ctx||!r.ctx.listener)return r;if(n=typeof n!="number"?r._pos[1]:n,s=typeof s!="number"?r._pos[2]:s,typeof t=="number")r._pos=[t,n,s],typeof r.ctx.listener.positionX<"u"?(r.ctx.listener.positionX.setTargetAtTime(r._pos[0],Howler.ctx.currentTime,.1),r.ctx.listener.positionY.setTargetAtTime(r._pos[1],Howler.ctx.currentTime,.1),r.ctx.listener.positionZ.setTargetAtTime(r._pos[2],Howler.ctx.currentTime,.1)):r.ctx.listener.setPosition(r._pos[0],r._pos[1],r._pos[2]);else return r._pos;return r},HowlerGlobal.prototype.orientation=function(t,n,s,r,o,l){var u=this;if(!u.ctx||!u.ctx.listener)return u;var d=u._orientation;if(n=typeof n!="number"?d[1]:n,s=typeof s!="number"?d[2]:s,r=typeof r!="number"?d[3]:r,o=typeof o!="number"?d[4]:o,l=typeof l!="number"?d[5]:l,typeof t=="number")u._orientation=[t,n,s,r,o,l],typeof u.ctx.listener.forwardX<"u"?(u.ctx.listener.forwardX.setTargetAtTime(t,Howler.ctx.currentTime,.1),u.ctx.listener.forwardY.setTargetAtTime(n,Howler.ctx.currentTime,.1),u.ctx.listener.forwardZ.setTargetAtTime(s,Howler.ctx.currentTime,.1),u.ctx.listener.upX.setTargetAtTime(r,Howler.ctx.currentTime,.1),u.ctx.listener.upY.setTargetAtTime(o,Howler.ctx.currentTime,.1),u.ctx.listener.upZ.setTargetAtTime(l,Howler.ctx.currentTime,.1)):u.ctx.listener.setOrientation(t,n,s,r,o,l);else return d;return u},Howl.prototype.init=function(t){return function(n){var s=this;return s._orientation=n.orientation||[1,0,0],s._stereo=n.stereo||null,s._pos=n.pos||null,s._pannerAttr={coneInnerAngle:typeof n.coneInnerAngle<"u"?n.coneInnerAngle:360,coneOuterAngle:typeof n.coneOuterAngle<"u"?n.coneOuterAngle:360,coneOuterGain:typeof n.coneOuterGain<"u"?n.coneOuterGain:0,distanceModel:typeof n.distanceModel<"u"?n.distanceModel:"inverse",maxDistance:typeof n.maxDistance<"u"?n.maxDistance:1e4,panningModel:typeof n.panningModel<"u"?n.panningModel:"HRTF",refDistance:typeof n.refDistance<"u"?n.refDistance:1,rolloffFactor:typeof n.rolloffFactor<"u"?n.rolloffFactor:1},s._onstereo=n.onstereo?[{fn:n.onstereo}]:[],s._onpos=n.onpos?[{fn:n.onpos}]:[],s._onorientation=n.onorientation?[{fn:n.onorientation}]:[],t.call(this,n)}}(Howl.prototype.init),Howl.prototype.stereo=function(t,n){var s=this;if(!s._webAudio)return s;if(s._state!=="loaded")return s._queue.push({event:"stereo",action:function(){s.stereo(t,n)}}),s;var r=typeof Howler.ctx.createStereoPanner>"u"?"spatial":"stereo";if(typeof n>"u")if(typeof t=="number")s._stereo=t,s._pos=[t,0,0];else return s._stereo;for(var o=s._getSoundIds(n),l=0;l<o.length;l++){var u=s._soundById(o[l]);if(u)if(typeof t=="number")u._stereo=t,u._pos=[t,0,0],u._node&&(u._pannerAttr.panningModel="equalpower",(!u._panner||!u._panner.pan)&&e(u,r),r==="spatial"?typeof u._panner.positionX<"u"?(u._panner.positionX.setValueAtTime(t,Howler.ctx.currentTime),u._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),u._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):u._panner.setPosition(t,0,0):u._panner.pan.setValueAtTime(t,Howler.ctx.currentTime)),s._emit("stereo",u._id);else return u._stereo}return s},Howl.prototype.pos=function(t,n,s,r){var o=this;if(!o._webAudio)return o;if(o._state!=="loaded")return o._queue.push({event:"pos",action:function(){o.pos(t,n,s,r)}}),o;if(n=typeof n!="number"?0:n,s=typeof s!="number"?-.5:s,typeof r>"u")if(typeof t=="number")o._pos=[t,n,s];else return o._pos;for(var l=o._getSoundIds(r),u=0;u<l.length;u++){var d=o._soundById(l[u]);if(d)if(typeof t=="number")d._pos=[t,n,s],d._node&&((!d._panner||d._panner.pan)&&e(d,"spatial"),typeof d._panner.positionX<"u"?(d._panner.positionX.setValueAtTime(t,Howler.ctx.currentTime),d._panner.positionY.setValueAtTime(n,Howler.ctx.currentTime),d._panner.positionZ.setValueAtTime(s,Howler.ctx.currentTime)):d._panner.setPosition(t,n,s)),o._emit("pos",d._id);else return d._pos}return o},Howl.prototype.orientation=function(t,n,s,r){var o=this;if(!o._webAudio)return o;if(o._state!=="loaded")return o._queue.push({event:"orientation",action:function(){o.orientation(t,n,s,r)}}),o;if(n=typeof n!="number"?o._orientation[1]:n,s=typeof s!="number"?o._orientation[2]:s,typeof r>"u")if(typeof t=="number")o._orientation=[t,n,s];else return o._orientation;for(var l=o._getSoundIds(r),u=0;u<l.length;u++){var d=o._soundById(l[u]);if(d)if(typeof t=="number")d._orientation=[t,n,s],d._node&&(d._panner||(d._pos||(d._pos=o._pos||[0,0,-.5]),e(d,"spatial")),typeof d._panner.orientationX<"u"?(d._panner.orientationX.setValueAtTime(t,Howler.ctx.currentTime),d._panner.orientationY.setValueAtTime(n,Howler.ctx.currentTime),d._panner.orientationZ.setValueAtTime(s,Howler.ctx.currentTime)):d._panner.setOrientation(t,n,s)),o._emit("orientation",d._id);else return d._orientation}return o},Howl.prototype.pannerAttr=function(){var t=this,n=arguments,s,r,o;if(!t._webAudio)return t;if(n.length===0)return t._pannerAttr;if(n.length===1)if(typeof n[0]=="object")s=n[0],typeof r>"u"&&(s.pannerAttr||(s.pannerAttr={coneInnerAngle:s.coneInnerAngle,coneOuterAngle:s.coneOuterAngle,coneOuterGain:s.coneOuterGain,distanceModel:s.distanceModel,maxDistance:s.maxDistance,refDistance:s.refDistance,rolloffFactor:s.rolloffFactor,panningModel:s.panningModel}),t._pannerAttr={coneInnerAngle:typeof s.pannerAttr.coneInnerAngle<"u"?s.pannerAttr.coneInnerAngle:t._coneInnerAngle,coneOuterAngle:typeof s.pannerAttr.coneOuterAngle<"u"?s.pannerAttr.coneOuterAngle:t._coneOuterAngle,coneOuterGain:typeof s.pannerAttr.coneOuterGain<"u"?s.pannerAttr.coneOuterGain:t._coneOuterGain,distanceModel:typeof s.pannerAttr.distanceModel<"u"?s.pannerAttr.distanceModel:t._distanceModel,maxDistance:typeof s.pannerAttr.maxDistance<"u"?s.pannerAttr.maxDistance:t._maxDistance,refDistance:typeof s.pannerAttr.refDistance<"u"?s.pannerAttr.refDistance:t._refDistance,rolloffFactor:typeof s.pannerAttr.rolloffFactor<"u"?s.pannerAttr.rolloffFactor:t._rolloffFactor,panningModel:typeof s.pannerAttr.panningModel<"u"?s.pannerAttr.panningModel:t._panningModel});else return o=t._soundById(parseInt(n[0],10)),o?o._pannerAttr:t._pannerAttr;else n.length===2&&(s=n[0],r=parseInt(n[1],10));for(var l=t._getSoundIds(r),u=0;u<l.length;u++)if(o=t._soundById(l[u]),o){var d=o._pannerAttr;d={coneInnerAngle:typeof s.coneInnerAngle<"u"?s.coneInnerAngle:d.coneInnerAngle,coneOuterAngle:typeof s.coneOuterAngle<"u"?s.coneOuterAngle:d.coneOuterAngle,coneOuterGain:typeof s.coneOuterGain<"u"?s.coneOuterGain:d.coneOuterGain,distanceModel:typeof s.distanceModel<"u"?s.distanceModel:d.distanceModel,maxDistance:typeof s.maxDistance<"u"?s.maxDistance:d.maxDistance,refDistance:typeof s.refDistance<"u"?s.refDistance:d.refDistance,rolloffFactor:typeof s.rolloffFactor<"u"?s.rolloffFactor:d.rolloffFactor,panningModel:typeof s.panningModel<"u"?s.panningModel:d.panningModel};var f=o._panner;f||(o._pos||(o._pos=t._pos||[0,0,-.5]),e(o,"spatial"),f=o._panner),f.coneInnerAngle=d.coneInnerAngle,f.coneOuterAngle=d.coneOuterAngle,f.coneOuterGain=d.coneOuterGain,f.distanceModel=d.distanceModel,f.maxDistance=d.maxDistance,f.refDistance=d.refDistance,f.rolloffFactor=d.rolloffFactor,f.panningModel=d.panningModel}return t},Sound.prototype.init=function(t){return function(){var n=this,s=n._parent;n._orientation=s._orientation,n._stereo=s._stereo,n._pos=s._pos,n._pannerAttr=s._pannerAttr,t.call(this),n._stereo?s.stereo(n._stereo):n._pos&&s.pos(n._pos[0],n._pos[1],n._pos[2],n._id)}}(Sound.prototype.init),Sound.prototype.reset=function(t){return function(){var n=this,s=n._parent;return n._orientation=s._orientation,n._stereo=s._stereo,n._pos=s._pos,n._pannerAttr=s._pannerAttr,n._stereo?s.stereo(n._stereo):n._pos?s.pos(n._pos[0],n._pos[1],n._pos[2],n._id):n._panner&&(n._panner.disconnect(0),n._panner=void 0,s._refreshBuffer(n)),t.call(this)}}(Sound.prototype.reset);var e=function(t,n){n=n||"spatial",n==="spatial"?(t._panner=Howler.ctx.createPanner(),t._panner.coneInnerAngle=t._pannerAttr.coneInnerAngle,t._panner.coneOuterAngle=t._pannerAttr.coneOuterAngle,t._panner.coneOuterGain=t._pannerAttr.coneOuterGain,t._panner.distanceModel=t._pannerAttr.distanceModel,t._panner.maxDistance=t._pannerAttr.maxDistance,t._panner.refDistance=t._pannerAttr.refDistance,t._panner.rolloffFactor=t._pannerAttr.rolloffFactor,t._panner.panningModel=t._pannerAttr.panningModel,typeof t._panner.positionX<"u"?(t._panner.positionX.setValueAtTime(t._pos[0],Howler.ctx.currentTime),t._panner.positionY.setValueAtTime(t._pos[1],Howler.ctx.currentTime),t._panner.positionZ.setValueAtTime(t._pos[2],Howler.ctx.currentTime)):t._panner.setPosition(t._pos[0],t._pos[1],t._pos[2]),typeof t._panner.orientationX<"u"?(t._panner.orientationX.setValueAtTime(t._orientation[0],Howler.ctx.currentTime),t._panner.orientationY.setValueAtTime(t._orientation[1],Howler.ctx.currentTime),t._panner.orientationZ.setValueAtTime(t._orientation[2],Howler.ctx.currentTime)):t._panner.setOrientation(t._orientation[0],t._orientation[1],t._orientation[2])):(t._panner=Howler.ctx.createStereoPanner(),t._panner.pan.setValueAtTime(t._stereo,Howler.ctx.currentTime)),t._panner.connect(t._node),t._paused||t._parent.pause(t._id,!0).play(t._id,!0)}})()})(ra);const r0={"block.grass.step":["step/grass1","step/grass2","step/grass3","step/grass4","step/grass5","step/grass6"],"block.grass.break":["dig/grass1","dig/grass2","dig/grass3","dig/grass4"],"block.grass.place":["dig/grass1","dig/grass2","dig/grass3","dig/grass4"],"block.gravel.step":["step/gravel1","step/gravel2","step/gravel3","step/gravel4"],"block.gravel.break":["dig/gravel1","dig/gravel2","dig/gravel3","dig/gravel4"],"block.gravel.place":["dig/gravel1","dig/gravel2","dig/gravel3","dig/gravel4"],"block.stone.step":["step/stone1","step/stone2","step/stone3","step/stone4","step/stone5","step/stone6"],"block.stone.break":["dig/stone1","dig/stone2","dig/stone3","dig/stone4"],"block.stone.place":["dig/stone1","dig/stone2","dig/stone3","dig/stone4"],"block.wood.step":["step/wood1","step/wood2","step/wood3","step/wood4","step/wood5","step/wood6"],"block.wood.break":["dig/wood1","dig/wood2","dig/wood3","dig/wood4"],"block.wood.place":["dig/wood1","dig/wood2","dig/wood3","dig/wood4"],"block.sand.step":["step/sand1","step/sand2","step/sand3","step/sand4","step/sand5"],"block.sand.break":["dig/sand1","dig/sand2","dig/sand3","dig/sand4"],"block.sand.place":["dig/sand1","dig/sand2","dig/sand3","dig/sand4"],"block.snow.step":["step/snow1","step/snow2","step/snow3","step/snow4"],"block.snow.break":["dig/snow1","dig/snow2","dig/snow3","dig/snow4"],"block.snow.place":["dig/snow1","dig/snow2","dig/snow3","dig/snow4"],"block.wool.step":["step/cloth1","step/cloth2","step/cloth3","step/cloth4"],"block.wool.break":["dig/cloth1","dig/cloth2","dig/cloth3","dig/cloth4"],"block.wool.place":["dig/cloth1","dig/cloth2","dig/cloth3","dig/cloth4"],"block.glass.step":["step/stone1","step/stone2","step/stone3","step/stone4","step/stone5","step/stone6"],"block.glass.break":["random/glass1","random/glass2","random/glass3"],"block.glass.place":["dig/stone1","dig/stone2","dig/stone3","dig/stone4"],"ui.button.click":["random/click_stereo"]},kc=r0,Wa=1,Xa=1,qa={grass:"grass",gravel:"gravel",stone:"stone",wood:"wood",sand:"sand",snow:"snow",cloth:"wool",glass:"glass"};ra.Howler.volume(.5);var Fs;class a0{constructor(){St(this,Fs,new Map);for(const e of Object.values(kc))for(const t of e)this.howl(t)}howl(e){let t=Oe(this,Fs).get(e);return t||(t=new ra.Howl({src:[`sounds/${e}.ogg`]}),Oe(this,Fs).set(e,t)),t}play(e,t=1,n=1){const s=kc[e],r=s[Math.floor(Math.random()*s.length)],o=this.howl(r),l=o.play();o.volume(t,l),o.rate(n,l)}playStep(e){this.play(`block.${qa[e]}.step`,Wa*.15,Xa)}playBreak(e){this.play(`block.${qa[e]}.break`,(Wa+1)/2,Xa*.8)}playPlace(e){this.play(`block.${qa[e]}.place`,(Wa+1)/2,Xa*.8)}}Fs=new WeakMap;const Fn=new a0,o0={"music.game":[{name:"music/game/a_familiar_room",hash:"7f77e186063198933a7dd67eb492ae4d74839dd9",volume:.4,weight:1},{name:"music/game/below_and_above",hash:"29617ea7a07d4c3ed1b98b752b5740b8ca2e7cbf",volume:.4,weight:1},{name:"music/game/broken_clocks",hash:"6095be3382a6b9897a7d0caf93131436e5cea4d6",volume:.4,weight:1},{name:"music/game/clark",hash:"bbb301a6ed65e5e92eb97b601b9ea9979324bccf",volume:1,weight:1},{name:"music/game/comforting_memories",hash:"1c9aa4f2710ac7025a56f99feb132a29cf5a2b64",volume:.4,weight:1},{name:"music/game/danny",hash:"603fd41ebe3eac0795ebfa0b31195be1866d1e9c",volume:1,weight:1},{name:"music/game/dry_hands",hash:"53976ed366c97ad86c1d7ce21497c9985f33d4f1",volume:1,weight:1},{name:"music/game/ebb",hash:"5e1288786fa59686f2c000ed90c2e3b89d125460",volume:.4,weight:2},{name:"music/game/featherfall",hash:"0c62057c8a75b57a8f06e7c1bc1b21a7f88d4820",volume:.4,weight:1},{name:"music/game/fireflies",hash:"154255dcccfcde8af7e3727a0ccaaa72ea359ff5",volume:.4,weight:1},{name:"music/game/floating_dream",hash:"dec42f5a10b6a0018594bdb868882ddccf04f52e",volume:.4,weight:1},{name:"music/game/haggstrom",hash:"c25705e16f1d51a56a2b0a4604250b3844ceadcf",volume:1,weight:1},{name:"music/game/home",hash:"c00e50dc3ac0d08faf529dff0e6e620a81221f47",volume:.4,weight:2},{name:"music/game/key",hash:"8ee9d608f0bbb2d0513af7bfc1b55e591ada05ea",volume:1,weight:1},{name:"music/game/komorebi",hash:"c3e6d3f34a7221360ad11d18335edd6709df4609",volume:.8,weight:1},{name:"music/game/left_to_bloom",hash:"a971ae2004798c14bc3387cfd1b89420092b3263",volume:.4,weight:1},{name:"music/game/lilypad",hash:"b023b1ddac5e027086ef04a9da7234e73a4502a6",volume:.4,weight:1},{name:"music/game/living_mice",hash:"532fdae2fd43bc046f78a1b7b79f28161f25fc4c",volume:1,weight:1},{name:"music/game/memories",hash:"8a91604916a4b53e0a3a913917f5fec0539c6a2e",volume:.4,weight:2},{name:"music/game/mice_on_venus",hash:"06a2f38a094573652977232abcc4f268cf6745ad",volume:1,weight:1},{name:"music/game/minecraft",hash:"7f7777e5d5b163c5d64201fd53e5682599548a49",volume:1,weight:1},{name:"music/game/nightly",hash:"aebe56d3016657dfeacfadb953424079c7e3d32c",volume:.4,weight:2},{name:"music/game/one_more_day",hash:"324f58251829988ad3f4a5f7dc39b647fdcc2639",volume:.4,weight:1},{name:"music/game/os_piano",hash:"a32d22b74e0a451083c99b68a0119b501652ccd8",volume:.4,weight:1},{name:"music/game/oxygene",hash:"b99889832d7f9abe35725506e4cd48075e25f957",volume:1,weight:1},{name:"music/game/puzzlebox",hash:"cb01089f7f2a4e84b36790efa99f3ed89ef08f5e",volume:.4,weight:1},{name:"music/game/shores",hash:"974c6083c8de0de74185e966d664bf0a5841bc22",volume:.4,weight:2},{name:"music/game/subwoofer_lullaby",hash:"0dbcd56e6d8a931818f0913a0e23f784106d4ad8",volume:1,weight:1},{name:"music/game/sweden",hash:"be9b14926936c4509f7fe5002cdfbba3b2752d82",volume:1,weight:1},{name:"music/game/watcher",hash:"4878a57f39655fedb891c16425e55a3cd91a2d70",volume:.4,weight:1},{name:"music/game/wet_hands",hash:"e8a73969b515a15df138a4d55b07f4ff573db25f",volume:1,weight:1},{name:"music/game/yakusoku",hash:"e36444071568c3273ea00627ed5462275cd6828e",volume:.8,weight:1}],"music.creative":[{event:"music.game",weight:1},{name:"music/game/creative/aria_math",hash:"2cc340b0663cc0b2c64e88e6daf0fc1a9b35fc2d",volume:1,weight:1},{name:"music/game/creative/biome_fest",hash:"741249a89e97577f7a5acf30ece523fde0042650",volume:1,weight:1},{name:"music/game/creative/blind_spots",hash:"37ca3a11409c7a70d81499cfd34c37b2b982239c",volume:1,weight:1},{name:"music/game/creative/dreiton",hash:"2382caaea57324875b9873cf1d93c5b3ad28f547",volume:1,weight:1},{name:"music/game/creative/haunt_muskie",hash:"0824e1e9c8faa785a8fe975421fae67c651b7333",volume:1,weight:1},{name:"music/game/creative/taswell",hash:"4b84efdf7e8a4e45279bfe841ac98ba46c4cc5e0",volume:1,weight:1}]},l0=o0,c0="https://resources.download.minecraft.net",Ya={event:"music.creative",minDelay:12e3,maxDelay:24e3},u0=100,Bc=.01,wo=20,d0=wo,zc="minicraft.music.nextSongDelay",Hc="minicraft.music.volume",h0=.5,Gc=i=>{try{const e=localStorage.getItem(i);if(e===null)return null;const t=Number(e);return Number.isFinite(t)?t:null}catch{return null}},$c=(i,e)=>{try{localStorage.setItem(i,String(e))}catch{}},Vc=(i,e)=>i+Math.floor(Math.random()*(e-i+1)),Ao=i=>{const e=l0[i],t=e.reduce((r,o)=>r+o.weight,0);let n=Math.floor(Math.random()*t);for(const r of e)if(n-=r.weight,n<0)return"event"in r?Ao(r.event):r;const s=e[e.length-1];return"event"in s?Ao(s.event):s};class f0{constructor(){T(this,"current",null);T(this,"currentId",0);T(this,"currentVolume",1);T(this,"currentGain",0);T(this,"targetGain",1);T(this,"paused",!1);T(this,"muted",!1);T(this,"nextSongDelay");T(this,"tickAccumulator",0);T(this,"unlocked",!1);T(this,"sinceSave",0);T(this,"musicVolume",Gc(Hc)??h0);T(this,"nowPlaying","");const e=Gc(zc);this.nextSongDelay=e===null?u0:e<0?Vc(Ya.minDelay,Ya.maxDelay):Math.floor(e);const t=n=>{n instanceof KeyboardEvent&&n.key==="Escape"||(this.unlocked=!0,window.removeEventListener("pointerdown",t),window.removeEventListener("keydown",t))};window.addEventListener("pointerdown",t),window.addEventListener("keydown",t),window.addEventListener("pagehide",()=>this.save())}get volume(){return this.musicVolume}setVolume(e){this.musicVolume=Math.min(1,Math.max(0,e)),$c(Hc,this.musicVolume),this.applyVolume()}setMuted(e){this.muted=e,this.targetGain=e?0:1}update(e){if(this.unlocked)for(this.tickAccumulator+=Math.min(e,1);this.tickAccumulator>=1/wo;)this.tickAccumulator-=1/wo,this.muted?this.fade():this.tick(Ya)}tick(e){this.current?this.fade():this.nextSongDelay===Number.MAX_SAFE_INTEGER&&(this.nextSongDelay=Vc(e.minDelay,e.maxDelay)),this.nextSongDelay=Math.min(this.nextSongDelay,e.maxDelay),!this.current&&this.nextSongDelay--<=0&&this.startPlaying(e),++this.sinceSave>=d0&&this.save()}save(){this.sinceSave=0,$c(zc,this.current?-1:this.nextSongDelay)}applyVolume(){this.current&&this.current.volume(this.currentVolume*this.musicVolume*this.currentGain,this.currentId)}fade(){!this.current||this.currentGain===this.targetGain||(this.currentGain=this.currentGain<this.targetGain?Math.min(this.currentGain+Bc,this.targetGain):Math.max(this.currentGain-Bc,this.targetGain),this.applyVolume(),this.currentGain===0&&!this.paused?(this.paused=!0,this.current.pause(this.currentId)):this.currentGain>0&&this.paused&&(this.paused=!1,this.current.play(this.currentId)))}startPlaying(e){const t=Ao(e.event);this.nowPlaying=t.name.split("/").pop()??t.name,this.currentVolume=t.volume,this.currentGain=0,this.paused=!1,this.current=new ra.Howl({src:[`${c0}/${t.hash.slice(0,2)}/${t.hash}`],format:["ogg"],html5:!0,volume:0,onend:()=>this.stop(),onloaderror:()=>this.stop(),onplayerror:()=>this.stop()}),this.currentId=this.current.play(),this.nextSongDelay=Number.MAX_SAFE_INTEGER,this.save()}stop(){this.current&&(this.current.unload(),this.current=null,this.nowPlaying="")}}const qr=["grass_side","grass","dirt","stone","coal_ore","iron_ore","bedrock","oak_log_side","oak_log_top","leaves","tall_grass","flower_rose","flower_dandelion","redstone_lamp","stonebrick","sand","snow","water","lava","sandstone_top","sandstone_side","gravel","snow_grass_side","spruce_log_side","spruce_log_top","spruce_leaves","birch_log_side","birch_log_top","birch_leaves","cactus_side","cactus_top","dead_bush","gold_ore","diamond_ore"],xr=i=>qr.indexOf(i);var aa=(i=>(i[i.None=0]="None",i[i.Cube=1]="Cube",i[i.Cross=2]="Cross",i[i.Fluid=3]="Fluid",i[i.Box=4]="Box",i))(aa||{});const hd=[0,0,0,1,1,1],p0=2/16,fd=i=>{if(typeof i=="string"){const s=xr(i);return[s,s,s,s,s,s]}const e=xr(i.side),t=xr(i.top),n=xr(i.bottom??i.top);return[e,e,t,n,e,e]},mt=(i,e,t,n,s,r={})=>({id:i,name:e,geometry:1,layer:0,opaque:!0,passable:!1,replaceable:!1,box:hd,fluid:!1,fluidSource:i,fluidLevel:0,fluidFalling:!1,emissive:!1,lightEmission:0,lightOpacity:15,cullSelf:!0,faces:fd(t),uiTexture:n,sound:s,...r}),Wc=(i,e,t,n,s,r={})=>mt(i,e,t,"",s,{geometry:4,layer:1,opaque:!1,box:n,lightOpacity:0,cullSelf:!1,...r}),Za=(i,e,t,n)=>mt(i,e,t,n,"grass",{layer:1,opaque:!1,lightOpacity:1,cullSelf:!1}),Xc=(i,e,t,n,s={})=>mt(i,e,t,n,"stone",{geometry:3,layer:2,opaque:!1,passable:!0,replaceable:!0,fluid:!0,lightOpacity:2,cullSelf:!0,...s}),qc=(i,e)=>{const t=[];for(let n=0;n<=1;n++)for(let s=1;s<=Io;s++)t.push({...i,id:e+(s-1)+(n?Tu:0),name:`flowing_${i.name}`,fluidSource:i.id,fluidLevel:s,fluidFalling:n===1,uiTexture:""});return t},m0=[2/16,0,2/16,14/16,13/16,14/16],Yc=[5/16,0,5/16,11/16,10/16,11/16],br=(i,e,t,n,s=m0)=>({id:i,name:e,geometry:2,layer:1,opaque:!1,passable:!0,replaceable:!0,box:s,fluid:!1,fluidSource:i,fluidLevel:0,fluidFalling:!1,emissive:!1,lightEmission:0,lightOpacity:0,cullSelf:!1,faces:fd(t),uiTexture:n,sound:"grass"}),g0=[{id:j.Air,name:"air",geometry:0,layer:0,opaque:!1,passable:!0,replaceable:!0,box:hd,fluid:!1,fluidSource:j.Air,fluidLevel:0,fluidFalling:!1,emissive:!1,lightEmission:0,lightOpacity:0,cullSelf:!0,faces:[0,0,0,0,0,0],uiTexture:"",sound:"stone"},mt(j.Grass,"grass",{side:"grass_side",top:"grass",bottom:"dirt"},"","grass"),mt(j.Dirt,"dirt","dirt","","gravel"),mt(j.Stone,"stone","stone","","stone"),mt(j.CoalOre,"coal_ore","coal_ore","","stone"),mt(j.IronOre,"iron_ore","iron_ore","","stone"),mt(j.Bedrock,"bedrock","bedrock","","stone"),mt(j.OakLog,"oak_log",{side:"oak_log_side",top:"oak_log_top"},"","wood"),Za(j.Leaves,"leaves","leaves",""),br(j.TallGrass,"tall_grass","tall_grass",""),br(j.FlowerRose,"flower_rose","flower_rose","",Yc),br(j.FlowerDandelion,"flower_dandelion","flower_dandelion","",Yc),mt(j.RedstoneLamp,"redstone_lamp","redstone_lamp","","glass",{emissive:!0,lightEmission:15}),mt(j.StoneBrick,"stone_brick","stonebrick","","stone"),Xc(j.Water,"water","water",""),Xc(j.Lava,"lava","lava","",{emissive:!0,lightEmission:15,lightOpacity:15}),mt(j.Sand,"sand","sand","","sand"),mt(j.Sandstone,"sandstone",{side:"sandstone_side",top:"sandstone_top"},"","stone"),mt(j.Gravel,"gravel","gravel","","gravel"),mt(j.SnowGrass,"snow_grass",{side:"snow_grass_side",top:"snow",bottom:"dirt"},"","grass"),mt(j.Snow,"snow","snow","","snow"),mt(j.SpruceLog,"spruce_log",{side:"spruce_log_side",top:"spruce_log_top"},"","wood"),Za(j.SpruceLeaves,"spruce_leaves","spruce_leaves",""),mt(j.BirchLog,"birch_log",{side:"birch_log_side",top:"birch_log_top"},"","wood"),Za(j.BirchLeaves,"birch_leaves","birch_leaves",""),Wc(j.Cactus,"cactus",{side:"cactus_side",top:"cactus_top"},[1/16,0,1/16,15/16,1,15/16],"cloth",{cullSelf:!0}),Wc(j.SnowLayer,"snow_layer","snow",[0,0,0,1,p0,1],"snow",{replaceable:!0}),br(j.DeadBush,"dead_bush","dead_bush",""),mt(j.GoldOre,"gold_ore","gold_ore","","stone"),mt(j.DiamondOre,"diamond_ore","diamond_ore","","stone")],ri=[];for(const i of g0)ri[i.id]=i;for(const i of[...qc(ri[j.Water],j.FlowingWater),...qc(ri[j.Lava],j.FlowingLava)])ri[i.id]=i;const Xe=i=>ri[i]??ri[0],yr=(i,e,t=!1)=>{if(e<=0&&!t)return i;const n=i===j.Lava?j.FlowingLava:j.FlowingWater,s=Math.min(Math.max(e,1),Io);return n+(s-1)+(t?Tu:0)},Zc=i=>i.fluidFalling?8/9:1-(i.fluidLevel+1)/9,Dt=16,_0=10,v0=i=>new Promise((e,t)=>{const n=new Image;n.onload=()=>e(n),n.onerror=()=>t(new Error(`Failed to load texture ${i}`)),n.src=i});async function x0(){const i=await Promise.all(qr.map(a=>v0(`textures/${a}.png`))),e=document.createElement("canvas"),t=e.getContext("2d",{willReadFrequently:!0});if(!t)throw new Error("2D canvas context unavailable");const n=i.map(a=>{const c=a.width/Dt,h=Math.max(1,Math.floor(a.height/a.width));e.width=Dt,e.height=Dt*h,t.clearRect(0,0,e.width,e.height),t.drawImage(a,0,0,a.width/c,a.height/c);const g=[];for(let _=0;_<h;_++)g.push(t.getImageData(0,_*Dt,Dt,Dt));return g}),s=[],r=n.map(a=>a[0]);n.forEach((a,c)=>{a.length<2||(s.push({layer:c,first:r.length,frames:a.length,fps:_0}),r.push(...a))});const o=Dt*Dt*4,l=new Uint8Array(o*r.length),u=Dt*4;r.forEach((a,c)=>{for(let h=0;h<Dt;h++){const g=h*u,_=c*o+(Dt-1-h)*u;l.set(a.data.subarray(g,g+u),_)}});const d=new Bo(l,Dt,Dt,r.length);d.format=ln,d.type=Un,d.colorSpace=yt,d.wrapS=Ls,d.wrapT=Ls,d.magFilter=bt,d.minFilter=Nr,d.generateMipmaps=!0,d.needsUpdate=!0;const f=new Map;return qr.forEach((a,c)=>f.set(a,n[c][0])),{array:d,animations:s,icons:f}}const pi=64;function b0(i,e){const t=document.createElement("canvas");t.width=pi,t.height=pi;const n=t.getContext("2d");if(!n)return"";n.imageSmoothingEnabled=!1;const s=(c,h)=>{const g=e.get(qr[c]),_=document.createElement("canvas");_.width=Dt,_.height=Dt;const m=_.getContext("2d");if(!m||!g)return _;const p=new ImageData(new Uint8ClampedArray(g.data),Dt);for(let x=0;x<p.data.length;x+=4)p.data[x]*=h,p.data[x+1]*=h,p.data[x+2]*=h;return m.putImageData(p,0,0),_};if(i.geometry===aa.Cross)return n.drawImage(s(i.faces[0],1),4,4,pi-8,pi-8),t.toDataURL();const r=pi/(Math.SQRT2/2+Math.cos(Math.PI/6)),o=r/Math.SQRT2,l=o/2,u=r*Math.cos(Math.PI/6),d=pi/2,f=(pi-2*l-u)/2,a=Dt;return n.save(),n.setTransform(o/a,l/a,-o/a,l/a,d,f),n.drawImage(s(i.faces[2],1),0,0),n.restore(),n.save(),n.setTransform(o/a,l/a,0,u/a,d-o,f+l),n.drawImage(s(i.faces[1],.8),0,0),n.restore(),n.save(),n.setTransform(o/a,-l/a,0,u/a,d,f+2*l),n.drawImage(s(i.faces[4],.6),0,0),n.restore(),t.toDataURL()}function y0(i){for(const e of ri)!e||e.geometry===aa.None||e.fluidLevel>0||e.fluidFalling||(e.uiTexture=b0(e,i))}const jc=(i,e,t,n)=>(t*i.width+n)*i.width+e,Kc=(i,e,t,n)=>e>=0&&e<i.width&&t>=0&&t<i.height&&n>=0&&n<i.width,ja=(i,e)=>(e+1)*3+(i+1),Sr=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]],S0=new Uint8Array(256),M0=new Uint8Array(256),E0=new Uint8Array(256);for(let i=0;i<256;i++){const e=ri[i];e&&(S0[i]=e.lightOpacity,M0[i]=e.lightEmission,E0[i]=e.opaque?1:0)}const w0=16,Jc=4,A0=`
  in float aLayer;
  in float aFlags;
  in vec2 aLight;

  out vec2 vUv;
  out float vLayer;
  out float vShade;
  out float vEmissive;
  out vec2 vLight;
  out vec3 vViewPos;
  out vec3 vWorldPos;

  uniform float uTime;
  // (base layer, first frame layer, frame count, fps) per animated texture
  uniform vec4 uAnim[MAX_ANIMATIONS];

  // Per-face directional shading: +X, -X, +Y, -Y, +Z, -Z
  const float FACE_SHADE[6] = float[6](0.6, 0.6, 1.0, 0.5, 0.8, 0.8);

  void main() {
    vUv = uv / UV_SCALE;
    vLayer = aLayer;
    for (int i = 0; i < MAX_ANIMATIONS; i++) {
      if (uAnim[i].z > 0.0 && abs(aLayer - uAnim[i].x) < 0.5) {
        float frame = mod(floor(uTime * uAnim[i].w), uAnim[i].z);
        vLayer = uAnim[i].y + frame;
      }
    }
    vLight = aLight;
    int flags = int(aFlags + 0.5);
    // Ambient occlusion: 0..3 -> 0.4..1.0
    float ao = 0.4 + float((flags >> 4) & 3) * 0.2;
    vShade = FACE_SHADE[flags & 7] * ao;
    vEmissive = float((flags >> 3) & 1);

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPos = mvPosition.xyz;
    vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`,T0=`
  layout(location = 0) out highp vec4 pc_fragColor;
  #define gl_FragColor pc_fragColor

  uniform sampler2DArray uAtlas;
  uniform float uSunLight;
  uniform bool uWireframe;
  uniform float uAlpha;
  uniform vec3 uFogColor;
  // x: start distance, y: end distance, z: 1 = cylindrical (horizontal
  // distance, so terrain fades at the render distance regardless of height),
  // 0 = spherical (underwater)
  uniform vec3 uFog;

  in vec2 vUv;
  in float vLayer;
  in float vShade;
  in float vEmissive;
  in vec2 vLight;
  in vec3 vViewPos;
  in vec3 vWorldPos;

  // Minecraft's light-level brightness curve: 0 -> 0, 0.5 -> 0.2, 1 -> 1
  float brightness(float level) {
    return level / (4.0 - 3.0 * level);
  }

  // Day/night lightmap: cool sky light scaled by the sun, warm block light
  vec3 lightmap(float sky, float block) {
    float skyB = brightness(sky) * (uSunLight * 0.8 + 0.2);
    float blockB = brightness(block);
    vec3 skyColor = mix(vec3(0.45, 0.55, 1.0), vec3(1.0), uSunLight);
    vec3 blockColor = vec3(1.0, blockB * 0.6 + 0.4, blockB * blockB * 0.6 + 0.4);
    vec3 c = skyB * skyColor + blockB * blockColor;
    return clamp(c, 0.0, 1.0) * 0.96 + 0.03;
  }

  void main() {
    vec4 texel = uWireframe
      ? vec4(1.0)
      : texture(uAtlas, vec3(vUv, vLayer));
    #ifdef CUTOUT
      if (texel.a < 0.5) discard;
    #endif

    vec3 light = lightmap(vLight.x, vLight.y) * vShade;
    light = max(light, vec3(vEmissive));
    #ifdef TRANSLUCENT
      // Emissive liquids (lava) render solid
      gl_FragColor = vec4(texel.rgb * light, mix(uAlpha, 1.0, vEmissive));
    #else
      gl_FragColor = vec4(texel.rgb * light, 1.0);
    #endif

    float dist = mix(
      length(vViewPos),
      length(vWorldPos.xz - cameraPosition.xz),
      uFog.z
    );
    float fog = smoothstep(uFog.x, uFog.y, dist);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, uFogColor, fog);
    #include <colorspace_fragment>
  }
`;class C0{constructor(e){T(this,"uniforms");T(this,"opaque");T(this,"cutout");T(this,"translucent");const t=Array.from({length:Jc},(s,r)=>{const o=e.animations[r];return o?new ot(o.layer,o.first,o.frames,o.fps):new ot(-1,0,0,0)});this.uniforms={uAtlas:{value:e.array},uSunLight:{value:1},uWireframe:{value:!1},uTime:{value:0},uAlpha:{value:.72},uAnim:{value:t},uFogColor:{value:new be(12638463)},uFog:{value:new P(80,124,1)}};const n=s=>new jt({glslVersion:Ds,vertexShader:A0,fragmentShader:T0,uniforms:{...this.uniforms},defines:{MAX_ANIMATIONS:Jc,UV_SCALE:w0.toFixed(1),...s==="cutout"?{CUTOUT:""}:s==="translucent"?{TRANSLUCENT:""}:{}},side:s==="opaque"?On:qt,transparent:s==="translucent",depthWrite:!0});this.opaque=n("opaque"),this.cutout=n("cutout"),this.translucent=n("translucent")}get all(){return[this.opaque,this.cutout,this.translucent]}set sunLight(e){this.uniforms.uSunLight.value=e}setFog(e,t,n,s){this.uniforms.uFogColor.value.copy(e),this.uniforms.uFog.value.set(t,n,s?1:0)}set time(e){this.uniforms.uTime.value=e}set wireframe(e){this.uniforms.uWireframe.value=e;for(const t of this.all)t.wireframe=e}}const es=12,L0=4,nn=256,Mr=es*nn,ts=32,Qc=nn/ts,Ka=ts*es,R0=.03*20,eu=192,P0=1,D0=.7,tu=.9,nu=.8,iu=`
  attribute float shade;
  varying float vShade;
  varying vec3 vWorldPos;
  void main() {
    vShade = shade;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,su=`
  uniform vec3 uColor;
  uniform vec3 uFogColor;
  uniform vec2 uFog;
  varying float vShade;
  varying vec3 vWorldPos;
  void main() {
    float dist = length(vWorldPos.xz - cameraPosition.xz);
    float fog = smoothstep(uFog.x, uFog.y, dist);
    vec3 c = mix(uColor * vShade, uFogColor, fog);
    // RenderType.clouds draws at alpha 0.8
    gl_FragColor = vec4(c, 0.8 * (1.0 - fog));
    #include <colorspace_fragment>
  }
`;class I0{constructor(){T(this,"group",new ei);T(this,"depthMaterial");T(this,"colorMaterial");T(this,"sections",[]);T(this,"fogEnd",400);T(this,"uniforms",{uColor:{value:new be(1,1,1)},uFogColor:{value:new be},uFog:{value:new Ye(200,400)}});this.depthMaterial=new jt({vertexShader:iu,fragmentShader:su,uniforms:this.uniforms,colorWrite:!1,side:qt}),this.colorMaterial=new jt({vertexShader:iu,fragmentShader:su,uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:qt}),new cd().load("textures/environment/clouds.png",e=>this.build(e))}build(e){const t=document.createElement("canvas");t.width=nn,t.height=nn;const n=t.getContext("2d");if(!n)return;n.drawImage(e,0,0,nn,nn);const s=n.getImageData(0,0,nn,nn).data,r=(o,l)=>s[((l+nn)%nn*nn+(o+nn)%nn)*4+3]>0;for(let o=0;o<Qc;o++)for(let l=0;l<Qc;l++){const u=this.buildSection(r,l*ts,o*ts);if(!u)continue;const d=new Lt(u,this.depthMaterial);d.renderOrder=1;const f=new Lt(u,this.colorMaterial);f.renderOrder=2,this.group.add(d,f),this.sections.push({x:l*Ka,z:o*Ka,depth:d,color:f})}}buildSection(e,t,n){const s=[],r=[],o=[],l=(d,f,a,c,h)=>{const g=s.length/3;s.push(...d,...f,...a,...c),r.push(h,h,h,h),o.push(g,g+1,g+2,g,g+2,g+3)};for(let d=n;d<n+ts;d++)for(let f=t;f<t+ts;f++){if(!e(f,d))continue;const a=(f-t)*es,c=a+es,h=(d-n)*es,g=h+es,_=0,m=L0;l([a,m,h],[a,m,g],[c,m,g],[c,m,h],P0),l([a,_,h],[c,_,h],[c,_,g],[a,_,g],D0),e(f-1,d)||l([a,_,h],[a,_,g],[a,m,g],[a,m,h],tu),e(f+1,d)||l([c,_,g],[c,_,h],[c,m,h],[c,m,g],tu),e(f,d-1)||l([c,_,h],[a,_,h],[a,m,h],[c,m,h],nu),e(f,d+1)||l([a,_,g],[c,_,g],[c,m,g],[a,m,g],nu)}if(o.length===0)return null;const u=new Bt;return u.setAttribute("position",new lt(s,3)),u.setAttribute("shade",new lt(r,1)),u.setIndex(o),u.computeBoundingSphere(),u}setFog(e,t,n){this.uniforms.uFogColor.value.copy(e),this.uniforms.uFog.value.set(t,n),this.fogEnd=n}update(e,t,n){const s=mn.clamp(Math.cos(t*2*Math.PI)*2+.5,0,1);this.uniforms.uColor.value.setRGB(s*.9+.1,s*.9+.1,s*.85+.15);const r=-e*R0,o=Ka/2,l=this.fogEnd+o*Math.SQRT2;for(const u of this.sections){const d=r+u.x,f=d+Mr*Math.round((n.x-d-o)/Mr),a=u.z+Mr*Math.round((n.z-u.z-o)/Mr),c=Math.hypot(f+o-n.x,a+o-n.z)<l;u.depth.visible=c,u.color.visible=c,c&&(u.depth.position.set(f,eu,a),u.color.position.set(f,eu,a))}}}const Ut=1e-7,U0=new Vs({color:16711680,transparent:!0,opacity:.2}),ge=class ge{constructor(e){T(this,"accumulator",0);T(this,"helpers");this.helpers=new ei,this.helpers.visible=!1,e.add(this.helpers)}update(e,t,n){for(this.accumulator+=Math.min(e,ge.MAX_FRAME_TIME);this.accumulator>=ge.TICK;)this.tick(t,n),this.accumulator-=ge.TICK;t.interpolate(this.accumulator/ge.TICK),t.update(e,n),this.helpers.visible&&this.updateHelpers(t,n)}tick(e,t){if(e.beginTick(),e.tickSwing(),this.sampleFluid(e,t,e.getBox()),e.tickInput(),e.flying){this.travelFlying(e,t,e.moveInput()),e.tickSprint();return}e.jumping&&(e.inFluid&&e.fluidDepth>ge.SWIM_DEPTH?e.velocity.y+=ge.SWIM_UP_ACCELERATION:e.onGround&&e.jumpCooldown===0&&this.jump(e)),e.jumpCooldown>0&&e.jumpCooldown--;const n=e.moveInput();e.inFluid?this.travelInFluid(e,t,n):this.travelOnLand(e,t,n),e.tickSprint(),e.tickStepSounds(this.blockUnderneath(e,t))}jump(e){if(e.velocity.y=ge.JUMP_VELOCITY,e.isSprinting){const t=e.yaw;e.velocity.x-=Math.sin(t)*ge.SPRINT_JUMP_BOOST,e.velocity.z-=Math.cos(t)*ge.SPRINT_JUMP_BOOST}e.jumpCooldown=ge.JUMP_COOLDOWN}travelFlying(e,t,n){const s=e.velocity,r=(e.ascending?1:0)-(e.descending?1:0);r!==0&&(s.y+=r*ge.FLY_VERTICAL_ACCELERATION);const o=ge.FLY_SPEED*(e.isSprinting?2:1);this.accelerate(e,n,o),this.move(e,t),e.onGround&&e.descending&&(e.flying=!1),s.x*=ge.AIR_FRICTION,s.z*=ge.AIR_FRICTION,s.y*=ge.FLY_VERTICAL_FRICTION}travelOnLand(e,t,n){const s=e.onGround;let r;if(s){const u=ge.GROUND_SLIPPERINESS;r=ge.BASE_SPEED*e.speedMultiplier()*(.21600002/(u*u*u))}else r=e.isSprinting?ge.SPRINT_AIR_ACCELERATION:ge.AIR_ACCELERATION;this.accelerate(e,n,r),this.move(e,t);const o=e.velocity;o.y=(o.y-ge.GRAVITY)*ge.VERTICAL_DRAG;const l=s?ge.GROUND_SLIPPERINESS*ge.AIR_FRICTION:ge.AIR_FRICTION;o.x*=l,o.z*=l}travelInFluid(e,t,n){const s=e.inLava?ge.LAVA_FRICTION:ge.WATER_FRICTION;this.accelerate(e,n,ge.FLUID_ACCELERATION);const r=e.pos.y;this.move(e,t);const o=e.velocity;if(o.x*=s,o.z*=s,o.y=o.y*s-ge.FLUID_GRAVITY,e.horizontalCollision){const l=e.getBox(),u=o.y-(e.pos.y-r);if(this.isFree(t,_n(l,o.x,u+ge.STEP_HEIGHT,o.z))){const f=e.fluidDepth<ge.SWIM_DEPTH+.2&&this.isFree(t,_n(l,o.x,u+1,o.z));o.y=f?Math.max(o.y,ge.JUMP_VELOCITY):ge.FLUID_CLIMB_VELOCITY}}}accelerate(e,t,n){let s=t.lengthSq();if(s<1e-7)return;s>1&&(t.normalize(),s=1);const r=e.yaw,o=Math.sin(r),l=Math.cos(r);e.velocity.x+=(t.x*l-t.y*o)*n,e.velocity.z+=(-t.x*o-t.y*l)*n}move(e,t){const n=e.velocity;let s=n.x;const r=n.y;let o=n.z;const l=e.getBox();if(e.isSneaking&&e.onGround&&r<=0){const c=this.backOffFromEdge(t,l,s,o);s=c.x,o=c.y}let u=this.collide(t,l,s,r,o);const d=e.onGround||r!==u.dy&&r<0;if((s!==0&&s!==u.dx||o!==0&&o!==u.dz)&&d){const c=ge.STEP_HEIGHT;let h=this.collide(t,l,s,c,o);const g=this.collide(t,l,0,c,0);if(g.dy<c){const _=this.collide(t,_n(l,0,g.dy,0),s,0,o),m={dx:_.dx,dy:g.dy,dz:_.dz};Er(m)>Er(h)&&(h=m)}if(Er(h)>Er(u)){const _=this.collide(t,_n(l,h.dx,h.dy,h.dz),0,r-h.dy,0);u={dx:h.dx,dy:h.dy+_.dy,dz:h.dz}}}e.pos.x+=u.dx,e.pos.y+=u.dy,e.pos.z+=u.dz,e.horizontalCollision=s!==0&&Math.abs(s-u.dx)>Ut||o!==0&&Math.abs(o-u.dz)>Ut;const a=r!==u.dy;e.onGround=a&&r<0,e.horizontalCollision&&(s!==u.dx&&(n.x=0),o!==u.dz&&(n.z=0)),a&&(n.y=0)}backOffFromEdge(e,t,n,s){const o=(u,d)=>!this.isFree(e,_n(t,u,-ge.STEP_HEIGHT,d)),l=u=>Math.abs(u)<.05?0:u-Math.sign(u)*.05;for(;n!==0&&!o(n,0);)n=l(n);for(;s!==0&&!o(0,s);)s=l(s);for(;n!==0&&s!==0&&!o(n,s);)n=l(n),s=l(s);return new Ye(n,s)}collide(e,t,n,s,r){const o=this.collisionBoxes(e,N0(t,n,s,r));let l=t;s!==0&&(s=wr(o,l,s,1),l=_n(l,0,s,0));const u=Math.abs(r)>Math.abs(n);return u&&r!==0&&(r=wr(o,l,r,2),l=_n(l,0,0,r)),n!==0&&(n=wr(o,l,n,0),l=_n(l,n,0,0)),!u&&r!==0&&(r=wr(o,l,r,2)),{dx:n,dy:s,dz:r}}collisionBoxes(e,t){const n=[],s=Math.floor(t.minX),r=Math.floor(t.maxX),o=Math.floor(t.minY),l=Math.floor(t.maxY),u=Math.floor(t.minZ),d=Math.floor(t.maxZ);for(let f=o;f<=l;f++)for(let a=u;a<=d;a++)for(let c=s;c<=r;c++){const h=e.getBlock(c,f,a);if(h===void 0){f>=0&&f<e.chunkSize.height&&n.push(F0(c,f,a));continue}const g=Xe(h);if(g.passable)continue;const[_,m,p,x,v,M]=g.box;n.push({minX:c+_,minY:f+m,minZ:a+p,maxX:c+x,maxY:f+v,maxZ:a+M})}return n}isFree(e,t){const n=this.collisionBoxes(e,t);for(const s of n)if(To(s,t))return!1;return!0}sampleFluid(e,t,n){const s=_n(n,0,0,0);s.minX+=.001,s.minY+=.001,s.minZ+=.001,s.maxX-=.001,s.maxY-=.001,s.maxZ-=.001;let r=0,o=!1,l=!1;for(let f=Math.floor(s.minY);f<=Math.floor(s.maxY);f++)for(let a=Math.floor(s.minZ);a<=Math.floor(s.maxZ);a++)for(let c=Math.floor(s.minX);c<=Math.floor(s.maxX);c++){const h=t.getBlock(c,f,a);if(h===void 0)continue;const g=Xe(h);if(!g.fluid)continue;const _=t.getBlock(c,f+1,a),m=_!==void 0&&Xe(_).fluid&&Xe(_).fluidSource===g.fluidSource,p=f+(m?1:Zc(g));p<s.minY||(r=Math.max(r,p-s.minY),g.fluidSource===j.Lava?o=!0:l=!0)}e.inFluid=l||o,e.inLava=o,e.fluidDepth=r;const u=e.pos.y+e.eyeHeight,d=t.getBlock(Math.floor(e.pos.x),Math.floor(u),Math.floor(e.pos.z));if(d!==void 0&&Xe(d).fluid){const f=Xe(d),a=t.getBlock(Math.floor(e.pos.x),Math.floor(u)+1,Math.floor(e.pos.z)),c=a!==void 0&&Xe(a).fluid,h=Math.floor(u)+(c?1:Zc(f));e.eyeSubmerged=u<h}else e.eyeSubmerged=!1}blockUnderneath(e,t){return t.getBlock(Math.floor(e.pos.x),Math.floor(e.pos.y-.01),Math.floor(e.pos.z))??j.Air}updateHelpers(e,t){this.helpers.clear();const n=e.getBox(),s=_n(n,0,-.05,0);s.minX-=.05,s.minZ-=.05,s.maxX+=.05,s.maxZ+=.05;for(const r of this.collisionBoxes(t,s)){if(!To(r,s))continue;const o=new Lt(new oi(r.maxX-r.minX+.002,r.maxY-r.minY+.002,r.maxZ-r.minZ+.002),U0);o.position.set((r.minX+r.maxX)/2,(r.minY+r.maxY)/2,(r.minZ+r.maxZ)/2),this.helpers.add(o)}}};T(ge,"TICK_RATE",20),T(ge,"TICK",1/ge.TICK_RATE),T(ge,"MAX_FRAME_TIME",.25),T(ge,"GRAVITY",.08),T(ge,"VERTICAL_DRAG",.98),T(ge,"AIR_FRICTION",.91),T(ge,"GROUND_SLIPPERINESS",.6),T(ge,"BASE_SPEED",.1),T(ge,"SPRINT_MULTIPLIER",1.3),T(ge,"SNEAK_MULTIPLIER",.3),T(ge,"AIR_ACCELERATION",.02),T(ge,"SPRINT_AIR_ACCELERATION",.026),T(ge,"JUMP_VELOCITY",.42),T(ge,"SPRINT_JUMP_BOOST",.2),T(ge,"JUMP_COOLDOWN",10),T(ge,"STEP_HEIGHT",.6),T(ge,"FLUID_ACCELERATION",.02),T(ge,"WATER_FRICTION",.8),T(ge,"LAVA_FRICTION",.5),T(ge,"FLUID_GRAVITY",.005),T(ge,"SWIM_UP_ACCELERATION",.04),T(ge,"SWIM_DEPTH",.4),T(ge,"FLUID_CLIMB_VELOCITY",.3),T(ge,"FLY_SPEED",.05),T(ge,"FLY_VERTICAL_ACCELERATION",ge.FLY_SPEED*3),T(ge,"FLY_VERTICAL_FRICTION",.6);let at=ge;const Er=i=>i.dx*i.dx+i.dz*i.dz;function wr(i,e,t,n){for(const s of i){if(n!==0&&!(s.maxX>e.minX+Ut&&s.minX<e.maxX-Ut)||n!==1&&!(s.maxY>e.minY+Ut&&s.minY<e.maxY-Ut)||n!==2&&!(s.maxZ>e.minZ+Ut&&s.minZ<e.maxZ-Ut))continue;const[r,o,l,u]=n===0?[s.minX,s.maxX,e.minX,e.maxX]:n===1?[s.minY,s.maxY,e.minY,e.maxY]:[s.minZ,s.maxZ,e.minZ,e.maxZ];if(t>0&&r>=u-Ut?t=Math.min(t,r-u):t<0&&o<=l+Ut&&(t=Math.max(t,o-l)),Math.abs(t)<Ut)return 0}return t}function _n(i,e,t,n){return{minX:i.minX+e,minY:i.minY+t,minZ:i.minZ+n,maxX:i.maxX+e,maxY:i.maxY+t,maxZ:i.maxZ+n}}function N0(i,e,t,n){return{minX:Math.min(i.minX,i.minX+e),minY:Math.min(i.minY,i.minY+t),minZ:Math.min(i.minZ,i.minZ+n),maxX:Math.max(i.maxX,i.maxX+e),maxY:Math.max(i.maxY,i.maxY+t),maxZ:Math.max(i.maxZ,i.maxZ+n)}}function F0(i,e,t){return{minX:i,minY:e,minZ:t,maxX:i+1,maxY:e+1,maxZ:t+1}}function To(i,e){return i.minX<e.maxX-Ut&&i.maxX>e.minX+Ut&&i.minY<e.maxY-Ut&&i.maxY>e.minY+Ut&&i.minZ<e.maxZ-Ut&&i.maxZ>e.minZ+Ut}const O0=5;class k0{constructor(e){T(this,"mining",!1);T(this,"queued",!1);T(this,"delay",0);T(this,"accumulator",0);T(this,"canBreak",()=>!0);T(this,"onBroken",()=>{});this.particles=e}start(){this.mining=!0,this.queued=!0}stop(){this.mining=!1}update(e,t,n){for(this.accumulator+=Math.min(e,at.MAX_FRAME_TIME);this.accumulator>=at.TICK;)this.accumulator-=at.TICK,this.tick(t,n)}tick(e,t){if(this.delay>0&&this.delay--,!this.mining&&!this.queued)return;const n=e.selectedCoords,s=n?t.getBlock(n.x,n.y,n.z):void 0;if(!n||s===void 0||s===j.Air){this.queued=!1;return}if(e.swing(),!(this.delay>0)){if(this.delay=O0,this.queued=!1,!this.canBreak(n.x,n.y,n.z,s)){this.mining=!1;return}t.removeBlock(n.x,n.y,n.z)&&(this.particles.burst(n.x,n.y,n.z,s),this.onBroken(n.x,n.y,n.z,s))}}}const ru=70,Ja=Math.PI/180,au=64,Ar={u:40,v:16,w:4,h:12,d:4},B0=[.6,.6,1,.5,.8,.8],z0=`
  in float aLayer;
  in float aShade;
  out vec2 vUv;
  out float vLayer;
  out float vShade;
  void main() {
    vUv = uv;
    vLayer = aLayer;
    vShade = aShade;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,H0=`
  layout(location = 0) out highp vec4 pc_fragColor;
  #define gl_FragColor pc_fragColor
  uniform sampler2DArray uAtlas;
  uniform vec3 uLight;
  in vec2 vUv;
  in float vLayer;
  in float vShade;
  void main() {
    vec4 texel = texture(uAtlas, vec3(vUv, vLayer));
    if (texel.a < 0.5) discard;
    gl_FragColor = vec4(texel.rgb * uLight * vShade, 1.0);
    #include <colorspace_fragment>
  }
`;class Wo{constructor(e){T(this,"scene",new od);T(this,"camera",new sn(ru,1,.05,20));T(this,"arm");T(this,"item");T(this,"light",new P(1,1,1));T(this,"equipProgress",1);T(this,"prevEquipProgress",1);T(this,"renderedBlock",null);T(this,"tickAccumulator",0);const t=new ud().load("entity/steve.png");t.magFilter=bt,t.minFilter=bt,t.colorSpace=yt;const n=new oi(Ar.w/16,Ar.h/16,Ar.d/16);Wo.applySkinUVs(n),this.arm=new Lt(n,new Vs({map:t})),this.arm.matrixAutoUpdate=!1,this.scene.add(this.arm),this.item=new Lt(new Bt,new jt({glslVersion:Ds,vertexShader:z0,fragmentShader:H0,uniforms:{uAtlas:{value:e.array},uLight:{value:this.light}},side:qt})),this.item.matrixAutoUpdate=!1,this.item.visible=!1,this.scene.add(this.item)}static applySkinUVs(e){const{u:t,v:n,w:s,h:r,d:o}=Ar,l=[[t,n+o,o,r],[t+o+s,n+o,o,r],[t+o+s,n,s,o],[t+o,n,s,o],[t+o,n+o,s,r],[t+o+s+o,n+o,s,r]],u=e.attributes.uv;l.forEach(([d,f,a,c],h)=>{[[d,f+c],[d+a,f+c],[d,f],[d+a,f]].forEach(([_,m],p)=>{u.setXY(h*4+p,_/au,1-m/au)})}),u.needsUpdate=!0}buildItem(e){const t=Xe(e),n=[],s=[],r=[],o=[],l=[],u=(f,a,c)=>{const h=n.length/3;f.forEach(([g,_,m],p)=>{n.push(g,_,m),s.push(p===1||p===2?1:0,p>=2?0:1),r.push(a),o.push(c)}),l.push(h,h+1,h+2,h,h+2,h+3)};if(t.geometry===aa.Cross){const f=t.faces[0];u([[0,1,0],[1,1,1],[1,0,1],[0,0,0]],f,1),u([[1,1,0],[0,1,1],[0,0,1],[1,0,0]],f,1)}else{const[f,a,c,h,g,_]=t.box;[[[h,g,c],[h,g,_],[h,a,_],[h,a,c]],[[f,g,_],[f,g,c],[f,a,c],[f,a,_]],[[f,g,c],[h,g,c],[h,g,_],[f,g,_]],[[f,a,_],[h,a,_],[h,a,c],[f,a,c]],[[f,g,_],[h,g,_],[h,a,_],[f,a,_]],[[h,g,c],[f,g,c],[f,a,c],[h,a,c]]].forEach((p,x)=>u(p,t.faces[x],B0[x]))}const d=new Bt;d.setAttribute("position",new lt(n,3)),d.setAttribute("uv",new lt(s,2)),d.setAttribute("aLayer",new lt(r,1)),d.setAttribute("aShade",new lt(o,1)),d.setIndex(l),d.translate(-.5,-.5,-.5),this.item.geometry.dispose(),this.item.geometry=d}tick(e){this.prevEquipProgress=this.equipProgress;const t=e===this.renderedBlock?1:0;this.equipProgress+=mn.clamp(t-this.equipProgress,-.4,.4),this.equipProgress<.1&&e!==this.renderedBlock&&(this.renderedBlock=e,e!==null&&this.buildItem(e))}setLight(e,t){const n=t?1:.35,s=n/(4-3*n)*(e*.8+.2),r=new be(.45,.55,1).lerp(new be(1,1,1),e);this.light.set(Math.min(1,s*r.r)*.96+.03,Math.min(1,s*r.g)*.96+.03,Math.min(1,s*r.b)*.96+.03),this.arm.material.color.setRGB(this.light.x,this.light.y,this.light.z)}precompile(e){this.buildItem(j.Stone),this.item.visible=!0,e.compile(this.scene,this.camera),this.item.visible=!1}update(e,t){for(this.tickAccumulator+=Math.min(e,at.MAX_FRAME_TIME);this.tickAccumulator>=at.TICK;)this.tickAccumulator-=at.TICK,this.tick(t.activeBlockId)}render(e,t,n){const s=this.tickAccumulator/at.TICK,o=1-mn.lerp(this.prevEquipProgress,this.equipProgress,s),l=t.swingProgress(n),u=this.renderedBlock,d=new gt,f=new gt,a=(v,M,w)=>d.multiply(f.makeTranslation(v,M,w)),c=v=>d.multiply(f.makeRotationX(v*Ja)),h=v=>d.multiply(f.makeRotationY(v*Ja)),g=v=>d.multiply(f.makeRotationZ(v*Ja));if(u!==null){const v=Math.sqrt(l);a(-.4*Math.sin(v*Math.PI),.2*Math.sin(v*Math.PI*2),-.2*Math.sin(l*Math.PI)),a(.56,-.52,-.72),a(0,o*-.6,0),h(45);const M=Math.sin(l*l*Math.PI),w=Math.sin(v*Math.PI);h(M*-20),g(w*-20),c(w*-80),d.multiply(f.makeScale(.4,.4,.4)),this.item.matrix.copy(d),this.item.visible=!0,this.arm.visible=!1}else{const v=Math.sqrt(l);a(-.3*Math.sin(v*Math.PI),.4*Math.sin(v*Math.PI*2),-.4*Math.sin(l*Math.PI)),a(.64,-.6,-.72),a(0,o*-.6,0),h(45);const M=Math.sin(l*l*Math.PI),w=Math.sin(v*Math.PI);h(w*70),g(M*-20),a(-1,3.6,3.5),g(120),c(200),h(-135),a(5.6,0,0),a(-5/16,2/16,0),a(-1/16,4/16,0),this.arm.matrix.copy(d),this.arm.visible=!0,this.item.visible=!1}const{width:_,height:m}=e.getSize(new Ye),p=_/m;let x=ru;t.eyeSubmerged&&(x*=60/70),(this.camera.aspect!==p||this.camera.fov!==x)&&(this.camera.aspect=p,this.camera.fov=x,this.camera.updateProjectionMatrix()),e.clearDepth(),e.render(this.scene,this.camera)}}const Pn=class Pn{constructor(){T(this,"slots",new Array(Pn.SIZE).fill(null));T(this,"selected",0)}static creative(e){const t=new Pn;return e.slice(0,Pn.SIZE).forEach((n,s)=>{t.slots[s]=n}),t}get selectedBlock(){return this.slots[this.selected]}select(e){this.selected=(e%Pn.SIZE+Pn.SIZE)%Pn.SIZE}};T(Pn,"SIZE",9);let Yr=Pn;const ou=i=>document.getElementById(i);class G0{renderHotbar(e,t){var n;for(let s=0;s<Yr.SIZE;s++){const r=ou(`toolbar-slot-${s+1}`),o=e.slots[s];if(r){r.style.backgroundImage=o===null?"none":`url('${Xe(o).uiTexture}')`;const l=o===null||!t?null:t(o);r.innerHTML=l===null?"":`<span class="count">${l}</span>`,r.classList.toggle("empty",l===0)}}(n=ou("toolbar"))==null||n.style.setProperty("--selected",`${e.selected}`)}}const Tr=2048,$0=.25,V0=`
  in vec3 iPosition;
  in vec3 iUv;
  in vec2 iExtra;
  out vec3 vUv;
  out float vLight;
  out float vDist;

  void main() {
    // Camera-facing quad like SingleQuadParticle: corners offset in view space
    vec4 mvPosition = modelViewMatrix * vec4(iPosition, 1.0);
    mvPosition.xy += position.xy * iExtra.x;
    vUv = vec3(iUv.xy + uv * PATCH, iUv.z);
    vLight = iExtra.y;
    vDist = length(mvPosition.xyz);
    gl_Position = projectionMatrix * mvPosition;
  }
`,W0=`
  layout(location = 0) out highp vec4 pc_fragColor;
  #define gl_FragColor pc_fragColor
  uniform sampler2DArray uAtlas;
  uniform float uSunLight;
  uniform vec3 uFogColor;
  uniform vec3 uFog;
  in vec3 vUv;
  in float vLight;
  in float vDist;

  void main() {
    vec4 texel = texture(uAtlas, vUv);
    if (texel.a < 0.5) discard;
    // TerrainParticle tints chips to 60% of the block colour
    float light = 0.6 * (0.35 + 0.65 * vLight) * (uSunLight * 0.8 + 0.2);
    vec3 c = texel.rgb * light;
    c = mix(c, uFogColor, smoothstep(uFog.x, uFog.y, vDist));
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }
`;class X0{constructor(e,t){T(this,"mesh");T(this,"geometry");T(this,"positions",new Float32Array(Tr*3));T(this,"uvs",new Float32Array(Tr*3));T(this,"extra",new Float32Array(Tr*2));T(this,"particles",[]);T(this,"accumulator",0);T(this,"uniforms");this.world=t;const n=new ia(1,1);this.geometry=new dd,this.geometry.index=n.index,this.geometry.setAttribute("position",n.attributes.position),this.geometry.setAttribute("uv",n.attributes.uv);for(const[r,o,l]of[["iPosition",this.positions,3],["iUv",this.uvs,3],["iExtra",this.extra,2]]){const u=new $v(o,l);u.setUsage(Mf),this.geometry.setAttribute(r,u)}this.geometry.instanceCount=0,this.uniforms={uAtlas:{value:e.array},uSunLight:{value:1},uFogColor:{value:new be},uFog:{value:new P(80,124,0)}};const s=new jt({glslVersion:Ds,vertexShader:V0,fragmentShader:W0,uniforms:this.uniforms,defines:{PATCH:$0.toFixed(2)},side:qt});this.mesh=new Lt(this.geometry,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}burst(e,t,n,s){const[r,o,l,u,d,f]=Xe(s).box,a=Math.min(1,u-r),c=Math.min(1,d-o),h=Math.min(1,f-l),g=Math.max(2,Math.ceil(a/.25)),_=Math.max(2,Math.ceil(c/.25)),m=Math.max(2,Math.ceil(h/.25)),p=this.skyExposure(e,t,n);for(let x=0;x<g;x++)for(let v=0;v<_;v++)for(let M=0;M<m;M++){const w=(x+.5)/g*a+r,C=(v+.5)/_*c+o,L=(M+.5)/m*h+l;this.spawn(e+w,t+C,n+L,w-.5,C-.5,L-.5,s,p)}}spawn(e,t,n,s,r,o,l,u){if(this.particles.length>=Tr)return;const d=Xe(l),f=()=>Math.random()*2-1;let a=s+f()*.4,c=r+f()*.4,h=o+f()*.4;const g=Math.hypot(a,c,h)||1,_=(Math.random()+Math.random()+1)*.15*.4;a=a/g*_,c=c/g*_+.1,h=h/g*_;const m=this.particles.length;this.particles.push({x:e,y:t,z:n,vx:a,vy:c,vz:h,px:e,py:t,pz:n,life:Math.floor(4/(Math.random()*.9+.1))}),this.uvs[m*3]=Math.random()*3/4,this.uvs[m*3+1]=Math.random()*3/4,this.uvs[m*3+2]=d.faces[0],this.extra[m*2]=.2*(Math.random()*.5+.5),this.extra[m*2+1]=u,this.write(m,1)}skyExposure(e,t,n){const s=Math.floor(e),r=Math.floor(n);for(let o=Math.floor(t)+1;o<this.world.chunkSize.height;o++){const l=this.world.getBlock(s,o,r);if(l!==void 0&&Xe(l).opaque)return .3}return 1}write(e,t){const n=this.particles[e];this.positions[e*3]=n.px+(n.x-n.px)*t,this.positions[e*3+1]=n.py+(n.y-n.py)*t,this.positions[e*3+2]=n.pz+(n.z-n.pz)*t}kill(e){const t=this.particles.length-1;e!==t&&(this.particles[e]=this.particles[t],this.uvs.copyWithin(e*3,t*3,t*3+3),this.extra.copyWithin(e*2,t*2,t*2+2)),this.particles.pop()}setLighting(e,t,n,s){this.uniforms.uSunLight.value=e,this.uniforms.uFogColor.value.copy(t),this.uniforms.uFog.value.set(n,s,0)}update(e){this.accumulator+=Math.min(e,at.MAX_FRAME_TIME);let t=0;for(;this.accumulator>=at.TICK;)this.accumulator-=at.TICK,t++;if(this.particles.length===0){this.geometry.instanceCount=0,this.mesh.visible=!1;return}for(let r=0;r<t;r++)for(let o=this.particles.length-1;o>=0;o--){const l=this.particles[o];--l.life<=0?this.kill(o):this.tick(o,l)}const s=this.accumulator/at.TICK;for(let r=0;r<this.particles.length;r++)this.write(r,s);this.upload()}upload(){const e=this.particles.length;this.geometry.instanceCount=e,this.mesh.visible=e>0;for(const[t,n]of[["iPosition",3],["iUv",3],["iExtra",2]]){const s=this.geometry.getAttribute(t);s.updateRange.offset=0,s.updateRange.count=e*n,s.needsUpdate=!0}}tick(e,t){t.px=t.x,t.py=t.y,t.pz=t.z,t.vy-=.04;const n=this.extra[e*2]/2;let s=!1;const r=t.x+t.vx;this.solid(r+Math.sign(t.vx)*n,t.y,t.z)?t.vx=0:t.x=r;const o=t.z+t.vz;this.solid(t.x,t.y,o+Math.sign(t.vz)*n)?t.vz=0:t.z=o;const l=t.y+t.vy;this.solid(t.x,l-n,t.z)?(t.vy<0&&(s=!0,t.y=Math.floor(l-n)+1+n),t.vy=0):t.y=l,t.vx*=.98,t.vy*=.98,t.vz*=.98,s&&(t.vx*=.7,t.vz*=.7)}solid(e,t,n){const s=this.world.getBlock(Math.floor(e),Math.floor(t),Math.floor(n));return s!==void 0&&!Xe(s).passable}}/**
 * lil-gui
 * https://lil-gui.georgealways.com
 * @version 0.19.1
 * @author George Michael Brower
 * @license MIT
 */class Mn{constructor(e,t,n,s,r="div"){this.parent=e,this.object=t,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(r),this.domElement.classList.add("controller"),this.domElement.classList.add(s),this.$name=document.createElement("div"),this.$name.classList.add("name"),Mn.nextNameID=Mn.nextNameID||0,this.$name.id=`lil-gui-name-${++Mn.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",o=>o.stopPropagation()),this.domElement.addEventListener("keyup",o=>o.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(e){return this._name=e,this.$name.innerHTML=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){const t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.object[this.property]=e,this._callOnChange(),this.updateDisplay(),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class q0 extends Mn{constructor(e,t,n){super(e,t,n,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function Co(i){let e,t;return(e=i.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=i.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=i.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),t?"#"+t:!1}const Y0={isPrimitive:!0,match:i=>typeof i=="string",fromHexString:Co,toHexString:Co},Ns={isPrimitive:!0,match:i=>typeof i=="number",fromHexString:i=>parseInt(i.substring(1),16),toHexString:i=>"#"+i.toString(16).padStart(6,0)},Z0={isPrimitive:!1,match:i=>Array.isArray(i),fromHexString(i,e,t=1){const n=Ns.fromHexString(i);e[0]=(n>>16&255)/255*t,e[1]=(n>>8&255)/255*t,e[2]=(n&255)/255*t},toHexString([i,e,t],n=1){n=255/n;const s=i*n<<16^e*n<<8^t*n<<0;return Ns.toHexString(s)}},j0={isPrimitive:!1,match:i=>Object(i)===i,fromHexString(i,e,t=1){const n=Ns.fromHexString(i);e.r=(n>>16&255)/255*t,e.g=(n>>8&255)/255*t,e.b=(n&255)/255*t},toHexString({r:i,g:e,b:t},n=1){n=255/n;const s=i*n<<16^e*n<<8^t*n<<0;return Ns.toHexString(s)}},K0=[Y0,Ns,Z0,j0];function J0(i){return K0.find(e=>e.match(i))}class Q0 extends Mn{constructor(e,t,n,s){super(e,t,n,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=J0(this.initialValue),this._rgbScale=s,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const r=Co(this.$text.value);r&&this._setValueFromHexString(r)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){const t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class Qa extends Mn{constructor(e,t,n){super(e,t,n,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",s=>{s.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class ex extends Mn{constructor(e,t,n,s,r,o){super(e,t,n,"number"),this._initInput(),this.min(s),this.max(r);const l=o!==void 0;this.step(l?o:this._getImplicitStep(),l),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){const e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const t=()=>{let x=parseFloat(this.$input.value);isNaN(x)||(this._stepExplicit&&(x=this._snap(x)),this.setValue(this._clamp(x)))},n=x=>{const v=parseFloat(this.$input.value);isNaN(v)||(this._snapClampSetValue(v+x),this.$input.value=this.getValue())},s=x=>{x.key==="Enter"&&this.$input.blur(),x.code==="ArrowUp"&&(x.preventDefault(),n(this._step*this._arrowKeyMultiplier(x))),x.code==="ArrowDown"&&(x.preventDefault(),n(this._step*this._arrowKeyMultiplier(x)*-1))},r=x=>{this._inputFocused&&(x.preventDefault(),n(this._step*this._normalizeMouseWheel(x)))};let o=!1,l,u,d,f,a;const c=5,h=x=>{l=x.clientX,u=d=x.clientY,o=!0,f=this.getValue(),a=0,window.addEventListener("mousemove",g),window.addEventListener("mouseup",_)},g=x=>{if(o){const v=x.clientX-l,M=x.clientY-u;Math.abs(M)>c?(x.preventDefault(),this.$input.blur(),o=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(v)>c&&_()}if(!o){const v=x.clientY-d;a-=v*this._step*this._arrowKeyMultiplier(x),f+a>this._max?a=this._max-f:f+a<this._min&&(a=this._min-f),this._snapClampSetValue(f+a)}d=x.clientY},_=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",g),window.removeEventListener("mouseup",_)},m=()=>{this._inputFocused=!0},p=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",t),this.$input.addEventListener("keydown",s),this.$input.addEventListener("wheel",r,{passive:!1}),this.$input.addEventListener("mousedown",h),this.$input.addEventListener("focus",m),this.$input.addEventListener("blur",p)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");const e=(p,x,v,M,w)=>(p-x)/(v-x)*(w-M)+M,t=p=>{const x=this.$slider.getBoundingClientRect();let v=e(p,x.left,x.right,this._min,this._max);this._snapClampSetValue(v)},n=p=>{this._setDraggingStyle(!0),t(p.clientX),window.addEventListener("mousemove",s),window.addEventListener("mouseup",r)},s=p=>{t(p.clientX)},r=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",s),window.removeEventListener("mouseup",r)};let o=!1,l,u;const d=p=>{p.preventDefault(),this._setDraggingStyle(!0),t(p.touches[0].clientX),o=!1},f=p=>{p.touches.length>1||(this._hasScrollBar?(l=p.touches[0].clientX,u=p.touches[0].clientY,o=!0):d(p),window.addEventListener("touchmove",a,{passive:!1}),window.addEventListener("touchend",c))},a=p=>{if(o){const x=p.touches[0].clientX-l,v=p.touches[0].clientY-u;Math.abs(x)>Math.abs(v)?d(p):(window.removeEventListener("touchmove",a),window.removeEventListener("touchend",c))}else p.preventDefault(),t(p.touches[0].clientX)},c=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",a),window.removeEventListener("touchend",c)},h=this._callOnFinishChange.bind(this),g=400;let _;const m=p=>{if(Math.abs(p.deltaX)<Math.abs(p.deltaY)&&this._hasScrollBar)return;p.preventDefault();const v=this._normalizeMouseWheel(p)*this._step;this._snapClampSetValue(this.getValue()+v),this.$input.value=this.getValue(),clearTimeout(_),_=setTimeout(h,g)};this.$slider.addEventListener("mousedown",n),this.$slider.addEventListener("touchstart",f,{passive:!1}),this.$slider.addEventListener("wheel",m,{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle(`lil-gui-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){const t=Math.round(e/this._step)*this._step;return parseFloat(t.toPrecision(15))}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){const e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class tx extends Mn{constructor(e,t,n,s){super(e,t,n,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(s)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(t=>{const n=document.createElement("option");n.innerHTML=t,this.$select.appendChild(n)}),this.updateDisplay(),this}updateDisplay(){const e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.innerHTML=t===-1?e:this._names[t],this}}class nx extends Mn{constructor(e,t,n){super(e,t,n,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",s=>{s.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}const ix=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.root > .title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.root > .children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.root > .children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.root > .children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.allow-touch-styles, .lil-gui.allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.force-touch-styles, .lil-gui.force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-gui .controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-gui .controller.disabled {
  opacity: 0.5;
}
.lil-gui .controller.disabled, .lil-gui .controller.disabled * {
  pointer-events: none !important;
}
.lil-gui .controller > .name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-gui .controller .widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-gui .controller.string input {
  color: var(--string-color);
}
.lil-gui .controller.boolean {
  cursor: pointer;
}
.lil-gui .controller.color .display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-gui .controller.color .display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-gui .controller.color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-gui .controller.color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-gui .controller.option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-gui .controller.option .display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-gui .controller.option .display.focus {
    background: var(--focus-color);
  }
}
.lil-gui .controller.option .display.active {
  background: var(--focus-color);
}
.lil-gui .controller.option .display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-gui .controller.option .widget,
.lil-gui .controller.option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-gui .controller.option .widget:hover .display {
    background: var(--hover-color);
  }
}
.lil-gui .controller.number input {
  color: var(--number-color);
}
.lil-gui .controller.number.hasSlider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-gui .controller.number .slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-gui .controller.number .slider:hover {
    background: var(--hover-color);
  }
}
.lil-gui .controller.number .slider.active {
  background: var(--focus-color);
}
.lil-gui .controller.number .slider.active .fill {
  opacity: 0.95;
}
.lil-gui .controller.number .fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-gui-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-gui-dragging * {
  cursor: ew-resize !important;
}

.lil-gui-dragging.lil-gui-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .title {
  height: var(--title-height);
  line-height: calc(var(--title-height) - 4px);
  font-weight: 600;
  padding: 0 var(--padding);
  -webkit-tap-highlight-color: transparent;
  cursor: pointer;
  outline: none;
  text-decoration-skip: objects;
}
.lil-gui .title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-gui-dragging) .lil-gui .title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.root > .title:focus {
  text-decoration: none !important;
}
.lil-gui.closed > .title:before {
  content: "▸";
}
.lil-gui.closed > .children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.closed:not(.transition) > .children {
  display: none;
}
.lil-gui.transition > .children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.root > .children > .lil-gui > .title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.root > .children > .lil-gui.closed > .title {
  border-bottom-color: transparent;
}
.lil-gui + .controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  border: none;
}
@media (hover: hover) {
  .lil-gui button:hover {
    background: var(--hover-color);
  }
  .lil-gui button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff;charset=utf-8;base64,d09GRgABAAAAAAUsAAsAAAAACJwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABHU1VCAAABCAAAAH4AAADAImwmYE9TLzIAAAGIAAAAPwAAAGBKqH5SY21hcAAAAcgAAAD0AAACrukyyJBnbHlmAAACvAAAAF8AAACEIZpWH2hlYWQAAAMcAAAAJwAAADZfcj2zaGhlYQAAA0QAAAAYAAAAJAC5AHhobXR4AAADXAAAABAAAABMAZAAAGxvY2EAAANsAAAAFAAAACgCEgIybWF4cAAAA4AAAAAeAAAAIAEfABJuYW1lAAADoAAAASIAAAIK9SUU/XBvc3QAAATEAAAAZgAAAJCTcMc2eJxVjbEOgjAURU+hFRBK1dGRL+ALnAiToyMLEzFpnPz/eAshwSa97517c/MwwJmeB9kwPl+0cf5+uGPZXsqPu4nvZabcSZldZ6kfyWnomFY/eScKqZNWupKJO6kXN3K9uCVoL7iInPr1X5baXs3tjuMqCtzEuagm/AAlzQgPAAB4nGNgYRBlnMDAysDAYM/gBiT5oLQBAwuDJAMDEwMrMwNWEJDmmsJwgCFeXZghBcjlZMgFCzOiKOIFAB71Bb8AeJy1kjFuwkAQRZ+DwRAwBtNQRUGKQ8OdKCAWUhAgKLhIuAsVSpWz5Bbkj3dEgYiUIszqWdpZe+Z7/wB1oCYmIoboiwiLT2WjKl/jscrHfGg/pKdMkyklC5Zs2LEfHYpjcRoPzme9MWWmk3dWbK9ObkWkikOetJ554fWyoEsmdSlt+uR0pCJR34b6t/TVg1SY3sYvdf8vuiKrpyaDXDISiegp17p7579Gp3p++y7HPAiY9pmTibljrr85qSidtlg4+l25GLCaS8e6rRxNBmsnERunKbaOObRz7N72ju5vdAjYpBXHgJylOAVsMseDAPEP8LYoUHicY2BiAAEfhiAGJgZWBgZ7RnFRdnVJELCQlBSRlATJMoLV2DK4glSYs6ubq5vbKrJLSbGrgEmovDuDJVhe3VzcXFwNLCOILB/C4IuQ1xTn5FPilBTj5FPmBAB4WwoqAHicY2BkYGAA4sk1sR/j+W2+MnAzpDBgAyEMQUCSg4EJxAEAwUgFHgB4nGNgZGBgSGFggJMhDIwMqEAYAByHATJ4nGNgAIIUNEwmAABl3AGReJxjYAACIQYlBiMGJ3wQAEcQBEV4nGNgZGBgEGZgY2BiAAEQyQWEDAz/wXwGAAsPATIAAHicXdBNSsNAHAXwl35iA0UQXYnMShfS9GPZA7T7LgIu03SSpkwzYTIt1BN4Ak/gKTyAeCxfw39jZkjymzcvAwmAW/wgwHUEGDb36+jQQ3GXGot79L24jxCP4gHzF/EIr4jEIe7wxhOC3g2TMYy4Q7+Lu/SHuEd/ivt4wJd4wPxbPEKMX3GI5+DJFGaSn4qNzk8mcbKSR6xdXdhSzaOZJGtdapd4vVPbi6rP+cL7TGXOHtXKll4bY1Xl7EGnPtp7Xy2n00zyKLVHfkHBa4IcJ2oD3cgggWvt/V/FbDrUlEUJhTn/0azVWbNTNr0Ens8de1tceK9xZmfB1CPjOmPH4kitmvOubcNpmVTN3oFJyjzCvnmrwhJTzqzVj9jiSX911FjeAAB4nG3HMRKCMBBA0f0giiKi4DU8k0V2GWbIZDOh4PoWWvq6J5V8If9NVNQcaDhyouXMhY4rPTcG7jwYmXhKq8Wz+p762aNaeYXom2n3m2dLTVgsrCgFJ7OTmIkYbwIbC6vIB7WmFfAAAA==") format("woff");
}`;function sx(i){const e=document.createElement("style");e.innerHTML=i;const t=document.querySelector("head link[rel=stylesheet], head style");t?document.head.insertBefore(e,t):document.head.appendChild(e)}let lu=!1;class Xo{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:s,title:r="Controls",closeFolders:o=!1,injectStyles:l=!0,touchStyles:u=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("div"),this.$title.classList.add("title"),this.$title.setAttribute("role","button"),this.$title.setAttribute("aria-expanded",!0),this.$title.setAttribute("tabindex",0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("keydown",d=>{(d.code==="Enter"||d.code==="Space")&&(d.preventDefault(),this.$title.click())}),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(r),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("root"),u&&this.domElement.classList.add("allow-touch-styles"),!lu&&l&&(sx(ix),lu=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),s&&this.domElement.style.setProperty("--width",s+"px"),this._closeFolders=o}add(e,t,n,s,r){if(Object(n)===n)return new tx(this,e,t,n);const o=e[t];switch(typeof o){case"number":return new ex(this,e,t,n,s,r);case"boolean":return new q0(this,e,t);case"string":return new nx(this,e,t);case"function":return new Qa(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,o)}addColor(e,t,n=1){return new Q0(this,e,t,n)}addFolder(e){const t=new Xo({parent:this,title:e});return this.root._closeFolders&&t.close(),t}load(e,t=!0){return e.controllers&&this.controllers.forEach(n=>{n instanceof Qa||n._name in e.controllers&&n.load(e.controllers[n._name])}),t&&e.folders&&this.folders.forEach(n=>{n._title in e.folders&&n.load(e.folders[n._title])}),this}save(e=!0){const t={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof Qa)){if(n._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);t.controllers[n._name]=n.save()}}),e&&this.folders.forEach(n=>{if(n._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);t.folders[n._title]=n.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("transition");const n=r=>{r.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);const s=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=s+"px"})}),this}title(e){return this._title=e,this.$title.innerHTML=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(n=>n.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}}const rx=Xo;function ax(i,e,t,n,s){const r=new rx({title:"Débogage (F3)"});r.hide();const o={volume:.3};r.addFolder("Son").add(o,"volume",0,1,.01).name("Volume").onChange(m=>{Howler.volume(m)});const u=r.addFolder("Joueur");u.add(at,"BASE_SPEED",.02,.5,.01).name("Vitesse de marche"),u.add(at,"JUMP_VELOCITY",.1,1.5,.01).name("Saut"),u.add(at,"FLY_SPEED",.01,.5,.01).name("Vitesse de vol"),u.add(e.cameraHelper,"visible").name("Aide caméra"),u.add(e.boundsHelper,"visible").name("Afficher la boîte du joueur");const d=r.addFolder("Physique");d.add(t.helpers,"visible").name("Visualiser les collisions"),d.add(at,"GRAVITY",0,.3,.005).name("Gravité");const f=r.addFolder("Monde");f.add(n,"cycleLength",10,3600,1).name("Durée du jour (s)"),f.add(n,"timeOffset",0,1,.001).name("Heure de la journée"),f.add(i,"renderDistance",2,32,1).name("Distance d'affichage");const a=r.addFolder("Terrain");a.add(i,"wireframeMode").name("Mode rayons X (sans textures)"),a.add(i.chunkSize,"width",8,128,1).name("Largeur"),a.add(i.chunkSize,"height",8,255,1).name("Hauteur"),a.add(i.params,"seed",0,2**31-1,1).name("Graine");const c=i.params.terrain;a.add(c,"seaLevel",0,120,1).name("Niveau de la mer"),a.add(c,"amplitude",0,2.5,.05).name("Montagnes"),a.add(c,"continentScale",100,2e3,10).name("Échelle des continents"),a.add(c,"erosionScale",100,2e3,10).name("Échelle d'érosion"),a.add(c,"ridgeScale",40,500,5).name("Échelle des crêtes"),a.add(c,"detailScale",10,120,1).name("Échelle des détails"),a.add(c,"biomeScale",100,2e3,10).name("Échelle des biomes"),a.add(c,"rivers").name("Rivières"),a.add(c,"riverScale",100,1500,10).name("Échelle des rivières");const h=a.addFolder("Grottes"),g=i.params.caves;h.add(g,"enabled").name("Activées"),h.add(g,"ravines").name("Ravins"),h.add(g,"cheeseScale",16,128,1).name("Échelle des cavernes"),h.add(g,"cheeseThreshold",.2,.9,.01).name("Seuil des cavernes"),h.add(g,"spaghettiScale",8,96,1).name("Échelle des tunnels"),h.add(g,"spaghettiRadius",.02,.2,.005).name("Rayon des tunnels"),h.add(g,"lavaLevel",0,40,1).name("Niveau de la lave");const _=a.addFolder("Décoration");return _.add(i.params.trees,"density",0,3,.05).name("Arbres"),_.add(i.params.vegetation,"density",0,3,.05).name("Plantes"),_.add(i.params.ores,"density",0,3,.05).name("Minerais"),r.add({regenerate:s},"regenerate").name("Générer (efface les modifications)"),r}const cu=[{id:j.CoalOre,count:8},{id:j.IronOre,count:6},{id:j.GoldOre,count:4},{id:j.DiamondOre,count:2}];function uu(i){const e=Math.random()<.35,t=k(2,5)*4,n=k(2,9),s=k(3,12),r=i-(e?t/4:n*s);return`${e?`${Qe(1,4)} × ${t}`:`${n} × ${s}`} ${r<0?"−":"+"} ${G(Math.abs(r))}`}let ox=0;const lx=()=>`${Date.now().toString(36)}-${ox++}`;function du(i,e,t,n=[]){const s=["pave","carre","point"];i>=2&&s.push("mur","composition"),i>=3&&s.push("symetrie");const r=s.filter(d=>!n.includes(d)),o=Se(r.length?r:s),l=Se(cu.slice(0,Math.min(cu.length,1+i))),u={id:lx(),kind:o,reward:l};switch(o){case"pave":{let d=k(2,4),f=k(2,4),a=k(2,3+Math.min(i,3));i>=3&&Math.random()<.5&&([d,f,a]=[3,4,5]);const c=d*f*a;return{...u,title:`Pavé de ${c} blocs`,text:`Construis un <b>pavé droit plein</b> de volume <b>${c} blocs</b> (chaque dimension doit mesurer au moins 2 blocs).<br><i>Plusieurs dimensions sont possibles : à toi de choisir !</i>`,xp:40+5*i,p:{v:c}}}case"carre":{const d=k(3,7),f=Math.random()<.5;return{...u,title:f?`Dalle carrée P = ${4*d}`:`Dalle carrée A = ${d*d}`,text:f?`Construis au sol une <b>dalle carrée</b> pleine (épaisseur 1 bloc) dont le <b>périmètre</b> mesure <b>${4*d} arêtes de bloc</b>.`:`Construis au sol une <b>dalle carrée</b> pleine (épaisseur 1 bloc) dont l'<b>aire</b> vaut <b>${d*d} faces de bloc</b>.`,xp:35+5*i,p:{c:d}}}case"mur":{let d=k(3,8),f=k(2,5);return d===f&&d++,f>d&&([d,f]=[f,d]),{...u,title:`Mur A = ${d*f}, P = ${2*(d+f)}`,text:`Construis un <b>mur rectangulaire</b> plein, épais d'un seul bloc, dont l'<b>aire</b> vaut <b>${d*f}</b> et le <b>périmètre</b> <b>${2*(d+f)}</b> (en faces et arêtes de bloc).<br><i>Trouve d'abord sa longueur et sa hauteur.</i>`,xp:50+5*i,p:{L:d,H:f}}}case"symetrie":{const d=k(12,24);return{...u,title:"Construction symétrique",text:`Construis une structure <b>libre</b> d'au moins <b>${d} blocs</b> qui admet un <b>axe de symétrie</b> vertical (gauche/droite ou avant/arrière). Les blocs symétriques doivent être du même type. Un simple pavé plein ne compte pas !`,xp:60+5*i,p:{n:d}}}case"composition":{const d=bn.filter(_=>e.includes(_.id)&&_.id!==j.Water),f=Se(d.length?d:bn.slice(0,3));if(i>=3&&Math.random()<.5){const _=Se([10,20,25,40,50,75]),m=Se([20,40,60,80].filter(p=>p*_%100===0));return{...u,title:`${_} % de ${f.name}`,text:`Construis une structure de <b>${m} blocs</b> exactement, dont <b>${_} %</b> sont en <b>${f.name}</b>. Forme libre !`,xp:55+5*i,p:{total:m,need:m*_/100,block:f.id}}}const c=Se([3,4,5,6]),h=k(1,c-1),g=c*k(3,5);return{...u,title:`${h}/${c} de ${f.name}`,text:`Construis une structure de <b>${g} blocs</b> exactement, dont les ${Qe(h,c)} sont en <b>${f.name}</b>. Forme libre !`,xp:50+5*i,p:{total:g,need:g/c*h,block:f.id}}}case"point":default:{const d=c=>{const h=k(15,40);return c<h||Math.random()<.5?Math.max(0,Math.round(c))+h:Math.round(c)-h},f=d(t.x),a=d(t.z);return{...u,kind:"point",title:"Expédition",text:`Rends-toi au point de coordonnées <b>(x ; z)</b> avec<br>x = ${uu(f)} &nbsp; et &nbsp; z = ${uu(a)}<br><i>Ta position (x ; z) est affichée en haut à gauche.</i>`,xp:35+5*i,p:{tx:f,tz:a}}}}}function pd(i){const e=[1/0,1/0,1/0],t=[-1/0,-1/0,-1/0];for(const l of i)e[0]=Math.min(e[0],l.x),e[1]=Math.min(e[1],l.y),e[2]=Math.min(e[2],l.z),t[0]=Math.max(t[0],l.x),t[1]=Math.max(t[1],l.y),t[2]=Math.max(t[2],l.z);const n=t[0]-e[0]+1,s=t[1]-e[1]+1,r=t[2]-e[2]+1,o=i.length;return{dx:n,dy:s,dz:r,n:o,full:o===n*s*r,min:e,max:t}}function hu(i,e){const t=pd(i),n=new Map;for(const s of i)n.set(`${s.x},${s.y},${s.z}`,s.id);for(const s of i){const r=e==="x"?t.min[0]+t.max[0]-s.x:s.x,o=e==="z"?t.min[2]+t.max[2]-s.z:s.z;if(n.get(`${r},${s.y},${o}`)!==s.id)return!1}return!0}const eo=i=>`Ta construction n'est pas pleine : son pavé englobant mesure ${i.dx} × ${i.dy} × ${i.dz} = ${i.dx*i.dy*i.dz} blocs mais tu n'en as posé que ${i.n}.`;function cx(i,e){if(e.length===0)return{ok:!1,message:"Aucune construction visée."};const t=pd(e);switch(i.kind){case"pave":return t.full?Math.min(t.dx,t.dy,t.dz)<2?{ok:!1,message:`Chaque dimension doit mesurer au moins 2 blocs (la tienne : ${t.dx} × ${t.dy} × ${t.dz}).`}:t.n!==i.p.v?{ok:!1,message:`Volume : ${t.dx} × ${t.dy} × ${t.dz} = ${t.n} blocs. Il en faut ${i.p.v}.`}:{ok:!0,message:`Bravo ! ${t.dx} × ${t.dy} × ${t.dz} = ${t.n} blocs.`}:{ok:!1,message:eo(t)};case"carre":return t.dy!==1?{ok:!1,message:"La dalle doit être plate (1 bloc d'épaisseur)."}:t.full?t.dx!==t.dz?{ok:!1,message:`Ta dalle est un rectangle ${t.dx} × ${t.dz}, pas un carré.`}:t.dx!==i.p.c?{ok:!1,message:`Ton carré a un côté de ${t.dx} : périmètre ${4*t.dx}, aire ${t.dx*t.dx}. Ce n'est pas ce qui est demandé.`}:{ok:!0,message:`Bravo ! Côté ${t.dx} : périmètre 4 × ${t.dx} = ${4*t.dx}, aire ${t.dx} × ${t.dx} = ${t.dx*t.dx}.`}:{ok:!1,message:eo(t)};case"mur":{if(!t.full)return{ok:!1,message:eo(t)};const n=t.dx===1?t.dz:t.dz===1?t.dx:-1;if(n<0)return{ok:!1,message:"Un mur doit avoir une épaisseur d'un seul bloc."};const s=n*t.dy,r=2*(n+t.dy);return s!==i.p.L*i.p.H||r!==2*(i.p.L+i.p.H)?{ok:!1,message:`Ton mur mesure ${n} × ${t.dy} : aire ${s}, périmètre ${r}. Ce n'est pas ce qui est demandé.`}:{ok:!0,message:`Bravo ! ${n} × ${t.dy} = ${s} et 2 × (${n} + ${t.dy}) = ${r}.`}}case"symetrie":{if(t.n<i.p.n)return{ok:!1,message:`Il faut au moins ${i.p.n} blocs (tu en as ${t.n}).`};if(t.full)return{ok:!1,message:"Un pavé plein est trop facile : sois créatif !"};const n=hu(e,"x"),s=hu(e,"z");return!n&&!s?{ok:!1,message:"Pas d'axe de symétrie trouvé : chaque bloc doit avoir son symétrique (même type, même distance à l'axe, de l'autre côté)."}:{ok:!0,message:`Bravo ! Ta construction de ${t.n} blocs est symétrique${n&&s?" selon deux axes":""}.`}}case"composition":{const n=e.filter(s=>s.id===i.p.block).length;return t.n!==i.p.total?{ok:!1,message:`Ta structure compte ${t.n} blocs ; il en faut exactement ${i.p.total}.`}:n!==i.p.need?{ok:!1,message:`Tu as ${n} blocs de ${Ji(i.p.block)} sur ${t.n}. Calcule combien il en faut !`}:{ok:!0,message:`Bravo ! ${n} blocs de ${Ji(i.p.block)} sur ${t.n}.`}}default:return{ok:!1,message:"Ce chantier se valide en se déplaçant."}}}const ux=(i,e,t)=>i.kind==="point"&&Math.abs(e-i.p.tx)<=1.5&&Math.abs(t-i.p.tz)<=1.5,Je=(i,e,t)=>{const n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.innerHTML=t),n},Xn=i=>`<span class="block-icon" style="background-image:url('${Xe(i).uiTexture}')"></span>`;class dx{constructor(e){T(this,"progress",Uo.load());T(this,"overlay");T(this,"panel");T(this,"hud");T(this,"toasts");T(this,"open",!1);T(this,"tab","atelier");T(this,"lastToast",new Map);T(this,"lastPos",{x:0,y:0,z:0});this.hooks=e,this.overlay=Je("div","math-overlay"),this.panel=Je("div","math-panel"),this.overlay.appendChild(this.panel),this.hud=Je("div","math-hud"),this.toasts=Je("div","math-toasts"),document.body.append(this.hud,this.toasts,this.overlay),this.progress.fillHotbar(),this.hud.style.display="none"}get isOpen(){return this.open}showHud(e){this.hud.style.display=e?"block":"none"}show(){this.toasts.innerHTML="",this.lastToast.clear(),this.open=!0,this.overlay.style.display="flex"}close(){this.open=!1,this.overlay.style.display="none",this.panel.innerHTML=""}resume(){Fn.play("ui.button.click"),this.close(),this.hooks.resume()}button(e,t,n=""){const s=Je("button",`math-btn ${n}`,e);return s.type="button",s.addEventListener("click",r=>{r.stopPropagation(),Fn.play("ui.button.click"),t()}),s}openChallenge(e){this.show(),this.renderQuestion(e,mi[e.theme].generate(e.difficulty))}renderQuestion(e,t){const n=mi[e.theme];this.panel.innerHTML="",this.panel.className="math-panel challenge";const s="★".repeat(e.difficulty)+"☆".repeat(3-e.difficulty);this.panel.append(Je("div","challenge-head",`<div><div class="challenge-title">${e.title}</div>
         <div class="challenge-theme">${n.domain} · ${n.name} · <span class="stars">${s}</span></div></div>
         <div class="challenge-reward">${e.rewardLabel}</div>`),Je("div","challenge-prompt",t.prompt));const r=Je("div","challenge-feedback"),o=Je("div","challenge-actions");let l=!1;const u=d=>{var c,h,g;if(l)return;const f=Jd(t,d);if(f===null){r.className="challenge-feedback warn",r.textContent=t.kind==="pair"?"Écris deux nombres séparés par un point-virgule, par exemple 4 ; 3.":"Écris un nombre (virgule ou fraction acceptées).";return}l=!0,(h=(c=this.hooks).onAnswer)==null||h.call(c,{theme:n.name,ok:f,given:d,expected:al(t)});const a=this.progress.record(e.theme,f,e.difficulty)+(f?e.bonusXp??0:0);if(o.innerHTML="",f){const _=e.onSuccess(a),m=this.grantXp(a);r.className="challenge-feedback good",r.innerHTML=`✔ Bravo ! ${_} <span class="xp">+${a} XP</span>${this.progress.streak>=3?` <span class="streak">Série de ${this.progress.streak} !</span>`:""}${m?`<div class="levelup">${m}</div>`:""}`,e.backToAtelier&&o.append(this.button("Encore un défi",()=>(e.again??(()=>this.openChallenge(e)))()),this.button("Retour à l'atelier",()=>this.openAtelier("atelier"))),o.append(this.button("Retour au jeu",()=>this.resume(),"primary"))}else r.className="challenge-feedback bad",r.innerHTML=`✘ Raté. La bonne réponse était <b>${al(t)}</b>.<div class="explain">${t.explanation}</div>`,o.append(this.button("Nouveau défi",()=>this.renderQuestion(e,mi[e.theme].generate(e.difficulty)),"primary"),e.backToAtelier?this.button("Retour à l'atelier",()=>this.openAtelier("atelier")):this.button("Abandonner",()=>this.resume()));this.progress.save(),this.hooks.refreshHotbar(),this.renderHud(),(g=o.querySelector(".primary"))==null||g.focus()};if(t.kind==="choice"){const d=Je("div","challenge-choices");for(const f of t.choices??[]){const a=this.button(f,()=>{l||(a.classList.add(f===t.answer?"right":"wrong"),u(f))});d.append(a)}this.panel.append(d)}else{const d=Je("form","challenge-form"),f=Je("input","challenge-input");f.type="text",f.autocomplete="off",f.spellcheck=!1,f.inputMode=t.kind==="pair"?"text":"decimal",f.placeholder=t.kind==="pair"?"… ; …":"Ta réponse",d.append(f,this.button("Valider",()=>u(f.value),"primary")),d.addEventListener("submit",a=>{a.preventDefault(),u(f.value)}),this.panel.append(d),t.hint&&this.panel.append(Je("div","challenge-hint",t.hint)),setTimeout(()=>f.focus(),30)}this.panel.append(r,o),e.backToAtelier?o.append(this.button("Retour à l'atelier",()=>this.openAtelier("atelier"))):o.append(this.button("Abandonner",()=>this.resume()))}grantXp(e){const t=this.progress.level;this.progress.xp+=e;const n=this.progress.level;if(n<=t)return"";const s=bn.filter(o=>o.level>t&&o.level<=n);this.progress.fillHotbar(),this.hooks.refreshHotbar();const r=s.map(o=>`${Xn(o.id)} ${o.name} (${mi[o.theme].name})`);return this.toast(`Niveau ${n} atteint !`,"level"),`⭐ Niveau ${n} !${r.length?` Nouveaux blocs débloqués : ${r.join(", ")}`:""}`}challengeForBlock(e,t){const n=bn.find(o=>o.id===e);if(!n)return;const s=this.progress.difficulty(n.theme),r=this.progress.blockReward(s);this.openChallenge({theme:n.theme,difficulty:s,title:`Atelier : ${n.name}`,rewardLabel:`${Xn(e)} +${r}`,backToAtelier:t,again:()=>this.challengeForBlock(e,t),onSuccess:()=>{const o=this.progress.blockReward(s);return this.progress.add(e,o),`+${o} ${n.name}.`}})}challengeForOre(e,t){const n=kr[e];if(!n)return;const s=this.progress.unlockedThemes(),r=s[Math.floor(Math.random()*s.length)],o=Math.min(3,this.progress.difficulty(r)+1);this.openChallenge({theme:r,difficulty:o,title:`Filon : ${n.name}`,rewardLabel:`${Xn(e)} +1 · +${n.xp} XP`,bonusXp:n.xp,onSuccess:()=>(this.progress.add(e,1),t(),`Minerai extrait : ${n.name} (+${n.xp} XP bonus).`)})}ensureMissions(){const e=this.progress,t=bn.filter(n=>e.isUnlocked(n)).map(n=>n.id);for(;e.missions.length<3;)e.missions.push(du(e.level,t,this.lastPos,e.missions.map(n=>n.kind)));e.save()}completeMission(e,t){const n=this.progress;n.missions=n.missions.filter(r=>r.id!==e.id),n.missionsDone++,n.add(e.reward.id,e.reward.count);const s=this.grantXp(e.xp);this.ensureMissions(),n.save(),this.hooks.refreshHotbar(),this.renderHud(),Fn.play("ui.button.click"),this.toast(`🏗 Chantier réussi : ${e.title}<br>${t}<br>+${e.xp} XP · ${Xn(e.reward.id)} +${e.reward.count} ${Ji(e.reward.id)}${s?`<br>${s}`:""}`,"good",6e3)}verify(e){if(!e){this.toast("Vise un bloc d'une construction que <b>tu as posée</b>, puis appuie sur V.","warn");return}const t=this.progress.missions.filter(u=>u.kind!=="point");if(!t.length){this.toast("Aucun chantier de construction en cours.","warn");return}const n=this.progress.validated,s=u=>`${u.x},${u.y},${u.z}`;if(e.filter(u=>n.has(s(u))).length*2>e.length){this.toast("Cette construction a déjà validé un chantier : bâtis-en une nouvelle !","warn");return}const r=t.map(u=>({m:u,v:cx(u,e)})),o=r.find(u=>u.v.ok);if(o){for(const u of e)n.add(s(u));this.completeMission(o.m,o.v.message);return}const l=r.map(u=>`<b>${u.m.title}</b> : ${u.v.message}`).join("<br>");this.toast(`Structure de ${e.length} blocs analysée.<br>${l}`,"warn",8e3)}update(e){const t=Math.floor(e.x),n=Math.floor(e.y),s=Math.floor(e.z);if(!(t===this.lastPos.x&&n===this.lastPos.y&&s===this.lastPos.z)){this.lastPos={x:t,y:n,z:s},this.progress.missions.length<3&&this.ensureMissions();for(const r of this.progress.missions)if(ux(r,t,s)){this.completeMission(r,`Tu es arrivé(e) en (${t} ; ${s}).`);break}this.renderHud()}}renderHud(){const e=this.progress,t=e.level,n=fo(t),s=fo(t+1),r=Math.round((e.xp-n)/(s-n)*100),{x:o,y:l,z:u}=this.lastPos;this.hud.innerHTML=`
      <div class="hud-level">Niveau ${t} <span>${e.xp-n} / ${s-n} XP</span></div>
      <div class="hud-xp"><div style="width:${r}%"></div></div>
      <div class="hud-pos">Position (x ; z) : (${o} ; ${u}) · altitude ${l}</div>
      <div class="hud-missions">${e.missions.map(d=>`<div>🏗 ${d.title}</div>`).join("")}</div>
      <div class="hud-keys">E : atelier · V : vérifier une construction</div>`}toast(e,t="info",n=3500){const s=performance.now();if((this.lastToast.get(e)??0)>s-1500)return;this.lastToast.set(e,s);const r=Je("div",`math-toast ${t}`,e);this.toasts.append(r),setTimeout(()=>r.classList.add("leave"),n),setTimeout(()=>r.remove(),n+400)}noBlocks(e){this.toast(`${Xn(e)} Plus de <b>${Ji(e)}</b> ! Appuie sur <b>E</b> et relève un défi pour en obtenir.`,"warn")}openAtelier(e=this.tab){this.tab=e,this.ensureMissions(),this.show(),this.panel.className="math-panel atelier",this.panel.innerHTML="";const t=Je("div","math-tabs"),n=[["atelier","⛏ Atelier"],["chantiers","🏗 Chantiers"],["carnet","📒 Carnet"],["aide","❓ Aide"]];for(const[r,o]of n)t.append(this.button(o,()=>this.openAtelier(r),r===e?"active":""));t.append(this.button("Retour au jeu ✕",()=>this.resume(),"close")),this.panel.append(t);const s=Je("div","math-body");this.panel.append(s),e==="atelier"?this.renderWorkshop(s):e==="chantiers"?this.renderMissions(s):e==="carnet"?this.renderNotebook(s):this.renderHelp(s)}renderWorkshop(e){const t=this.progress,n=this.hooks.selectedSlot();e.append(Je("p","intro",`Chaque bloc s'obtient en résolvant un défi du chapitre indiqué. Les défis deviennent plus difficiles (★) au fil de tes réussites. « Équiper » place le bloc dans la case ${n+1} de ta barre.`));const s=Je("div","block-grid");for(const o of bn){const l=t.isUnlocked(o),u=t.difficulty(o.theme),d=Je("div",`block-card ${l?"":"locked"}`);d.innerHTML=`${Xn(o.id)}
        <div class="block-info">
          <div class="block-name">${o.name} <span class="count">× ${t.count(o.id)}</span></div>
          <div class="block-theme">${mi[o.theme].name} <span class="stars">${"★".repeat(u)+"☆".repeat(3-u)}</span></div>
        </div>`;const f=Je("div","block-btns");l?f.append(this.button(`Défi +${t.blockReward(u)}`,()=>this.challengeForBlock(o.id,!0),"primary"),this.equipButton(o.id,o.name)):f.append(Je("div","lock",`🔒 Niveau ${o.level}`)),d.append(f),s.append(d)}e.append(s),e.append(Je("p","intro","<b>Minerais</b> : à miner sous terre en résolvant un défi difficile, ou à gagner sur les chantiers."));const r=Je("div","block-grid");for(const[o,l]of Object.entries(kr)){const u=Number(o),d=Je("div","block-card",`${Xn(u)}<div class="block-info"><div class="block-name">${l==null?void 0:l.name} <span class="count">× ${t.count(u)}</span></div></div>`),f=Je("div","block-btns");t.count(u)>0&&f.append(this.equipButton(u,Ji(u))),d.append(f),r.append(d)}e.append(r)}equipButton(e,t){return this.button("Équiper",()=>{const n=this.progress,s=this.hooks.selectedSlot(),r=n.hotbar.indexOf(e);r>=0&&(n.hotbar[r]=n.hotbar[s]),n.hotbar[s]=e,n.save(),this.hooks.refreshHotbar(),this.toast(`${t} équipé dans la case ${s+1}.`)})}renderMissions(e){const t=this.progress;e.append(Je("p","intro",`Construis librement dans le monde, puis <b>vise un bloc de ta construction et appuie sur V</b> pour la faire vérifier. Seuls les blocs que tu as posés comptent ; ils doivent se toucher par une face. Chantiers réussis : <b>${t.missionsDone}</b>.`));for(const n of t.missions){const s=Je("div","mission-card");s.innerHTML=`<div class="mission-title">${n.title}</div>
        <div class="mission-text">${n.text}</div>
        <div class="mission-reward">Récompense : +${n.xp} XP · ${Xn(n.reward.id)} +${n.reward.count} ${Ji(n.reward.id)}</div>`,s.append(this.button("Changer de chantier",()=>{t.missions=t.missions.filter(o=>o.id!==n.id);const r=bn.filter(o=>t.isUnlocked(o)).map(o=>o.id);t.missions.push(du(t.level,r,this.lastPos,[n.kind,...t.missions.map(o=>o.kind)])),t.save(),this.renderHud(),this.openAtelier("chantiers")})),e.append(s)}}renderNotebook(e){const t=this.progress,n=Object.values(t.stats).reduce((r,o)=>({ok:r.ok+((o==null?void 0:o.ok)??0),total:r.total+((o==null?void 0:o.total)??0)}),{ok:0,total:0});e.append(Je("p","intro",`Niveau <b>${t.level}</b> · ${t.xp} XP · ${n.ok} bonnes réponses sur ${n.total}${n.total?` (${Math.round(100*n.ok/n.total)} %)`:""} · meilleure série : ${t.bestStreak} · chantiers réussis : ${t.missionsDone}`));const s=["Nombres et calculs","Grandeurs et mesures","Espace et géométrie","Données et probabilités"];for(const r of s){const o=Object.values(mi).filter(l=>l.domain===r).map(l=>{const u=t.stats[l.id]??{ok:0,total:0},d=t.difficulty(l.id),f=u.total?Math.round(100*u.ok/u.total):0;return`<tr><td>${l.name}</td><td>${u.ok} / ${u.total}</td>
            <td><div class="rate"><div style="width:${f}%"></div></div></td>
            <td class="stars">${"★".repeat(d)+"☆".repeat(3-d)}</td></tr>`}).join("");e.append(Je("div","notebook",`<h3>${r}</h3><table><tr><th>Chapitre</th><th>Réussites</th><th>Taux</th><th>Niveau</th></tr>${o}</table>`))}}renderHelp(e){e.append(Je("div","help",`<h3>Règles de Mathcraft</h3>
        <ul>
          <li>Pour <b>poser</b> un bloc, il faut en avoir en stock. On gagne des blocs dans l'<b>Atelier</b> (touche <b>E</b>) en résolvant des défis.</li>
          <li>Chaque bloc correspond à un <b>chapitre de 6e</b>. En gagnant de l'XP, tu montes de niveau et débloques de nouveaux blocs.</li>
          <li>Casser un bloc que tu as posé te le <b>rend</b>. Les <b>filons de minerai</b> ne se minent qu'en résolvant un défi difficile.</li>
          <li>Les <b>chantiers</b> sont des constructions libres à réaliser : pavés, murs, dalles, symétries, proportions… Vise ta construction et appuie sur <b>V</b>.</li>
          <li>Trois bonnes réponses d'affilée = <b>série</b> : plus d'XP et plus de blocs.</li>
        </ul>
        <h3>Commandes</h3>
        <table class="keys">
          <tr><td>Z Q S D (AZERTY) · W A S D (QWERTY)</td><td>Se déplacer</td></tr>
          <tr><td>Double appui sur avancer</td><td>Sprinter</td></tr>
          <tr><td>Espace</td><td>Sauter / nager vers le haut</td></tr>
          <tr><td>Clic gauche</td><td>Casser un bloc</td></tr>
          <tr><td>Clic droit</td><td>Poser un bloc</td></tr>
          <tr><td>1 à 9 / molette</td><td>Choisir un bloc de la barre</td></tr>
          <tr><td>E</td><td>Ouvrir l'atelier, les chantiers et le carnet</td></tr>
          <tr><td>V</td><td>Faire vérifier la construction visée</td></tr>
          <tr><td>Échap</td><td>Pause</td></tr>
          <tr><td>F3</td><td>Informations de débogage</td></tr>
        </table>
        <p>Pour les réponses : la virgule et le point sont acceptés (3,5 ou 3.5), ainsi que les fractions (7/4). Les coordonnées s'écrivent « 4 ; 3 ».</p>`))}}const Zi=new si(0,0,0,"YXZ"),ji=new P,hx={type:"change"},fx={type:"lock"},px={type:"unlock"},fu=Math.PI/2;class mx extends Pi{constructor(e,t){super(),this.camera=e,this.domElement=t,this.isLocked=!1,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.pointerSpeed=1,this._onMouseMove=gx.bind(this),this._onPointerlockChange=_x.bind(this),this._onPointerlockError=vx.bind(this),this.connect()}connect(){this.domElement.ownerDocument.addEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.addEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.addEventListener("pointerlockerror",this._onPointerlockError)}disconnect(){this.domElement.ownerDocument.removeEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.removeEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.removeEventListener("pointerlockerror",this._onPointerlockError)}dispose(){this.disconnect()}getObject(){return this.camera}getDirection(e){return e.set(0,0,-1).applyQuaternion(this.camera.quaternion)}moveForward(e){const t=this.camera;ji.setFromMatrixColumn(t.matrix,0),ji.crossVectors(t.up,ji),t.position.addScaledVector(ji,e)}moveRight(e){const t=this.camera;ji.setFromMatrixColumn(t.matrix,0),t.position.addScaledVector(ji,e)}lock(){this.domElement.requestPointerLock()}unlock(){this.domElement.ownerDocument.exitPointerLock()}}function gx(i){if(this.isLocked===!1)return;const e=i.movementX||i.mozMovementX||i.webkitMovementX||0,t=i.movementY||i.mozMovementY||i.webkitMovementY||0,n=this.camera;Zi.setFromQuaternion(n.quaternion),Zi.y-=e*.002*this.pointerSpeed,Zi.x-=t*.002*this.pointerSpeed,Zi.x=Math.max(fu-this.maxPolarAngle,Math.min(fu-this.minPolarAngle,Zi.x)),n.quaternion.setFromEuler(Zi),this.dispatchEvent(hx)}function _x(){this.domElement.ownerDocument.pointerLockElement===this.domElement?(this.dispatchEvent(fx),this.isLocked=!0):(this.dispatchEvent(px),this.isLocked=!1)}function vx(){console.error("THREE.PointerLockControls: Unable to use Pointer Lock API")}const pu=new ai,Cr=new P;class md extends dd{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new lt(e,3)),this.setAttribute("uv",new lt(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new Eo(t,6,1);return this.setAttribute("instanceStart",new ti(n,3,0)),this.setAttribute("instanceEnd",new ti(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new Eo(t,6,1);return this.setAttribute("instanceColorStart",new ti(n,3,0)),this.setAttribute("instanceColorEnd",new ti(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Xv(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),pu.setFromBufferAttribute(t),this.boundingBox.union(pu))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Cr.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Cr)),Cr.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Cr));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}ae.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ye(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Xt.line={uniforms:zo.merge([ae.common,ae.fog,ae.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				// get the offset direction as perpendicular to the view vector
				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 offset;
				if ( position.y < 0.5 ) {

					offset = normalize( cross( start.xyz, worldDir ) );

				} else {

					offset = normalize( cross( end.xyz, worldDir ) );

				}

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// extend the line bounds to encompass  endcaps
					start.xyz += - worldDir * linewidth * 0.5;
					end.xyz += worldDir * linewidth * 0.5;

					// shift the position of the quad so it hugs the forward edge of the line
					offset.xy -= dir * forwardOffset;
					offset.z += 0.5;

				#endif

				// endcaps
				if ( position.y > 1.0 || position.y < 0.0 ) {

					offset.xy += dir * 2.0 * forwardOffset;

				}

				// adjust for linewidth
				offset *= linewidth * 0.5;

				// set the world position
				worldPos = ( position.y < 0.5 ) ? start : end;
				worldPos.xyz += offset;

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class qo extends jt{constructor(e){super({type:"LineMaterial",uniforms:zo.clone(Xt.line.uniforms),vertexShader:Xt.line.vertexShader,fragmentShader:Xt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}}const mu=new P,gu=new P,Rt=new ot,Pt=new ot,vn=new ot,to=new P,no=new gt,It=new jv,_u=new P,Lr=new ai,Rr=new Di,xn=new ot;let Sn,Ci;function vu(i,e,t){return xn.set(0,0,-e,1).applyMatrix4(i.projectionMatrix),xn.multiplyScalar(1/xn.w),xn.x=Ci/t.width,xn.y=Ci/t.height,xn.applyMatrix4(i.projectionMatrixInverse),xn.multiplyScalar(1/xn.w),Math.abs(Math.max(xn.x,xn.y))}function xx(i,e){const t=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let l=0,u=o;l<u;l++){It.start.fromBufferAttribute(s,l),It.end.fromBufferAttribute(r,l),It.applyMatrix4(t);const d=new P,f=new P;Sn.distanceSqToSegment(It.start,It.end,f,d),f.distanceTo(d)<Ci*.5&&e.push({point:f,pointOnLine:d,distance:Sn.origin.distanceTo(f),object:i,face:null,faceIndex:l,uv:null,uv1:null})}}function bx(i,e,t){const n=e.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,l=i.geometry,u=l.attributes.instanceStart,d=l.attributes.instanceEnd,f=Math.min(l.instanceCount,u.count),a=-e.near;Sn.at(1,vn),vn.w=1,vn.applyMatrix4(e.matrixWorldInverse),vn.applyMatrix4(n),vn.multiplyScalar(1/vn.w),vn.x*=r.x/2,vn.y*=r.y/2,vn.z=0,to.copy(vn),no.multiplyMatrices(e.matrixWorldInverse,o);for(let c=0,h=f;c<h;c++){if(Rt.fromBufferAttribute(u,c),Pt.fromBufferAttribute(d,c),Rt.w=1,Pt.w=1,Rt.applyMatrix4(no),Pt.applyMatrix4(no),Rt.z>a&&Pt.z>a)continue;if(Rt.z>a){const v=Rt.z-Pt.z,M=(Rt.z-a)/v;Rt.lerp(Pt,M)}else if(Pt.z>a){const v=Pt.z-Rt.z,M=(Pt.z-a)/v;Pt.lerp(Rt,M)}Rt.applyMatrix4(n),Pt.applyMatrix4(n),Rt.multiplyScalar(1/Rt.w),Pt.multiplyScalar(1/Pt.w),Rt.x*=r.x/2,Rt.y*=r.y/2,Pt.x*=r.x/2,Pt.y*=r.y/2,It.start.copy(Rt),It.start.z=0,It.end.copy(Pt),It.end.z=0;const _=It.closestPointToPointParameter(to,!0);It.at(_,_u);const m=mn.lerp(Rt.z,Pt.z,_),p=m>=-1&&m<=1,x=to.distanceTo(_u)<Ci*.5;if(p&&x){It.start.fromBufferAttribute(u,c),It.end.fromBufferAttribute(d,c),It.start.applyMatrix4(o),It.end.applyMatrix4(o);const v=new P,M=new P;Sn.distanceSqToSegment(It.start,It.end,M,v),t.push({point:M,pointOnLine:v,distance:Sn.origin.distanceTo(M),object:i,face:null,faceIndex:c,uv:null,uv1:null})}}}class yx extends Lt{constructor(e=new md,t=new qo({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,l=0,u=t.count;o<u;o++,l+=2)mu.fromBufferAttribute(t,o),gu.fromBufferAttribute(n,o),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+mu.distanceTo(gu);const r=new Eo(s,2,1);return e.setAttribute("instanceDistanceStart",new ti(r,1,0)),e.setAttribute("instanceDistanceEnd",new ti(r,1,1)),this}raycast(e,t){const n=this.material.worldUnits,s=e.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Sn=e.ray;const o=this.matrixWorld,l=this.geometry,u=this.material;Ci=u.linewidth+r,l.boundingSphere===null&&l.computeBoundingSphere(),Rr.copy(l.boundingSphere).applyMatrix4(o);let d;if(n)d=Ci*.5;else{const a=Math.max(s.near,Rr.distanceToPoint(Sn.origin));d=vu(s,a,u.resolution)}if(Rr.radius+=d,Sn.intersectsSphere(Rr)===!1)return;l.boundingBox===null&&l.computeBoundingBox(),Lr.copy(l.boundingBox).applyMatrix4(o);let f;if(n)f=Ci*.5;else{const a=Math.max(s.near,Lr.distanceToPoint(Sn.origin));f=vu(s,a,u.resolution)}Lr.expandByScalar(f),Sn.intersectsBox(Lr)!==!1&&(n?xx(this,t):bx(this,s,t))}}class gd extends md{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const t=e.length-3,n=new Float32Array(2*t);for(let s=0;s<t;s+=3)n[2*s]=e[s],n[2*s+1]=e[s+1],n[2*s+2]=e[s+2],n[2*s+3]=e[s+3],n[2*s+4]=e[s+4],n[2*s+5]=e[s+5];return super.setPositions(n),this}setColors(e){const t=e.length-3,n=new Float32Array(2*t);for(let s=0;s<t;s+=3)n[2*s]=e[s],n[2*s+1]=e[s+1],n[2*s+2]=e[s+2],n[2*s+3]=e[s+3],n[2*s+4]=e[s+4],n[2*s+5]=e[s+5];return super.setColors(n),this}fromLine(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class Sx extends yx{constructor(e=new gd,t=new qo({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}}function Mx(i,e,t,n){let s=Math.floor(i.x),r=Math.floor(i.y),o=Math.floor(i.z);const l=Math.sign(e.x),u=Math.sign(e.y),d=Math.sign(e.z),f=l!==0?Math.abs(1/e.x):1/0,a=u!==0?Math.abs(1/e.y):1/0,c=d!==0?Math.abs(1/e.z):1/0,h=(x,v)=>v>0?Math.floor(x)+1-x:x-Math.floor(x);let g=l!==0?h(i.x,l)*f:1/0,_=u!==0?h(i.y,u)*a:1/0,m=d!==0?h(i.z,d)*c:1/0,p=0;for(;p<=t;){const x=n(s,r,o);if(x){const v=Ex(i,e,s,r,o,x);if(v&&v.distance<=t)return v}g<_&&g<m?(s+=l,p=g,g+=f):_<m?(r+=u,p=_,_+=a):(o+=d,p=m,m+=c)}return null}function Ex(i,e,t,n,s,r){let o=-1/0,l=1/0;const u={x:0,y:0,z:0},d=[[i.x,e.x,t+r[0],t+r[3],"x"],[i.y,e.y,n+r[1],n+r[4],"y"],[i.z,e.z,s+r[2],s+r[5],"z"]];for(const[f,a,c,h,g]of d){if(a===0){if(f<c||f>h)return null;continue}const _=1/a;let m=(c-f)*_,p=(h-f)*_,x=-1;if(m>p&&([m,p]=[p,m],x=1),m>o&&(o=m,u.x=u.y=u.z=0,u[g]=x),p<l&&(l=p),o>l)return null}return l<0?null:{x:t,y:n,z:s,normal:u,distance:Math.max(o,0)}}const wx=[j.Grass,j.Dirt,j.Stone,j.StoneBrick,j.RedstoneLamp,j.OakLog,j.Leaves,j.Sand,j.Water];function Ax(i,e,t){const n=i*.5,s=e*.5,r=t*.5;return[[-n,-s,-r],[-n,s,-r],[n,s,-r],[n,-s,-r],[-n,-s,-r],[-n,-s,r],[-n,s,r],[-n,s,-r],[-n,s,r],[n,s,r],[n,s,-r],[n,s,r],[n,-s,r],[n,-s,-r],[n,-s,r],[-n,-s,r]].flat()}const Tx=new qo({color:0,opacity:.9,linewidth:1,resolution:new Ye(window.innerWidth,window.innerHeight)}),_d=new gd;_d.setPositions(Ax(1.001,1.001,1.001));const Cx=5,io=.6,so=1.8,ro=1.62,Lx=1.5,Rx=1.27,xu=70,Px=1.15,Dx=1.1,Ix=.857,Ux=350,bu=.98,yu=1/.6,Nx=350;var qn,Yn,yi,Si,Zn,Dn,Mi,Os,ks,rs,as,Bs,os,jn,zs,Hs,Kn;const ns=class ns{constructor(e){T(this,"pos",new P);T(this,"prevPos",new P);T(this,"velocity",new P);T(this,"onGround",!1);T(this,"horizontalCollision",!1);T(this,"inFluid",!1);T(this,"inLava",!1);T(this,"fluidDepth",0);T(this,"eyeSubmerged",!1);T(this,"jumpCooldown",0);T(this,"isSprinting",!1);T(this,"isSneaking",!1);T(this,"flying",!1);T(this,"swingTime",-1);St(this,qn,!1);St(this,Yn,!1);St(this,yi,!1);St(this,Si,!1);St(this,Zn,!1);St(this,Dn,!1);St(this,Mi,!1);St(this,Os,0);St(this,ks,0);St(this,rs,0);St(this,as,0);St(this,Bs,yu);St(this,os,1);St(this,jn,ro);T(this,"camera",new sn(xu,window.innerWidth/window.innerHeight,.1,5e3));T(this,"cameraHelper",new Kv(this.camera));T(this,"boundsHelper",new Lt(new oi(io,so,io),new Vs({wireframe:!0})));T(this,"selectionHelper",new Sx(_d,Tx));T(this,"controls",new mx(this.camera,document.body));St(this,zs,new P);St(this,Hs,new si(0,0,0,"YXZ"));St(this,Kn,new Ye);T(this,"selectedCoords",null);T(this,"blockPlacementCoords",null);T(this,"selectedNormal",null);T(this,"hotbar",Yr.creative(wx));T(this,"onHotbarChange",()=>{});this.teleport(32,72+ro,32),this.boundsHelper.visible=!1,this.cameraHelper.visible=!1,this.selectionHelper.visible=!1,e.add(this.camera),e.add(this.cameraHelper),e.add(this.boundsHelper),e.add(this.selectionHelper),document.addEventListener("keydown",this.onKeyDown.bind(this)),document.addEventListener("keyup",this.onKeyUp.bind(this)),document.addEventListener("wheel",this.onWheel.bind(this),{passive:!0}),document.addEventListener("pointerlockchange",()=>{this.controls.isLocked||this.releaseKeys()}),window.addEventListener("blur",()=>this.releaseKeys())}get position(){return this.camera.position}teleport(e,t,n){this.placeFeet(e,t-Oe(this,jn),n)}placeFeet(e,t,n){this.pos.set(e,t,n),this.prevPos.copy(this.pos),this.velocity.set(0,0,0),this.camera.position.set(e,t+Oe(this,jn),n)}swing(){(this.swingTime<0||this.swingTime>=ns.SWING_DURATION/2)&&(this.swingTime=0)}tickSwing(){this.swingTime<0||(this.swingTime++,this.swingTime>=ns.SWING_DURATION&&(this.swingTime=-1))}swingProgress(e){return this.swingTime<0?0:Math.min(1,(this.swingTime+e)/ns.SWING_DURATION)}get eyeHeight(){return this.isSneaking?Rx:ro}get height(){return this.isSneaking?Lx:so}get yaw(){return Oe(this,Hs).setFromQuaternion(this.camera.quaternion),Oe(this,Hs).y}get jumping(){return Oe(this,Zn)}getBox(){const e=io/2;return{minX:this.pos.x-e,minY:this.pos.y,minZ:this.pos.z-e,maxX:this.pos.x+e,maxY:this.pos.y+this.height,maxZ:this.pos.z+e}}intersectsBlock(e,t,n){return To(this.getBox(),{minX:e,minY:t,minZ:n,maxX:e+1,maxY:t+1,maxZ:n+1})}beginTick(){this.prevPos.copy(this.pos)}get ascending(){return Oe(this,Zn)}get descending(){return Oe(this,Dn)}tickInput(){const e=this.isSneaking;this.isSneaking=Oe(this,Dn)&&!this.inFluid&&!this.flying,this.isSneaking&&!e&&(this.isSprinting=!1);const n=Oe(this,qn)&&!Oe(this,Yn)&&!this.isSneaking&&(!this.inFluid||this.flying);n&&Oe(this,Mi)&&(this.isSprinting=!0),n||(this.isSprinting=!1)}tickSprint(){this.horizontalCollision&&(this.isSprinting=!1)}moveInput(){return Oe(this,Kn).set((Oe(this,Si)?1:0)-(Oe(this,yi)?1:0),(Oe(this,qn)?1:0)-(Oe(this,Yn)?1:0)),Oe(this,Kn).lengthSq()>1&&Oe(this,Kn).normalize(),Oe(this,Kn).multiplyScalar(this.isSneaking?bu*at.SNEAK_MULTIPLIER:bu),Oe(this,Kn)}speedMultiplier(){return this.isSprinting?at.SPRINT_MULTIPLIER:1}tickStepSounds(e){if(!this.onGround||this.inFluid||this.isSneaking)return;const t=this.pos.x-this.prevPos.x,n=this.pos.z-this.prevPos.z;Ke(this,as,Oe(this,as)+Math.sqrt(t*t+n*n)),Oe(this,as)>=Oe(this,Bs)&&(Ke(this,Bs,Oe(this,as)+yu),e!==j.Air&&Fn.playStep(Xe(e).sound))}interpolate(e){this.camera.position.lerpVectors(this.prevPos,this.pos,e),this.camera.position.y+=Oe(this,jn)}update(e,t){this.updateEyeHeight(e),this.updateCameraFOV(e),this.updateBoundsHelper(),this.updateRaycaster(t),this.updateDebugPosition(),this.pos.y<-8&&this.placeFeet(this.pos.x,t.chunkSize.height+10,this.pos.z)}getLook(){const e=new si().setFromQuaternion(this.camera.quaternion,"YXZ");return{yaw:e.y,pitch:e.x}}setLook(e,t){this.camera.quaternion.setFromEuler(new si(t,e,0,"YXZ"))}updateEyeHeight(e){const t=this.eyeHeight,n=1-Math.pow(.001,e);Ke(this,jn,Oe(this,jn)+(t-Oe(this,jn))*n)}updateBoundsHelper(){this.boundsHelper.position.set(this.pos.x,this.pos.y+this.height/2,this.pos.z),this.boundsHelper.scale.y=this.height/so}updateRaycaster(e){this.camera.getWorldDirection(Oe(this,zs));const t=Mx(this.position,Oe(this,zs),Cx,(f,a,c)=>{const h=e.getBlock(f,a,c);if(h===void 0||h===j.Air)return null;const g=Xe(h);return g.fluid?null:g.box});if(!t){this.selectedCoords=null,this.blockPlacementCoords=null,this.selectedNormal=null,this.selectionHelper.visible=!1;return}this.selectedCoords=new P(t.x,t.y,t.z),this.selectedNormal=new P(t.normal.x,t.normal.y,t.normal.z);const n=Xe(e.getBlock(t.x,t.y,t.z)??j.Air);this.blockPlacementCoords=n.replaceable?this.selectedCoords.clone():new P(t.x+t.normal.x,t.y+t.normal.y,t.z+t.normal.z);const[s,r,o,l,u,d]=n.box;this.selectionHelper.position.set(t.x+(s+l)/2,t.y+(r+u)/2,t.z+(o+d)/2),this.selectionHelper.scale.set(l-s,u-r,d-o),this.selectionHelper.visible=!0}updateDebugPosition(){const e=document.getElementById("player-pos-x");e&&(e.innerHTML=`x: ${this.pos.x.toFixed(3)}`);const t=document.getElementById("player-pos-y");t&&(t.innerHTML=`y: ${this.pos.y.toFixed(3)}`);const n=document.getElementById("player-pos-z");n&&(n.innerHTML=`z: ${this.pos.z.toFixed(3)}`)}updateCameraFOV(e){const t=(this.isSprinting?Px:1)*(this.flying?Dx:1),n=1-Math.pow(.5,e*at.TICK_RATE);Ke(this,os,Oe(this,os)+(t-Oe(this,os))*n);let s=xu*Oe(this,os);this.eyeSubmerged&&(s*=Ix),Math.abs(s-this.camera.fov)>.001&&(this.camera.fov=s,this.camera.updateProjectionMatrix())}get activeBlockId(){return this.hotbar.selectedBlock}selectSlot(e){this.hotbar.select(e),this.onHotbarChange()}onWheel(e){!this.controls.isLocked||e.deltaY===0||this.selectSlot(this.hotbar.selected+Math.sign(e.deltaY))}releaseKeys(){Ke(this,qn,!1),Ke(this,Yn,!1),Ke(this,yi,!1),Ke(this,Si,!1),Ke(this,Zn,!1),Ke(this,Dn,!1),Ke(this,Mi,!1)}onKeyDown(e){if(!(e.repeat||!this.controls.isLocked))switch(e.code){case"Digit1":case"Digit2":case"Digit3":case"Digit4":case"Digit5":case"Digit6":case"Digit7":case"Digit8":case"Digit9":this.selectSlot(Number(e.code.slice(-1))-1);break;case"KeyW":{const t=performance.now();t-Oe(this,Os)<Ux&&Oe(this,ks)>0&&!Oe(this,Dn)&&(this.isSprinting=!0),Ke(this,Os,t),tl(this,ks)._++,Ke(this,qn,!0);break}case"KeyA":Ke(this,yi,!0);break;case"KeyS":Ke(this,Yn,!0);break;case"KeyD":Ke(this,Si,!0);break;case"Space":{const t=performance.now();t-Oe(this,rs)<Nx?(this.flying=!this.flying,Ke(this,rs,0),this.flying&&(this.velocity.y=0)):Ke(this,rs,t),Ke(this,Zn,!0);break}case"ShiftLeft":case"ShiftRight":Ke(this,Dn,!0);break;case"ControlLeft":case"ControlRight":Ke(this,Mi,!0);break}}onKeyUp(e){switch(e.code){case"KeyW":Ke(this,qn,!1);break;case"KeyA":Ke(this,yi,!1);break;case"KeyS":Ke(this,Yn,!1);break;case"KeyD":Ke(this,Si,!1);break;case"Space":Ke(this,Zn,!1);break;case"ShiftLeft":case"ShiftRight":Ke(this,Dn,!1);break;case"ControlLeft":case"ControlRight":Ke(this,Mi,!1);break}}};qn=new WeakMap,Yn=new WeakMap,yi=new WeakMap,Si=new WeakMap,Zn=new WeakMap,Dn=new WeakMap,Mi=new WeakMap,Os=new WeakMap,ks=new WeakMap,rs=new WeakMap,as=new WeakMap,Bs=new WeakMap,os=new WeakMap,jn=new WeakMap,zs=new WeakMap,Hs=new WeakMap,Kn=new WeakMap,T(ns,"SWING_DURATION",6);let Lo=ns;const Fx=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    // Always behind everything else
    gl_Position.z = gl_Position.w;
  }
`,Ox=`
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uVoid;
  uniform vec3 uSunDir;
  // LevelRenderer.getStarBrightness: 0 by day, peaks at 0.5 at midnight
  uniform float uStarBrightness;
  uniform sampler2D uSun;
  uniform sampler2D uMoon;
  // 0..7, Level.getMoonPhase; 0 is the full moon
  uniform float uMoonPhase;
  // Blocks; Java fogs the sky (FOG_SKY) linearly from 0 to the view distance
  uniform float uFogEnd;
  varying vec3 vDir;

  float hash(vec3 p) {
    p = fract(p * vec3(443.897, 441.423, 437.195));
    p += dot(p, p.yzx + 19.19);
    return fract((p.x + p.y) * p.z);
  }

  // Java draws the sun and moon as flat quads 100 blocks out (renderSky:
  // sun 30 wide, moon 20 wide). Returns the 0..1 texture coordinate of this
  // view ray on such a quad, or a value outside 0..1 when it misses.
  vec2 celestialUv(vec3 dir, vec3 axis, float halfSize) {
    float t = dot(dir, axis);
    if (t <= 0.0) return vec2(-1.0);
    vec3 hit = dir * (100.0 / t);
    // Keep one edge level with the horizon (the tilted orbit never passes
    // straight overhead, so this is always defined)
    vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), axis));
    vec3 up = cross(axis, side);
    return vec2(dot(hit, side), dot(hit, up)) / (2.0 * halfSize) + 0.5;
  }

  bool inQuad(vec2 uv) {
    return all(greaterThanEqual(uv, vec2(0.0))) && all(lessThan(uv, vec2(1.0)));
  }

  void main() {
    vec3 dir = normalize(vDir);
    float h = dir.y;
    // Java draws the sky as a plane 16 blocks up (LevelRenderer.buildSkyDisc),
    // so the fog colour takes over as the view flattens towards the horizon
    float skyDist = 16.0 / max(h, 1e-3);
    float skyFog = clamp(skyDist / uFogEnd, 0.0, 1.0);
    vec3 c = h >= 0.0
      ? mix(uZenith, uHorizon, skyFog)
      : mix(uHorizon, uVoid, smoothstep(0.08, 0.45, -h));

    // ~1500 tiny stars (LevelRenderer.drawStars: size 0.15..0.25 at
    // distance 100), added on top like Java's additive star pass
    if (uStarBrightness > 0.0 && h > 0.0) {
      vec3 cellPos = dir * 60.0;
      vec3 cell = floor(cellPos);
      float pick = hash(cell);
      if (pick > 0.982) {
        vec3 centre = cell + 0.2 + 0.6 * vec3(hash(cell + 1.0), hash(cell + 2.0), hash(cell + 3.0));
        float d = length(cellPos - centre);
        float size = 0.09 + 0.06 * hash(cell + 4.0);
        float star = 1.0 - smoothstep(size, size + 0.06, d);
        c += vec3(star * uStarBrightness) * smoothstep(0.0, 0.15, h);
      }
    }

    // Sun and moon are textured quads blended additively (SRC_ALPHA, ONE)
    // Quads are Java's sizes (sun 60 wide, moon 40 wide at distance 100); the
    // Bedrock textures keep the bright body in the middle quarter of each
    // 32 px cell with a soft halo around it
    vec2 sunUv = celestialUv(dir, uSunDir, 30.0);
    if (inQuad(sunUv)) {
      vec4 sun = texture2D(uSun, sunUv);
      c += sun.rgb * sun.a;
    }
    vec2 moonUv = celestialUv(dir, -uSunDir, 20.0);
    if (inQuad(moonUv)) {
      vec2 cell = vec2(mod(uMoonPhase, 4.0), floor(uMoonPhase / 4.0));
      vec4 moon = texture2D(uMoon, (moonUv + cell) / vec2(4.0, 2.0));
      c += moon.rgb;
    }

    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }
`,kx=new be(7907327),Bx=new be(12638463),zx=new be(197644),Hx=new be(724508),Su=new be(14711098);function Mu(i){const e=new ud().load(`textures/environment/${i}.png`);return e.colorSpace=yt,e.magFilter=bt,e.minFilter=bt,e.generateMipmaps=!1,e.flipY=!1,e}function Gx(i){const e=mn.clamp(1-(Math.cos(i*2*Math.PI)*2+.25),0,1);return e*e*.5}class $x{constructor(){T(this,"mesh");T(this,"cycleLength",600);T(this,"timeOffset",0);T(this,"horizon",new be);T(this,"zenith",new be);T(this,"sunDir",new P(0,1,0));T(this,"daylight",1);T(this,"timeOfDay",0);T(this,"uniforms",{uZenith:{value:new be},uHorizon:{value:new be},uVoid:{value:new be},uSunDir:{value:new P(0,1,0)},uStarBrightness:{value:0},uSun:{value:Mu("sun")},uMoon:{value:Mu("moon_phases")},uMoonPhase:{value:0},uFogEnd:{value:128}});this.mesh=new Lt(new $o(1e3,32,24),new jt({vertexShader:Fx,fragmentShader:Ox,uniforms:this.uniforms,side:Wt,depthWrite:!1,depthTest:!1})),this.mesh.renderOrder=-1,this.mesh.frustumCulled=!1,this.update(0,new P)}set fogEnd(e){this.uniforms.uFogEnd.value=Math.max(16,e)}sunAngle(e){return 2*Math.PI*(e/this.cycleLength+this.timeOffset)+Math.PI/6}update(e,t){const n=this.sunAngle(e);this.sunDir.set(Math.cos(n),Math.sin(n),.25).normalize();const s=this.sunDir.y,r=mn.smoothstep(s,-.12,.28),o=1-mn.smoothstep(Math.abs(s),0,.22);this.daylight=r,this.zenith.copy(zx).lerp(kx,r),this.horizon.copy(Hx).lerp(Bx,r),this.horizon.lerp(Su,o*.65),this.zenith.lerp(Su,o*.12),this.uniforms.uZenith.value.copy(this.zenith),this.uniforms.uHorizon.value.copy(this.horizon),this.uniforms.uVoid.value.copy(this.horizon).multiplyScalar(.55),this.uniforms.uSunDir.value.copy(this.sunDir),this.timeOfDay=mn.euclideanModulo((n-Math.PI/2)/(2*Math.PI),1),this.uniforms.uStarBrightness.value=Gx(this.timeOfDay),this.uniforms.uMoonPhase.value=Math.floor(e/this.cycleLength+this.timeOffset)%8,this.mesh.position.copy(t)}}function Eu(i){return i.toString().replace(/\B(?=(\d{3})+(?!\d))/g,",")}const ao=8;class Zr{constructor(){T(this,"chunks",new Map);T(this,"dirty",new Set)}static key(e,t){return`${e},${t}`}clear(){this.chunks.clear(),this.dirty.clear()}getChunk(e,t){return this.chunks.get(Zr.key(e,t))}set(e,t,n,s){const r=Zr.key(e,t);let o=this.chunks.get(r);o||(o=new Map,this.chunks.set(r,o)),o.set(n,s),this.dirty.add(r)}get editCount(){let e=0;for(const t of this.chunks.values())e+=t.size;return e}get hasDirty(){return this.dirty.size>0}takeDirty(){const e=[];for(const t of this.dirty)e.push([t,this.pack(this.chunks.get(t))]);return this.dirty.clear(),e}load(e){this.clear();for(const[t,n]of e){const s=new Map;for(const r of n)s.set(r>>>ao,r&(1<<ao)-1);this.chunks.set(t,s)}}pack(e){if(!e)return new Uint32Array(0);const t=new Uint32Array(e.size);let n=0;for(const[s,r]of e)t[n++]=s<<ao|r;return t}}const wu={[j.Water]:{interval:.25,dropOff:1,slopeDistance:4,infinite:!0},[j.Lava]:{interval:1.5,dropOff:2,slopeDistance:2,infinite:!1}},Pr=[[1,0],[-1,0],[0,1],[0,-1]],jr=Io+1,Dr=1e3,oo=i=>i.fluidFalling||i.fluidLevel===0?jr:jr-i.fluidLevel,Vx=(i,e,t)=>`${i},${e},${t}`;class Wx{constructor(e){T(this,"pending",new Map);T(this,"timers",new Map);T(this,"budget",4096);this.world=e;for(const t of Object.keys(wu))this.pending.set(Number(t),new Set),this.timers.set(Number(t),0)}get pendingCount(){let e=0;for(const t of this.pending.values())e+=t.size;return e}scheduleAround(e,t,n){this.schedule(e,t,n),this.schedule(e+1,t,n),this.schedule(e-1,t,n),this.schedule(e,t+1,n),this.schedule(e,t-1,n),this.schedule(e,t,n+1),this.schedule(e,t,n-1)}schedule(e,t,n){var o;const s=this.world.getBlock(e,t,n);if(s===void 0)return;const r=Xe(s);r.fluid&&((o=this.pending.get(r.fluidSource))==null||o.add(Vx(e,t,n)))}update(e){for(const[t,n]of Object.entries(wu)){const s=Number(t),r=(this.timers.get(s)??0)+e;if(r<n.interval){this.timers.set(s,r);continue}this.timers.set(s,0),this.tick(s,n)}}tick(e,t){const n=this.pending.get(e);if(!n||n.size===0)return;const s=[...n].slice(0,this.budget);for(const r of s)n.delete(r);for(const r of s){const[o,l,u]=r.split(",").map(Number);this.tickCell(o,l,u,e,t)}}tickCell(e,t,n,s,r){const o=this.world.getBlock(e,t,n);if(o===void 0)return;let l=Xe(o);if(!l.fluid||l.fluidSource!==s)return;if(l.fluidLevel>0||l.fluidFalling){const g=this.computeLevel(e,t,n,s,r);if(g!==o){if(this.set(e,t,n,g),g===j.Air)return;l=Xe(g)}}const u=this.world.getBlock(e,t-1,n);u!==void 0&&this.canFlowInto(u,s,!0)&&this.flowInto(e,t-1,n,u,s,yr(s,1,!0));const d=l.fluidLevel===0&&!l.fluidFalling,f=u!==void 0&&this.isHole(u,s);if(!d&&f)return;const a=oo(l)-r.dropOff;if(a<=0)return;const c=jr-a,h=yr(s,c);for(const[g,_]of this.spreadDirections(e,t,n,s,r)){const m=e+g,p=n+_,x=this.world.getBlock(m,t,p);if(x===void 0||!this.canFlowInto(x,s,!1))continue;const v=Xe(x);v.fluid&&oo(v)>=a||this.flowInto(m,t,p,x,s,h)}}computeLevel(e,t,n,s,r){const o=this.world.getBlock(e,t+1,n);if(o!==void 0&&this.isSame(o,s))return yr(s,1,!0);let l=0,u=0;for(const[f,a]of Pr){const c=this.world.getBlock(e+f,t,n+a);if(c===void 0||!this.isSame(c,s))continue;const h=Xe(c);h.fluidLevel===0&&!h.fluidFalling&&u++,l=Math.max(l,oo(h))}if(r.infinite&&u>=2){const f=this.world.getBlock(e,t-1,n),a=f===void 0?void 0:Xe(f);if(a&&(!a.passable||a.fluidSource===s&&a.fluidLevel===0))return s}const d=l-r.dropOff;return d<=0?j.Air:yr(s,jr-d)}spreadDirections(e,t,n,s,r){let o=Dr;const l=[];for(const[u,d]of Pr){const f=e+u,a=n+d,c=this.world.getBlock(f,t,a);if(c===void 0||!this.canPassThrough(c,s)){l.push(Dr);continue}const h=this.world.getBlock(f,t-1,a),g=h!==void 0&&this.isHole(h,s)?0:this.slopeDistance(f,t,a,1,u,d,s,r);l.push(g),o=Math.min(o,g)}return Pr.filter((u,d)=>o===Dr||l[d]===o)}slopeDistance(e,t,n,s,r,o,l,u){let d=Dr;for(const[f,a]of Pr){if(f===-r&&a===-o)continue;const c=e+f,h=n+a,g=this.world.getBlock(c,t,h);if(g===void 0||!this.canPassThrough(g,l))continue;const _=this.world.getBlock(c,t-1,h);if(_!==void 0&&this.isHole(_,l))return s;s<u.slopeDistance&&(d=Math.min(d,this.slopeDistance(c,t,h,s+1,f,a,l,u)))}return d}isSame(e,t){const n=Xe(e);return n.fluid&&n.fluidSource===t}canPassThrough(e,t){const n=Xe(e);return n.fluid?n.fluidSource===t&&n.fluidLevel>0:n.passable}isHole(e,t){const n=Xe(e);return n.fluid?n.fluidSource===t:n.passable}canFlowInto(e,t,n){const s=Xe(e);return s.fluid?s.fluidSource!==t?!0:s.fluidLevel===0&&!s.fluidFalling?!1:n?!s.fluidFalling:!0:s.passable}flowInto(e,t,n,s,r,o){const l=Xe(s);if(l.fluid&&l.fluidSource!==r){this.set(e,t,n,j.Stone);return}this.set(e,t,n,o)}set(e,t,n,s){this.world.setBlockDeferred(e,t,n,s)&&this.scheduleAround(e,t,n)}}/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const vd=Symbol("Comlink.proxy"),Xx=Symbol("Comlink.endpoint"),qx=Symbol("Comlink.releaseProxy"),lo=Symbol("Comlink.finalizer"),Or=Symbol("Comlink.thrown"),xd=i=>typeof i=="object"&&i!==null||typeof i=="function",Yx={canHandle:i=>xd(i)&&i[vd],serialize(i){const{port1:e,port2:t}=new MessageChannel;return yd(i,e),[t,[t]]},deserialize(i){return i.start(),Md(i)}},Zx={canHandle:i=>xd(i)&&Or in i,serialize({value:i}){let e;return i instanceof Error?e={isError:!0,value:{message:i.message,name:i.name,stack:i.stack}}:e={isError:!1,value:i},[e,[]]},deserialize(i){throw i.isError?Object.assign(new Error(i.value.message),i.value):i.value}},bd=new Map([["proxy",Yx],["throw",Zx]]);function jx(i,e){for(const t of i)if(e===t||t==="*"||t instanceof RegExp&&t.test(e))return!0;return!1}function yd(i,e=globalThis,t=["*"]){e.addEventListener("message",function n(s){if(!s||!s.data)return;if(!jx(t,s.origin)){console.warn(`Invalid origin '${s.origin}' for comlink proxy`);return}const{id:r,type:o,path:l}=Object.assign({path:[]},s.data),u=(s.data.argumentList||[]).map(bi);let d;try{const f=l.slice(0,-1).reduce((c,h)=>c[h],i),a=l.reduce((c,h)=>c[h],i);switch(o){case"GET":d=a;break;case"SET":f[l.slice(-1)[0]]=bi(s.data.value),d=!0;break;case"APPLY":d=a.apply(f,u);break;case"CONSTRUCT":{const c=new a(...u);d=tb(c)}break;case"ENDPOINT":{const{port1:c,port2:h}=new MessageChannel;yd(i,h),d=Po(c,[c])}break;case"RELEASE":d=void 0;break;default:return}}catch(f){d={value:f,[Or]:0}}Promise.resolve(d).catch(f=>({value:f,[Or]:0})).then(f=>{const[a,c]=Qr(f);e.postMessage(Object.assign(Object.assign({},a),{id:r}),c),o==="RELEASE"&&(e.removeEventListener("message",n),Sd(e),lo in i&&typeof i[lo]=="function"&&i[lo]())}).catch(f=>{const[a,c]=Qr({value:new TypeError("Unserializable return value"),[Or]:0});e.postMessage(Object.assign(Object.assign({},a),{id:r}),c)})}),e.start&&e.start()}function Kx(i){return i.constructor.name==="MessagePort"}function Sd(i){Kx(i)&&i.close()}function Md(i,e){return Ro(i,[],e)}function Ir(i){if(i)throw new Error("Proxy has been released and is not useable")}function Ed(i){return Ki(i,{type:"RELEASE"}).then(()=>{Sd(i)})}const Kr=new WeakMap,Jr="FinalizationRegistry"in globalThis&&new FinalizationRegistry(i=>{const e=(Kr.get(i)||0)-1;Kr.set(i,e),e===0&&Ed(i)});function Jx(i,e){const t=(Kr.get(e)||0)+1;Kr.set(e,t),Jr&&Jr.register(i,e,i)}function Qx(i){Jr&&Jr.unregister(i)}function Ro(i,e=[],t=function(){}){let n=!1;const s=new Proxy(t,{get(r,o){if(Ir(n),o===qx)return()=>{Qx(s),Ed(i),n=!0};if(o==="then"){if(e.length===0)return{then:()=>s};const l=Ki(i,{type:"GET",path:e.map(u=>u.toString())}).then(bi);return l.then.bind(l)}return Ro(i,[...e,o])},set(r,o,l){Ir(n);const[u,d]=Qr(l);return Ki(i,{type:"SET",path:[...e,o].map(f=>f.toString()),value:u},d).then(bi)},apply(r,o,l){Ir(n);const u=e[e.length-1];if(u===Xx)return Ki(i,{type:"ENDPOINT"}).then(bi);if(u==="bind")return Ro(i,e.slice(0,-1));const[d,f]=Au(l);return Ki(i,{type:"APPLY",path:e.map(a=>a.toString()),argumentList:d},f).then(bi)},construct(r,o){Ir(n);const[l,u]=Au(o);return Ki(i,{type:"CONSTRUCT",path:e.map(d=>d.toString()),argumentList:l},u).then(bi)}});return Jx(s,i),s}function eb(i){return Array.prototype.concat.apply([],i)}function Au(i){const e=i.map(Qr);return[e.map(t=>t[0]),eb(e.map(t=>t[1]))]}const wd=new WeakMap;function Po(i,e){return wd.set(i,e),i}function tb(i){return Object.assign(i,{[vd]:!0})}function Qr(i){for(const[e,t]of bd)if(t.canHandle(i)){const[n,s]=t.serialize(i);return[{type:"HANDLER",name:e,value:n},s]}return[{type:"RAW",value:i},wd.get(i)||[]]}function bi(i){switch(i.type){case"HANDLER":return bd.get(i.name).deserialize(i.value);case"RAW":return i.value}}function Ki(i,e,t){return new Promise(n=>{const s=nb();i.addEventListener("message",function r(o){!o.data||!o.data.id||o.data.id!==s||(i.removeEventListener("message",r),n(o.data))}),i.start&&i.start(),i.postMessage(Object.assign({id:s},e),t)})}function nb(){return new Array(4).fill(0).map(()=>Math.floor(Math.random()*Number.MAX_SAFE_INTEGER).toString(16)).join("-")}const Cs=class Cs{constructor(e=Cs.defaultSize()){T(this,"workers",[]);T(this,"pending",0);for(let t=0;t<e;t++)this.workers.push({api:Md(new Worker(new URL(""+new URL("chunkWorker-8r6KzfDr.js",import.meta.url).href,import.meta.url))),busy:0})}static defaultSize(){const e=navigator.hardwareConcurrency||4;return Math.max(2,Math.min(8,e-1))}get size(){return Math.max(1,this.workers.length-1)}get inFlight(){return this.pending}async run(e,t=!1){let n=this.workers[Cs.INTERACTIVE];if(!t){const s=this.workers.length>1?1:0;n=this.workers[s];for(let r=s;r<this.workers.length;r++)this.workers[r].busy<n.busy&&(n=this.workers[r])}n.busy++,this.pending++;try{return await e(n.api)}finally{n.busy--,this.pending--}}};T(Cs,"INTERACTIVE",0);let Do=Cs;class ib extends ei{constructor(t,n,s,r,o,l,u){super();T(this,"chunkX");T(this,"chunkZ");T(this,"size");T(this,"params");T(this,"dataStore");T(this,"data",null);T(this,"loaded",!1);T(this,"meshDirty",!1);T(this,"disposed",!1);T(this,"opaqueMesh",null);T(this,"cutoutMesh",null);T(this,"translucentMesh",null);T(this,"meshing",!1);T(this,"meshVersion",0);T(this,"edits",new Map);T(this,"onNeighborsAffected",()=>{});this.pool=l,this.materials=u,this.chunkX=t,this.chunkZ=n,this.size=s,this.params=r,this.dataStore=o,this.position.set(t*s.width,0,n*s.width),this.matrixAutoUpdate=!1,this.updateMatrix()}async generate(){const t=await this.pool.run(n=>n.generateChunk(this.size,this.params,this.chunkX,this.chunkZ));this.disposed||(this.data=t,this.loadPlayerChanges(),this.loaded=!0,this.meshDirty=!0)}loadPlayerChanges(){if(!this.data)return;const t=this.dataStore.getChunk(this.chunkX,this.chunkZ);if(t)for(const[n,s]of t)n<this.data.length&&(this.data[n]=s)}async remesh(t,n=!1){if(!this.data)return;this.meshDirty=!1,this.meshing=!0;const s=++this.meshVersion,r={chunks:t.chunks.map(f=>(f==null?void 0:f.slice())??null)},o=r.chunks.flatMap(f=>f?[f.buffer]:[]),l=this.edits;this.edits=new Map;let u;l.size>0&&(u={indices:Int32Array.from(l.keys()),prevIds:Uint8Array.from(l.values())});const d=await this.pool.run(f=>f.buildChunkMesh(this.size,Po(r,o),u&&Po(u,[u.indices.buffer,u.prevIds.buffer])),n);if(s!==this.meshVersion||this.disposed){for(const[f,a]of l)this.edits.set(f,a);return}this.meshing=!1,this.applyMesh(d),d.affectedNeighbors&&this.onNeighborsAffected(d.affectedNeighbors)}get isMeshing(){return this.meshing}applyMesh(t){this.opaqueMesh=this.swapMesh(this.opaqueMesh,t.opaque,this.materials.opaque),this.cutoutMesh=this.swapMesh(this.cutoutMesh,t.cutout,this.materials.cutout),this.translucentMesh=this.swapMesh(this.translucentMesh,t.translucent,this.materials.translucent)}swapMesh(t,n,s){if(t&&(this.remove(t),t.geometry.dispose()),n.indexCount===0)return null;const r=new Bt;r.setAttribute("position",new Ct(n.positions,3)),r.setAttribute("uv",new Ct(n.uvs,2)),r.setAttribute("aLayer",new Ct(n.layers,1)),r.setAttribute("aFlags",new Ct(n.flags,1)),r.setAttribute("aLight",new Ct(n.lights,2,!0)),r.setIndex(new Ct(n.indices,1)),r.boundingSphere=new Di(new P(this.size.width/2,this.size.height/2,this.size.width/2),Math.hypot(this.size.width,this.size.height,this.size.width)/2);const o=new Lt(r,s);return o.matrixAutoUpdate=!1,this.add(o),o}getBlock(t,n,s){if(!(!this.data||!Kc(this.size,t,n,s)))return this.data[jc(this.size,t,n,s)]}setBlock(t,n,s,r){if(!this.data||!Kc(this.size,t,n,s))return!1;const o=jc(this.size,t,n,s),l=this.data[o];return l===r?!1:(this.data[o]=r,this.dataStore.set(this.chunkX,this.chunkZ,o,r),this.edits.has(o)||this.edits.set(o,l),this.meshDirty=!0,!0)}dispose(){this.disposed=!0,this.meshVersion++;for(const t of[this.opaqueMesh,this.cutoutMesh,this.translucentMesh])t&&(this.remove(t),t.geometry.dispose());this.opaqueMesh=null,this.cutoutMesh=null,this.translucentMesh=null}}class sb extends ei{constructor(t=0,n,s){super();T(this,"scene");T(this,"renderDistance",18);T(this,"chunkSize",{width:16,height:128});T(this,"initialLoadComplete",!1);T(this,"params",{seed:0,terrain:{seaLevel:62,continentScale:700,erosionScale:480,ridgeScale:170,detailScale:42,biomeScale:560,riverScale:420,rivers:!0,amplitude:1},caves:{enabled:!0,cheeseScale:52,cheeseThreshold:.5,spaghettiScale:34,spaghettiRadius:.085,lavaLevel:10,ravines:!0},trees:{density:1},vegetation:{density:1},ores:{density:1}});T(this,"dataStore",new Zr);T(this,"pool",new Do);T(this,"materials");T(this,"fluids",new Wx(this));T(this,"restorePosition",null);T(this,"onInitialLoad",null);T(this,"chunks",new Map);T(this,"generating",0);T(this,"lastCenter",null);T(this,"spawnPoint",new P(32,0,32));T(this,"lastRenderDistance",-1);T(this,"visibleChunks",[]);this.params.seed=t,this.scene=n,this.materials=s,this.matrixAutoUpdate=!1}get wireframeMode(){return this.materials.uniforms.uWireframe.value}set wireframeMode(t){this.materials.wireframe=t}get chunkCount(){return this.chunks.size}get seed(){return this.params.seed}set seed(t){this.params.seed=t}regenerate(t,n=new P(32,0,32)){for(const s of this.chunks.values())s.dispose(),this.remove(s);this.chunks.clear(),this.lastCenter=null,this.restorePosition=null,this.spawnPoint.set(n.x,0,n.z),t.teleport(n.x,this.chunkSize.height+10,n.z),this.initialLoadComplete=!1,this.setLoadingScreenVisible(!0),this.update(t)}setLoadingScreenVisible(t){const n=document.getElementById("menu"),s=document.getElementById("loading");n&&(n.style.display=t?"flex":"none"),s&&(s.style.display=t?"block":"none")}restore(t,n){this.restorePosition=n.clone(),this.spawnPoint.set(n.x,0,n.z),t.teleport(n.x,n.y,n.z)}getChunkKey(t,n){return`${t},${n}`}update(t){const n=this.worldToChunkCoords(t.position.x,t.position.y,t.position.z).chunk;(!this.lastCenter||this.lastCenter.x!==n.x||this.lastCenter.z!==n.z||this.lastRenderDistance!==this.renderDistance)&&(this.lastCenter=n,this.lastRenderDistance=this.renderDistance,this.visibleChunks=this.getVisibleChunks(n),this.removeUnusedChunks(this.visibleChunks)),this.scheduleGeneration(),this.scheduleMeshing(n),this.initialLoadComplete||this.updateLoadingProgress(t)}scheduleGeneration(){const t=this.pool.size*2;for(const n of this.visibleChunks){if(this.generating>=t)break;const s=this.getChunkKey(n.x,n.z);this.chunks.has(s)||this.generateChunk(n.x,n.z)}}scheduleMeshing(t){const n=this.pool.size*2;let s=0;for(const o of this.chunks.values())o.isMeshing&&s++;if(s>=n)return;const r=[];for(const o of this.chunks.values())o.loaded&&o.meshDirty&&this.neighborsReady(o,t)&&r.push(o);if(r.length!==0){r.sort((o,l)=>Math.hypot(o.chunkX-t.x,o.chunkZ-t.z)-Math.hypot(l.chunkX-t.x,l.chunkZ-t.z));for(const o of r){if(s>=n)break;o.remesh(this.getNeighborhood(o)),s++}}}updateLoadingProgress(t){var l;const n=this.visibleChunks.length;let s=0,r=0;for(const u of this.chunks.values())u.loaded&&s++,(!u.loaded||u.meshDirty||u.isMeshing)&&r++;const o=document.getElementById("loading-progress-bar");if(o){const u=Math.round(s/n*100);o.style.width=`${u}%`}if(!(this.chunks.size<n||r>0)){if(this.initialLoadComplete=!0,this.setLoadingScreenVisible(!1),this.restorePosition){const u=this.restorePosition;t.teleport(u.x,u.y,u.z)}else{const u=this.findSpawn(this.spawnPoint);t.placeFeet(u.x,u.y+1,u.z)}(l=this.onInitialLoad)==null||l.call(this)}}findSpawn(t){const n=this.params.terrain.seaLevel,s=(u,d)=>{for(let f=this.chunkSize.height-1;f>0;f--){const a=this.getBlock(u,f,d);if(a===void 0||a===j.Air)continue;const c=Xe(a);if(c.fluid)return-1;if(!c.passable)return f}return-1},r=Math.floor(t.x),o=Math.floor(t.z),l=this.renderDistance*this.chunkSize.width;for(let u=0;u<=l;u+=2)for(let d=-u;d<=u;d+=2)for(const f of u===0?[0]:[-u,u])for(const[a,c]of[[r+d,o+f],[r+f,o+d]]){const h=s(a,c);if(h>=n)return new P(a+.5,h,c+.5)}return new P(t.x,Math.max(s(r,o),n),t.z)}getBlockUnderneath(t,n){return this.getBlock(Math.floor(t.x),Math.floor(t.y-n/2-1),Math.floor(t.z))}getVisibleChunks(t){const n=[];for(let s=-this.renderDistance;s<=this.renderDistance;s++)for(let r=-this.renderDistance;r<=this.renderDistance;r++)n.push({x:t.x+s,z:t.z+r});return n.sort((s,r)=>Math.hypot(s.x-t.x,s.z-t.z)-Math.hypot(r.x-t.x,r.z-t.z)),n}removeUnusedChunks(t){const n=new Set(t.map(s=>this.getChunkKey(s.x,s.z)));for(const[s,r]of this.chunks)n.has(s)||(r.dispose(),this.remove(r),this.chunks.delete(s))}async generateChunk(t,n){const s=new ib(t,n,{...this.chunkSize},this.params,this.dataStore,this.pool,this.materials);s.onNeighborsAffected=r=>{for(const[o,l]of Sr){if(!(r&1<<ja(o,l)))continue;const u=this.getChunk(t+o,n+l);u!=null&&u.loaded&&(u.meshDirty=!0)}},this.chunks.set(this.getChunkKey(t,n),s),this.add(s),this.generating++;try{await s.generate()}finally{this.generating--}if(!s.disposed)for(const r of this.neighbors(s))r!=null&&r.loaded&&(r.meshDirty=!0)}neighborsReady(t,n){var r;const s=this.renderDistance;for(const[o,l]of Sr){const u=t.chunkX+o,d=t.chunkZ+l;if(Math.abs(u-n.x)<=s&&Math.abs(d-n.z)<=s&&!((r=this.getChunk(u,d))!=null&&r.loaded))return!1}return!0}neighbors(t){return Sr.map(([n,s])=>this.getChunk(t.chunkX+n,t.chunkZ+s))}getNeighborhood(t){const n=new Array(9).fill(null);n[ja(0,0)]=t.data;for(const[s,r]of Sr){const o=this.getChunk(t.chunkX+s,t.chunkZ+r);n[ja(s,r)]=o!=null&&o.loaded?o.data:null}return{chunks:n}}setBlock(t,n,s,r){return this.writeBlock(t,n,s,r,!0)}setBlockDeferred(t,n,s,r){return this.writeBlock(t,n,s,r,!1)}writeBlock(t,n,s,r,o){const l=this.worldToChunkCoords(t,n,s),u=this.getChunk(l.chunk.x,l.chunk.z);if(!(u!=null&&u.loaded))return!1;const{x:d,y:f,z:a}=l.block;return u.setBlock(d,f,a,r)?(o&&u.remesh(this.getNeighborhood(u),!0),!0):!1}addBlock(t,n,s,r){const o=this.getBlock(t,n,s);return o===void 0||!Xe(o).replaceable||!this.setBlock(t,n,s,r)?!1:(Fn.playPlace(Xe(r).sound),this.fluids.scheduleAround(t,n,s),!0)}removeBlock(t,n,s){const r=this.getBlock(t,n,s);if(r===void 0||r===j.Air||r===j.Bedrock)return!1;const o=this.setBlock(t,n,s,j.Air);o&&(Fn.playBreak(Xe(r).sound),this.fluids.scheduleAround(t,n,s));const l=this.getBlock(t,n+1,s),u=l===void 0?void 0:Xe(l);return u&&l!==j.Air&&(u.passable&&!u.fluid||l===j.SnowLayer)&&this.removeBlock(t,n+1,s),o}getSpawn(){return this.findSpawn(this.spawnPoint)}getBlock(t,n,s){const r=this.worldToChunkCoords(t,n,s),o=this.getChunk(r.chunk.x,r.chunk.z);if(o!=null&&o.loaded)return o.getBlock(r.block.x,r.block.y,r.block.z)}worldToChunkCoords(t,n,s){const r=Math.floor(t/this.chunkSize.width),o=Math.floor(s/this.chunkSize.width);return{chunk:{x:r,z:o},block:{x:t-r*this.chunkSize.width,y:n,z:s-o*this.chunkSize.width}}}getChunk(t,n){return this.chunks.get(this.getChunkKey(t,n))}}const co=2,uo=32,rb=1300,ab=new be(666197),ob=new be(8003072);class Ts{constructor(e=null){T(this,"renderer");T(this,"scene");T(this,"stats");T(this,"gui",null);T(this,"debugVisible",!1);T(this,"clock");T(this,"storage");T(this,"meta");T(this,"lastSave",0);T(this,"saveInterval",3);T(this,"sky");T(this,"world");T(this,"player");T(this,"physics");T(this,"breaker");T(this,"hand");T(this,"particles");T(this,"hud",new G0);T(this,"adaptive");T(this,"music",new f0);T(this,"clouds");T(this,"math");T(this,"placeCooldown",0);T(this,"placing",!1);T(this,"wantLock",!1);T(this,"lockRetried",!1);T(this,"lockRetry",0);T(this,"previousTime",0);T(this,"fogColor",new be);this.acces=e,this.previousTime=performance.now(),this.clock=new Zv,this.start()}async start(){var r;const e=document.getElementById("loading");e&&(e.style.display="block");const[t,n]=await Promise.all([x0(),Ei.open()]);y0(t.icons),this.storage=n;const s=await n.loadMeta();if(this.meta=s??Ts.newMeta(),this.initScene(t,this.meta.seed),this.initMath(),this.world.renderDistance=mn.clamp(th(this.acces?8:this.world.renderDistance),co,uo),this.adaptive=new s0(this.world.renderDistance,o=>{this.world.renderDistance=o,this.refreshRenderDistanceLabel()}),s){if(this.world.dataStore.load(await n.loadChunks()),s.player){const{x:o,y:l,z:u,yaw:d,pitch:f}=s.player;this.world.restore(this.player,new P(o,l,u)),this.player.setLook(d,f)}}else await n.saveMeta(this.meta);this.refreshHotbar(),this.initStats(),this.initListeners(),this.initPauseMenu(),this.updateSeedLabel(),(r=this.acces)==null||r.brancher({arreter:async()=>{window.clearTimeout(this.lockRetry),this.math.isOpen&&this.math.close(),this.player.controls.isLocked&&this.player.controls.unlock(),this.math.showHud(!1),this.world.initialLoadComplete&&this.setPauseVisible(!0),await this.flushSave()},enregistrer:()=>this.flushSave(),message:o=>this.math.toast(o,"warn",8e3)}),this.draw()}initMath(){this.math=new dx({resume:()=>this.lockControls(),refreshHotbar:()=>this.refreshHotbar(),selectedSlot:()=>this.player.hotbar.selected,onAnswer:({theme:t,ok:n,given:s,expected:r})=>{var o;this.acces&&((o=window.Suivi)==null||o.jeu({jeu:"mathcraft",ch:"mathcraft",comp:t,ok:n,rep:s,att:n?null:r}))}});const e=this.math.progress;this.player.hotbar.slots=e.hotbar,e.loadPlaced(this.meta.seed),this.breaker.canBreak=(t,n,s,r)=>!kr[r]||e.placed.has(`${t},${n},${s}`)?!0:(this.openMath(()=>this.math.challengeForOre(r,()=>{this.world.removeBlock(t,n,s),this.refreshHotbar()})),!1),this.breaker.onBroken=(t,n,s,r)=>{const o=`${t},${n},${s}`;e.validated.delete(o),e.placed.delete(o)&&(e.add(r,1),e.save(),this.refreshHotbar())}}openMath(e){this.breaker.stop(),this.placing=!1,this.setPauseVisible(!1),e(),this.player.controls.isLocked&&this.player.controls.unlock(),this.math.showHud(!1)}collectStructure(){const e=this.player.selectedCoords,t=this.math.progress.placed;if(!e)return null;const n=`${e.x},${e.y},${e.z}`;if(!t.has(n))return null;const s=[],r=new Set([n]),o=[n],l=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];for(;o.length&&s.length<5e3;){const u=o.shift(),[d,f,a]=u.split(",").map(Number),c=this.world.getBlock(d,f,a);if(c!==void 0){if(c===j.Air){t.delete(u);continue}s.push({x:d,y:f,z:a,id:c});for(const[h,g,_]of l){const m=`${d+h},${f+g},${a+_}`;t.has(m)&&!r.has(m)&&(r.add(m),o.push(m))}}}return s}static newMeta(){const e=Date.now();return{version:Ru,seed:rh(),createdAt:e,updatedAt:e}}async newWorld(){await this.flushSave(),this.math.progress.clearPlaced(this.meta.seed),this.meta=Ts.newMeta(),this.world.dataStore.clear(),await this.storage.clear(),await this.storage.saveMeta(this.meta),this.world.seed=this.meta.seed,this.math.progress.loadPlaced(this.meta.seed),this.updateSeedLabel(),this.setPauseVisible(!1),this.world.regenerate(this.player)}async regenerateWorld(){await this.flushSave(),this.math.progress.clearPlaced(this.meta.seed),this.meta={...Ts.newMeta(),seed:this.world.seed},this.world.dataStore.clear(),await this.storage.clear(),await this.storage.saveMeta(this.meta),this.updateSeedLabel(),this.world.regenerate(this.player)}refreshHotbar(){this.hud.renderHotbar(this.player.hotbar,e=>this.math.progress.count(e))}setRenderDistance(e){const t=mn.clamp(Math.round(e),co,uo);nh(t),this.adaptive.setMax(t),this.refreshRenderDistanceLabel();const n=document.getElementById("render-distance-slider");n instanceof HTMLInputElement&&(n.value=String(t))}refreshRenderDistanceLabel(){const e=document.getElementById("render-distance");if(!e)return;const{max:t,current:n}=this.adaptive;e.textContent=n<t?`Distance d'affichage : ${t} tronçons (auto ${n})`:`Distance d'affichage : ${t} tronçons`}initPauseMenu(){var r;const e=(o,l)=>{var u;(u=document.getElementById(o))==null||u.addEventListener("click",()=>{Fn.play("ui.button.click"),l()})};e("resume",()=>this.lockControls()),(r=document.getElementById("pause"))==null||r.addEventListener("click",o=>{o.target===o.currentTarget&&this.lockControls()}),e("new-world",()=>{confirm("Créer un nouveau monde ? Le monde actuel sera supprimé (ta progression en maths est conservée).")&&this.newWorld()}),e("help",()=>this.openMath(()=>this.math.openAtelier("aide"))),e("atelier",()=>this.openMath(()=>this.math.openAtelier("atelier")));const t=document.getElementById("render-distance-slider");t instanceof HTMLInputElement&&(t.min=String(co),t.max=String(uo),t.addEventListener("input",()=>this.setRenderDistance(Number(t.value))),t.addEventListener("change",()=>Fn.play("ui.button.click"))),this.setRenderDistance(this.adaptive.max);const n=document.getElementById("music-volume-slider"),s=document.getElementById("music-volume");if(n instanceof HTMLInputElement&&s){const o=()=>s.textContent=`Musique : ${Math.round(this.music.volume*100)}%`;n.value=String(Math.round(this.music.volume*100)),o(),n.addEventListener("input",()=>{this.music.setVolume(Number(n.value)/100),o()}),n.addEventListener("change",()=>Fn.play("ui.button.click"))}this.player.controls.addEventListener("lock",()=>{var o;this.wantLock=!1,(o=this.acces)==null||o.reprendre(),this.math.isOpen&&this.math.close(),this.setPauseVisible(!1),this.math.showHud(!0),this.math.renderHud()}),document.addEventListener("pointerlockerror",()=>this.onPointerLockError()),this.player.controls.addEventListener("unlock",()=>{var o;this.wantLock=!1,window.clearTimeout(this.lockRetry),this.breaker.stop(),this.placing=!1,(o=this.acces)==null||o.pause(),this.world.initialLoadComplete&&!this.math.isOpen&&(this.setPauseVisible(!0),this.math.showHud(!1))}),this.world.onInitialLoad=()=>{this.setPauseVisible(!0),this.flushSave()}}lockControls(){this.acces&&!this.acces.autorise||!this.world.initialLoadComplete||this.player.controls.isLocked||(window.clearTimeout(this.lockRetry),this.wantLock=!0,this.lockRetried=!1,this.player.controls.lock())}onPointerLockError(){this.math.isOpen||this.setPauseVisible(!0),!(!this.wantLock||this.lockRetried)&&(this.lockRetried=!0,window.clearTimeout(this.lockRetry),this.lockRetry=window.setTimeout(()=>this.player.controls.lock(),rb))}togglePause(){this.player.controls.isLocked?this.player.controls.unlock():this.lockControls()}setPauseVisible(e){const t=document.getElementById("pause");t&&(t.style.display=e?"flex":"none"),this.music.setMuted(e)}updateSeedLabel(){const e=document.getElementById("seed-label");e&&(e.textContent=`Graine du monde : ${this.meta.seed}`);const t=document.getElementById("world-seed");t&&(t.textContent=`graine : ${this.meta.seed}`)}toggleDebug(){var t;this.debugVisible=!this.debugVisible;const e=document.getElementById("debug");e&&(e.style.display=this.debugVisible?"flex":"none"),this.stats&&(this.stats.dom.style.display=this.debugVisible?"block":"none"),this.debugVisible?(this.gui||(this.gui=this.createGUI()),this.gui.show()):(t=this.gui)==null||t.hide()}createGUI(){return ax(this.world,this.player,this.physics,this.sky,()=>this.regenerateWorld())}async flushSave(){if(!this.world.initialLoadComplete)return;this.math.progress.save(),this.math.progress.savePlaced(this.meta.seed);const e=this.world.dataStore.takeDirty(),t=this.player.getLook(),n=this.player.position;this.meta.player={x:n.x,y:n.y,z:n.z,yaw:t.yaw,pitch:t.pitch},this.meta.updatedAt=Date.now(),await Promise.all([e.length?this.storage.saveChunks(e):void 0,this.storage.saveMeta(this.meta)])}initStats(){this.stats=new Jv,this.stats.dom.style.display="none",document.body.appendChild(this.stats.dom)}initScene(e,t){this.scene=new od,this.renderer=new ad,this.renderer.setPixelRatio(window.devicePixelRatio),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setClearColor(8432638),this.renderer.autoClear=!1,document.body.appendChild(this.renderer.domElement),this.sky=new $x,this.scene.add(this.sky.mesh),this.clouds=new I0,this.scene.add(this.clouds.group),this.world=new sb(t,this.scene,new C0(e)),this.scene.add(this.world),this.player=new Lo(this.scene),this.player.onHotbarChange=()=>this.refreshHotbar(),this.physics=new at(this.scene),this.hand=new Wo(e),this.particles=new X0(e,this.world),this.scene.add(this.particles.mesh),this.breaker=new k0(this.particles),this.renderer.compile(this.scene,this.player.camera),this.hand.precompile(this.renderer)}initListeners(){window.addEventListener("resize",this.onWindowResize.bind(this),!1),document.addEventListener("mousedown",this.onMouseDown.bind(this),!1),document.addEventListener("mouseup",this.onMouseUp.bind(this),!1),document.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("keydown",e=>{e.code==="F3"?(e.preventDefault(),this.toggleDebug()):e.code==="Escape"?this.math.isOpen?(this.math.close(),this.setPauseVisible(!0)):this.player.controls.isLocked||this.togglePause():this.player.controls.isLocked&&!e.repeat&&(e.code==="KeyE"?this.openMath(()=>this.math.openAtelier()):e.code==="KeyV"&&this.math.verify(this.collectStructure()))}),window.addEventListener("pagehide",()=>this.flushSave()),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&this.flushSave()})}onWindowResize(){this.player.camera.aspect=window.innerWidth/window.innerHeight,this.player.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}onMouseDown(e){this.player.controls.isLocked&&(e.button===0?(this.player.swing(),this.breaker.start()):e.button===2&&(this.placing=!0,this.placeCooldown=4*at.TICK,this.tryPlace()))}onMouseUp(e){e.button===0&&this.breaker.stop(),e.button===2&&(this.placing=!1)}tryPlace(){const e=this.player.blockPlacementCoords,t=this.player.activeBlockId;if(!e||t===null||!Xe(t).passable&&this.player.intersectsBlock(e.x,e.y,e.z))return;const s=this.math.progress;if(s.count(t)<=0){this.math.noBlocks(t),this.placing=!1;return}this.world.addBlock(e.x,e.y,e.z,t)&&(s.take(t),s.placed.add(`${e.x},${e.y},${e.z}`),this.refreshHotbar(),this.player.swing())}updateInteraction(e){this.player.controls.isLocked&&(this.breaker.update(e,this.player,this.world),this.placing&&(this.placeCooldown-=e,this.placeCooldown<=0&&(this.tryPlace(),this.placeCooldown=4*at.TICK)))}updateAtmosphere(){const e=this.clock.getElapsedTime();this.sky.update(e,this.player.camera.position),this.world.materials.sunLight=this.sky.daylight,this.world.materials.time=e;let t,n,s=!0;if(this.player.eyeSubmerged){const r=this.player.inLava;this.fogColor.copy(r?ob:ab),t=r?0:1,n=r?4:22,s=!1}else{this.fogColor.copy(this.sky.horizon);const r=(this.world.renderDistance+.5)*this.world.chunkSize.width;t=r*.62,n=r*.96,this.sky.fogEnd=n}this.world.materials.setFog(this.fogColor,t,n,s),this.clouds.setFog(this.fogColor,s?n-mn.clamp(n/10,4,64):t,n),this.clouds.update(e,this.sky.timeOfDay,this.player.camera.position),this.renderer.setClearColor(this.fogColor),this.particles.setLighting(this.sky.daylight,this.fogColor,t,n),this.hand.setLight(this.sky.daylight,this.skyVisibleAbovePlayer())}skyVisibleAbovePlayer(){const e=this.player.position,t=Math.floor(e.x),n=Math.floor(e.z);for(let s=Math.floor(e.y)+1;s<this.world.chunkSize.height;s++){const r=this.world.getBlock(t,s,n);if(r!==void 0&&r!==j.Air&&Xe(r).opaque)return!1}return!0}draw(){const e=performance.now(),t=(e-this.previousTime)/1e3;requestAnimationFrame(()=>{this.draw()}),this.updateAtmosphere(),this.music.update(t),this.adaptive.update(t,this.world.initialLoadComplete&&this.player.controls.isLocked),this.world.initialLoadComplete&&(this.physics.update(t,this.player,this.world),this.updateInteraction(t),this.hand.update(t,this.player),this.particles.update(t),this.math.update(this.player.position)),this.world.update(this.player),this.world.initialLoadComplete&&(this.world.fluids.update(Math.min(t,.25)),e-this.lastSave>this.saveInterval*1e3&&(this.lastSave=e,this.flushSave()));const n=document.getElementById("triangle-count");n&&(n.innerHTML=`triangles : ${Eu(this.renderer.info.render.triangles)}`);const s=document.getElementById("render-calls");s&&(s.innerHTML=`appels de rendu : ${Eu(this.renderer.info.render.calls)}`),this.stats&&this.stats.update(),this.renderWorldAndHand(),this.previousTime=e}renderWorldAndHand(){this.renderer.clear(),this.renderer.render(this.scene,this.player.camera),this.world.initialLoadComplete&&this.hand.render(this.renderer,this.player,this.physics.accumulator/at.TICK)}}window.addEventListener("DOMContentLoaded",async()=>{const i=new xh;await(i==null?void 0:i.ouvrir()),new Ts(i)});
