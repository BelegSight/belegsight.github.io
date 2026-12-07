(()=>{var E={AD:24,AE:23,AL:28,AT:20,AZ:28,BA:20,BE:16,BG:22,BH:22,BR:29,BY:28,CH:21,CR:22,CY:28,CZ:24,DE:22,DK:18,DO:28,EE:20,EG:29,ES:24,FI:18,FO:18,FR:27,GB:22,GE:22,GI:23,GL:18,GR:27,GT:28,HR:21,HU:28,IE:22,IL:23,IQ:23,IS:26,IT:27,JO:30,KW:30,KZ:20,LB:28,LC:32,LI:21,LT:20,LU:20,LV:21,MC:27,MD:24,ME:22,MK:19,MR:27,MT:31,MU:30,NL:18,NO:15,PK:24,PL:28,PS:29,PT:25,QA:29,RO:24,RS:22,SA:24,SC:31,SE:24,SI:19,SK:24,SM:27,ST:25,SV:28,TL:23,TN:24,TR:26,UA:29,VA:22,VG:24,XK:20};function m(t){return t.replace(/[\s-]+/g,"").toUpperCase()}function R(t){let e=m(t);if(!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(e))return{normalized:e,valid:!1,reason:"INVALID_CHARS"};let n=e.slice(0,2),r=E[n];if(r!==void 0&&e.length!==r)return{normalized:e,valid:!1,reason:"WRONG_LENGTH"};if(r===void 0)return{normalized:e,valid:!1,reason:"UNKNOWN_COUNTRY"};let l=e.slice(4)+e.slice(0,4),i="";for(let o=0;o<l.length;o++){let g=l.charCodeAt(o);g>=65&&g<=90?i+=String(g-55):i+=l[o]}return BigInt(i)%97n!==1n?{normalized:e,valid:!1,reason:"MOD97_FAILED"}:{normalized:e,valid:!0}}function S(t){let e=t.trim(),n=/^(\d{2,12})-([A-Za-z0-9]{1,30})-(\d{2})$/.exec(e),r=/^(\d{2,12})-(\d{2})$/.exec(e);if(!n&&!r)return{looksLikeLeitwegId:!1,valid:!0};let l=n?`${n[1]}${n[2]}`.toUpperCase():r[1],i=n?n[3]:r[2],c="";for(let u=0;u<l.length;u++){let s=l.charCodeAt(u);s>=65&&s<=90?c+=String(s-55):c+=l[u]}let d=(98n-BigInt(c+"00")%97n).toString().padStart(2,"0");return{looksLikeLeitwegId:!0,valid:i===d,expectedCheckDigits:d}}var b={"01":"Schleswig-Holstein","02":"Hamburg","03":"Niedersachsen","04":"Bremen","05":"Nordrhein-Westfalen (NRW)","06":"Hessen","07":"Rheinland-Pfalz","08":"Baden-W\xFCrttemberg","09":"Bayern",10:"Saarland",11:"Berlin",12:"Brandenburg",13:"Mecklenburg-Vorpommern",14:"Sachsen",15:"Sachsen-Anhalt",16:"Th\xFCringen",991:"Bund (ZRE \u2014 Unmittelbare Bundesverwaltung)",992:"Bund (OZG-RE \u2014 Mittelbare Bundesverwaltung / L\xE4nder)",993:"Bund (ZRE \u2014 Sonstige Bundesbeh\xF6rden)",994:"Bund (ZRE / Sonderbereich)"};function L(t,e){let n=t.trim(),r=e.trim().toUpperCase();if(!/^\d{2,12}$/.test(n))return{ok:!1,coarse:n,fine:r,error:"Grobadressierung muss 2 bis 12 Ziffern enthalten (z. B. 04011000 oder 991)."};if(r.length>0&&!/^[A-Z0-9]{1,30}$/.test(r))return{ok:!1,coarse:n,fine:r,error:"Feinadressierung darf nur 1\u201330 alphanumerische Zeichen (A\u2013Z, 0\u20139) enthalten."};let l=`${n}${r}`,i="";for(let u=0;u<l.length;u++){let s=l.charCodeAt(u);i+=s>=65&&s<=90?String(s-55):l[u]}let o=(98n-BigInt(i+"00")%97n).toString().padStart(2,"0"),g=r.length>0?`${n}-${r}-${o}`:`${n}-${o}`,d=b[n.slice(0,3)]??b[n.slice(0,2)]??"\xD6ffentlicher Auftraggeber (DE)";return{ok:!0,coarse:n,fine:r,checkDigits:o,fullId:g,regionLabel:d}}function I(t){let e=t.trim(),n=/^(\d{2,12})-([A-Za-z0-9]{1,30})-(\d{2})$/.exec(e),r=/^(\d{2,12})-(\d{2})$/.exec(e);if(!n&&!r)return{valid:!1,formatted:e,coarse:"",fine:"",actualCheck:"",expectedCheck:"",regionLabel:"Unbekanntes Format",reason:"Erwartetes Format: Grobadressierung-Feinadressierung-Pr\xFCfziffer (z. B. 04011000-1234512345-06) oder Grobadressierung-Pr\xFCfziffer.",ublXml:"",ciiXml:""};let l=n?n[1]:r[1],i=n?n[2].toUpperCase():"",c=n?n[3]:r[2],o=S(e),g=o.expectedCheckDigits??"",d=i?`${l}-${i}-${g}`:`${l}-${g}`,u=b[l.slice(0,3)]??b[l.slice(0,2)]??"\xD6ffentlicher Auftraggeber (DE)";return{valid:o.valid,formatted:d,coarse:l,fine:i,actualCheck:c,expectedCheck:g,regionLabel:u,reason:o.valid?void 0:`Pr\xFCfziffer ${c} stimmt nicht \u2014 nach ISO/IEC 7064 MOD 97-10 lautet die korrekte Pr\xFCfziffer ${g} (${d}).`,ublXml:`<cbc:BuyerReference>${d}</cbc:BuyerReference>`,ciiXml:`<ram:BuyerReference>${d}</ram:BuyerReference>`}}function A(t){let e=t.customerType==="B2C"?"Empfangspflicht gilt unabh\xE4ngig von B2C f\xFCr alle eigenen B2B-Eingangsrechnungen seit 01.01.2025.":"Empfangspflicht f\xFCr strukturierte EN-16931-E-Rechnungen ist seit 01.01.2025 aktiv (\xA7 14 UStG).";if(t.customerType==="B2C")return{severity:"OK",receptionStatus:e,issuanceDeadline:"Keine B2C-Ausstellungspflicht",headline:"F\xFCr reine B2C-Ausgangsrechnungen besteht keine E-Rechnungspflicht \u2014 aber Empfangspflicht im Einkauf!",details:["Rechnungen an Privatpersonen (B2C) d\xFCrfen weiterhin als PDF oder auf Papier gestellt werden.","Achtung im Einkauf: Lieferanten \xFCber 800.000 \u20AC senden Ihnen ab 01.01.2027 zwingend XRechnung oder ZUGFeRD."]};if(t.customerType==="EU_EXPORT")return{severity:"WARN",receptionStatus:e,issuanceDeadline:"Nationale EU-Pflichten (BE 2026 / FR 2026\u20132027 / ViDA ab 2030)",headline:"Grenz\xFCberschreitende EU-B2B-Rechnungen: nationale Mandate & Peppol BIS 3.0 beachten",details:["Die deutsche \xA7-14-UStG-Pflicht betrifft prim\xE4r inl\xE4ndische B2B-Ums\xE4tze \u2014 aber Belgien (Peppol BIS 3.0) und Frankreich (Factur-X) verlangen bereits 2026/2027 strukturierte EN-16931-Formate.","F\xFCr innergemeinschaftliche Lieferungen Steuerkategorie K (BR-IC) und bei Reverse Charge Kategorie AE (BR-AE) nutzen."]};if(t.amountTier==="UNDER_250")return{severity:"OK",receptionStatus:e,issuanceDeadline:"Ausnahme Kleinbetragsrechnung (\xA7 33 UStDV)",headline:"Ausnahme f\xFCr Kleinbetragsrechnungen bis 250 \u20AC brutto (\xA7 33 UStDV)",details:["Rechnungen bis 250 \u20AC Gesamtbetrag d\xFCrfen weiterhin als \u201Esonstige Rechnung\u201C (z. B. einfaches PDF oder Quittung) ausgestellt werden.","F\xFCr alle Rechnungen \xFCber 250 \u20AC greifen jedoch die regul\xE4ren Stichtage 01.01.2027 bzw. 01.01.2028."]};if(t.customerType==="B2G_DE"){let r=t.currentFormat==="XRECHNUNG";return{severity:r?"OK":"CRITICAL",receptionStatus:e,issuanceDeadline:"Bereits verpflichtend aktiv (Bund & L\xE4nder)",headline:r?"XRechnung 3.0 erf\xFCllt die B2G-Pflicht (inkl. Leitweg-ID BT-10 & BR-DE-*)":"Sofortiger Handlungsbedarf: \xD6ffentliche Auftraggeber (B2G) verlangen XRechnung 3.0 mit Leitweg-ID",details:["Bundes- und Landesbeh\xF6rden weisen reine PDFs oder ZUGFeRD MINIMUM \xFCber ZRE/OZG-RE automatisiert ab.","Erforderlich sind XRechnung 3.0 (UBL 2.1 oder CII), g\xFCltige Leitweg-ID (MOD 97-10) in BT-10 und Verk\xE4uferkontakt (BG-6)."]}}if(t.priorRevenue==="KLEINUNTERNEHMER")return{severity:"OK",receptionStatus:e,issuanceDeadline:"Dauerhaft von der Ausstellungspflicht befreit (\xA7 34a UStDV)",headline:"Kleinunternehmer (\xA7 19 UStG): Von der Ausstellung befreit \u2014 aber Empfangspflicht gilt!",details:["Kleinunternehmer m\xFCssen keine E-Rechnungen ausstellen (\xA7 34a UStDV), bleiben aber seit 01.01.2025 zum Empfang strukturierter E-Rechnungen ihrer Lieferanten verpflichtet.","F\xFCr den Eingangsrechnungs-Check reicht ein DSGVO-konformer Offline-Viewer oder Jira/BelegSight."]};let n=t.priorRevenue==="OVER_800K"?"01.01.2027 (\xDCbergangsfrist endet!)":"01.01.2028 (\xDCbergangsfrist 2027 noch nutzbar)";return t.currentFormat==="ZUGFERD_MINIMUM"?{severity:"CRITICAL",receptionStatus:e,issuanceDeadline:n,headline:"Vorsteuer-Falle: ZUGFeRD MINIMUM / BASIC WL gilt steuerrechtlich NICHT als E-Rechnung!",details:["Laut BMF-Schreiben erf\xFCllen ZUGFeRD MINIMUM und BASIC WL nicht die Pflichtangaben der EN 16931.","Stellen Sie mindestens auf ZUGFeRD 2.3 Profil EN 16931 (Comfort) oder XRechnung 3.0 um und pr\xFCfen Sie eingehende Hybrid-PDFs auf PDF-\u2260-XML-Abweichungen."]}:t.currentFormat==="PDF_ONLY"?{severity:t.priorRevenue==="OVER_800K"?"CRITICAL":"WARN",receptionStatus:e,issuanceDeadline:n,headline:t.priorRevenue==="OVER_800K"?"Kritisch: Ab 01.01.2027 sind reine PDF-Rechnungen bei > 800.000 \u20AC Umsatz nicht mehr zul\xE4ssig!":"\xDCbergangsfrist bis 31.12.2027 im Versand \u2014 aber ab 01.01.2027 massiver XML-Eingang von Gro\xDFlieferanten",details:[t.priorRevenue==="OVER_800K"?"Ohne Umstellung auf XRechnung 3.0 oder ZUGFeRD 2.3 (EN 16931) riskieren Ihre Gesch\xE4ftskunden den Verlust des 19 % Vorsteuerabzugs (\xA7 15 UStG).":"Im Versand gilt Ihre \xDCbergangsfrist noch bis Ende 2027 (mit Empf\xE4ngerzustimmung bei PDF), im Einkauf erhalten Sie jedoch ab Januar 2027 regul\xE4r XRechnung/ZUGFeRD.","Automatisieren Sie die Eingangsrechnungspr\xFCfung inkl. DATEV EXTF & SEPA pain.001 direkt in Jira & JSM."]}:t.currentFormat==="EDI"?{severity:"WARN",receptionStatus:e,issuanceDeadline:"EDI-\xDCbergangsfrist bis 31.12.2027 (ab 2028 EN-16931-Extrahierbarkeit Pflicht)",headline:"EDI-Verfahren bis Ende 2027 \xFCbergangsweise zul\xE4ssig \u2014 EN-16931-Migration 2027 einplanen",details:["Bestehende EDI-Verfahren (z. B. EDIFACT INVOIC) d\xFCrfen bis 31.12.2027 weiter genutzt werden, sofern der Empf\xE4nger zustimmt.","Ab 01.01.2028 m\xFCssen alle steuerlichen Pflichtangaben verlustfrei im EN-16931-Format extrahierbar sein."]}:{severity:"OK",receptionStatus:e,issuanceDeadline:n,headline:t.currentFormat==="ZUGFERD_EN16931"?"Format konform (ZUGFeRD 2.3 EN 16931) \u2014 PDF-vs.-XML-Integrit\xE4t im Rechnungseingang absichern!":"Format konform (XRechnung 3.0) \u2014 automatische EN-16931- & Leitweg-Pr\xFCfung im Eingang empfohlen",details:["Ihr Format erf\xFCllt die gesetzlichen Vorgaben nach \xA7 14 UStG ab 2027.","Wichtig im Einkauf: Pr\xFCfen Sie eingehende Hybrid-PDFs auf IBAN- und Betragsabweichungen zwischen sichtbarem PDF und eingebettetem XML."]}}var C={VAT_19:{buKey:"9",skr03:"3400",skr04:"5400",enCat:"S (19 %)",rate:19,note:"Regelsteuersatz 19 % Vorsteuer (Inland). Automatische Vorsteuerbuchung \xFCber BU 9 (alternativ Automatikkonto)."},VAT_7:{buKey:"8",skr03:"3300",skr04:"5300",enCat:"S (7 %)",rate:7,note:"Erm\xE4\xDFigter Steuersatz 7 % Vorsteuer (Inland). Buchung \xFCber BU 8."},REVERSE_CHARGE_13B:{buKey:"94",skr03:"3123",skr04:"5923",enCat:"AE (0 % Reverse Charge)",rate:0,note:"Sonstige Leistung eines im EU-Ausland ans\xE4ssigen Unternehmers nach \xA7 13b UStG (Reverse Charge, 19 % USt + 19 % VSt in DATEV \xFCber BU 94; EU-USt-IdNr. erforderlich)."},EU_ACQ_19:{buKey:"19",skr03:"3425",skr04:"5425",enCat:"K (0 % igL / igE)",rate:0,note:"Innergemeinschaftlicher Erwerb (19 % Erwerbsteuer & Vorsteuerabzug, EU-USt-IdNr. des Lieferanten im Belegfeld/EU-Land erfassen)."},EXEMPT_0:{buKey:"0",skr03:"3200",skr04:"5200",enCat:"E (0 % Steuerfrei)",rate:0,note:"Steuerfreier Wareneingang / Kleinunternehmer (\xA7 19 UStG) ohne Vorsteuerabzug (BU leer / 0)."},THIRD_COUNTRY_0:{buKey:"0",skr03:"3559",skr04:"5559",enCat:"G / O (0 % Drittland)",rate:0,note:"Steuerfreier Einfuhr-/Drittlandbezug (Einfuhrumsatzsteuer separat \xFCber Zollbescheid buchen)."}};function h(t){let e=t<0n,n=e?-t:t,r=n/100n,l=(n%100n).toString().padStart(2,"0");return`${e?"-":""}${r.toString()},${l}`}function T(t){let e=C[t.taxCase],n=Number.isFinite(t.netAmountEur)&&t.netAmountEur>=0?t.netAmountEur:0,r=BigInt(Math.round(n*100)),l=(r*BigInt(e.rate)+50n)/100n,i=r+l,c=t.skr==="SKR03"?e.skr03:e.skr04,o="70000",g=t.docType==="381"?"H":"S",d=h(i),u=h(r),s=h(l),p=e.buKey==="0"?"":e.buKey,B=`${d};"${g}";"EUR";;;;${c};${o};${p};"0712";"RE-2027-001";;;"Lieferant Muster GmbH"`;return{buKey:e.buKey,expenseAccount:c,creditorAccount:o,sollHaben:g,en16931Category:e.enCat,vatRatePercent:e.rate,netFormatted:u,vatFormatted:s,grossFormatted:d,note:e.note,extfRowPreview:B}}function M(t){let e=t.replace(/Ä/g,"Ae").replace(/Ö/g,"Oe").replace(/Ü/g,"Ue").replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/Œ/g,"OE").replace(/œ/g,"oe").replace(/Æ/g,"AE").replace(/æ/g,"ae").replace(/&/g,"+").replace(/[—–]/g,"-").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^A-Za-z0-9/?:().,'+ -]/g," ").replace(/\s+/g," ").trim(),n=0;if(e!==t.trim()){n=Math.max(1,Math.abs(t.trim().length-e.length));for(let r=0;r<Math.min(t.trim().length,e.length);r++)t.trim()[r]!==e[r]&&n++}return{safe:e,changed:n}}function $(t,e){let n=R(t),r=m(t),l=r.slice(0,2),i=E[l]??null,c=r.replace(/(.{4})/g,"$1 ").trim(),{safe:o,changed:g}=M(e),d=o.slice(0,140),u=`<CdtrAcct><Id><IBAN>${r||"DE89370400440532013000"}</IBAN></Id></CdtrAcct>
<RmtInf><Ustrd>${d}</Ustrd></RmtInf>`;return{ibanResult:n,countryCode:l,expectedLength:i,actualLength:r.length,groupedIban:c,sepaSafeText:o,changedCharsCount:g,ustrdLength:o.length,exceedsNameLimit:o.length>70,exceedsUstrdLimit:o.length>140,sepaXmlSnippet:u}}var f="https://marketplace.atlassian.com/apps/2172690912/belegsight-xrechnung-zugferd-datev-sepa";function a(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function U(){let t=(document.documentElement.lang||"de").toLowerCase().slice(0,2);return t==="fr"?"fr":t==="en"?"en":"de"}function v(t){t.querySelectorAll("[data-copy-text]").forEach(e=>{e.addEventListener("click",()=>{let n=e.getAttribute("data-copy-text")??"";navigator.clipboard&&n&&navigator.clipboard.writeText(n).then(()=>{let r=e.textContent;e.textContent="\u2713 Kopiert",window.setTimeout(()=>{e.textContent=r},1500)})})})}function k(t){let e="validate",n="04011000-1234512345-06",r="09162000",l="00001",i=()=>{let c="";if(e==="validate"){let s=I(n);c=s.valid?`
          <div class="bst-result bst-ok">
            <strong>\u2713 G\xFCltige Leitweg-ID (ISO/IEC 7064 MOD 97-10)</strong>
            <div class="bst-kv">
              <span><strong>Region / Zust\xE4ndigkeit:</strong> ${a(s.regionLabel)}</span>
              <span><strong>Grobadressierung:</strong> <code>${a(s.coarse)}</code></span>
              <span><strong>Feinadressierung:</strong> <code>${a(s.fine||"\u2014")}</code></span>
              <span><strong>Pr\xFCfziffer:</strong> <code>${a(s.actualCheck)}</code> (erwartet: <code>${a(s.expectedCheck)}</code>)</span>
            </div>
            <pre class="bst-code"><code>${a(s.ublXml)}
${a(s.ciiXml)}</code></pre>
            <button type="button" class="bst-chip" data-copy-text="${a(s.formatted)}">Leitweg-ID kopieren</button>
          </div>`:`
          <div class="bst-result bst-err">
            <strong>\u2717 Ung\xFCltige Leitweg-ID</strong>
            <p>${a(s.reason)}</p>
            ${s.expectedCheck?`<button type="button" class="bst-chip" id="bst-fix-lw" data-fix="${a(s.formatted)}">Korrigierte ID \xFCbernehmen: ${a(s.formatted)}</button>`:""}
          </div>`}else{let s=L(r,l);c=s.ok?`
          <div class="bst-result bst-ok">
            <strong>\u2713 Berechnete Leitweg-ID: <code>${a(s.fullId)}</code></strong>
            <div class="bst-kv">
              <span><strong>Region:</strong> ${a(s.regionLabel)}</span>
              <span><strong>Pr\xFCfziffer (MOD 97-10):</strong> <code>${a(s.checkDigits)}</code></span>
            </div>
            <pre class="bst-code"><code>&lt;cbc:BuyerReference&gt;${a(s.fullId)}&lt;/cbc:BuyerReference&gt;</code></pre>
            <button type="button" class="bst-chip" data-copy-text="${a(s.fullId)}">Fertige Leitweg-ID kopieren</button>
          </div>`:`<div class="bst-result bst-err"><strong>\u2717 Eingabefehler</strong><p>${a(s.error)}</p></div>`}t.innerHTML=`
      <div class="bst-box">
        <div class="bst-head">
          <div>
            <span class="bst-badge">100 % Lokal im Browser \u2022 0 Byte Upload</span>
            <h3>Leitweg-ID Pr\xFCfziffer-Rechner &amp; Validator (MOD 97-10)</h3>
          </div>
          <div class="bst-tabs">
            <button type="button" class="bst-tab ${e==="validate"?"active":""}" data-mode="validate">Leitweg-ID pr\xFCfen</button>
            <button type="button" class="bst-tab ${e==="compute"?"active":""}" data-mode="compute">Pr\xFCfziffer berechnen</button>
          </div>
        </div>
        ${e==="validate"?`
            <div class="bst-field">
              <label for="bst-lw-full">Vollst\xE4ndige Leitweg-ID eingeben (BT-10):</label>
              <input id="bst-lw-full" class="bst-input bst-mono" value="${a(n)}" placeholder="z. B. 04011000-1234512345-06" />
              <div class="bst-presets">
                <button type="button" class="bst-chip" data-preset="04011000-1234512345-06">Bremen (G\xFCltig)</button>
                <button type="button" class="bst-chip" data-preset="991-12345-73">Bund ZRE (G\xFCltig)</button>
                <button type="button" class="bst-chip" data-preset="04011000-1234512345-99">Fehler-Demo (Falsche Pr\xFCfziffer)</button>
              </div>
            </div>`:`
            <div class="bst-grid-2">
              <div class="bst-field">
                <label for="bst-lw-coarse">Grobadressierung (2\u201312 Ziffern, z. B. 09162000):</label>
                <input id="bst-lw-coarse" class="bst-input bst-mono" value="${a(r)}" />
              </div>
              <div class="bst-field">
                <label for="bst-lw-fine">Feinadressierung (optional, A\u2013Z / 0\u20139):</label>
                <input id="bst-lw-fine" class="bst-input bst-mono" value="${a(l)}" />
              </div>
            </div>`}
        ${c}
        <div class="bst-foot">
          <span>Pr\xFCft BelegSight vollautomatisch bei jedem XRechnung-Ticket in Jira &amp; JSM.</span>
          <a href="${f}" target="_blank" rel="noopener noreferrer">Auf Atlassian Marketplace testen \u2197</a>
        </div>
      </div>
    `,t.querySelectorAll("[data-mode]").forEach(s=>{s.addEventListener("click",()=>{e=s.getAttribute("data-mode")==="compute"?"compute":"validate",i()})});let o=t.querySelector("#bst-lw-full");o&&o.addEventListener("input",()=>{n=o.value;let s=o.selectionStart;i();let p=t.querySelector("#bst-lw-full");p&&(p.focus(),s!==null&&p.setSelectionRange(s,s))});let g=t.querySelector("#bst-lw-coarse"),d=t.querySelector("#bst-lw-fine");g&&g.addEventListener("input",()=>{r=g.value;let s=g.selectionStart;i();let p=t.querySelector("#bst-lw-coarse");p&&(p.focus(),s!==null&&p.setSelectionRange(s,s))}),d&&d.addEventListener("input",()=>{l=d.value;let s=d.selectionStart;i();let p=t.querySelector("#bst-lw-fine");p&&(p.focus(),s!==null&&p.setSelectionRange(s,s))}),t.querySelectorAll("[data-preset]").forEach(s=>{s.addEventListener("click",()=>{n=s.getAttribute("data-preset")??n,i()})});let u=t.querySelector("#bst-fix-lw");u&&u.addEventListener("click",()=>{n=u.getAttribute("data-fix")??n,i()}),v(t)};i()}function N(t){let e={customerType:"B2B_DE",priorRevenue:"OVER_800K",amountTier:"OVER_250",currentFormat:"PDF_ONLY"},n=()=>{let r=A(e),l=r.severity==="OK"?"bst-ok":r.severity==="WARN"?"bst-warn":"bst-err";t.innerHTML=`
      <div class="bst-box">
        <div class="bst-head">
          <div>
            <span class="bst-badge">\xA7 14 UStG \u2022 Wachstumschancengesetz \u2022 100 % Lokal</span>
            <h3>E-Rechnung 2027 Pflicht- &amp; Fristen-Rechner</h3>
          </div>
        </div>
        <div class="bst-grid-2">
          <div class="bst-field">
            <label for="bst-m-cust">Empf\xE4nger / Gesch\xE4ftsfall:</label>
            <select id="bst-m-cust" class="bst-select">
              <option value="B2B_DE" ${e.customerType==="B2B_DE"?"selected":""}>B2B (Inl\xE4ndisches Unternehmen)</option>
              <option value="B2G_DE" ${e.customerType==="B2G_DE"?"selected":""}>B2G (\xD6ffentlicher Auftraggeber / Beh\xF6rde)</option>
              <option value="EU_EXPORT" ${e.customerType==="EU_EXPORT"?"selected":""}>EU-Ausland (z. B. FR / BE / AT)</option>
              <option value="B2C" ${e.customerType==="B2C"?"selected":""}>B2C (Privatkunden)</option>
            </select>
          </div>
          <div class="bst-field">
            <label for="bst-m-rev">Gesamtumsatz im Vorjahr (\xA7 27 Abs. 38 UStG):</label>
            <select id="bst-m-rev" class="bst-select">
              <option value="OVER_800K" ${e.priorRevenue==="OVER_800K"?"selected":""}>\xDCber 800.000 EUR</option>
              <option value="UNDER_800K" ${e.priorRevenue==="UNDER_800K"?"selected":""}>Bis 800.000 EUR</option>
              <option value="KLEINUNTERNEHMER" ${e.priorRevenue==="KLEINUNTERNEHMER"?"selected":""}>Kleinunternehmer (\xA7 19 UStG)</option>
            </select>
          </div>
          <div class="bst-field">
            <label for="bst-m-amt">Rechnungsbetrag (Brutto):</label>
            <select id="bst-m-amt" class="bst-select">
              <option value="OVER_250" ${e.amountTier==="OVER_250"?"selected":""}>\xDCber 250 EUR</option>
              <option value="UNDER_250" ${e.amountTier==="UNDER_250"?"selected":""}>Bis 250 EUR (Kleinbetragsrechnung \xA7 33 UStDV)</option>
            </select>
          </div>
          <div class="bst-field">
            <label for="bst-m-fmt">Aktuell genutztes Rechnungsformat:</label>
            <select id="bst-m-fmt" class="bst-select">
              <option value="PDF_ONLY" ${e.currentFormat==="PDF_ONLY"?"selected":""}>Reines PDF oder Papier</option>
              <option value="ZUGFERD_MINIMUM" ${e.currentFormat==="ZUGFERD_MINIMUM"?"selected":""}>ZUGFeRD MINIMUM / BASIC WL</option>
              <option value="ZUGFERD_EN16931" ${e.currentFormat==="ZUGFERD_EN16931"?"selected":""}>ZUGFeRD 2.3 (Profil EN 16931 / Comfort)</option>
              <option value="XRECHNUNG" ${e.currentFormat==="XRECHNUNG"?"selected":""}>XRechnung 3.0 (UBL / CII XML)</option>
              <option value="EDI" ${e.currentFormat==="EDI"?"selected":""}>EDI-Verfahren (z. B. EDIFACT)</option>
            </select>
          </div>
        </div>
        <div class="bst-result ${l}">
          <strong>${a(r.headline)}</strong>
          <div class="bst-kv">
            <span><strong>Versandpflicht-Stichtag:</strong> ${a(r.issuanceDeadline)}</span>
            <span><strong>Empfangspflicht:</strong> ${a(r.receptionStatus)}</span>
          </div>
          <ul class="bst-list">
            ${r.details.map(i=>`<li>${a(i)}</li>`).join("")}
          </ul>
        </div>
        <div class="bst-foot">
          <a href="/xrechnung-zugferd-factur-x-validator.html?lang=de">Eigene Datei lokal pr\xFCfen (0 Byte Upload) \u2192</a>
          <a href="${f}" target="_blank" rel="noopener noreferrer">BelegSight f\xFCr Jira &amp; JSM installieren \u2197</a>
        </div>
      </div>
    `,t.querySelector("#bst-m-cust")?.addEventListener("change",i=>{e.customerType=i.target.value,n()}),t.querySelector("#bst-m-rev")?.addEventListener("change",i=>{e.priorRevenue=i.target.value,n()}),t.querySelector("#bst-m-amt")?.addEventListener("change",i=>{e.amountTier=i.target.value,n()}),t.querySelector("#bst-m-fmt")?.addEventListener("change",i=>{e.currentFormat=i.target.value,n()})};n()}function y(t){let e="SKR03",n="VAT_19",r="1000.00",l="380",i=()=>{let c=Number(r.replace(",",".")),o=T({skr:e,taxCase:n,netAmountEur:c,docType:l});t.innerHTML=`
      <div class="bst-box">
        <div class="bst-head">
          <div>
            <span class="bst-badge">DATEV EXTF v700 \u2022 SKR03 &amp; SKR04 \u2022 100 % Lokal</span>
            <h3>DATEV BU-Schl\xFCssel &amp; Konten-Finder (mit EXTF-Zeilenvorschau)</h3>
          </div>
        </div>
        <div class="bst-grid-2">
          <div class="bst-field">
            <label for="bst-d-skr">Kontenrahmen:</label>
            <select id="bst-d-skr" class="bst-select">
              <option value="SKR03" ${e==="SKR03"?"selected":""}>SKR03 (Prozessgliederung)</option>
              <option value="SKR04" ${e==="SKR04"?"selected":""}>SKR04 (Abschlussgliederung)</option>
            </select>
          </div>
          <div class="bst-field">
            <label for="bst-d-tax">Steuerfall (EN 16931 Kategorie):</label>
            <select id="bst-d-tax" class="bst-select">
              <option value="VAT_19" ${n==="VAT_19"?"selected":""}>19 % Vorsteuer Inland (Kategorie S)</option>
              <option value="VAT_7" ${n==="VAT_7"?"selected":""}>7 % Erm\xE4\xDFigte Vorsteuer Inland (Kategorie S)</option>
              <option value="REVERSE_CHARGE_13B" ${n==="REVERSE_CHARGE_13B"?"selected":""}>\xA7 13b UStG EU-Dienstleistung / Reverse Charge (AE)</option>
              <option value="EU_ACQ_19" ${n==="EU_ACQ_19"?"selected":""}>Innergemeinschaftlicher Erwerb 19 % (K)</option>
              <option value="EXEMPT_0" ${n==="EXEMPT_0"?"selected":""}>Steuerfrei / Kleinunternehmer \xA7 19 UStG (E)</option>
              <option value="THIRD_COUNTRY_0" ${n==="THIRD_COUNTRY_0"?"selected":""}>Drittland-Bezug 0 % (G / O)</option>
            </select>
          </div>
          <div class="bst-field">
            <label for="bst-d-net">Nettobetrag (EUR):</label>
            <input id="bst-d-net" class="bst-input bst-mono" value="${a(r)}" />
          </div>
          <div class="bst-field">
            <label for="bst-d-doc">Belegart (BT-3 TypeCode):</label>
            <select id="bst-d-doc" class="bst-select">
              <option value="380" ${l==="380"?"selected":""}>Eingangsrechnung (380 \u2014 Soll)</option>
              <option value="381" ${l==="381"?"selected":""}>Gutschrift / Korrektur (381 \u2014 Haben)</option>
            </select>
          </div>
        </div>
        <div class="bst-result bst-ok">
          <div class="bst-kv">
            <span><strong>DATEV BU-Schl\xFCssel:</strong> <code>${a(o.buKey==="0"?"leer (0)":o.buKey)}</code></span>
            <span><strong>Aufwandskonto (${a(e)}):</strong> <code>${a(o.expenseAccount)}</code></span>
            <span><strong>Gegenkonto (Kreditor):</strong> <code>${a(o.creditorAccount)}</code></span>
            <span><strong>Soll / Haben:</strong> <code>${a(o.sollHaben)}</code></span>
            <span><strong>Netto / USt / Brutto:</strong> <code>${a(o.netFormatted)} \u20AC</code> / <code>${a(o.vatFormatted)} \u20AC</code> / <strong><code>${a(o.grossFormatted)} \u20AC</code></strong></span>
            <span><strong>EN 16931 Code:</strong> <code>${a(o.en16931Category)}</code></span>
          </div>
          <p style="margin:8px 0 6px;font-size:13px;">${a(o.note)}</p>
          <pre class="bst-code"><code>${a(o.extfRowPreview)}</code></pre>
          <button type="button" class="bst-chip" data-copy-text="${a(o.extfRowPreview)}">EXTF-Buchungszeile kopieren</button>
        </div>
        <div class="bst-foot">
          <span>BelegSight exportiert freigegebene Jira-Rechnungen 125-spaltig direkt nach DATEV EXTF v700.</span>
          <a href="${f}" target="_blank" rel="noopener noreferrer">Auf Atlassian Marketplace testen \u2197</a>
        </div>
      </div>
    `,t.querySelector("#bst-d-skr")?.addEventListener("change",d=>{e=d.target.value,i()}),t.querySelector("#bst-d-tax")?.addEventListener("change",d=>{n=d.target.value,i()}),t.querySelector("#bst-d-doc")?.addEventListener("change",d=>{l=d.target.value,i()});let g=t.querySelector("#bst-d-net");g&&g.addEventListener("input",()=>{r=g.value;let d=g.selectionStart;i();let u=t.querySelector("#bst-d-net");u&&(u.focus(),d!==null&&u.setSelectionRange(d,d))}),v(t)};i()}function x(t){let n=U()==="fr",r=n?"FR76 3000 6000 0112 3456 7890 189":"DE89 3704 0044 0532 0130 00",l=n?"Soci\xE9t\xE9 G\xE9n\xE9rale \u2014 Facture n\xB0 2027/01 (Caf\xE9 & \xC9quipement)":"M\xFCller & S\xF6hne GmbH \u2014 \xDCberweisung Rechnungs-Nr. 2027/01 (Stra\xDFe)",i=()=>{let c=$(r,l),o=c.ibanResult.valid;t.innerHTML=`
      <div class="bst-box">
        <div class="bst-head">
          <div>
            <span class="bst-badge">${n?"100 % Local \u2022 0 octet envoy\xE9 \u2022 ISO 13616 & ISO 20022":"100 % Lokal \u2022 0 Byte Upload \u2022 ISO 13616 & ISO 20022"}</span>
            <h3>${n?"V\xE9rificateur IBAN MOD-97 & Normaliseur SEPA pain.001.001.09":"IBAN MOD-97 Pr\xFCfer & SEPA pain.001.001.09 Zeichensatz-Normalisierer"}</h3>
          </div>
        </div>
        <div class="bst-grid-2">
          <div class="bst-field">
            <label for="bst-i-iban">${n?"IBAN b\xE9n\xE9ficiaire (BT-84) :":"Empf\xE4nger-IBAN pr\xFCfen (BT-84):"}</label>
            <input id="bst-i-iban" class="bst-input bst-mono" value="${a(r)}" />
            <div class="bst-presets">
              <button type="button" class="bst-chip" data-iban="DE89 3704 0044 0532 0130 00">DE Test</button>
              <button type="button" class="bst-chip" data-iban="FR76 3000 6000 0112 3456 7890 189">FR Test</button>
              <button type="button" class="bst-chip" data-iban="BE68 5390 0754 7034">BE Test</button>
              <button type="button" class="bst-chip" data-iban="AT61 1904 3002 3457 3201">AT Test</button>
              <button type="button" class="bst-chip" data-iban="DE00 3704 0044 0532 0130 00">${n?"IBAN Invalide":"Fehler-Demo"}</button>
            </div>
          </div>
          <div class="bst-field">
            <label for="bst-i-txt">${n?"Libell\xE9 / Nom cr\xE9ancier (accents \u2192 SEPA Latin) :":"Empf\xE4nger / Verwendungszweck (Umlaute \u2192 SEPA Latin):"}</label>
            <input id="bst-i-txt" class="bst-input" value="${a(l)}" />
          </div>
        </div>

        <div class="bst-result ${o?"bst-ok":"bst-err"}">
          <strong>${o?n?`\u2713 IBAN valide (${a(c.countryCode)}, ${c.actualLength} caract\xE8res, MOD-97 = 1)`:`\u2713 G\xFCltige IBAN (${a(c.countryCode)}, ${c.actualLength} Stellen, MOD-97 = 1)`:n?`\u2717 IBAN invalide (${a(c.ibanResult.reason??"ERREUR")}${c.expectedLength?`, longueur attendue ${c.countryCode}: ${c.expectedLength}`:""})`:`\u2717 Ung\xFCltige IBAN (${a(c.ibanResult.reason??"FEHLER")}${c.expectedLength?`, erwartete L\xE4nge ${c.countryCode}: ${c.expectedLength}`:""})`}</strong>
          <div class="bst-kv">
            <span><strong>${n?"Format group\xE9 :":"Gruppiert:"}</strong> <code>${a(c.groupedIban||"\u2014")}</code></span>
            <span><strong>${n?"Texte SEPA conforme :":"SEPA-konformer Text:"}</strong> <code>${a(c.sepaSafeText)}</code> (${c.ustrdLength}/140)</span>
          </div>
          <pre class="bst-code"><code>${a(c.sepaXmlSnippet)}</code></pre>
          <button type="button" class="bst-chip" data-copy-text="${a(c.sepaXmlSnippet)}">${n?"Copier le bloc XML SEPA":"SEPA XML-Snippet kopieren"}</button>
        </div>

        <div class="bst-foot">
          <span>${n?"BelegSight bloque les fraudes IBAN (PDF \u2260 XML) et g\xE9n\xE8re pain.001.001.09 dans Jira.":"BelegSight stoppt PDF-\u2260-XML-IBAN-Betrug und exportiert pain.001.001.09 direkt aus Jira."}</span>
          <a href="${f}" target="_blank" rel="noopener noreferrer">${n?"Essayer sur Atlassian Marketplace \u2197":"Auf Atlassian Marketplace testen \u2197"}</a>
        </div>
      </div>
    `;let g=t.querySelector("#bst-i-iban");g&&g.addEventListener("input",()=>{r=g.value;let u=g.selectionStart;i();let s=t.querySelector("#bst-i-iban");s&&(s.focus(),u!==null&&s.setSelectionRange(u,u))});let d=t.querySelector("#bst-i-txt");d&&d.addEventListener("input",()=>{l=d.value;let u=d.selectionStart;i();let s=t.querySelector("#bst-i-txt");s&&(s.focus(),u!==null&&s.setSelectionRange(u,u))}),t.querySelectorAll("[data-iban]").forEach(u=>{u.addEventListener("click",()=>{r=u.getAttribute("data-iban")??r,i()})}),v(t)};i()}function D(){document.querySelectorAll("[data-bs-tool]").forEach(t=>{let e=t.getAttribute("data-bs-tool");e==="leitweg"?k(t):e==="mandate2027"?N(t):e==="datev"?y(t):e==="ibanSepa"&&x(t)})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",D):D();})();
