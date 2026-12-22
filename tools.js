(()=>{var k={AD:24,AE:23,AL:28,AT:20,AZ:28,BA:20,BE:16,BG:22,BH:22,BR:29,BY:28,CH:21,CR:22,CY:28,CZ:24,DE:22,DK:18,DO:28,EE:20,EG:29,ES:24,FI:18,FO:18,FR:27,GB:22,GE:22,GI:23,GL:18,GR:27,GT:28,HR:21,HU:28,IE:22,IL:23,IQ:23,IS:26,IT:27,JO:30,KW:30,KZ:20,LB:28,LC:32,LI:21,LT:20,LU:20,LV:21,MC:27,MD:24,ME:22,MK:19,MR:27,MT:31,MU:30,NL:18,NO:15,PK:24,PL:28,PS:29,PT:25,QA:29,RO:24,RS:22,SA:24,SC:31,SE:24,SI:19,SK:24,SM:27,ST:25,SV:28,TL:23,TN:24,TR:26,UA:29,VA:22,VG:24,XK:20};function x(t){return t.replace(/[\s-]+/g,"").toUpperCase()}function H(t){let e=x(t);if(!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(e))return{normalized:e,valid:!1,reason:"INVALID_CHARS"};let n=e.slice(0,2),s=k[n];if(s!==void 0&&e.length!==s)return{normalized:e,valid:!1,reason:"WRONG_LENGTH"};if(s===void 0)return{normalized:e,valid:!1,reason:"UNKNOWN_COUNTRY"};let c=e.slice(4)+e.slice(0,4),a="";for(let r=0;r<c.length;r++){let l=c.charCodeAt(r);l>=65&&l<=90?a+=String(l-55):a+=c[r]}return BigInt(a)%97n!==1n?{normalized:e,valid:!1,reason:"MOD97_FAILED"}:{normalized:e,valid:!0}}function B(t){let e=t.trim(),n=/^(\d{2,12})-([A-Za-z0-9]{1,30})-(\d{2})$/.exec(e),s=/^(\d{2,12})-(\d{2})$/.exec(e);if(!n&&!s)return{looksLikeLeitwegId:!1,valid:!0};let c=n?`${n[1]}${n[2]}`.toUpperCase():s[1],a=n?n[3]:s[2],i="";for(let p=0;p<c.length;p++){let o=c.charCodeAt(p);o>=65&&o<=90?i+=String(o-55):i+=c[p]}let d=(98n-BigInt(i+"00")%97n).toString().padStart(2,"0");return{looksLikeLeitwegId:!0,valid:a===d,expectedCheckDigits:d}}var $={"01":"Schleswig-Holstein","02":"Hamburg","03":"Niedersachsen","04":"Bremen","05":"Nordrhein-Westfalen (NRW)","06":"Hessen","07":"Rheinland-Pfalz","08":"Baden-W\xFCrttemberg","09":"Bayern",10:"Saarland",11:"Berlin",12:"Brandenburg",13:"Mecklenburg-Vorpommern",14:"Sachsen",15:"Sachsen-Anhalt",16:"Th\xFCringen",991:"Bund (ZRE \u2014 Unmittelbare Bundesverwaltung)",992:"Bund (OZG-RE \u2014 Mittelbare Bundesverwaltung / L\xE4nder)",993:"Bund (ZRE \u2014 Sonstige Bundesbeh\xF6rden)",994:"Bund (ZRE / Sonderbereich)"};function _(t,e){let n=t.trim(),s=e.trim().toUpperCase();if(!/^\d{2,12}$/.test(n))return{ok:!1,coarse:n,fine:s,error:"Grobadressierung muss 2 bis 12 Ziffern enthalten (z. B. 04011000 oder 991)."};if(s.length>0&&!/^[A-Z0-9]{1,30}$/.test(s))return{ok:!1,coarse:n,fine:s,error:"Feinadressierung darf nur 1\u201330 alphanumerische Zeichen (A\u2013Z, 0\u20139) enthalten."};let c=`${n}${s}`,a="";for(let p=0;p<c.length;p++){let o=c.charCodeAt(p);a+=o>=65&&o<=90?String(o-55):c[p]}let r=(98n-BigInt(a+"00")%97n).toString().padStart(2,"0"),l=s.length>0?`${n}-${s}-${r}`:`${n}-${r}`,d=$[n.slice(0,3)]??$[n.slice(0,2)]??"\xD6ffentlicher Auftraggeber (DE)";return{ok:!0,coarse:n,fine:s,checkDigits:r,fullId:l,regionLabel:d}}function G(t){let e=t.trim(),n=/^(\d{2,12})-([A-Za-z0-9]{1,30})-(\d{2})$/.exec(e),s=/^(\d{2,12})-(\d{2})$/.exec(e);if(!n&&!s)return{valid:!1,formatted:e,coarse:"",fine:"",actualCheck:"",expectedCheck:"",regionLabel:"Unbekanntes Format",reason:"Erwartetes Format: Grobadressierung-Feinadressierung-Pr\xFCfziffer (z. B. 04011000-1234512345-06) oder Grobadressierung-Pr\xFCfziffer.",ublXml:"",ciiXml:""};let c=n?n[1]:s[1],a=n?n[2].toUpperCase():"",i=n?n[3]:s[2],r=B(e),l=r.expectedCheckDigits??"",d=a?`${c}-${a}-${l}`:`${c}-${l}`,p=$[c.slice(0,3)]??$[c.slice(0,2)]??"\xD6ffentlicher Auftraggeber (DE)";return{valid:r.valid,formatted:d,coarse:c,fine:a,actualCheck:i,expectedCheck:l,regionLabel:p,reason:r.valid?void 0:`Pr\xFCfziffer ${i} stimmt nicht \u2014 nach ISO/IEC 7064 MOD 97-10 lautet die korrekte Pr\xFCfziffer ${l} (${d}).`,ublXml:`<cbc:BuyerReference>${d}</cbc:BuyerReference>`,ciiXml:`<ram:BuyerReference>${d}</ram:BuyerReference>`}}function V(t){let e=t.customerType==="B2C"?"Empfangspflicht gilt unabh\xE4ngig von B2C f\xFCr alle eigenen B2B-Eingangsrechnungen seit 01.01.2025.":"Empfangspflicht f\xFCr strukturierte EN-16931-E-Rechnungen ist seit 01.01.2025 aktiv (\xA7 14 UStG).";if(t.customerType==="B2C")return{severity:"OK",receptionStatus:e,issuanceDeadline:"Keine B2C-Ausstellungspflicht",headline:"F\xFCr reine B2C-Ausgangsrechnungen besteht keine E-Rechnungspflicht \u2014 aber Empfangspflicht im Einkauf!",details:["Rechnungen an Privatpersonen (B2C) d\xFCrfen weiterhin als PDF oder auf Papier gestellt werden.","Achtung im Einkauf: Lieferanten \xFCber 800.000 \u20AC senden Ihnen ab 01.01.2027 zwingend XRechnung oder ZUGFeRD."]};if(t.customerType==="EU_EXPORT")return{severity:"WARN",receptionStatus:e,issuanceDeadline:"Nationale EU-Pflichten (BE 2026 / FR 2026\u20132027 / ViDA ab 2030)",headline:"Grenz\xFCberschreitende EU-B2B-Rechnungen: nationale Mandate & Peppol BIS 3.0 beachten",details:["Die deutsche \xA7-14-UStG-Pflicht betrifft prim\xE4r inl\xE4ndische B2B-Ums\xE4tze \u2014 aber Belgien (Peppol BIS 3.0) und Frankreich (Factur-X) verlangen bereits 2026/2027 strukturierte EN-16931-Formate.","F\xFCr innergemeinschaftliche Lieferungen Steuerkategorie K (BR-IC) und bei Reverse Charge Kategorie AE (BR-AE) nutzen."]};if(t.amountTier==="UNDER_250")return{severity:"OK",receptionStatus:e,issuanceDeadline:"Ausnahme Kleinbetragsrechnung (\xA7 33 UStDV)",headline:"Ausnahme f\xFCr Kleinbetragsrechnungen bis 250 \u20AC brutto (\xA7 33 UStDV)",details:["Rechnungen bis 250 \u20AC Gesamtbetrag d\xFCrfen weiterhin als \u201Esonstige Rechnung\u201C (z. B. einfaches PDF oder Quittung) ausgestellt werden.","F\xFCr alle Rechnungen \xFCber 250 \u20AC greifen jedoch die regul\xE4ren Stichtage 01.01.2027 bzw. 01.01.2028."]};if(t.customerType==="B2G_DE"){let s=t.currentFormat==="XRECHNUNG";return{severity:s?"OK":"CRITICAL",receptionStatus:e,issuanceDeadline:"Bereits verpflichtend aktiv (Bund & L\xE4nder)",headline:s?"XRechnung 3.0 erf\xFCllt die B2G-Pflicht (inkl. Leitweg-ID BT-10 & BR-DE-*)":"Sofortiger Handlungsbedarf: \xD6ffentliche Auftraggeber (B2G) verlangen XRechnung 3.0 mit Leitweg-ID",details:["Bundes- und Landesbeh\xF6rden weisen reine PDFs oder ZUGFeRD MINIMUM \xFCber ZRE/OZG-RE automatisiert ab.","Erforderlich sind XRechnung 3.0 (UBL 2.1 oder CII), g\xFCltige Leitweg-ID (MOD 97-10) in BT-10 und Verk\xE4uferkontakt (BG-6)."]}}if(t.priorRevenue==="KLEINUNTERNEHMER")return{severity:"OK",receptionStatus:e,issuanceDeadline:"Dauerhaft von der Ausstellungspflicht befreit (\xA7 34a UStDV)",headline:"Kleinunternehmer (\xA7 19 UStG): Von der Ausstellung befreit \u2014 aber Empfangspflicht gilt!",details:["Kleinunternehmer m\xFCssen keine E-Rechnungen ausstellen (\xA7 34a UStDV), bleiben aber seit 01.01.2025 zum Empfang strukturierter E-Rechnungen ihrer Lieferanten verpflichtet.","F\xFCr den Eingangsrechnungs-Check reicht ein DSGVO-konformer Offline-Viewer oder Jira/BelegSight."]};let n=t.priorRevenue==="OVER_800K"?"01.01.2027 (\xDCbergangsfrist endet!)":"01.01.2028 (\xDCbergangsfrist 2027 noch nutzbar)";return t.currentFormat==="ZUGFERD_MINIMUM"?{severity:"CRITICAL",receptionStatus:e,issuanceDeadline:n,headline:"Vorsteuer-Falle: ZUGFeRD MINIMUM / BASIC WL gilt steuerrechtlich NICHT als E-Rechnung!",details:["Laut BMF-Schreiben erf\xFCllen ZUGFeRD MINIMUM und BASIC WL nicht die Pflichtangaben der EN 16931.","Stellen Sie mindestens auf ZUGFeRD 2.3 Profil EN 16931 (Comfort) oder XRechnung 3.0 um und pr\xFCfen Sie eingehende Hybrid-PDFs auf PDF-\u2260-XML-Abweichungen."]}:t.currentFormat==="PDF_ONLY"?{severity:t.priorRevenue==="OVER_800K"?"CRITICAL":"WARN",receptionStatus:e,issuanceDeadline:n,headline:t.priorRevenue==="OVER_800K"?"Kritisch: Ab 01.01.2027 sind reine PDF-Rechnungen bei > 800.000 \u20AC Umsatz nicht mehr zul\xE4ssig!":"\xDCbergangsfrist bis 31.12.2027 im Versand \u2014 aber ab 01.01.2027 massiver XML-Eingang von Gro\xDFlieferanten",details:[t.priorRevenue==="OVER_800K"?"Ohne Umstellung auf XRechnung 3.0 oder ZUGFeRD 2.3 (EN 16931) riskieren Ihre Gesch\xE4ftskunden den Verlust des 19 % Vorsteuerabzugs (\xA7 15 UStG).":"Im Versand gilt Ihre \xDCbergangsfrist noch bis Ende 2027 (mit Empf\xE4ngerzustimmung bei PDF), im Einkauf erhalten Sie jedoch ab Januar 2027 regul\xE4r XRechnung/ZUGFeRD.","Automatisieren Sie die Eingangsrechnungspr\xFCfung inkl. DATEV EXTF & SEPA pain.001 direkt in Jira & JSM."]}:t.currentFormat==="EDI"?{severity:"WARN",receptionStatus:e,issuanceDeadline:"EDI-\xDCbergangsfrist bis 31.12.2027 (ab 2028 EN-16931-Extrahierbarkeit Pflicht)",headline:"EDI-Verfahren bis Ende 2027 \xFCbergangsweise zul\xE4ssig \u2014 EN-16931-Migration 2027 einplanen",details:["Bestehende EDI-Verfahren (z. B. EDIFACT INVOIC) d\xFCrfen bis 31.12.2027 weiter genutzt werden, sofern der Empf\xE4nger zustimmt.","Ab 01.01.2028 m\xFCssen alle steuerlichen Pflichtangaben verlustfrei im EN-16931-Format extrahierbar sein."]}:{severity:"OK",receptionStatus:e,issuanceDeadline:n,headline:t.currentFormat==="ZUGFERD_EN16931"?"Format konform (ZUGFeRD 2.3 EN 16931) \u2014 PDF-vs.-XML-Integrit\xE4t im Rechnungseingang absichern!":"Format konform (XRechnung 3.0) \u2014 automatische EN-16931- & Leitweg-Pr\xFCfung im Eingang empfohlen",details:["Ihr Format erf\xFCllt die gesetzlichen Vorgaben nach \xA7 14 UStG ab 2027.","Wichtig im Einkauf: Pr\xFCfen Sie eingehende Hybrid-PDFs auf IBAN- und Betragsabweichungen zwischen sichtbarem PDF und eingebettetem XML."]}}var ne={VAT_19:{buKey:"9",skr03:"3400",skr04:"5400",enCat:"S (19 %)",rate:19,note:"Regelsteuersatz 19 % Vorsteuer (Inland). Automatische Vorsteuerbuchung \xFCber BU 9 (alternativ Automatikkonto)."},VAT_7:{buKey:"8",skr03:"3300",skr04:"5300",enCat:"S (7 %)",rate:7,note:"Erm\xE4\xDFigter Steuersatz 7 % Vorsteuer (Inland). Buchung \xFCber BU 8."},REVERSE_CHARGE_13B:{buKey:"94",skr03:"3123",skr04:"5923",enCat:"AE (0 % Reverse Charge)",rate:0,note:"Sonstige Leistung eines im EU-Ausland ans\xE4ssigen Unternehmers nach \xA7 13b UStG (Reverse Charge, 19 % USt + 19 % VSt in DATEV \xFCber BU 94; EU-USt-IdNr. erforderlich)."},EU_ACQ_19:{buKey:"19",skr03:"3425",skr04:"5425",enCat:"K (0 % igL / igE)",rate:0,note:"Innergemeinschaftlicher Erwerb (19 % Erwerbsteuer & Vorsteuerabzug, EU-USt-IdNr. des Lieferanten im Belegfeld/EU-Land erfassen)."},EXEMPT_0:{buKey:"0",skr03:"3200",skr04:"5200",enCat:"E (0 % Steuerfrei)",rate:0,note:"Steuerfreier Wareneingang / Kleinunternehmer (\xA7 19 UStG) ohne Vorsteuerabzug (BU leer / 0)."},THIRD_COUNTRY_0:{buKey:"0",skr03:"3559",skr04:"5559",enCat:"G / O (0 % Drittland)",rate:0,note:"Steuerfreier Einfuhr-/Drittlandbezug (Einfuhrumsatzsteuer separat \xFCber Zollbescheid buchen)."}};function P(t){let e=t<0n,n=e?-t:t,s=n/100n,c=(n%100n).toString().padStart(2,"0");return`${e?"-":""}${s.toString()},${c}`}function K(t){let e=ne[t.taxCase],n=Number.isFinite(t.netAmountEur)&&t.netAmountEur>=0?t.netAmountEur:0,s=BigInt(Math.round(n*100)),c=(s*BigInt(e.rate)+50n)/100n,a=s+c,i=t.skr==="SKR03"?e.skr03:e.skr04,r="70000",l=t.docType==="381"?"H":"S",d=P(a),p=P(s),o=P(c),g=e.buKey==="0"?"":e.buKey,b=`${d};"${l}";"EUR";;;;${i};${r};${g};"0712";"RE-2027-001";;;"Lieferant Muster GmbH"`;return{buKey:e.buKey,expenseAccount:i,creditorAccount:r,sollHaben:l,en16931Category:e.enCat,vatRatePercent:e.rate,netFormatted:p,vatFormatted:o,grossFormatted:d,note:e.note,extfRowPreview:b}}function se(t){let e=t.replace(/Ä/g,"Ae").replace(/Ö/g,"Oe").replace(/Ü/g,"Ue").replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/Œ/g,"OE").replace(/œ/g,"oe").replace(/Æ/g,"AE").replace(/æ/g,"ae").replace(/&/g,"+").replace(/[—–]/g,"-").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^A-Za-z0-9/?:().,'+ -]/g," ").replace(/\s+/g," ").trim(),n=0;if(e!==t.trim()){n=Math.max(1,Math.abs(t.trim().length-e.length));for(let s=0;s<Math.min(t.trim().length,e.length);s++)t.trim()[s]!==e[s]&&n++}return{safe:e,changed:n}}function X(t,e){let n=H(t),s=x(t),c=s.slice(0,2),a=k[c]??null,i=s.replace(/(.{4})/g,"$1 ").trim(),{safe:r,changed:l}=se(e),d=r.slice(0,140),p=`<CdtrAcct><Id><IBAN>${s||"DE89370400440532013000"}</IBAN></Id></CdtrAcct>
<RmtInf><Ustrd>${d}</Ustrd></RmtInf>`;return{ibanResult:n,countryCode:c,expectedLength:a,actualLength:s.length,groupedIban:i,sepaSafeText:r,changedCharsCount:l,ustrdLength:r.length,exceedsNameLimit:r.length>70,exceedsUstrdLimit:r.length>140,sepaXmlSnippet:p}}var O={ISO_27001:{label:"iso-27001",clause:"ISO/IEC 27001:2022 Clause 7.5.3 & Annex A.5.1",reviewDays:365,readDeadlineDays:14,fourEyes:!0,summary:"Requires planned periodic review, version-controlled approval, and proof of staff acknowledgement."},SOC2:{label:"soc2",clause:"AICPA SOC 2 Type II (CC2.2 & CC1.4)",reviewDays:365,readDeadlineDays:14,fourEyes:!0,summary:"Auditors sample policy acknowledgement receipts across the entire observation window, including new hires."},HIPAA:{label:"hipaa-sop",clause:"HIPAA Security Rule (45 CFR \xA7 164.316(b)(2) & \xA7 164.308(a)(5))",reviewDays:365,readDeadlineDays:14,fourEyes:!0,summary:"Requires documented workforce security awareness acknowledgements and 6-year version history retention."},ISO_9001:{label:"iso-9001-sop",clause:"ISO 9001:2015 Clause 7.5.2 & 7.5.3 (Control of Documented Information)",reviewDays:180,readDeadlineDays:14,fourEyes:!0,summary:"Prevents unintended use of obsolete SOP revisions and mandates approval for suitability before release."},DORA:{label:"dora-ict",clause:"EU DORA (Reg. 2022/2554 Art. 6) & NIS2 Governance",reviewDays:180,readDeadlineDays:7,fourEyes:!0,summary:"Mandates formal management-body approval, Segregation of Duties (Four-Eyes), and rapid incident SOP attestation."},CFR_21_11:{label:"sop-gxp",clause:"FDA 21 CFR Part 11 / EU Annex 11 SOP Control",reviewDays:180,readDeadlineDays:7,fourEyes:!0,summary:"Requires explicit version-locked attestation, non-repudiated timestamps, and tamper-evident audit chains."}};function q(t){let e=O[t.framework]??O.ISO_27001,n=Math.max(1,Math.min(2e3,Math.round(t.policyCount||1))),s=Math.max(1,Math.min(5e4,Math.round(t.employeeCount||1))),c=Math.max(1,Math.min(12,Math.round(t.revisionsPerYear||1))),a=n*s*c,i=Math.round(a*.75/60),r=t.currentMode==="VERSION_LOCKED_FORGE"?0:Math.max(8,Math.min(2400,i)),l=`"SEC","3735553","Information Security Policy","v4","APPROVED","v4","2/2","${s}/${s}","100%","2027-01-15","0","${e.reviewDays}","2027-12-09","9f4c82a1e7d0b31c..."`;return t.currentMode==="MANUAL_SPREADSHEET"?{severity:"CRITICAL",clauseReference:e.clause,recommendedReviewDays:e.reviewDays,recommendedReadDeadlineDays:e.readDeadlineDays,requireFourEyes:e.fourEyes,recommendedLabel:e.label,annualAttestations:a,estimatedHoursSavedPerYear:r,headline:`High Audit Risk: Tracking ${a.toLocaleString("en-US")} annual receipts in spreadsheets fails version-lock sampling`,findings:[e.summary,"Manual spreadsheets break the moment a Confluence page is edited \u2014 auditors immediately flag receipts tied to superseded versions.",`Switch to 1-click Bulk Label Setup (label: "${e.label}") with ${e.reviewDays}-day review expiry and ${e.readDeadlineDays}-day read deadlines.`],sampleAuditCsvRow:l}:t.currentMode==="CONFLUENCE_STANDARD"?{severity:"CRITICAL",clauseReference:e.clause,recommendedReviewDays:e.reviewDays,recommendedReadDeadlineDays:e.readDeadlineDays,requireFourEyes:e.fourEyes,recommendedLabel:e.label,annualAttestations:a,estimatedHoursSavedPerYear:r,headline:"High Gap: Native Confluence Approvals require Premium/Enterprise & still lack Read & Understood receipts",findings:[e.summary,"Confluence Free & Standard sites have no native approval workflow, and even Premium lacks version-locked Read & Understood tracking, Four-Eyes self-approval blocks, and SHA-256 CSV audit packs.","PolicySight runs 100% Runs on Atlassian on Free, Standard, Premium & Enterprise at ~50\u201375% below legacy document suites."],sampleAuditCsvRow:l}:t.currentMode==="LEGACY_APPROVAL_APP"?{severity:"WARN",clauseReference:e.clause,recommendedReviewDays:e.reviewDays,recommendedReadDeadlineDays:e.readDeadlineDays,requireFourEyes:e.fourEyes,recommendedLabel:e.label,annualAttestations:a,estimatedHoursSavedPerYear:r,headline:"Medium Risk: Watch for Stale Approved Badges, page-by-page setup overhead & external-server data egress",findings:[e.summary,'Common audit failures with legacy apps: green "Approved" badges staying valid after edits, missing Four-Eyes editor blocks, and unsynced new hires in Confluence groups.',"Consolidating approvals + read confirmations + review expiry into one read-only Runs on Atlassian app eliminates dual licenses and InfoSec egress reviews."],sampleAuditCsvRow:l}:{severity:"OK",clauseReference:e.clause,recommendedReviewDays:e.reviewDays,recommendedReadDeadlineDays:e.readDeadlineDays,requireFourEyes:e.fourEyes,recommendedLabel:e.label,annualAttestations:a,estimatedHoursSavedPerYear:r,headline:`Audit-Ready Architecture for ${e.clause}`,findings:[e.summary,`Recommended PolicySight preset: label="${e.label}", Four-Eyes Guard=ON, Version-Lock=ON, Read Deadline=${e.readDeadlineDays}d, Review Cycle=${e.reviewDays}d.`,"Export tamper-evident SHA-256 hash-chained CSV & printable HTML/PDF evidence in 1 click before every audit."],sampleAuditCsvRow:l}}function z(t){let e=Math.max(1,Math.min(5e4,Math.round(t.assignedReaders||1))),n=Math.max(0,Math.min(5e3,Math.round(t.newHiresUnsynced||0))),s=Math.max(0,Math.min(e,Math.round(t.confirmedCount||0))),c=Math.max(0,Math.min(3650,Math.round(t.daysSincePublish||0))),a=Math.max(1,Math.min(999,Math.round(t.currentVersion||1))),i=e+n,r=t.editedAfterApproval?0:s,l=Math.max(0,i-r),d=Math.round(s/e*100),p=Math.round(r/i*100),o=c>t.readDeadlineDays&&l>0,g=o?l:0;if(t.editedAfterApproval){let m=a+1;return{severity:"CRITICAL",effectiveTotalReaders:i,effectiveConfirmed:0,pendingReadersCount:i,apparentCompletionPct:d,trueCompletionPct:0,isReadOverdue:!1,overdueReadersCount:0,staleBadgeDetected:!0,bylinePreviewTitle:`Re-Approval Needed (v${m})`,bylinePreviewTooltip:`Modified since last approval (v${a} -> v${m}). Stale badge auto-cleared; ${i} fresh read confirmations required.`,headline:`Stale Badge Caught! Edit v${a} \u2192 v${m} invalidated ${s} prior-version receipts (historical v${a} audit log preserved)`,auditorNotes:[`Legacy page-status badges falsely stay "Approved" after editing v${a} \u2192 v${m}. PolicySight triggers on avi:confluence:updated:page immediately.`,`All ${s} v${a} receipts remain permanently sealed in the SHA-256 Audit Trail while v${m} opens cleanly for re-approval and fresh Read & Understood confirmation.`,n>0?`1-Click Sync Group Members automatically brings ${n} newly hired employee(s) into scope (total ${i} required readers).`:`All ${i} required readers are queued in their cross-space My Action Queue.`]}}return o?{severity:"CRITICAL",effectiveTotalReaders:i,effectiveConfirmed:r,pendingReadersCount:l,apparentCompletionPct:d,trueCompletionPct:p,isReadOverdue:!0,overdueReadersCount:g,staleBadgeDetected:!1,bylinePreviewTitle:`${g} Read Overdue (v${a})`,bylinePreviewTooltip:`${g} required reader(s) overdue (${c-t.readDeadlineDays}d past ${t.readDeadlineDays}-day deadline; ${r}/${i} confirmed)`,headline:`Overdue Read Alert: ${g} of ${i} employees past the ${t.readDeadlineDays}-day deadline (${p}% true completion)`,auditorNotes:[n>0?`Unsynced group drift detected: static lists show ${d}% (${s}/${e}), but including ${n} new hire(s) drops true compliance to ${p}% (${r}/${i}).`:`All ${i} assigned readers are synced; ${g} employee(s) are ${c-t.readDeadlineDays} day(s) past deadline.`,"PolicySight flags overdue readers in the Confluence byline, Space Matrix, Global My Action Queue, and Audit Summary CSV."]}:l>0?{severity:"WARN",effectiveTotalReaders:i,effectiveConfirmed:r,pendingReadersCount:l,apparentCompletionPct:d,trueCompletionPct:p,isReadOverdue:!1,overdueReadersCount:0,staleBadgeDetected:!1,bylinePreviewTitle:`Approved v${a} \xB7 ${r}/${i} Read`,bylinePreviewTooltip:`Version ${a} approved \xB7 ${r}/${i} confirmed (${t.readDeadlineDays-c}d left before read deadline)`,headline:`In Progress: ${r}/${i} confirmed (${p}%) \u2014 ${t.readDeadlineDays-c} day(s) left before deadline`,auditorNotes:[n>0?`Include ${n} new hire(s) via 1-Click Sync Group Members so SOC 2 / ISO 27001 new-hire sampling never misses anyone.`:"Group membership is fully synced.",`Remaining ${l} employee(s) see this page automatically in their Global "My Action Queue" inside Confluence.`]}:{severity:"OK",effectiveTotalReaders:i,effectiveConfirmed:r,pendingReadersCount:0,apparentCompletionPct:100,trueCompletionPct:100,isReadOverdue:!1,overdueReadersCount:0,staleBadgeDetected:!1,bylinePreviewTitle:`Approved v${a} \xB7 ${i}/${i} Read`,bylinePreviewTooltip:`Version ${a} approved \xB7 100% Read & Understood confirmed (${i}/${i})`,headline:`100% Audit-Ready: All ${i} required employees confirmed Read & Understood on v${a}`,auditorNotes:["Every receipt includes a formal compliance attestation checkbox, UTC timestamp, and tamper-evident SHA-256 chain hash.","Ready for 1-click CSV & Printable HTML/PDF Audit Evidence export directly from Confluence."]}}var Z=/&(?!(?:[a-zA-Z][a-zA-Z0-9]{1,31}|#\d{1,7}|#x[0-9a-fA-F]{1,6});)/g;function ae(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function U(t){return t.replace(Z,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function re(t){return t.replace(Z,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function w(t){return t.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&apos;|&#39;/g,"'").replace(/&amp;/g,"&")}function W(t){let e=t.storageXhtml??"",n=t.find??"",s=t.replace??"",c=Array.from(new Set(e.match(/&(?:mdash|ndash|nbsp|euro|copy|rarr|uuml|ouml|auml|szlig|#\d+);/gi)??[]));if(!n||!e)return{naiveResult:e,naiveBrokeXml:!1,naiveFailureReason:"",safeResult:e,textMatches:0,hyperlinkMatches:0,totalMatches:0,entitiesPreserved:c,severity:"WARN",headline:"Enter a search term to compare Naive String Replace vs. BulkSight XML-Safe Tokenization."};let a=new RegExp(ae(n),t.caseSensitive?"g":"gi"),i=e.replace(a,()=>s),r=(e.match(/<\/?[a-zA-Z][a-zA-Z0-9:_-]*/g)??[]).join("|"),l=(i.match(/<\/?[a-zA-Z][a-zA-Z0-9:_-]*/g)??[]).join("|"),d=r!==l,p=i!==e&&(s.includes("&")||s.includes("<")||s.includes(">")),o=d||p,g=d?"Naive string replace mutated Confluence XML/HTML tag names (e.g., <table> or <ac:structured-macro>), which causes Confluence to reject or render a blank page!":p?`Naive replace inserted unescaped "${s.includes("&")?"&":"<"}" directly into Confluence Storage XHTML, breaking XML well-formedness.`:"",b=[],m=0,f=0,v=0,R=0;for(;v<e.length;){if(e[v]!=="<"){v++;continue}if(v>R){let h=e.slice(R,v),I=w(h),C=0,D=I.replace(a,()=>(C++,s));C>0?(m+=C,b.push(U(D))):b.push(h)}let E=v+1,S=null;for(;E<e.length;){let h=e[E];if(S)h===S&&(S=null);else if(h==='"'||h==="'")S=h;else if(h===">"){E++;break}E++}let y=e.slice(v,E);if(t.includeHyperlinks&&/^<(?:a|ri:url)(?:\s|>)/i.test(y)){let h=/^<a(?:\s|>)/i.test(y)?/(\bhref\s*=\s*")([^"]*)(")/gi:/(\bri:value\s*=\s*")([^"]*)(")/gi;y=y.replace(h,(I,C,D,Q)=>{let ee=w(D),M=0,te=ee.replace(a,()=>(M++,s));return M===0?I:(f+=M,`${C}${re(te)}${Q}`)})}b.push(y),v=E,R=v}if(R<e.length){let E=e.slice(R),S=w(E),y=0,h=S.replace(a,()=>(y++,s));y>0?(m+=y,b.push(U(h))):b.push(E)}let J=b.join(""),A=m+f;return{naiveResult:i,naiveBrokeXml:o,naiveFailureReason:g,safeResult:J,textMatches:m,hyperlinkMatches:f,totalMatches:A,entitiesPreserved:c,severity:o?"CRITICAL":A>0?"OK":"WARN",headline:o?`XML Corruption Caught! Naive replace broke Confluence Storage XHTML \u2014 BulkSight safely replaced ${A} match(es) (${m} text, ${f} hyperlink).`:A>0?`XML-Safe Pass: ${A} match(es) replaced cleanly (${m} text, ${f} hyperlink) with all tags & named entities preserved.`:`0 matches found in text${t.includeHyperlinks?" or hyperlinks":""} (XML tags intentionally skipped).`}}var F=[{depth:0,title:"[TPL] {{CLIENT}} Onboarding Playbook ({{YEAR}})"},{depth:1,title:"[TPL] {{CLIENT}} Security & SSO Checklist"},{depth:1,title:"[TPL] {{CLIENT}} Architecture & Runbooks"},{depth:2,title:"[TPL] {{CLIENT}} Go-Live Sign-Off ({{YEAR}})"}];function Y(t){let e=t.clientName.trim()||"Acme GmbH",n=t.yearValue.trim()||"2027",s=(t.targetSpaceKey.trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"")||"CLIENTS").slice(0,20),c=t.stripPrefix.trim(),a=new Set,i=F.map((b,m)=>{let f=b.title;c&&f.startsWith(c)&&(f=f.slice(c.length).trimStart()),f=f.replace(/\{\{CLIENT\}\}/gi,e).replace(/\{\{YEAR\}\}/gi,n);let v=`${t.titlePrefix}${f}${t.titleSuffix}`.trim()||"Untitled Page";if(m===0&&t.simulateExistingCollision&&a.add(v.toLowerCase()),a.has(v.toLowerCase())){if(t.conflictStrategy==="skip")return{depth:b.depth,sourceTitle:b.title,targetTitle:v,status:"SKIPPED"};let R=`${v} (Copy)`;return a.add(R.toLowerCase()),{depth:b.depth,sourceTitle:b.title,targetTitle:R,status:"AUTO_RENAMED"}}return a.add(v.toLowerCase()),{depth:b.depth,sourceTitle:b.title,targetTitle:v,status:"READY"}}),r=i.filter(b=>b.status!=="SKIPPED").length,l=i.length-r,d=i[0].targetTitle,p=Math.max(0,r*3),o=`<ri:page ri:space-key="TPL" ri:content-title="${F[0].title}" /> & /wiki/spaces/TPL/pages/101`,g=`<ri:page ri:space-key="${s}" ri:content-title="${d}" /> & /wiki/spaces/${s}/pages/501`;return{rows:i,clonedCount:r,skippedCount:l,linksHealedCount:p,sampleLinkBefore:o,sampleLinkAfter:g,severity:l>0?"WARN":"OK",headline:l>0?`Dry-Run Plan: ${r} page(s) cloned into ${s}, ${l} skipped due to title collision \xB7 ${p} internal links healed in Pass 2.`:`Dry-Run Plan Ready: ${r}/${i.length} pages cloned cleanly into Space ${s} with ${p} Pass-2 internal links healed.`}}var T="https://marketplace.atlassian.com/apps/2172690912/belegsight-xrechnung-zugferd-datev-sepa";function u(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function N(){let t=(document.documentElement.lang||"de").toLowerCase().slice(0,2);return t==="fr"?"fr":t==="en"?"en":"de"}function L(t){t.querySelectorAll("[data-copy-text]").forEach(e=>{e.addEventListener("click",()=>{let n=e.getAttribute("data-copy-text")??"";navigator.clipboard&&n&&navigator.clipboard.writeText(n).then(()=>{let s=e.textContent;e.textContent=N()==="en"?"\u2713 Copied":N()==="fr"?"\u2713 Copi\xE9":"\u2713 Kopiert",window.setTimeout(()=>{e.textContent=s},1500)})})})}function ie(t){let e="validate",n="04011000-1234512345-06",s="09162000",c="00001",a=()=>{let i="";if(e==="validate"){let o=G(n);i=o.valid?`
          <div class="bst-result bst-ok">
            <strong>\u2713 G\xFCltige Leitweg-ID (ISO/IEC 7064 MOD 97-10)</strong>
            <div class="bst-kv">
              <span><strong>Region / Zust\xE4ndigkeit:</strong> ${u(o.regionLabel)}</span>
              <span><strong>Grobadressierung:</strong> <code>${u(o.coarse)}</code></span>
              <span><strong>Feinadressierung:</strong> <code>${u(o.fine||"\u2014")}</code></span>
              <span><strong>Pr\xFCfziffer:</strong> <code>${u(o.actualCheck)}</code> (erwartet: <code>${u(o.expectedCheck)}</code>)</span>
            </div>
            <pre class="bst-code"><code>${u(o.ublXml)}
${u(o.ciiXml)}</code></pre>
            <button type="button" class="bst-chip" data-copy-text="${u(o.formatted)}">Leitweg-ID kopieren</button>
          </div>`:`
          <div class="bst-result bst-err">
            <strong>\u2717 Ung\xFCltige Leitweg-ID</strong>
            <p>${u(o.reason)}</p>
            ${o.expectedCheck?`<button type="button" class="bst-chip" id="bst-fix-lw" data-fix="${u(o.formatted)}">Korrigierte ID \xFCbernehmen: ${u(o.formatted)}</button>`:""}
          </div>`}else{let o=_(s,c);i=o.ok?`
          <div class="bst-result bst-ok">
            <strong>\u2713 Berechnete Leitweg-ID: <code>${u(o.fullId)}</code></strong>
            <div class="bst-kv">
              <span><strong>Region:</strong> ${u(o.regionLabel)}</span>
              <span><strong>Pr\xFCfziffer (MOD 97-10):</strong> <code>${u(o.checkDigits)}</code></span>
            </div>
            <pre class="bst-code"><code>&lt;cbc:BuyerReference&gt;${u(o.fullId)}&lt;/cbc:BuyerReference&gt;</code></pre>
            <button type="button" class="bst-chip" data-copy-text="${u(o.fullId)}">Fertige Leitweg-ID kopieren</button>
          </div>`:`<div class="bst-result bst-err"><strong>\u2717 Eingabefehler</strong><p>${u(o.error)}</p></div>`}t.innerHTML=`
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
              <input id="bst-lw-full" class="bst-input bst-mono" value="${u(n)}" placeholder="z. B. 04011000-1234512345-06" />
              <div class="bst-presets">
                <button type="button" class="bst-chip" data-preset="04011000-1234512345-06">Bremen (G\xFCltig)</button>
                <button type="button" class="bst-chip" data-preset="991-12345-73">Bund ZRE (G\xFCltig)</button>
                <button type="button" class="bst-chip" data-preset="04011000-1234512345-99">Fehler-Demo (Falsche Pr\xFCfziffer)</button>
              </div>
            </div>`:`
            <div class="bst-grid-2">
              <div class="bst-field">
                <label for="bst-lw-coarse">Grobadressierung (2\u201312 Ziffern, z. B. 09162000):</label>
                <input id="bst-lw-coarse" class="bst-input bst-mono" value="${u(s)}" />
              </div>
              <div class="bst-field">
                <label for="bst-lw-fine">Feinadressierung (optional, A\u2013Z / 0\u20139):</label>
                <input id="bst-lw-fine" class="bst-input bst-mono" value="${u(c)}" />
              </div>
            </div>`}
        ${i}
        <div class="bst-foot">
          <span>Pr\xFCft BelegSight vollautomatisch bei jedem XRechnung-Ticket in Jira &amp; JSM.</span>
          <a href="${T}" target="_blank" rel="noopener noreferrer">Auf Atlassian Marketplace testen \u2197</a>
        </div>
      </div>
    `,t.querySelectorAll("[data-mode]").forEach(o=>{o.addEventListener("click",()=>{e=o.getAttribute("data-mode")==="compute"?"compute":"validate",a()})});let r=t.querySelector("#bst-lw-full");r&&r.addEventListener("input",()=>{n=r.value;let o=r.selectionStart;a();let g=t.querySelector("#bst-lw-full");g&&(g.focus(),o!==null&&g.setSelectionRange(o,o))});let l=t.querySelector("#bst-lw-coarse"),d=t.querySelector("#bst-lw-fine");l&&l.addEventListener("input",()=>{s=l.value;let o=l.selectionStart;a();let g=t.querySelector("#bst-lw-coarse");g&&(g.focus(),o!==null&&g.setSelectionRange(o,o))}),d&&d.addEventListener("input",()=>{c=d.value;let o=d.selectionStart;a();let g=t.querySelector("#bst-lw-fine");g&&(g.focus(),o!==null&&g.setSelectionRange(o,o))}),t.querySelectorAll("[data-preset]").forEach(o=>{o.addEventListener("click",()=>{n=o.getAttribute("data-preset")??n,a()})});let p=t.querySelector("#bst-fix-lw");p&&p.addEventListener("click",()=>{n=p.getAttribute("data-fix")??n,a()}),L(t)};a()}function oe(t){let e={customerType:"B2B_DE",priorRevenue:"OVER_800K",amountTier:"OVER_250",currentFormat:"PDF_ONLY"},n=()=>{let s=V(e),c=s.severity==="OK"?"bst-ok":s.severity==="WARN"?"bst-warn":"bst-err";t.innerHTML=`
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
        <div class="bst-result ${c}">
          <strong>${u(s.headline)}</strong>
          <div class="bst-kv">
            <span><strong>Versandpflicht-Stichtag:</strong> ${u(s.issuanceDeadline)}</span>
            <span><strong>Empfangspflicht:</strong> ${u(s.receptionStatus)}</span>
          </div>
          <ul class="bst-list">
            ${s.details.map(a=>`<li>${u(a)}</li>`).join("")}
          </ul>
        </div>
        <div class="bst-foot">
          <a href="/xrechnung-zugferd-factur-x-validator.html?lang=de">Eigene Datei lokal pr\xFCfen (0 Byte Upload) \u2192</a>
          <a href="${T}" target="_blank" rel="noopener noreferrer">BelegSight f\xFCr Jira &amp; JSM installieren \u2197</a>
        </div>
      </div>
    `,t.querySelector("#bst-m-cust")?.addEventListener("change",a=>{e.customerType=a.target.value,n()}),t.querySelector("#bst-m-rev")?.addEventListener("change",a=>{e.priorRevenue=a.target.value,n()}),t.querySelector("#bst-m-amt")?.addEventListener("change",a=>{e.amountTier=a.target.value,n()}),t.querySelector("#bst-m-fmt")?.addEventListener("change",a=>{e.currentFormat=a.target.value,n()})};n()}function le(t){let e="SKR03",n="VAT_19",s="1000.00",c="380",a=()=>{let i=Number(s.replace(",",".")),r=K({skr:e,taxCase:n,netAmountEur:i,docType:c});t.innerHTML=`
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
            <input id="bst-d-net" class="bst-input bst-mono" value="${u(s)}" />
          </div>
          <div class="bst-field">
            <label for="bst-d-doc">Belegart (BT-3 TypeCode):</label>
            <select id="bst-d-doc" class="bst-select">
              <option value="380" ${c==="380"?"selected":""}>Eingangsrechnung (380 \u2014 Soll)</option>
              <option value="381" ${c==="381"?"selected":""}>Gutschrift / Korrektur (381 \u2014 Haben)</option>
            </select>
          </div>
        </div>
        <div class="bst-result bst-ok">
          <div class="bst-kv">
            <span><strong>DATEV BU-Schl\xFCssel:</strong> <code>${u(r.buKey==="0"?"leer (0)":r.buKey)}</code></span>
            <span><strong>Aufwandskonto (${u(e)}):</strong> <code>${u(r.expenseAccount)}</code></span>
            <span><strong>Gegenkonto (Kreditor):</strong> <code>${u(r.creditorAccount)}</code></span>
            <span><strong>Soll / Haben:</strong> <code>${u(r.sollHaben)}</code></span>
            <span><strong>Netto / USt / Brutto:</strong> <code>${u(r.netFormatted)} \u20AC</code> / <code>${u(r.vatFormatted)} \u20AC</code> / <strong><code>${u(r.grossFormatted)} \u20AC</code></strong></span>
            <span><strong>EN 16931 Code:</strong> <code>${u(r.en16931Category)}</code></span>
          </div>
          <p style="margin:8px 0 6px;font-size:13px;">${u(r.note)}</p>
          <pre class="bst-code"><code>${u(r.extfRowPreview)}</code></pre>
          <button type="button" class="bst-chip" data-copy-text="${u(r.extfRowPreview)}">EXTF-Buchungszeile kopieren</button>
        </div>
        <div class="bst-foot">
          <span>BelegSight exportiert freigegebene Jira-Rechnungen 125-spaltig direkt nach DATEV EXTF v700.</span>
          <a href="${T}" target="_blank" rel="noopener noreferrer">Auf Atlassian Marketplace testen \u2197</a>
        </div>
      </div>
    `,t.querySelector("#bst-d-skr")?.addEventListener("change",d=>{e=d.target.value,a()}),t.querySelector("#bst-d-tax")?.addEventListener("change",d=>{n=d.target.value,a()}),t.querySelector("#bst-d-doc")?.addEventListener("change",d=>{c=d.target.value,a()});let l=t.querySelector("#bst-d-net");l&&l.addEventListener("input",()=>{s=l.value;let d=l.selectionStart;a();let p=t.querySelector("#bst-d-net");p&&(p.focus(),d!==null&&p.setSelectionRange(d,d))}),L(t)};a()}function de(t){let n=N()==="fr",s=n?"FR76 3000 6000 0112 3456 7890 189":"DE89 3704 0044 0532 0130 00",c=n?"Soci\xE9t\xE9 G\xE9n\xE9rale \u2014 Facture n\xB0 2027/01 (Caf\xE9 & \xC9quipement)":"M\xFCller & S\xF6hne GmbH \u2014 \xDCberweisung Rechnungs-Nr. 2027/01 (Stra\xDFe)",a=()=>{let i=X(s,c),r=i.ibanResult.valid;t.innerHTML=`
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
            <input id="bst-i-iban" class="bst-input bst-mono" value="${u(s)}" />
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
            <input id="bst-i-txt" class="bst-input" value="${u(c)}" />
          </div>
        </div>

        <div class="bst-result ${r?"bst-ok":"bst-err"}">
          <strong>${r?n?`\u2713 IBAN valide (${u(i.countryCode)}, ${i.actualLength} caract\xE8res, MOD-97 = 1)`:`\u2713 G\xFCltige IBAN (${u(i.countryCode)}, ${i.actualLength} Stellen, MOD-97 = 1)`:n?`\u2717 IBAN invalide (${u(i.ibanResult.reason??"ERREUR")}${i.expectedLength?`, longueur attendue ${i.countryCode}: ${i.expectedLength}`:""})`:`\u2717 Ung\xFCltige IBAN (${u(i.ibanResult.reason??"FEHLER")}${i.expectedLength?`, erwartete L\xE4nge ${i.countryCode}: ${i.expectedLength}`:""})`}</strong>
          <div class="bst-kv">
            <span><strong>${n?"Format group\xE9 :":"Gruppiert:"}</strong> <code>${u(i.groupedIban||"\u2014")}</code></span>
            <span><strong>${n?"Texte SEPA conforme :":"SEPA-konformer Text:"}</strong> <code>${u(i.sepaSafeText)}</code> (${i.ustrdLength}/140)</span>
          </div>
          <pre class="bst-code"><code>${u(i.sepaXmlSnippet)}</code></pre>
          <button type="button" class="bst-chip" data-copy-text="${u(i.sepaXmlSnippet)}">${n?"Copier le bloc XML SEPA":"SEPA XML-Snippet kopieren"}</button>
        </div>

        <div class="bst-foot">
          <span>${n?"BelegSight bloque les fraudes IBAN (PDF \u2260 XML) et g\xE9n\xE8re pain.001.001.09 dans Jira.":"BelegSight stoppt PDF-\u2260-XML-IBAN-Betrug und exportiert pain.001.001.09 direkt aus Jira."}</span>
          <a href="${T}" target="_blank" rel="noopener noreferrer">${n?"Essayer sur Atlassian Marketplace \u2197":"Auf Atlassian Marketplace testen \u2197"}</a>
        </div>
      </div>
    `;let l=t.querySelector("#bst-i-iban");l&&l.addEventListener("input",()=>{s=l.value;let p=l.selectionStart;a();let o=t.querySelector("#bst-i-iban");o&&(o.focus(),p!==null&&o.setSelectionRange(p,p))});let d=t.querySelector("#bst-i-txt");d&&d.addEventListener("input",()=>{c=d.value;let p=d.selectionStart;a();let o=t.querySelector("#bst-i-txt");o&&(o.focus(),p!==null&&o.setSelectionRange(p,p))}),t.querySelectorAll("[data-iban]").forEach(p=>{p.addEventListener("click",()=>{s=p.getAttribute("data-iban")??s,a()})}),L(t)};a()}function ce(t){let e="ISO_27001",n=35,s=100,c=2,a="MANUAL_SPREADSHEET",i=()=>{let r=q({framework:e,policyCount:n,employeeCount:s,revisionsPerYear:c,currentMode:a}),l=r.severity==="CRITICAL"?"bst-err":r.severity==="WARN"?"bst-warn":"bst-ok";t.innerHTML=`
      <div class="bst-box">
        <div class="bst-head">
          <div>
            <span class="bst-badge">100% Local Browser Tool \u2022 Zero Upload \u2022 Runs on Atlassian Companion</span>
            <h3>Confluence Policy Audit Readiness &amp; Review-Cycle Calculator</h3>
          </div>
        </div>
        <div class="bst-grid-2">
          <div class="bst-field">
            <label for="bst-iso-fw">Compliance Standard / Audit Framework</label>
            <select id="bst-iso-fw" class="bst-select">
              <option value="ISO_27001" ${e==="ISO_27001"?"selected":""}>ISO/IEC 27001:2022 (Annex A.5.1 / 7.5.3)</option>
              <option value="SOC2" ${e==="SOC2"?"selected":""}>SOC 2 Type II (CC2.2 / CC1.4)</option>
              <option value="HIPAA" ${e==="HIPAA"?"selected":""}>HIPAA Security Rule (45 CFR \xA7 164.316)</option>
              <option value="ISO_9001" ${e==="ISO_9001"?"selected":""}>ISO 9001:2015 (Document Control 7.5)</option>
              <option value="DORA" ${e==="DORA"?"selected":""}>EU DORA &amp; NIS2 ICT Governance</option>
              <option value="CFR_21_11" ${e==="CFR_21_11"?"selected":""}>FDA 21 CFR Part 11 / Life Sciences SOPs</option>
            </select>
          </div>
          <div class="bst-field">
            <label for="bst-iso-mode">Current Confluence Governance Setup</label>
            <select id="bst-iso-mode" class="bst-select">
              <option value="MANUAL_SPREADSHEET" ${a==="MANUAL_SPREADSHEET"?"selected":""}>Manual Confluence Statuses / Spreadsheets</option>
              <option value="CONFLUENCE_STANDARD" ${a==="CONFLUENCE_STANDARD"?"selected":""}>Confluence Free / Standard (No Native Approvals)</option>
              <option value="LEGACY_APPROVAL_APP" ${a==="LEGACY_APPROVAL_APP"?"selected":""}>Legacy Approval or Page-by-Page Read Plugin</option>
              <option value="VERSION_LOCKED_FORGE" ${a==="VERSION_LOCKED_FORGE"?"selected":""}>Version-Locked Runs on Atlassian App (PolicySight)</option>
            </select>
          </div>
        </div>
        <div class="bst-grid-2">
          <div class="bst-field">
            <label for="bst-iso-pols">Governed Policies / SOP Pages</label>
            <input id="bst-iso-pols" class="bst-input" type="number" min="1" max="2000" value="${n}" />
          </div>
          <div class="bst-field">
            <label for="bst-iso-emps">Employees Requiring Read &amp; Understood</label>
            <input id="bst-iso-emps" class="bst-input" type="number" min="1" max="50000" value="${s}" />
          </div>
        </div>
        <div class="bst-field">
          <label for="bst-iso-revs">Average Policy Edits / Revisions per Year</label>
          <select id="bst-iso-revs" class="bst-select">
            <option value="1" ${c===1?"selected":""}>1 revision / year (Annual review)</option>
            <option value="2" ${c===2?"selected":""}>2 revisions / year (Semi-annual / audit updates)</option>
            <option value="4" ${c===4?"selected":""}>4 revisions / year (Quarterly SOP updates)</option>
          </select>
        </div>
        <div class="bst-result ${l}">
          <strong>${u(r.headline)}</strong>
          <div class="bst-kv">
            <div><span>Standard Clause:</span> <strong>${u(r.clauseReference)}</strong></div>
            <div><span>Recommended Preset:</span> <code>label:${u(r.recommendedLabel)}</code> \u2022 Review Cycle: <strong>${r.recommendedReviewDays}d</strong> \u2022 Read Deadline: <strong>${r.recommendedReadDeadlineDays}d</strong> \u2022 Four-Eyes: <strong>ON</strong></div>
            <div><span>Annual Attestations to Track:</span> <strong>${r.annualAttestations.toLocaleString("en-US")} / yr</strong>${r.estimatedHoursSavedPerYear>0?` \u2022 Est. Admin Time Saved: <strong>~${r.estimatedHoursSavedPerYear} hrs/yr</strong>`:""}</div>
          </div>
          <ul class="bst-list">${r.findings.map(d=>`<li>${u(d)}</li>`).join("")}</ul>
          <pre class="bst-code"><code>${u(r.sampleAuditCsvRow)}</code></pre>
          <button type="button" class="bst-chip" data-copy-text="${u(r.sampleAuditCsvRow)}">Copy Sample SHA-256 Audit CSV Row</button>
        </div>
        <div class="bst-foot">
          <span>Automate approvals, Read &amp; Understood, Group Sync &amp; SHA-256 exports natively in Confluence Cloud.</span>
          <a href="/policysight.html">Explore PolicySight (Runs on Atlassian) \u2192</a>
        </div>
      </div>
    `,t.querySelector("#bst-iso-fw")?.addEventListener("change",d=>{e=d.target.value,i()}),t.querySelector("#bst-iso-mode")?.addEventListener("change",d=>{a=d.target.value,i()}),t.querySelector("#bst-iso-pols")?.addEventListener("change",d=>{n=Math.max(1,Number(d.target.value)||1),i()}),t.querySelector("#bst-iso-emps")?.addEventListener("change",d=>{s=Math.max(1,Number(d.target.value)||1),i()}),t.querySelector("#bst-iso-revs")?.addEventListener("change",d=>{c=Math.max(1,Number(d.target.value)||1),i()}),L(t)};i()}function ue(t){let e=80,n=68,s=6,c=18,a=14,i=!1,r=3,l=()=>{let d=z({assignedReaders:e,confirmedCount:n,newHiresUnsynced:s,daysSincePublish:c,readDeadlineDays:a,editedAfterApproval:i,currentVersion:r}),p=d.severity==="CRITICAL"?"bst-err":d.severity==="WARN"?"bst-warn":"bst-ok";t.innerHTML=`
      <div class="bst-box">
        <div class="bst-head">
          <div>
            <span class="bst-badge">Interactive Live Simulator \u2022 Zero Upload \u2022 Confluence Cloud Governance</span>
            <h3>Read &amp; Understood Deadline, New-Hire Drift &amp; Stale-Badge Simulator</h3>
          </div>
        </div>
        <div class="bst-presets" style="margin-bottom:10px;">
          <button type="button" class="bst-chip" data-rpreset="overdue">Demo: Overdue + 6 Unsynced New Hires</button>
          <button type="button" class="bst-chip" data-rpreset="stale">Demo: Page Edited After Approval (Stale Badge!)</button>
          <button type="button" class="bst-chip" data-rpreset="compliant">Demo: 100% Audit-Ready</button>
        </div>
        <div class="bst-grid-2">
          <div class="bst-field">
            <label for="bst-rs-ass">Assigned Group Readers</label>
            <input id="bst-rs-ass" class="bst-input" type="number" min="1" max="50000" value="${e}" />
          </div>
          <div class="bst-field">
            <label for="bst-rs-conf">Confirmed on v${r}</label>
            <input id="bst-rs-conf" class="bst-input" type="number" min="0" max="50000" value="${n}" />
          </div>
        </div>
        <div class="bst-grid-2">
          <div class="bst-field">
            <label for="bst-rs-hires">New Hires Added to Group (Unsynced)</label>
            <input id="bst-rs-hires" class="bst-input" type="number" min="0" max="5000" value="${s}" />
          </div>
          <div class="bst-field">
            <label for="bst-rs-days">Days Since Publish / Approval</label>
            <input id="bst-rs-days" class="bst-input" type="number" min="0" max="365" value="${c}" />
          </div>
        </div>
        <div class="bst-grid-2">
          <div class="bst-field">
            <label for="bst-rs-dl">Read Confirmation Deadline</label>
            <select id="bst-rs-dl" class="bst-select">
              <option value="7" ${a===7?"selected":""}>7 days (DORA / Urgent SOP)</option>
              <option value="14" ${a===14?"selected":""}>14 days (ISO 27001 / SOC 2)</option>
              <option value="30" ${a===30?"selected":""}>30 days (Annual HR Handbook)</option>
            </select>
          </div>
          <div class="bst-field">
            <label for="bst-rs-edit">Simulate Confluence Page Edit After Approval?</label>
            <select id="bst-rs-edit" class="bst-select">
              <option value="no" ${i?"":"selected"}>No \u2014 still on approved v${r}</option>
              <option value="yes" ${i?"selected":""}>Yes \u2014 edited v${r} \u2192 v${r+1} (triggers Version-Lock)</option>
            </select>
          </div>
        </div>
        <div class="bst-result ${p}">
          <div style="margin-bottom:8px;">
            <span class="bst-badge" style="background:#0b1f3a;color:#7dd3fc;">Live Confluence Byline Preview: \u{1F6E1} ${u(d.bylinePreviewTitle)}</span>
          </div>
          <strong>${u(d.headline)}</strong>
          <div class="bst-kv">
            <div><span>Apparent vs. True Completion:</span> <strong>${d.apparentCompletionPct}%</strong> static vs. <strong>${d.trueCompletionPct}%</strong> true (${d.effectiveConfirmed} / ${d.effectiveTotalReaders})</div>
            <div><span>Overdue Readers:</span> <strong>${d.overdueReadersCount}</strong> \u2022 <span>Byline Tooltip:</span> <code>${u(d.bylinePreviewTooltip)}</code></div>
          </div>
          <ul class="bst-list">${d.auditorNotes.map(o=>`<li>${u(o)}</li>`).join("")}</ul>
        </div>
        <div class="bst-foot">
          <span>PolicySight runs 100% inside Atlassian Forge with strictly read-only Confluence page scopes.</span>
          <a href="/policysight.html">See PolicySight Documentation &amp; Security \u2192</a>
        </div>
      </div>
    `,t.querySelectorAll("[data-rpreset]").forEach(o=>{o.addEventListener("click",()=>{let g=o.getAttribute("data-rpreset");g==="overdue"?(e=80,n=68,s=6,c=18,a=14,i=!1):g==="stale"?(e=80,n=80,s=2,c=5,a=14,i=!0):(e=80,n=80,s=0,c=10,a=14,i=!1),l()})}),t.querySelector("#bst-rs-ass")?.addEventListener("change",o=>{e=Math.max(1,Number(o.target.value)||1),l()}),t.querySelector("#bst-rs-conf")?.addEventListener("change",o=>{n=Math.max(0,Number(o.target.value)||0),l()}),t.querySelector("#bst-rs-hires")?.addEventListener("change",o=>{s=Math.max(0,Number(o.target.value)||0),l()}),t.querySelector("#bst-rs-days")?.addEventListener("change",o=>{c=Math.max(0,Number(o.target.value)||0),l()}),t.querySelector("#bst-rs-dl")?.addEventListener("change",o=>{let g=Number(o.target.value);a=g===7?7:g===30?30:14,l()}),t.querySelector("#bst-rs-edit")?.addEventListener("change",o=>{i=o.target.value==="yes",l()})};l()}function pe(t){let e={table:{xhtml:'<ac:structured-macro ac:name="info"><ac:rich-text-body><table><tbody><tr><td><p>Review the table layout &mdash; ACME &amp; Co. budget 500&euro;.</p></td></tr></tbody></table></ac:rich-text-body></ac:structured-macro>',find:"table",replace:"grid",includeHyperlinks:!0},links:{xhtml:'<p>Open <a href="https://old.intranet.corp/docs?a=1&amp;b=2">https://old.intranet.corp/docs</a> or <ri:url ri:value="https://old.intranet.corp/kb" /> &mdash; updated&nbsp;2027.</p>',find:"old.intranet.corp",replace:"portal.cloud.example",includeHyperlinks:!0},entity:{xhtml:'<p>Owned by ACME &amp; Partners &mdash; cost&nbsp;1,200&euro; (see <a href="https://portal.example/acme">ACME docs</a>).</p>',find:"ACME & Partners",replace:"R&D <Core>",includeHyperlinks:!1}},n=e.table.xhtml,s=e.table.find,c=e.table.replace,a=!1,i=!0,r=()=>{let l=W({storageXhtml:n,find:s,replace:c,caseSensitive:a,includeHyperlinks:i}),d=l.severity==="CRITICAL"?"bst-err":l.severity==="WARN"?"bst-warn":"bst-ok";t.innerHTML=`
      <div class="bst-box">
        <div class="bst-head">
          <div>
            <span class="bst-badge">Interactive Live Simulator \u2022 Zero Upload \u2022 Confluence Storage XML Guard</span>
            <h3>Confluence XML-Safe Find &amp; Replace vs. Naive Replace Simulator</h3>
          </div>
        </div>
        <div class="bst-presets" style="margin-bottom:10px;">
          <button type="button" class="bst-chip" data-bpreset="table">Demo: "table" Macro Corruption Trap</button>
          <button type="button" class="bst-chip" data-bpreset="links">Demo: Hyperlink URL Migration</button>
          <button type="button" class="bst-chip" data-bpreset="entity">Demo: R&amp;D &lt;Core&gt; + &amp;mdash;/&amp;euro; Entities</button>
        </div>
        <div class="bst-grid-2">
          <div class="bst-field">
            <label for="bst-br-find">Find Text</label>
            <input id="bst-br-find" class="bst-input" type="text" value="${u(s)}" />
          </div>
          <div class="bst-field">
            <label for="bst-br-rep">Replace With</label>
            <input id="bst-br-rep" class="bst-input" type="text" value="${u(c)}" />
          </div>
        </div>
        <div class="bst-grid-2">
          <div class="bst-field">
            <label for="bst-br-links">Hyperlink URLs (<code>href</code> / <code>ri:value</code>)</label>
            <select id="bst-br-links" class="bst-select">
              <option value="yes" ${i?"selected":""}>Include Hyperlink URLs</option>
              <option value="no" ${i?"":"selected"}>Body Text Only</option>
            </select>
          </div>
          <div class="bst-field">
            <label for="bst-br-case">Case Sensitivity</label>
            <select id="bst-br-case" class="bst-select">
              <option value="no" ${a?"":"selected"}>Case-Insensitive</option>
              <option value="yes" ${a?"selected":""}>Case-Sensitive</option>
            </select>
          </div>
        </div>
        <div class="bst-field">
          <label for="bst-br-xml">Confluence Storage Format XHTML Input</label>
          <input id="bst-br-xml" class="bst-input" type="text" value="${u(n)}" />
        </div>
        <div class="bst-result ${d}">
          <strong>${u(l.headline)}</strong>
          ${l.naiveBrokeXml?`<p style="margin:6px 0;font-size:13px;"><strong>Why naive tools fail:</strong> ${u(l.naiveFailureReason)}</p>`:""}
          <div class="bst-kv">
            <div><span>Matches:</span> <strong>${l.totalMatches}</strong> (Text: ${l.textMatches} \xB7 Hyperlinks: ${l.hyperlinkMatches})${l.entitiesPreserved.length>0?` \u2022 Named Entities Preserved: <code>${u(l.entitiesPreserved.join(", "))}</code>`:""}</div>
          </div>
          <div style="font-size:12px;font-weight:700;margin-top:8px;">\u2713 BulkSight XML-Safe Output (Valid Confluence Storage XHTML):</div>
          <pre class="bst-code"><code>${u(l.safeResult)}</code></pre>
          <button type="button" class="bst-chip" data-copy-text="${u(l.safeResult)}">Copy XML-Safe Output</button>
        </div>
        <div class="bst-foot">
          <span>Run whole-space Find &amp; Replace with Dry-Run Diff Preview &amp; 1-Click Rollback inside Confluence Cloud.</span>
          <a href="/bulksight.html">Explore BulkSight (Runs on Atlassian) \u2192</a>
        </div>
      </div>
    `,t.querySelectorAll("[data-bpreset]").forEach(p=>{p.addEventListener("click",()=>{let o=p.dataset.bpreset,g=e[o];n=g.xhtml,s=g.find,c=g.replace,i=g.includeHyperlinks,r()})}),t.querySelector("#bst-br-find")?.addEventListener("change",p=>{s=p.target.value,r()}),t.querySelector("#bst-br-rep")?.addEventListener("change",p=>{c=p.target.value,r()}),t.querySelector("#bst-br-xml")?.addEventListener("change",p=>{n=p.target.value,r()}),t.querySelector("#bst-br-links")?.addEventListener("change",p=>{i=p.target.value==="yes",r()}),t.querySelector("#bst-br-case")?.addEventListener("change",p=>{a=p.target.value==="yes",r()}),L(t)};r()}function be(t){let e="[TPL]",n="",s="",c="Nordic BioTech GmbH",a="2027",i="CLIENTS",r="suffix",l=!1,d=()=>{let p=Y({stripPrefix:e,titlePrefix:n,titleSuffix:s,clientName:c,yearValue:a,targetSpaceKey:i,conflictStrategy:r,simulateExistingCollision:l}),o=p.severity==="WARN"?"bst-warn":"bst-ok",g=p.rows.map(b=>`<li><code>${"&nbsp;&nbsp;".repeat(b.depth)}${b.depth>0?"\u21B3 ":""}${u(b.sourceTitle)}</code> \u2192 <strong>${u(b.targetTitle)}</strong> <span class="bs-code-tag">${u(b.status)}</span></li>`).join("");t.innerHTML=`
      <div class="bst-box">
        <div class="bst-head">
          <div>
            <span class="bst-badge">Interactive Live Simulator \u2022 Zero Upload \u2022 Pass-2 Internal Link Rewriter</span>
            <h3>Confluence Copy Page Tree, {{Variables}} &amp; Pass-2 Link Healing Simulator</h3>
          </div>
        </div>
        <div class="bst-grid-2">
          <div class="bst-field">
            <label for="bst-tc-client"><code>{{CLIENT}}</code> Value</label>
            <input id="bst-tc-client" class="bst-input" type="text" value="${u(c)}" />
          </div>
          <div class="bst-field">
            <label for="bst-tc-space">Target Space Key</label>
            <input id="bst-tc-space" class="bst-input" type="text" value="${u(i)}" />
          </div>
        </div>
        <div class="bst-grid-2">
          <div class="bst-field">
            <label for="bst-tc-strip">Strip Existing Prefix</label>
            <input id="bst-tc-strip" class="bst-input" type="text" value="${u(e)}" />
          </div>
          <div class="bst-field">
            <label for="bst-tc-year"><code>{{YEAR}}</code> Value</label>
            <input id="bst-tc-year" class="bst-input" type="text" value="${u(a)}" />
          </div>
        </div>
        <div class="bst-grid-2">
          <div class="bst-field">
            <label for="bst-tc-coll">Title Collision Simulation</label>
            <select id="bst-tc-coll" class="bst-select">
              <option value="none" ${l?"":"selected"}>Clean Destination Space</option>
              <option value="suffix" ${l&&r==="suffix"?"selected":""}>Collision Exists \u2192 Auto-Append " (Copy)"</option>
              <option value="skip" ${l&&r==="skip"?"selected":""}>Collision Exists \u2192 Skip Existing Page</option>
            </select>
          </div>
          <div class="bst-field">
            <label for="bst-tc-pre">Optional New Prefix</label>
            <input id="bst-tc-pre" class="bst-input" type="text" value="${u(n)}" placeholder="e.g. [LIVE] " />
          </div>
        </div>
        <div class="bst-result ${o}">
          <strong>${u(p.headline)}</strong>
          <ul class="bst-list">${g}</ul>
          <div style="font-size:12px;font-weight:700;margin-top:8px;">Pass-2 Internal Link Rewrite Preview:</div>
          <pre class="bst-code"><code>Before: ${u(p.sampleLinkBefore)}
After:  ${u(p.sampleLinkAfter)}</code></pre>
          <button type="button" class="bst-chip" data-copy-text="${u(p.sampleLinkAfter)}">Copy Healed Link Snippet</button>
        </div>
        <div class="bst-foot">
          <span>Clone entire Confluence trees &amp; spaces with variables, labels, attachments &amp; Pass-2 link rewriting.</span>
          <a href="/bulksight.html">Explore BulkSight (Runs on Atlassian) \u2192</a>
        </div>
      </div>
    `,t.querySelector("#bst-tc-client")?.addEventListener("change",b=>{c=b.target.value,d()}),t.querySelector("#bst-tc-space")?.addEventListener("change",b=>{i=b.target.value,d()}),t.querySelector("#bst-tc-strip")?.addEventListener("change",b=>{e=b.target.value,d()}),t.querySelector("#bst-tc-year")?.addEventListener("change",b=>{a=b.target.value,d()}),t.querySelector("#bst-tc-pre")?.addEventListener("change",b=>{n=b.target.value,d()}),t.querySelector("#bst-tc-coll")?.addEventListener("change",b=>{let m=b.target.value;m==="none"?l=!1:(l=!0,r=m==="skip"?"skip":"suffix"),d()}),L(t)};d()}function j(){document.querySelectorAll("[data-bs-tool]").forEach(t=>{let e=t.getAttribute("data-bs-tool");e==="leitweg"?ie(t):e==="mandate2027"?oe(t):e==="datev"?le(t):e==="ibanSepa"?de(t):e==="isoReview"?ce(t):e==="readSample"?ue(t):e==="bulkReplace"?pe(t):e==="treeCopy"&&be(t)})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",j):j();})();
