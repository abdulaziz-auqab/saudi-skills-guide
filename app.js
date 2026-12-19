/* Copyright (c) 2026 Abdulaziz Alharbi. All Rights Reserved. Unauthorized copying, cloning, AI training, or automated scraping is strictly prohibited under Saudi Copyright Law (SAIP). */
(()=>{"use strict";const oa=["excel","power_bi","sql","python","dax_modeling","ms_project","erp_sap","power_automate","applied_ai","kpi_reporting","data_governance","process_sops","risk_raid","pmp_capm"],_t=[{id:"pmo",name_en:"PMO & Project Management",name_ar:"إدارة المشاريع وPMO",short_en:"PMO",short_ar:"المشاريع",color:"#e8c77b",color_light:"#9a6e18"},{id:"operations",name_en:"Operations & Supply Chain",name_ar:"العمليات وسلاسل الإمداد",short_en:"Ops",short_ar:"العمليات",color:"#34d399",color_light:"#047857"},{id:"data_bi",name_en:"Data, Analytics & AI",name_ar:"البيانات والتحليل والذكاء الاصطناعي",short_en:"Data & BI",short_ar:"البيانات",color:"#5ec8e5",color_light:"#0369a1"}],wt={tech_software:{name_en:"Software, Cloud & Product",name_ar:"البرمجيات والسحابة والمنتجات",short_en:"Software & IT",short_ar:"البرمجيات",color:"#60a5fa",color_light:"#1d4ed8"},engineering:{name_en:"Engineering, Energy & HSE",name_ar:"الهندسة والطاقة والسلامة",short_en:"Engineering",short_ar:"الهندسة",color:"#f59e0b",color_light:"#b45309"},sales_marketing:{name_en:"Sales, Growth & Marketing",name_ar:"المبيعات والنمو والتسويق",short_en:"Sales & Mktg",short_ar:"المبيعات",color:"#fb7185",color_light:"#be123c"},finance:{name_en:"Finance, Accounting & Audit",name_ar:"المالية والمحاسبة والتدقيق",short_en:"Finance",short_ar:"المالية",color:"#4ade80",color_light:"#15803d"},cybersecurity:{name_en:"Cybersecurity & GRC",name_ar:"الأمن السيبراني والحوكمة",short_en:"Cyber & GRC",short_ar:"الأمن السيبراني",color:"#c084fc",color_light:"#7e22ce"},hr_people:{name_en:"HR, Talent & People",name_ar:"الموارد البشرية والاستقطاب",short_en:"HR & People",short_ar:"الموارد البشرية",color:"#f472b6",color_light:"#be185d"},hospitality_retail:{name_en:"Hospitality, Tourism & Retail",name_ar:"الضيافة والسياحة والتجزئة",short_en:"Hospitality",short_ar:"الضيافة والتجزئة",color:"#fb923c",color_light:"#c2410c"},consulting:{name_en:"Consulting & Strategy",name_ar:"الاستشارات والاستراتيجية",short_en:"Consulting",short_ar:"الاستشارات",color:"#d4a853",color_light:"#854d0e"},healthcare:{name_en:"Healthcare & Clinical",name_ar:"الرعاية الصحية والسريرية",short_en:"Healthcare",short_ar:"الصحة",color:"#2dd4bf",color_light:"#0f766e"},legal_gov:{name_en:"Legal, Policy & Regulatory",name_ar:"القانون والامتثال الحكومي",short_en:"Legal & Gov",short_ar:"القانونية",color:"#a78bfa",color_light:"#6d28d9"},general:{name_en:"General & Cross-Domain",name_ar:"تخصصات عامة ومتنوعة",short_en:"General",short_ar:"تخصصات عامة",color:"#94a3b8",color_light:"#475569"}};function He(e){const t=e||a?.summary||C;return t?.tracks?.length?t.tracks:_t}function ve(e){return He(e).map(t=>t.id)}function Fe(e,t){const o=e||a?.summary||C,n=o?.track_counts||{};return He(o).slice().sort((l,i)=>(n[i.id]||i.count||0)-(n[l.id]||l.count||0)).slice(0,t||6).map(l=>l.id)}function rt(e,t){const n=He(t).find(l=>l.id===e);if(n)return n;const c=_t.find(l=>l.id===e);return c||(wt[e]?{id:e,...wt[e]}:{id:e,name_en:e,name_ar:e,short_en:e,short_ar:e,color:"#94a3b8",color_light:"#475569"})}function Y(e,t){const o=rt(e,t);return he()?o.color_light||o.color||"#475569":o.color||"#94a3b8"}function ye(e,t){if(e==="all")return D().tracks.all;const o=rt(e,t);return a?.lang==="ar"?o.name_ar||o.name_en||e:o.name_en||o.name_ar||e}function ie(e,t){if(e==="all")return D().tracks.all;const o=rt(e,t);return a?.lang==="ar"?o.short_ar||o.name_ar||e:o.short_en||o.name_en||e}const Xa=new Proxy({},{get(e,t){return typeof t=="string"?Y(t):"#94a3b8"}}),na={tools:{fg:"#34d399",grad:"linear-gradient(90deg, #059669, #34d399)",gradRtl:"linear-gradient(270deg, #059669, #34d399)",glow:"rgba(52, 211, 153, 0.36)",bg:"rgba(16, 185, 129, 0.13)",border:"rgba(52, 211, 153, 0.30)"},methods:{fg:"#e8c77b",grad:"linear-gradient(90deg, #a97d28, #e8c77b)",gradRtl:"linear-gradient(270deg, #a97d28, #e8c77b)",glow:"rgba(232, 199, 123, 0.34)",bg:"rgba(212, 168, 83, 0.13)",border:"rgba(232, 199, 123, 0.32)"},certifications:{fg:"#ea957a",grad:"linear-gradient(90deg, #b8573b, #ea957a)",gradRtl:"linear-gradient(270deg, #b8573b, #ea957a)",glow:"rgba(234, 149, 122, 0.34)",bg:"rgba(229, 137, 109, 0.14)",border:"rgba(234, 149, 122, 0.32)"},core_skills:{fg:"#72d2ec",grad:"linear-gradient(90deg, #258fb0, #72d2ec)",gradRtl:"linear-gradient(270deg, #258fb0, #72d2ec)",glow:"rgba(114, 210, 236, 0.34)",bg:"rgba(94, 200, 229, 0.13)",border:"rgba(114, 210, 236, 0.30)"}},ia={tools:{fg:"#047857",grad:"linear-gradient(90deg, #065f46, #10b981)",gradRtl:"linear-gradient(270deg, #065f46, #10b981)",glow:"rgba(4, 120, 87, 0.22)",bg:"rgba(4, 120, 87, 0.10)",border:"rgba(4, 120, 87, 0.28)"},methods:{fg:"#8a6110",grad:"linear-gradient(90deg, #744e07, #c2912c)",gradRtl:"linear-gradient(270deg, #744e07, #c2912c)",glow:"rgba(154, 110, 24, 0.22)",bg:"rgba(154, 110, 24, 0.11)",border:"rgba(154, 110, 24, 0.30)"},certifications:{fg:"#b54524",grad:"linear-gradient(90deg, #8d3318, #d46543)",gradRtl:"linear-gradient(270deg, #8d3318, #d46543)",glow:"rgba(181, 69, 36, 0.22)",bg:"rgba(181, 69, 36, 0.10)",border:"rgba(181, 69, 36, 0.28)"},core_skills:{fg:"#0369a1",grad:"linear-gradient(90deg, #075985, #0ea5e9)",gradRtl:"linear-gradient(270deg, #075985, #0ea5e9)",glow:"rgba(3, 105, 161, 0.22)",bg:"rgba(3, 105, 161, 0.10)",border:"rgba(3, 105, 161, 0.28)"}},Tt={dark:{primary:"#f4f0e6",secondary:"#b0bfb8",muted:"#8fa49a",nodeFill:"#06120e",hubFill:"#07130f",ringTrack:"rgba(255,255,255,0.09)",gridMajor:"rgba(255,255,255,0.16)",gridMid:"rgba(255,255,255,0.09)",gridMinor:"rgba(255,255,255,0.06)",gridFaint:"rgba(255,255,255,0.04)",dbTrack:"rgba(255,255,255,0.08)",dbTick:"rgba(255,255,255,0.05)",orbitGold:"rgba(226,185,99,0.08)",orbitEmerald:"rgba(52,211,153,0.07)",glowStop:"#10b981",glowEnd:"#040a08",glowOp:"0.10",gold:"#e8c77b",goldDeep:"#b48a34",goldLine:"rgba(226,185,99,0.22)",goldTick:"rgba(232,199,123,0.45)",emerald:"#34d399",emeraldDeep:"#059669",emeraldPos:"#6ee7b7",copper:"#ea957a",copperDeep:"#b8573b",copperNeg:"#f3ae98",teal:"#5ec8e5",tealDeep:"#258fb0",tealSoft:"rgba(94,200,229,0.4)",tealTip:"#dff8ff",neutral:"#9db0a7",dotHollowFill:"#060e0b",dotHollowStroke:"#aebeb6",dotPeakStroke:"#f4f0e6",dotCutout:"#040a08",radarFill:"rgba(52,211,153,0.22)",monthBarStroke:"rgba(52,211,153,0.45)",tagText:"#eef4f0",legendLow:"rgba(212,168,83,0.18)",legendBorder:"rgba(255,255,255,0.12)",legendHigh:"rgba(16,185,129,0.68)",legendPeakBg:"rgba(255,255,255,0.08)",legendPeakBorder:"rgba(244,240,230,0.55)",donutOuter:"rgba(226,185,99,0.16)",donutTrack:"rgba(255,255,255,0.06)",analyzerTrack:"rgba(255,255,255,0.08)",tickMinor:"rgba(255,255,255,0.14)"},light:{primary:"#0b1f18",secondary:"#2d4a3f",muted:"#526b61",nodeFill:"#ffffff",hubFill:"#fcfaf5",ringTrack:"rgba(11,56,41,0.11)",gridMajor:"rgba(11,56,41,0.20)",gridMid:"rgba(11,56,41,0.12)",gridMinor:"rgba(11,56,41,0.09)",gridFaint:"rgba(11,56,41,0.07)",dbTrack:"rgba(11,56,41,0.14)",dbTick:"rgba(11,56,41,0.09)",orbitGold:"rgba(154,110,24,0.20)",orbitEmerald:"rgba(4,120,87,0.16)",glowStop:"#047857",glowEnd:"#f3efe6",glowOp:"0.06",gold:"#9a6e18",goldDeep:"#6f4d0a",goldLine:"rgba(154,110,24,0.34)",goldTick:"rgba(154,110,24,0.62)",emerald:"#047857",emeraldDeep:"#065f46",emeraldPos:"#047857",copper:"#b54524",copperDeep:"#8d3318",copperNeg:"#b54524",teal:"#0369a1",tealDeep:"#075985",tealSoft:"rgba(3,105,161,0.48)",tealTip:"#0c4a6e",neutral:"#5b7268",dotHollowFill:"#ffffff",dotHollowStroke:"#4d675c",dotPeakStroke:"#ffffff",dotCutout:"#ffffff",radarFill:"rgba(4,120,87,0.18)",monthBarStroke:"rgba(4,120,87,0.52)",tagText:"#0b1f18",legendLow:"rgba(154,110,24,0.18)",legendBorder:"rgba(11,56,41,0.18)",legendHigh:"rgba(4,120,87,0.52)",legendPeakBg:"rgba(11,56,41,0.06)",legendPeakBorder:"rgba(11,31,24,0.55)",donutOuter:"rgba(154,110,24,0.30)",donutTrack:"rgba(11,56,41,0.09)",analyzerTrack:"rgba(11,56,41,0.10)",tickMinor:"rgba(11,56,41,0.22)"}},ra={pmo_en:`Role: Project Coordinator / PMO Associate (Riyadh — Consulting & Transformation)
Experience: 2–4 years

Responsibilities:
- Support project scheduling, milestone tracking, and action items across regional delivery teams.
- Maintain the risk register (RAID log), track escalations, and monitor budget tracking and cost control variance.
- Build weekly KPI dashboards in Power BI and Advanced Excel for steering committee executive presentations.
- Maintain PMO governance, document control, and cross-functional coordination across stakeholders.
- Identify workflow automation opportunities using Power Automate and Generative AI tools for faster status reporting.

Requirements:
- Bachelor's degree in Business Administration or related field.
- Proficiency in MS Project, Excel, Power BI, and Jira.
- PMP or CAPM certification is preferred.
- Bilingual Arabic and English fluency with strong analytical thinking and attention to detail.`,data_en:`Role: Business & Data Analyst (Riyadh — FinTech)
Experience: 1–3 years

Responsibilities:
- Extract, clean, and validate operational and merchant datasets using SQL and Python (pandas).
- Design scalable Power BI dashboards with clean DAX and data modeling (star schema) to track core KPIs.
- Partner with business stakeholders to gather business requirements (BRD), conduct root-cause gap analysis, and support data governance and reconciliation checks.
- Deliver clear data storytelling and executive presentations to leadership.
- Use AI workflows and low-code automation to streamline recurring management reporting.

Requirements:
- Hands-on SQL, Advanced Excel (Power Query), and Power BI (PL-300 is a plus).
- Exposure to Tableau or Looker is beneficial.
- Strong problem solving, documentation, and Arabic and English communication skills.`,pmo_ar:`المسمى الوظيفي: منسق مشاريع وأخصائي عمليات (الرياض: قطاع التقنية والخدمات)
الخبرة المطلوبة: 1 إلى 3 سنوات

المهام الرئيسية:
- جدولة المشاريع ومتابعة الجدول الزمني ومخرجات الفرق مع التنسيق بين الإدارات والجهات المعنية.
- إعداد تقارير ومؤشرات الأداء ولوحات المتابعة الأسبوعية باستخدام باور بي آي وإكسل المتقدم.
- توثيق الإجراءات وبناء أدلة العمل والمشاركة في تحسين الإجراءات وأتمتة العمليات.
- تحديث سجل المخاطر والمعوقات ومتابعة الميزانية وضبط التكاليف مع إدارة الموردين واتفاقيات مستوى الخدمة.
- كتابة محاضر الاجتماعات وحفظ السجلات وضبط الوثائق وإعداد العروض التنفيذية للإدارة العليا.

المتطلبات:
- بكالوريوس إدارة أعمال أو تخصص ذي علاقة.
- إجادة مايكروسوفت بروجكت وأدوات الذكاء الاصطناعي التوليدي.
- يفضل وجود شهادة PMP.
- إجادة العربية والإنجليزية ومهارات التواصل والتفكير التحليلي والدقة.`},la={Riyadh:"الرياض",Jeddah:"جدة",Dammam:"الدمام",Khobar:"الخبر",Dhahran:"الظهران",Makkah:"مكة المكرمة",Madinah:"المدينة المنورة",KAEC:"مدينة الملك عبدالله الاقتصادية",AlUla:"العلا","Al-Kharj":"الخرج",Rabigh:"رابغ","Red Sea":"البحر الأحمر",Other:"مدن أخرى / المملكة"},Et={"Bachelor's Degree":"درجة البكالوريوس","Bachelor's (Master's/MBA Pref.)":"بكالوريوس (يفضّل ماجستير / MBA)","Master's / MBA":"ماجستير / MBA","Master's / PhD":"دراسات عليا / دكتوراه","Diploma / Associate":"دبلوم / مشارك",Unspecified:"غير محدد"},ca={ar:{brandTitle:"مؤشر وظائف ومهارات السوق",langBtn:"EN",themeToLight:"فاتح",themeToDark:"داكن",themeAria:"تبديل السمة بين الفاتح والداكن",tabGuide:"دليلك السعودي",tabIndex:"المؤشر الرئيسي",tabSectors:"القطاعات والمصادر",tabMacro:"السوق والعالم",tabAnalyzer:"محلّل الإعلانات",tabMethodology:"المنهجية والخصوصية",ribbonMeta:e=>`آخر تحديث ⁦${e}⁩`,demoBanner:(e,t)=>`بيانات تجريبية افتراضية للمعاينة (${e} سجل فريد، أزيلت ${t} مكررات).`,customBanner:(e,t,o)=>`معاينة محلية للملف «⁨${e}⁩» (${t} سجل فريد، أزيلت ${o} مكررات): تمت المعالجة بالكامل داخل متصفحك بدون إرسال أي بيانات.`,prodBanner:(e,t,o,n,c)=>c?C?.meta?.is_global_market?`مؤشر حي يستند إلى ${e} وظيفة حقيقية عبر ${C.meta.region_count||7} مناطق و${C.meta.country_count||""} دولة و${o} منصة · رصد ⁦${n}⁩.`:`مؤشر سوق حي مبني تصاعديا انطلاقا من ${e} وظيفة حقيقية متاحة عبر ${t} قطاعات و${o} منصة · رصد ⁦${n}⁩.`:`إحصاءات مجمّعة (${e} وظيفة فريدة عبر ${t} قطاعات و${o} منصة · تاريخ ⁦${n}⁩)، ولا تعرض النصوص الخام للإعلانات أو تخزّنها.`,heroEyebrow:(e,t)=>t?`الإصدار ⁦${e}⁩ · معاينة تجريبية`:C?.meta?.is_global_market?`إصدار ⁦${e}⁩ · مؤشر وظائف ومهارات السوق السعودي والعالم`:`إصدار ⁦${e}⁩ · رصد حي للوظائف المتاحة في السعودية والخليج`,heroTitlePrefix:"مؤشر وظائف ومهارات ",heroTitleAccent:"السوق السعودي والعالم",indexSubtitle:"أدر الكرة الأرضية لاستكشاف الوظائف الحية في السعودية والشرق الأوسط وأوروبا وآسيا وأمريكا اللاتينية، ومقارنة الطلب على المهارات والتخصصات والمسميات عبر القارات.",lblRegion:"المنطقة",allRegions:"العالم (الكل)",regKicker:"خريطة الطلب العالمي",regTitle:"الطلب العالمي حسب المناطق: الوظائف والمهارات والتخصصات",regSub:"قارن الطلب الفعلي للوظائف والمسارات المهنية والمهارات عبر السعودية والشرق الأوسط وأوروبا وآسيا وأمريكا اللاتينية، وانقر أي منطقة لتوجيه الكرة وتصفية المؤشر.",regViewCards:"بطاقات المناطق",regViewSkills:"المهارات × المناطق",regViewTracks:"التخصصات × المناطق",regViewSalaries:"الرواتب وأنماط العمل",regTopTracks:"أبرز التخصصات",regTopSkills:"أبرز المهارات",regTopCerts:"أبرز الشهادات:",regTopRole:"المسمى الأكثر طلبا:",regCountries:"الدول:",regShareOfGlobal:e=>`${e}% من الإجمالي العالمي`,regColSkill:"المهارة",regColTrack:"التخصص / المسار",salMedianLbl:"وسيط الراتب",salSarMonth:e=>`≈ ${Math.round(e/1e3)} ألف ر.س/ش`,salRemotePct:e=>`${e}% عن بُعد`,salRegionTitle:"مقارنة الرواتب السنوية حسب المناطق (P25 إلى P75)",salTrackTitle:"الرواتب حسب التخصص والمسار المهني",salSkillTitle:"أعلى المهارات عائدا ماليا (وسيط الدخل السنوي)",salModesTitle:"أنماط العمل وأنواع العقود المرصودة",salEmpty:"جارٍ رصد بيانات الرواتب من المصادر المعلنة...",workModes:{remote:"عن بُعد",hybrid:"هجين",onsite:"حضوري",unspecified:"غير محدد"},empTypes:{full_time:"دوام كامل",part_time:"دوام جزئي",contract:"عقد / استشاري",internship:"تدريب / تمهير",unspecified:"غير محدد"},earthModes:{day:"نهار",live:"حي",night:"ليل"},earthReset:"العالم بأكمله",earthHint:"اسحب للتدوير · كبّر بعجلة الفأرة أو اللمس",earthZoomIn:"تكبير الكرة الأرضية",earthZoomOut:"تصغير الكرة الأرضية",heroCtaExplore:"عرض المؤشر",heroCtaSectors:e=>`استعراض ${e} قطاعات`,heroCtaAnalyzer:"محلّل الإعلانات",indexMoreLabel:"المزيد",indexMoreSub:"عرض المؤشرات التفصيلية: خريطة المناطق، شبكة المهارات، فجوة الخبرة، والتدفق الشهري",indexLessLabel:"عرض أقل",indexLessSub:"طيّ المؤشرات التفصيلية والعودة إلى الملخص المختصر",tableSwipeHint:"اسحب الجدول أفقيًا لعرض بقية الأعمدة ↔",heroTelPostings:"وظيفة حية",heroTelSkills:"مهارة قياسية",heroTelSectors:"قطاعات اقتصادية",heroTelPlatforms:"منصة توظيف",heroTelSalaries:"وظيفة براتب معلن",heroTelTracks:"مجالات مكتشفة",heroTopPrefix:"الأبرز:",lastUpdated:(e,t)=>`آخر تحديث: ⁦${e}⁩ · ${t} وظيفة`,constKicker:"شبكة الترابط المهني",constTitle:"خريطة الترابط التفاعلية بين المجالات والمهارات",constSub:"مرّر المؤشر فوق أي عقدة مهارة أو محور مجال مهني لتتبع قوة الارتباط، وانقر للاختيار الفوري وتحديث بطاقة الفحص.",constDomLabel:"الأكثر حضورا في:",lblTrack:"المجال",lblExp:"الخبرة",tracks:{all:"الكل",pmo:"إدارة المشاريع وPMO",operations:"العمليات وسلاسل الإمداد",data_bi:"البيانات والذكاء الاصطناعي"},tracksShort:{pmo:"المشاريع",operations:"العمليات",data_bi:"البيانات"},exps:{all:"الكل","0-2":"0–2 سنة","3-5":"3–5 سنوات","5+":"5+ سنوات"},expsShort:{"0-2":"0–2","3-5":"3–5","5+":"5+"},allCategories:"كل الفئات",views:{frequency:"التكرار",gap:"فجوة الخبرة",matrix:"المصفوفة",table:"جدول"},kpiSample:"حجم العيّنة المصفّاة",kpiSampleSub:(e,t)=>`من أصل ${e} سجل فريد (${t} مكررات مزالة)`,kpiTopTool:"الأداة الأكثر طلبا",kpiMentions:(e,t)=>`${e} من ${t} إعلان`,kpiTopJump:"أعلى قفزة نحو 3–5 سنوات",kpiTopJumpSub:e=>`في مسار: ${e}`,kpiAiAuto:"الذكاء الاصطناعي والأتمتة",kpiAiAutoSub:e=>`وأتمتة العمليات (<bdi>Low-Code</bdi>): <strong class="num">${e}%</strong>`,homeTopTitlesKicker:"المسميات الأعلى طلبًا",homeTopTitlesTitle:"أكثر المسميات الوظيفية طلبًا",homeTopTitlesSub:e=>`ترتيب أبرز المسميات في ${e} · انقر أي مسمى لاستعراض شواغره`,homeTopEduKicker:"المؤهلات والشهادات",homeTopEduTitle:"أكثر المؤهلات العلمية طلبًا",homeTopEduSub:(e,t)=>`توزيع الدرجات العلمية المصرّح بها (${e} وظيفة في ${t}): بكالوريوس وماجستير ودبلوم`,homeTopEduGlobalSub:e=>`المؤشر العالمي للمؤهلات المصرّح بها (${e} وظيفة): بكالوريوس وماجستير ودبلوم`,homeTopCertsLbl:"أبرز الشهادات المهنية المطلوبة:",homeEduEmpty:"لا تتوفر تفاصيل كافية عن الدرجات العلمية في هذا النطاق.",vizFreqTitle:"ترتيب المهارات الأكثر تكرارا",vizFreqCap:"انقر أي صف لعرض البصمة الرادارية ومسار الخبرة والمرادفات المطابقة.",vizGapTitle:"فجوة الخبرة: 0–2 مقابل 3–5 سنوات",vizGapCap:(e,t)=>`مقارنة نسبة الذكر بين المبتدئين (${e} سجل) والمتوسطين (${t} سجل) بنقاط مئوية (pp).`,vizMatrixTitle:"مصفوفة كثافة المهارات عبر أبرز المجالات",vizMatrixCap:"مقارنة بصرية فورية لنسبة حضور كل مهارة عبر أبرز المجالات المكتشفة؛ الخلايا المؤطّرة تمثل أعلى مجال لكل مهارة.",gapRising:"الأكبر صعودا (+pp)",gapBaseline:"أساسية / للمبتدئين",vizTableTitle:"الجدول التفصيلي للمهارات",vizTableCap:"ابحث أو رتّب الأعمدة؛ النسبة محسوبة ضمن نطاق التصفية الحالي.",searchPlaceholder:"ابحث باسم المهارة أو المرادف...",rowsCount:e=>`${e} مهارة`,showAll:e=>`عرض كل المهارات (${e})`,showTop:"عرض أعلى 14 مهارة فقط",thSkill:"المهارة",thCat:"الفئة",thCount:"التكرار",thPct:"النسبة %",thJr:"0–2 %",thMid:"3–5 %",thDelta:"الفرق pp",thOverall:"الإجمالي",jrShort:"0–2",midShort:"3–5",legendJr:"خبرة 0–2 سنة (دائرة مفرغة)",legendMid:"خبرة 3–5 سنوات (نقطة ممتلئة)",legendRise:"ارتفاع نحو المتوسط",legendDrop:"أعلى لدى المبتدئين",matrixLegendLow:"حضور منخفض",matrixLegendHigh:"حضور مرتفع",matrixLegendPeak:"المجال الأعلى للمهارة",inspectorEmpty:"اختر أي مهارة من القائمة لعرض تفصيلها هنا.",inspectorRadarCap:"بصمة أبرز المجالات",inspectorCurveCap:"منحنى التدرج بالخبرة",inspectorByTrack:"الانتشار حسب المجال المهني",topTitlesKicker:"المسميات الوظيفية المكتشفة",topTitlesTitle:"أكثر المسميات الوظيفية طلبا والمهارات المطلوبة لها",topTitlesCap:"مستخرجة آليا من جميع الوظائف المرصودة؛ انقر أي مسمى لتصفية الدليل، أو أي مهارة لاستعراض تفاصيلها.",topTitlesPostings:e=>`${e} وظيفة`,inspectorByExp:"الانتشار حسب سنوات الخبرة",inspectorAliases:"المرادفات المعتمدة في المطابقة (EN / AR)",inspectorCurrentSlice:"ضمن التصفية الحالية",mixTitle:"توزيع العيّنة حسب المسار والقطاع",mixCap:e=>`إجمالي الإعلانات ضمن التصفية الحالية: ${e}`,donutCenterLbl:"إجمالي السجلات",mixTracksLabel:"توزيع المسارات (انقر للتصفية)",mixSectorsLabel:"أبرز القطاعات ضمن التصفية الحالية",insightsTitle:"قراءة تنفيذية للأرقام المصفّاة",insightsCap:"ملاحظات محسوبة آليا مباشرة من الإحصاءات المجمّعة.",monthsLabel:"التدفق الشهري للعيّنة",noDataSlice:"لا توجد إعلانات مطابقة لمعايير التصفية الحالية.",insightLead:(e,t,o,n)=>`تتصدر مهارة <strong>${e}</strong> نطاق التصفية الحالي بنسبة <strong class="num">${t}%</strong> (<span class="num">${o}/${n}</span>).`,insightGap:(e,t,o,n)=>`أكبر قفزة عند الانتقال إلى مستوى <span class="num">3–5</span> سنوات هي <strong>${e}</strong> بفارق <strong class="num">+${t} pp</strong> (من <span class="num">${o}%</span> إلى <span class="num">${n}%</span>).`,insightGapFlat:"تتوزع المهارات بشكل متقارب بين فئتي 0–2 و3–5 سنوات في هذه العيّنة.",insightCert:(e,t)=>`أكثر شهادة أو منهجية معتمدة تكرارا هي <strong>${e}</strong> بنسبة <strong class="num">${t}%</strong>.`,insightCertNone:"لم تظهر شهادات مهنية ضمن معايير التصفية الحالية.",analyzerKicker:"تحليل فوري داخل المتصفح",analyzerHeading:"محلّل وصف الوظائف (محلي بالكامل)",analyzerSubtitle:"الصق أي إعلان وظيفي بالعربية أو الإنجليزية لاستخراج المهارات القياسية فورا ومقارنتها بمهاراتك الحالية وترتيب السوق.",analyzerPrivacy:"معالجة محلية 100%: دون إرسال إلى أي خادم",jdBoxTitle:"نص الإعلان الوظيفي",presetPmoEn:"نموذج PMO (EN)",presetDataEn:"نموذج بيانات (EN)",presetPmoAr:"نموذج منسق مشاريع (AR)",clearBtn:"مسح",jdPlaceholder:"الصق هنا وصف الوظيفة بالكامل (المهام والمتطلبات) بالإنجليزية أو العربية...",jdCounter:(e,t)=>`${e} كلمة · ${t} حرف`,jdLocalHint:"يطابق نفس قاموس المهارات القياسي",lblSector:"القطاع",lblCity:"المدينة",lblPlatform:"المنصة",allSectors:"كل القطاعات",allCities:"كل المدن",allPlatforms:"كل المنصات",clearDimFilters:"مسح معايير التصفية",activeFilterCount:e=>`نتائج التصفية: ${e} إعلان`,kpiSampleSubV3:(e,t)=>t?`من أصل ${e} وظيفة حية في المؤشر`:`مبني مباشرة على ${e} وظيفة متاحة في السوق`,kpiAiSparkLbl:"0–2 ← 3–5 ← 5+",sectorsKicker:"تحليل القطاعات والمصادر",sectorsHeading:"تحليل متطلبات الوظائف حسب القطاع الاقتصادي",sectorsSubtitle:"انقر أي قطاع لعرض ملفه التفصيلي (الأدوات، والمنهجيات، والشهادات، وسنوات الخبرة)، وقارن كثافة المهارات في المصفوفة، واستعرض دليل الإعلانات العامة بروابطها المباشرة.",sectorsSnapshotPill:(e,t)=>`عيّنة استرشادية · ${e} إعلانا · ⁦${t}⁩`,sectorsEmpty:"لا تتوفر بيانات قطاعات لعرضها في الوقت الحالي.",dossierKicker:(e,t,o)=>`${e} إعلانا (${t}% من العيّنة) · أبرز المدن: ${o}`,dossierFilterBtn:"تصفية المؤشر بهذا القطاع",dossierDirBtn:"عرض إعلانات القطاع",dossierTrackSplit:"توزيع المسارات الوظيفية",dossierExpSplit:"توزيع سنوات الخبرة",dossierColTools:"أبرز الأدوات والتقنيات",dossierColMethods:"المنهجيات والعمليات",dossierColCerts:"الشهادات المهنية المسمّاة",dossierColSources:"المنصات والمدن",dossierNoCerts:"لم ترد شهادات مهنية مسمّاة في نصوص عيّنة هذا القطاع.",dossierNoItems:"لا توجد إشارات كافية في هذه العيّنة.",csTitle:"مصفوفة المقارنة عبر القطاعات العشرة",csCaption:"نسبة تكرار كل مهارة أو شهادة داخل كل قطاع (%). مرّر المؤشر فوق أي خلية لعرض العدد الدقيق، أو انقر اسم القطاع لعرض ملفه بالأعلى.",csModeSkills:"المهارات والأدوات",csModeRawCerts:"الشهادات المسمّاة",csModeCertGroups:"فئات الشهادات",csColLabel:"المهارة / الشهادة",platTitle:"توزيع الإعلانات حسب المنصات والمصادر",platCap:e=>`إجمالي المصادر المفهرسة: ${e} منصة وبوابة توظيف (انقر لتصفية الدليل)`,cityTitle:"التوزيع الجغرافي والمؤهلات العلمية",cityCap:e=>C?.meta?.is_global_market?`تغطية ${e} مدينة ومنطقة حول العالم`:`تغطية ${e} مدينة ومنطقة`,eduSubLabel:"المؤهل العلمي المذكور في الإعلانات",eduNoteUnspecified:e=>`لم يُذكر المؤهل العلمي في ${e} من الإعلانات`,dirTitle:"دليل الإعلانات العامة المفهرسة (البيانات الوصفية فقط)",dirCap:"سجلات منظّمة دون نشر نصوص الوصف الوظيفي الخام؛ انقر «فتح» للانتقال إلى المصدر العام الأصلي.",dirCount:(e,t,o)=>o&&o>t?`${e} من ${t} (عيّنة ممثلة من ${o})`:`${e} من ${t} إعلان`,dirSearchPh:"ابحث بالمسمى، أو الشركة، أو المهارة، أو الشهادة...",dirAllTracks:"كل المسارات",dirAllExps:"كل الخبرات",dirAllWorkModes:"كل أنماط العمل",dirAllSalaries:"كل الرواتب",dirSalaryOnly:"برواتب معلنة فقط",dirThRole:"المسمى الوظيفي والجهة",dirThSector:"القطاع",dirThTrack:"المسار",dirThExp:"الخبرة",dirThSalary:"الراتب",dirThMode:"العمل والعقد",dirThCity:"المدينة",dirThTags:"أبرز المهارات والشهادات",dirThSource:"المصدر",dirOpenLink:"فتح",dirPrev:"السابق",dirNext:"التالي",dirPageInfo:(e,t)=>`صفحة ${e} من ${t}`,dirEmpty:"لا توجد إعلانات مطابقة لشروط البحث الحالية.",userSkillsTitle:"مهاراتك الحالية للمقارنة (اختياري)",clearSkillsBtn:"إلغاء التحديد",userSkillsPlaceholder:"أو الصق مهاراتك / نقاطا من سيرتك الذاتية هنا ليتم استخراجها تلقائيا...",analyzerEmpty:"الصق نص إعلان وظيفي أو اختر أحد النماذج الجاهزة بالأعلى لعرض التحليل الفوري ومؤشر التطابق.",detectedOnlyTitle:e=>`تم استخراج ${e} مهارة قياسية`,detectedOnlySub:"اختر بعض مهاراتك الحالية من الشرائح أو الصقها لتفعيل نسبة التطابق وترتيب الفجوات حسب السوق.",matchTitle:(e,t)=>`تطابق ${e} من أصل ${t} مهارة`,matchSub:e=>e===0?"تغطي جميع المهارات المستخرجة من هذا الإعلان.":e===1?"تتبقى مهارة واحدة إضافية مذكورة في الإعلان، وهي موضّحة أدناه حسب تكرارها في المؤشر.":e===2?"تتبقى مهارتان إضافيتان مذكورتان في الإعلان ومرتّبتان أدناه حسب تكرارهما في المؤشر.":e<=10?`تتبقى ${e} مهارات إضافية مذكورة في الإعلان ومرتّبة أدناه حسب تكرارها في المؤشر.`:`تتبقى ${e} مهارة إضافية مذكورة في الإعلان ومرتّبة أدناه حسب تكرارها في المؤشر.`,ringLabelMatch:"تطابق",ringLabelFound:"مهارة",copyReportBtn:"نسخ الملخص",trackFitTitle:"أقرب مسار وظيفي لهذا الإعلان",gapsTitle:"الفجوات المرتبة حسب أهمية السوق",gapsCap:"النسبة المئوية توضح تكرار المهارة في كامل المؤشر المحمّل حاليا.",detectedGroupTitle:"تفاصيل المهارات المستخرجة حسب الفئة",statusMatched:"✓",statusMissing:"فجوة",mktLabel:e=>`السوق ⁦${e}%⁩`,methKicker:"الحوكمة والمنهجية",methHeading:"المنهجية، الخصوصية، وقاموس المهارات",methSubtitle:"كيف تتحوّل الإعلانات الوظيفية الحية والإحصاءات الرسمية المفتوحة إلى مؤشرات شفافة للوظائف والمهارات والرواتب.",steps:[{t:"1. تغطية متعددة المصادر",d:"رصد إعلانات الوظائف المنشورة عبر منصات التوظيف العالمية والمحلية، وفصلها منهجيا عن النشرات الإحصائية الرسمية."},{t:"2. تنظيف وإزالة التكرار",d:"تطبيع النصوص العربية والإنجليزية وتوحيد المسميات والعملات وحذف الإعلانات المكررة ببصمة نصية دقيقة."},{t:"3. استخراج المهارات والرواتب بحدود دقيقة",d:"مطابقة قاموس المهارات والشهادات بحدود الكلمات لمنع التطابقات الخاطئة، مع توحيد نطاقات الرواتب المعلنة وأنماط العمل."},{t:"4. مؤشرات مجمّعة قابلة للتحقق",d:"بناء لوحات المناطق والقطاعات والتخصصات من أعداد ونسب مجمّعة تُحدّث آليا دون إعادة نشر النصوص الكاملة للإعلانات."}],govCards:[{t:"فصل المؤشر الحي عن البيانات الرسمية",d:"تُعرض إحصاءات هيئة الإحصاء والبنك الدولي ومنظمة العمل الدولية في قسم مستقل عن مؤشر الوظائف الحية لوضوح المقارنة."},{t:"الخصوصية الكاملة داخل المتصفح",d:"لا يجمع الموقع أي بيانات شخصية أو ملفات تتبع؛ ويعمل محلّل الإعلانات محليا بالكامل داخل جهاز الزائر."},{t:"شفافية العيّنة ونطاق التغطية",d:"يُفصح كل مؤشر عن حجم العيّنة ونسبة الإعلانات التي تتضمن راتبا معلنا، وتعكس الأرقام السوق المرصود لا إجمالي التوظيف غير المعلن."}],taxTitle:"قاموس المهارات الموحّد",taxCap:"القاموس القياسي الموحّد المعتمد في استخراج المهارات داخل المؤشر ومحلّل الإعلانات.",taxSearchPlaceholder:"ابحث في المهارات أو المرادفات...",footerLeft:"مؤشر وظائف ومهارات السوق السعودي والعالم · بيانات حية ومفتوحة",footerRight:"دون تتبع · معالجة محلية بالكامل",toastCopied:"تم النسخ إلى الحافظة.",toastCopyFail:"تعذر النسخ التلقائي؛ انسخ النص يدويا.",toastExported:"تم تنزيل ملف CSV المجمّع.",expHintGap:"متاح في عرض التكرار والجدول",macroKicker:"السوق الكلي والمقارنة الدولية · بيانات مفتوحة رسمية",macroHeading:"حجم سوق العمل السعودي والمقارنة العالمية",macroSubtitle:"دمج مباشر لسجلات هيئة الإحصاء (عبر كابسارك)، ومؤشر إعلانات الرياض (JobLeads CC BY 4.0)، والبنك الدولي ومنظمة العمل الدولية: معروضة بشكل مستقل ومنفصل منهجيا عن مؤشر الوظائف الحية.",macroSourcePill:(e,t)=>`⁦${e}⁩ سجل مصدري · ⁦${t}⁩ إعلان رياض`,macroEmpty:"تعذّر تحميل بيانات الاقتصاد الكلي الرسمية حاليا.",macroKpi1Label:"السعوديون على رأس العمل (التأمينات)",macroKpi1Sub:(e,t,o,n,c)=>`⁦${e}⁩ مشتركا (⁦+${t}%⁩ منذ ⁦${c}⁩) · منهم ⁦${o}⁩ امرأة (⁦+${n}%⁩)`,macroKpi2Label:"إجمالي المشتركين (التأمينات)",macroKpi2Badge:e=>`التوطين ⁦${e}%⁩`,macroKpi2Sub:(e,t)=>`⁦${e}⁩ (خاص وعام خاضع للتأمينات) + ⁦${t}⁩ خدمة مدنية`,macroKpi3Label:"إعلانات الرياض المفهرسة (7 أرباع)",macroKpi3Badge:e=>`آخر ربع ⁦${e}⁩`,macroKpi3Sub:(e,t)=>`⁦${e}⁩ إعلانا جديدا في الربع الأخير (⁦${t}⁩) · ⁦JobLeads CC BY 4.0⁩`,macroKpi4Label:"البطالة الكلية بالسعودية (ILO)",macroKpi4Badge:(e,t)=>`⁦${e}⁩ نقطة منذ ⁦${t}⁩`,macroKpi4Sub:(e,t,o)=>`مقابل ⁦${e}%⁩ عالميا و⁦${t}%⁩ بمنظمة التعاون ⁦OECD (${o})⁩`,macroBulletinLead:e=>`نشرة هيئة الإحصاء (⁦${e}⁩):`,macroBTotalUnemp:"بطالة الإجمالي",macroBTotalLfpr:"المشاركة الكلية",macroBSaudiUnemp:"بطالة السعوديين",macroBSaudiLfpr:"مشاركة السعوديين",macroBSaudiFem:"السعوديات: بطالة",macroBSaudiFemLfpr:"مشاركة",macroBSaudiMale:"الذكور: بطالة",macroBulletinLink:"النشرة الرسمية PDF",macroBulletinCaveat:"ملاحظة منهجية: أرقام النشرة من مسح القوى العاملة الأسري وتختلف في التعريف عن تقديرات البنك الدولي/ILO المنمذجة لكامل السكان وعن السجلات الإدارية للتأمينات.",macroGosiTitle:"مسار المشتركين على رأس العمل (التأمينات)",macroGosiCap:e=>`سلسلة ربع سنوية رسمية (⁦${e}⁩)، وتشمل القطاع الخاص والعام الخاضع لنظام التأمينات.`,macroGosiModeSaudi:"السعوديون",macroGosiModeTotal:"الإجمالي",macroGosiModeNew:"الجدد ربعيا",macroGosiLegSaudiAll:"إجمالي السعوديين",macroGosiLegSaudiM:"سعوديون ذكور",macroGosiLegSaudiF:"سعوديات إناث",macroGosiLegTotal:"الإجمالي الكلي",macroGosiLegNonSaudi:"غير السعوديين",macroGosiLegNewS:"جدد سعوديون",macroGosiLegNewNS:"جدد غير سعوديين",macroGosiFootSaudi:"إجمالي السعوديين (2025-Q4)",macroGosiFootFem:"السعوديات (نمو منذ 2019-Q1)",macroGosiFootNew:"المشتركون الجدد (2025-Q4)",macroWbTitle:"المقارنة الدولية (13 اقتصادا)",macroWbCap:(e,t)=>`تقديرات البنك الدولي / منظمة العمل الدولية (⁦${e}–${t}⁩)، انقر للتبديل بين المؤشرات.`,macroWbUnemp:"البطالة %",macroWbLfpr:"المشاركة %",macroWbFem:"مشاركة المرأة %",macroWbLegSau:"السعودية",macroWbLegWld:"العالم (WLD)",macroWbLegOed:"منظمة التعاون (OED)",macroAdminTitle:"توزيع السعوديين ونسبة التوطين",macroAdminCap:e=>`المشتركون على رأس العمل في التأمينات الاجتماعية، لقطة ⁦${e}⁩.`,macroAdminAct:"الأنشطة الاقتصادية",macroAdminOcc:"المهن",macroAdminReg:"المناطق (13)",macroAdminSortN:"الأعلى عددا",macroAdminSortP:"الأعلى توطينا %",macroAdminSaudLbl:e=>`توطين ⁦${e}%⁩`,macroAdminShareLbl:e=>`⁦${e}%⁩ من المملكة`,macroWageTitle:"متوسط الأجر الشهري للسعوديين (ريال)",macroWageCap:e=>`مسح القوى العاملة الرسمي (96 ألف أسرة · هيئة الإحصاء)، لقطة ⁦${e}⁩.`,macroWageEdu:"المؤهل العلمي",macroWageAge:"الفئة العمرية",macroWageAct:"النشاط الرئيسي",macroWageSar:e=>`⁦${e}⁩ ر.س`,macroWageSparkTitle:"تطوّر متوسط الأجر الشهري (2022–2025)",macroWageSparkMeta:(e,t)=>`السعودي: ⁦${e}⁩ ر.س · الإجمالي: ⁦${t}⁩ ر.س`,macroRiyadhTitle:"نبض سوق الوظائف في الرياض: بيانات مفتوحة",macroRiyadhCap:(e,t)=>`إحصاءات ⁦JobLeads CC BY 4.0⁩ (⁦${e}⁩ · إجمالي ⁦${t}⁩ إعلانا جديدا مفهرسا)، اختر أي ربع للتفاصيل.`,macroVelJobs:"الإعلانات الجديدة",macroVelPerCo:"متوسط الإعلانات / شركة",macroVelDays:"مدة بقاء الإعلان (P25 / وسيط / P75)",macroVelDaysUnit:"يوم",macroVelIdx:"مؤشر الرياض مقابل المملكة",macroRiyadhVolTitle:"حجم الإعلانات الجديدة ربعيا",macroRiyadhVolNote:"انقر أي عمود للتبديل مباشرة بين الأرباع.",macroRiyadhIdxCity:"مؤشر الرياض (Q1 2025 = 100)",macroRiyadhIdxKsa:"مؤشر المملكة (Q1 2025 = 100)",macroRiyadhIndTitle:"توزيع الإعلانات حسب المجال (11 مجالا)",macroRiyadhMixTitle:"نمط العمل والأقدمية والرواتب",macroRiyadhWsNote:e=>`نمط العمل (لقطة ⁦${e}⁩)`,macroRiyadhSenTitle:"المستوى الوظيفي (مقابل متوسط المملكة)",macroRiyadhSalTitle:"شرائح الرواتب السنوية (ريال)",macroRiyadhSalLatest:e=>`أحدث المتاح: ⁦${e}⁩`,macroRiyadhMoApprox:(e,t)=>t?`≈ ${e}–${t}/ش`:`≈ +${e}/ش`,macroSourcesTitle:"سجل المصادر الرسمية والبيانات المفتوحة",macroSourcesCap:"جميع الأرقام في هذا التبويب مستمدة مباشرة من إصدارات إحصائية مفتوحة وموثّقة دون أي تقديرات يدوية.",macroThSource:"المصدر",macroThRows:"السجلات",macroThCov:"التغطية",macroThUpd:"آخر تحديث",macroThLic:"الرخصة",macroThLinks:"الروابط",macroOpenPage:"المصدر",macroOpenRaw:"ملف المصدر",macroBulletinSourceRow:"نشرة إحصاءات سوق العمل: الربع الثاني 2026 (هيئة الإحصاء GASTAT)",guideKicker:"دليل مبسّط للطلاب والمختصين · بيانات رسمية مفتوحة",guideHeading:"دليلك للتخصصات والمهارات في السعودية",guideSubtitle:"تعرّف بوضوح على التخصصات المطلوبة اليوم ومستقبلا، وكيف تحوّل سوق العمل السعودي، ومدى كفاية شهادة البكالوريوس لمستوى خبرتك.",guideAudStudent:"طالب / مقبل على الجامعة",guideAudPro:"متخصص / ذو خبرة",guideJumpIndex:"انتقل إلى المؤشر التحليلي الكامل",guideHeroNote:"⁧هيئة الإحصاء⁩ · ⁦WEF 2025⁩ · ⁧رصد حي للوظائف⁩",guideRStu1Lbl:"نمو المهن التخصصية الجامعية",guideRStu1Desc:"ارتفع السعوديون في المهن التخصصية من ⁦724K⁩ إلى ⁦1.03M⁩ بين ⁦2023⁩ و⁦2025⁩ (التأمينات).",guideRStu2Lbl:"أقل مجالات الجامعيين بطالة",guideRStu2Desc:"سُجّلت في مجالات الصحة والهندسة والتصنيع وفق مسح هيئة الإحصاء (⁦2025-Q2⁩).",guideRStu3Lbl:"متوسط أجر السعودي (بكالوريوس)",guideRStu3Val:"⁦12,134⁩ ر.س",guideRStu3Desc:"متوسط شهري عام لكل حاملي البكالوريوس على رأس العمل، وليس راتب أول تعيين.",guideRPro1Lbl:"شركات تتجه لإزالة شرط الشهادة",guideRPro1Desc:"في السعودية بحلول ⁦2030⁩ لصالح المهارة الفعلية، وهو ضعف المتوسط العالمي ⁦19%⁩ (⁦WEF 2025⁩).",guideRPro2Lbl:"مهارات أساسية ستتغيّر بحلول 2030",guideRPro2Desc:"متوقّع تحديثها أو تغيّرها في السعودية مقارنة بـ ⁦39%⁩ عالميا (⁦WEF 2025⁩).",guideRPro3Lbl:"مهام عمل تُنجز تقنيا بحلول 2030",guideRPro3Desc:"وفق تقديرات أصحاب العمل في السعودية مقابل ⁦34%⁩ عالميا، مما يؤكد أهمية التطوير المهني المستمر.",guideMajorsTitle:"افحص تخصصك الجامعي (10 مجالات رسمية)",guideMajorsSub:"نسبة البطالة بين السعوديين حاملي الدبلوم فأعلى وتغيّرها (⁦2022-Q1 → 2025-Q2⁩ · هيئة الإحصاء)، اختر أي مجال أو ابحث باسم تخصصك.",guideSearchPh:"ابحث باسم التخصص (مثل: أمن سيبراني، محاسبة، طب)...",guideFiltAll:"الكل (10)",guideFiltLow:"بطالة منخفضة",guideFiltFast:"نمو قطاعي سريع",guideFiltSkill:"يتطلب تميّزا مهاريا",guideTileRate:e=>`بطالة ⁦${e}%⁩`,guideTileEmpty:"لا يوجد مجال مطابق لعبارة البحث؛ جرّب كلمة أقصر مثل «هندسة» أو «بيانات» أو «إدارة».",guidePastKicker:"1) سابقا (⁦2022–2025⁩)",guideNowKicker:"2) الآن (⁦2025–2026⁩)",guideFutKicker:"3) مستقبلا (⁦2025–2030⁩)",guideGenderSplit:(e,t)=>`ذكور ⁦${e}%⁩ · إناث ⁦${t}%⁩`,guideShareText:(e,t)=>`يمثّل ⁦${e}%⁩ من إجمالي العاطلين السعوديين الجامعيين (كان ⁦${t}%⁩ في ⁦2022⁩).`,guideSectorGrowth:(e,t)=>`نمو السعوديين في قطاع «${e}»: ⁦${t}⁩ (⁦2023⁠–⁠2025⁩).`,guideDosSkillsTitle:"ما المهارات المطلوبة حسب سنوات الخبرة؟",guideScopeEmp:"مرصودة مباشرة من الوظائف الحية المتاحة",guideScopeRef:"إرشاد مهني عام + رخص سعودية",guideNextStuLbl:"الخطوة العملية الأولى للطالب:",guideNextProLbl:"الخطوة العملية الأولى للمتخصص:",guideOpenInIndex:"استعراض تفاصيل المسار في المؤشر ←",guideGrowthTitle:"أين نمت وظائف السعوديين فعليا؟",guideGrowthSub:"التغيّر الحقيقي في المشتركين على رأس العمل بالتأمينات (⁦2023-Q1 → 2025-Q4⁩).",guideGMFast:"الأسرع نموا %",guideGMBig:"الأعلى عددا",guideGMOcc:"مستوى المهنة",guideShowAll:"عرض الكل",guideShowTop5:"عرض أفضل 5 فقط",guideFutureTitle:"خارطة المستقبل (⁦2025–2030⁩)",guideFutureSub:"خلاصة تقرير مستقبل الوظائف ⁦2025⁩ (المنتدى الاقتصادي العالمي، استطلاع آراء أصحاب العمل في السعودية والعالم).",guideFutRiseLbl:"مهارات يرتفع الطلب عليها بقوة",guideFutJobsUpLbl:"الوظائف الأسرع نموا عالميا حتى 2030",guideFutJobsDnLbl:"الوظائف المتراجعة بسبب الأتمتة",guideFutFoot:"عالميا حتى ⁦2030⁩: ⁦170M⁩ وظيفة جديدة مقابل ⁦92M⁩ متأثرة (صافي ⁦+78M⁩) · ⁦85%⁩ من الشركات ترفع مهارات موظفيها.",guideFutLink:"تقرير WEF 2025",guideExpTitle:"المهارات المطلوبة حسب مستوى خبرتك",guideExpSub:"مبنية مباشرة على الوظائف الحية المرصودة في سوق العمل: اختر سنوات خبرتك ومجالك لاستعراض الفارق.",guideJumpAnalyzer:"تحليل إعلان وظيفي ←",guideExp0:"حديث تخرج",guideExp0Sub:"⁦0–2⁩ سنة",guideExp3:"متوسط خبرة",guideExp3Sub:"⁦3–5⁩ سنوات",guideExp5:"خبرة متقدمة",guideExp5Sub:"⁦5+⁩ سنوات",guideTrAll:"الكل",guideTrPmo:"المشاريع PMO",guideTrOps:"العمليات",guideTrData:"البيانات BI",guideExpTopTitle:e=>`أهم 6 مهارات مطلوبة في هذه المرحلة (⁦${e}⁩ إعلانا)`,guideExpJumpTitle:(e,t)=>`مهارات تقفز أهميتها عند الانتقال (${e} ← ${t})`,guideExpJumpNote:"لا يعني الانتقال من مرحلة إلى أخرى الاستغناء عن الأساسيات، بل تعزيز التنفيذ التقني بمهارات القيادة وإدارة الميزانيات والحوكمة.",guideShareTitle:"شارك النسخة المناسبة لكل جمهور",guideShareSub:"شارك الدليل المبسّط مع الطلاب أو انسخ رابطا مباشرا للمؤشر التحليلي والبيانات الكلية.",guideShareBtnStu:"نسخ رابط الطلاب (#guide)",guideShareBtnPro:"نسخ رابط لينكد إن (#index)",guideShareBtnMacro:"نسخ رابط البيانات الكلية (#macro)",guideShareSources:"المصادر: مسح القوى العاملة (⁦2022–2025⁩، نسب مقرّبة إلى أقرب عدد صحيح عبر كابسارك) · التأمينات (⁦2023–2025⁩) · إعلانات الرياض ⁦JobLeads CC BY 4.0⁩ · تقرير ⁦WEF 2025⁩ · الهيئة الوطنية للأمن السيبراني ⁦2025⁩.",guideShareLinkedin:"عبدالعزيز الحربي · LinkedIn",footerAuthor:"إعداد: عبدالعزيز الحربي"},en:{brandTitle:"Saudi Skills Index",langBtn:"عربي",themeToLight:"Light",themeToDark:"Dark",themeAria:"Toggle light and dark theme",tabGuide:"Saudi Guide",tabIndex:"Skills Index",tabSectors:"Sectors & Directory",tabMacro:"Macro",tabAnalyzer:"Analyzer",tabMethodology:"Methods",ribbonMeta:e=>`Updated ${e}`,demoBanner:(e,t)=>`Demo synthetic dataset active (${e} unique records, ${t} duplicates removed).`,customBanner:(e,t,o)=>`Local session preview for "${e}" (${t} unique records, ${o} duplicates removed) — processed entirely inside your browser with zero uploads.`,prodBanner:(e,t,o,n,c)=>c?C?.meta?.is_global_market?`Global live index built from ${e} postings across ${C.meta.region_count||7} regions, ${C.meta.country_count||""} countries & ${o} platforms · ${n}.`:`Bottom-up live market index built directly from ${e} unique public postings across ${t} sectors & ${o} platforms · ${n}.`:`Aggregated snapshot (${e} unique postings across ${t} sectors & ${o} platforms · ${n}) — raw posting prose is excluded.`,heroEyebrow:(e,t)=>t?`EDITION ${e} · SYNTHETIC PREVIEW`:C?.meta?.is_global_market?`EDITION ${e} · SAUDI & GLOBAL LIVE JOBS INDEX`:`EDITION ${e} · SAUDI & GCC LIVE MARKET INDEX`,heroTitlePrefix:"Saudi & Global ",heroTitleAccent:"Jobs & Skills Index",indexSubtitle:"Spin the interactive Earth globe to explore live hiring demand across Saudi Arabia, the Middle East, Europe, Asia, and Latin America — comparing skills, fields, and top titles.",lblRegion:"Region",allRegions:"Global (All)",regKicker:"GLOBAL DEMAND MAP",regTitle:"Global Demand by Region: Jobs, Skills & Specializations",regSub:"Compare real hiring demand, career tracks, and required skills across Saudi Arabia, Middle East, Europe, Asia, and Latin America. Click any region to fly the globe.",regViewCards:"Region Cards",regViewSkills:"Skills x Regions",regViewTracks:"Specializations x Regions",regViewSalaries:"Salaries & Work Mode",regTopTracks:"Top Specializations",regTopSkills:"Top Skills",regTopCerts:"Top certs:",regTopRole:"Top role:",regCountries:"Countries:",regShareOfGlobal:e=>`${e}% of global sample`,regColSkill:"Skill",regColTrack:"Specialization / Track",salMedianLbl:"Median pay",salSarMonth:e=>`~${Math.round(e/1e3)}K SAR/mo`,salRemotePct:e=>`${e}% remote`,salRegionTitle:"Annual Salary Benchmarks by Region (P25-P75 USD)",salTrackTitle:"Annual Salary by Specialization / Track",salSkillTitle:"Highest-Paying Skills (Median Annual USD)",salModesTitle:"Work Mode & Employment Type Mix",salEmpty:"Disclosed salary data is being indexed...",workModes:{remote:"Remote",hybrid:"Hybrid",onsite:"On-site",unspecified:"Unspecified"},empTypes:{full_time:"Full-time",part_time:"Part-time",contract:"Contract",internship:"Internship",unspecified:"Unspecified"},earthModes:{day:"Day",live:"Live",night:"Night"},earthReset:"Full Globe",earthHint:"Drag to spin · scroll or pinch to zoom",earthZoomIn:"Zoom in Earth globe",earthZoomOut:"Zoom out Earth globe",heroCtaExplore:"Explore Index",heroCtaSectors:e=>`Explore ${e} Sectors`,heroCtaAnalyzer:"JD Analyzer",indexMoreLabel:"Show More",indexMoreSub:"Explore detailed indicators: regional breakdown, skill constellation, gap analysis & monthly cadence",indexLessLabel:"Show Less",indexLessSub:"Collapse detailed indicators back to the executive summary",tableSwipeHint:"Swipe horizontally to view all columns ↔",heroTelPostings:"Live postings",heroTelSkills:"Canonical skills",heroTelSectors:"Market sectors",heroTelPlatforms:"Job platforms",heroTelSalaries:"With salaries",heroTelTracks:"Career fields",heroTopPrefix:"Lead:",lastUpdated:(e,t)=>`Updated ${e} · n = ${t}`,constKicker:"SKILL CONSTELLATION",constTitle:"Interactive Field-to-Skill Affinity Map",constSub:"Hover any skill node or career-field hub to illuminate filament weights. Click to inspect its profile or filter instantly.",constDomLabel:"Strongest in:",lblTrack:"Field",lblExp:"Experience",tracks:{all:"All",pmo:"PMO & Project Management",operations:"Operations & Supply Chain",data_bi:"Data, Analytics & AI"},tracksShort:{pmo:"PMO",operations:"Ops",data_bi:"Data & AI"},exps:{all:"All","0-2":"0–2 yrs","3-5":"3–5 yrs","5+":"5+ yrs"},expsShort:{"0-2":"0–2y","3-5":"3–5y","5+":"5+y"},allCategories:"All categories",views:{frequency:"Frequency",gap:"Exp. Gap",matrix:"Matrix",table:"Table"},kpiSample:"Filtered Sample Size",kpiSampleSub:(e,t)=>`of ${e} unique rows (${t} deduped)`,kpiTopTool:"Top Requested Tool",kpiMentions:(e,t)=>`${e} of ${t} postings`,kpiTopJump:"Biggest Jump (0–2 → 3–5 yrs)",kpiTopJumpSub:e=>`Track: ${e}`,kpiAiAuto:"Applied AI & Automation",kpiAiAutoSub:e=>`Process Automation / Low-Code: <strong class="num">${e}%</strong>`,homeTopTitlesKicker:"TOP HIRING ROLES",homeTopTitlesTitle:"Most In-Demand Job Titles",homeTopTitlesSub:e=>`Leading roles across ${e} · tap any title to view indexed openings`,homeTopEduKicker:"DEGREES & CREDENTIALS",homeTopEduTitle:"Most Requested Academic Degrees",homeTopEduSub:(e,t)=>`Distribution across ${e} stated-degree postings (${t}): Bachelor's, Master's & Diploma`,homeTopEduGlobalSub:e=>`Global index across ${e} stated-degree postings: Bachelor's, Master's & Diploma`,homeTopCertsLbl:"Top requested professional certs:",homeEduEmpty:"No stated degree counts available in this slice.",vizFreqTitle:"Most Frequently Mentioned Skills",vizFreqCap:"Select any row to view its multi-field radar footprint, seniority trajectory, and EN/AR aliases.",vizGapTitle:"Experience Gap: 0–2 vs 3–5 Years",vizGapCap:(e,t)=>`Share shift from entry-level (${e} rows) to mid-level (${t} rows) in percentage points (pp).`,vizMatrixTitle:"Cross-Field Skill Intensity Matrix",vizMatrixCap:"Compare prevalence across top discovered career fields side by side; framed cells mark each skill's peak field.",gapRising:"Biggest jumps (+pp)",gapBaseline:"Entry / baseline",vizTableTitle:"Detailed Skills Table",vizTableCap:"Search or click headers to sort; share reflects the active filter slice.",searchPlaceholder:"Search skill or alias...",rowsCount:e=>`${e} skills`,showAll:e=>`Show all skills (${e})`,showTop:"Show top 14 only",thSkill:"Skill",thCat:"Category",thCount:"Mentions",thPct:"Share %",thJr:"0–2 %",thMid:"3–5 %",thDelta:"Delta pp",thOverall:"All",jrShort:"0–2y",midShort:"3–5y",legendJr:"0–2 yrs band (open ring)",legendMid:"3–5 yrs band (filled orb)",legendRise:"Rising into mid-level",legendDrop:"Higher at entry-level",matrixLegendLow:"Lower share",matrixLegendHigh:"Higher share",matrixLegendPeak:"Peak field per skill",inspectorEmpty:"Select any skill to inspect its breakdown here.",inspectorRadarCap:"Top-Fields Footprint",inspectorCurveCap:"Seniority Curve",inspectorByTrack:"Prevalence by Career Field",topTitlesKicker:"BOTTOM-UP DISCOVERY",topTitlesTitle:"Top In-Demand Job Titles & Required Skills",topTitlesCap:"Built directly from all collected postings — click a job title to filter the directory, or click any skill pill to inspect it.",topTitlesPostings:e=>`${e} jobs`,inspectorByExp:"Prevalence by Experience Band",inspectorAliases:"Canonical Matching Aliases (EN / AR)",inspectorCurrentSlice:"In current filter",mixTitle:"Sample Mix by Track & Sector",mixCap:e=>`Active slice postings: ${e}`,donutCenterLbl:"Total rows",mixTracksLabel:"Track split (click to filter)",mixSectorsLabel:"Top sectors in active filter",insightsTitle:"Executive Read (Active Filter)",insightsCap:"Derived automatically from the currently loaded aggregate counts.",monthsLabel:"Monthly Sample Cadence",noDataSlice:"No postings match this filter combination.",insightLead:(e,t,o,n)=>`<strong>${e}</strong> leads this slice at <strong class="num">${t}%</strong> (<span class="num">${o}/${n}</span>).`,insightGap:(e,t,o,n)=>`The steepest jump into <span class="num">3–5</span> yr roles is <strong>${e}</strong> at <strong class="num">+${t} pp</strong> (<span class="num">${o}%</span> to <span class="num">${n}%</span>).`,insightGapFlat:"Skill frequencies stay fairly balanced between 0–2 and 3–5 yrs in this subset.",insightCert:(e,t)=>`Most cited certification/credential: <strong>${e}</strong> at <strong class="num">${t}%</strong>.`,insightCertNone:"No professional certifications appear in this filtered subset.",analyzerKicker:"LOCAL-ONLY ENGINE",analyzerHeading:"Job Description Analyzer (Local-Only)",analyzerSubtitle:"Paste any Arabic or English job description to extract canonical skills, benchmark them against market prevalence, and spot gaps against your profile.",analyzerPrivacy:"100% browser-local — zero data leaves your device",jdBoxTitle:"Job Description Text",presetPmoEn:"Sample PMO (EN)",presetDataEn:"Sample Data/BI (EN)",presetPmoAr:"Sample Coordinator (AR)",clearBtn:"Clear",jdPlaceholder:"Paste a full job description (responsibilities & requirements) in English or Arabic...",jdCounter:(e,t)=>`${e} words · ${t} chars`,jdLocalHint:"Uses the same canonical bilingual taxonomy",lblSector:"Sector",lblCity:"City",lblPlatform:"Platform",allSectors:"All sectors",allCities:"All cities",allPlatforms:"All platforms",clearDimFilters:"Clear dimension filters",activeFilterCount:e=>`Filtered: ${e} postings`,kpiSampleSubV3:(e,t)=>t?`of ${e} live postings in index`:`Built directly from ${e} collected live postings`,kpiAiSparkLbl:"0–2 → 3–5 → 5+",sectorsKicker:"10 SAUDI SECTORS · OBSERVATORY",sectorsHeading:"Job Requirements by Saudi Economic Sector",sectorsSubtitle:"Select any sector for its executive dossier (tools, methods, certifications, and experience mix), compare intensity across the heatmap matrix, and browse public source metadata.",sectorsSnapshotPill:(e,t)=>`Directional snapshot · n = ${e} · ${t}`,sectorsEmpty:"Sector breakdown data is currently unavailable.",dossierKicker:(e,t,o)=>`n = ${e} postings (${t}% of sample) · Top cities: ${o}`,dossierFilterBtn:"Filter Index by Sector",dossierDirBtn:"View Sector Postings",dossierTrackSplit:"Track Distribution",dossierExpSplit:"Experience Band Split",dossierColTools:"Top Tools & Tech",dossierColMethods:"Methods & Ops",dossierColCerts:"Named Certifications",dossierColSources:"Platforms & Cities",dossierNoCerts:"No formal certifications were explicitly named in this sector's retrieved sample.",dossierNoItems:"Limited mentions inside this subset.",csTitle:"Cross-Sector Prevalence Matrix",csCaption:"Share (%) of postings citing each skill or certification within each sector. Hover any cell for exact counts or click a sector column to inspect its dossier.",csModeSkills:"Skills & Tools",csModeRawCerts:"Named Certs",csModeCertGroups:"Cert Groups",csColLabel:"Skill / Certification",platTitle:"Postings by Platform & Source",platCap:e=>`Indexed sources covered: ${e} job boards & official ATS portals (click to filter directory)`,cityTitle:"Geographic Footprint & Education",cityCap:e=>`Coverage across ${e} Saudi cities & regions`,eduSubLabel:"Stated Education Requirement",eduNoteUnspecified:e=>`${e} postings did not specify a degree in the indexed text`,dirTitle:"Verified Public Postings Directory (Metadata Only)",dirCap:"Structured metadata without copyrighted raw JD bodies. Click Open to visit the original public listing.",dirCount:(e,t,o)=>o&&o>t?`${e} of ${t} (sample of ${o})`:`${e} of ${t} postings`,dirSearchPh:"Search title, company, skill, salary, or cert...",dirAllTracks:"All tracks",dirAllExps:"All experience",dirAllWorkModes:"All work modes",dirAllSalaries:"All pay levels",dirSalaryOnly:"With salary only",dirThRole:"Role & Employer",dirThSector:"Sector",dirThTrack:"Track",dirThExp:"Experience",dirThSalary:"Salary",dirThMode:"Work / Type",dirThCity:"City",dirThTags:"Key Skills & Certs",dirThSource:"Source",dirOpenLink:"Open",dirPrev:"Previous",dirNext:"Next",dirPageInfo:(e,t)=>`Page ${e} of ${t}`,dirEmpty:"No postings match your current directory filters.",userSkillsTitle:"Your Current Skills (Optional Comparison)",clearSkillsBtn:"Clear selection",userSkillsPlaceholder:"Or paste skills / bullet points from your resume here for instant local matching...",analyzerEmpty:"Paste a job description or load one of the sample presets above to run an instant analysis.",detectedOnlyTitle:e=>`${e} canonical skills detected`,detectedOnlySub:"Toggle quick chips or paste your skills to calculate match rate and rank gaps by market frequency.",matchTitle:(e,t)=>`Matched ${e} of ${t} skills`,matchSub:e=>e===0?"You cover every canonical skill detected in this posting.":`${e} remaining skills detected in this posting, ranked below by overall index frequency.`,ringLabelMatch:"match",ringLabelFound:"skills",copyReportBtn:"Copy summary",trackFitTitle:"Closest Track Alignment",gapsTitle:"Missing Skills Ranked by Market Frequency",gapsCap:"Percentages reflect prevalence across the full currently loaded index.",detectedGroupTitle:"Detected Skills by Category",statusMatched:"✓",statusMissing:"Gap",mktLabel:e=>`Index ${e}%`,methKicker:"GOVERNANCE & TAXONOMY",methHeading:"Methodology, Privacy & Skill Taxonomy",methSubtitle:"How live job postings and official open statistics become transparent hiring, skill, and compensation benchmarks.",steps:[{t:"1. Multi-Source Collection",d:"Index active job postings from global and regional job boards, keeping live market signals methodologically separate from official macro series."},{t:"2. Clean & Deduplicate",d:"Normalize Arabic and English text, standardize role titles and currencies, and remove duplicate postings using a content fingerprint."},{t:"3. Boundary Skill & Salary Parsing",d:"Match bilingual canonical skills and certifications with token-boundary checks to avoid false positives, while normalizing disclosed pay and work modes."},{t:"4. Verified Aggregates",d:"Build regional, sector, and track dashboards directly from aggregated counts and shares updated automatically without republishing raw posting prose."}],govCards:[{t:"Live Index Separate from Macro Data",d:"Official GASTAT, World Bank, and ILO series are presented in their own dedicated view apart from the live scraped jobs index."},{t:"Privacy by Design",d:"Zero visitor tracking or third-party analytics. The Job Description Analyzer executes 100% locally inside your browser."},{t:"Sample & Coverage Transparency",d:"Every view reports sample counts and salary-disclosure coverage; live metrics reflect indexed open postings rather than unreported hiring."}],taxTitle:"Canonical Skill Taxonomy",taxCap:"Unified bilingual taxonomy powering both the live index and the in-browser Job Description Analyzer.",taxSearchPlaceholder:"Search skills or aliases...",footerLeft:"Saudi & Global Jobs & Skills Index · Live Market & Official Open Data",footerRight:"Zero trackers · 100% browser-local analysis",toastCopied:"Copied to clipboard.",toastCopyFail:"Could not copy automatically — please copy manually.",toastExported:"Aggregated CSV downloaded.",expHintGap:"Available in Frequency & Table views",macroKicker:"MACRO & GLOBAL BENCHMARK · OFFICIAL OPEN DATA",macroHeading:"Saudi Labor Market Scale & Global Benchmark",macroSubtitle:"Integrated from GASTAT (via KAPSARC), JobLeads Riyadh Open Data (CC BY 4.0), and World Bank / ILO estimates — intentionally kept separate from the live scraped Jobs & Skills Index.",macroSourcePill:(e,t)=>`${e} source rows · ${t} Riyadh postings`,macroEmpty:"Official macro data is currently unavailable.",macroKpi1Label:"Saudis On-the-Job (GOSI)",macroKpi1Sub:(e,t,o,n,c)=>`${e} participants (+${t}% vs ${c}) · ${o} female (+${n}%)`,macroKpi2Label:"Total GOSI Participants",macroKpi2Badge:e=>`Saudization ${e}%`,macroKpi2Sub:(e,t)=>`${e} (private + GOSI-covered public) + ${t} civil service`,macroKpi3Label:"Riyadh Indexed Postings (7Q)",macroKpi3Badge:e=>`Latest ${e}`,macroKpi3Sub:(e,t)=>`${e} new postings in latest quarter (${t}) · JobLeads CC BY 4.0`,macroKpi4Label:"Saudi Unemployment (ILO Modeled)",macroKpi4Badge:(e,t)=>`${e} pp since ${t}`,macroKpi4Sub:(e,t,o)=>`vs ${e}% World and ${t}% OECD (${o})`,macroBulletinLead:e=>`GASTAT Bulletin (${e}):`,macroBTotalUnemp:"Total unemp",macroBTotalLfpr:"Total LFPR",macroBSaudiUnemp:"Saudi unemp",macroBSaudiLfpr:"Saudi LFPR",macroBSaudiFem:"Saudi F unemp",macroBSaudiFemLfpr:"LFPR",macroBSaudiMale:"Saudi M unemp",macroBulletinLink:"Official PDF",macroBulletinCaveat:"Methodology note: Bulletin figures come from GASTAT's household Labor Force Survey and differ from World Bank/ILO total-population modeled estimates and GOSI administrative records.",macroGosiTitle:"GOSI On-the-Job Participants Trajectory",macroGosiCap:e=>`Official quarterly series (${e}) — covers private sector plus GOSI-covered public employees.`,macroGosiModeSaudi:"Saudis",macroGosiModeTotal:"Total",macroGosiModeNew:"Quarterly New",macroGosiLegSaudiAll:"Total Saudis",macroGosiLegSaudiM:"Saudi Male",macroGosiLegSaudiF:"Saudi Female",macroGosiLegTotal:"Grand Total",macroGosiLegNonSaudi:"Non-Saudi",macroGosiLegNewS:"New Saudi",macroGosiLegNewNS:"New Non-Saudi",macroGosiFootSaudi:"Total Saudis (2025-Q4)",macroGosiFootFem:"Saudi Female (vs 2019-Q1)",macroGosiFootNew:"New Entrants (2025-Q4)",macroWbTitle:"Global Benchmark (13 Economies)",macroWbCap:(e,t)=>`World Bank / ILO-modeled indicators (${e}–${t}) — switch metrics to compare trends & ranks.`,macroWbUnemp:"Unemployment %",macroWbLfpr:"LFPR %",macroWbFem:"Female LFPR %",macroWbLegSau:"Saudi Arabia",macroWbLegWld:"World (WLD)",macroWbLegOed:"OECD (OED)",macroAdminTitle:"Saudi Employment & Saudization Mix",macroAdminCap:e=>`GOSI on-the-job participants — ${e} snapshot.`,macroAdminAct:"Economic Activities",macroAdminOcc:"Occupations",macroAdminReg:"13 Regions",macroAdminSortN:"By Headcount",macroAdminSortP:"By Saudization %",macroAdminSaudLbl:e=>`${e}% Saudi`,macroAdminShareLbl:e=>`${e}% of KSA`,macroWageTitle:"Saudi Average Monthly Wage (SAR)",macroWageCap:e=>`GASTAT Labor Force Survey (96K dwellings) — ${e} snapshot.`,macroWageEdu:"Education",macroWageAge:"Age Band",macroWageAct:"Main Activity",macroWageSar:e=>`SAR ${e}`,macroWageSparkTitle:"Average Monthly Wage Trend (2022–2025)",macroWageSparkMeta:(e,t)=>`Saudi: SAR ${e} · Total: SAR ${t}`,macroRiyadhTitle:"Riyadh Job Market Pulse — Open Data",macroRiyadhCap:(e,t)=>`JobLeads CC BY 4.0 (${e} · ${t} cumulative new indexed postings) — select any quarter.`,macroVelJobs:"New Postings",macroVelPerCo:"Postings / Company",macroVelDays:"Days Active (P25 / Med / P75)",macroVelDaysUnit:"days",macroVelIdx:"Riyadh vs KSA Index",macroRiyadhVolTitle:"Quarterly New Postings Volume",macroRiyadhVolNote:"Click any bar to inspect that quarter's breakdown.",macroRiyadhIdxCity:"Riyadh Index (Q1 2025 = 100)",macroRiyadhIdxKsa:"KSA Index (Q1 2025 = 100)",macroRiyadhIndTitle:"Industry Breakdown (11 Functions)",macroRiyadhMixTitle:"Work Setting, Seniority & Salary",macroRiyadhWsNote:e=>`Work setting (${e} snapshot)`,macroRiyadhSenTitle:"Seniority Mix (vs National KSA)",macroRiyadhSalTitle:"Annual Salary Bands (SAR)",macroRiyadhSalLatest:e=>`Latest available: ${e}`,macroRiyadhMoApprox:(e,t)=>t?`≈ ${e}–${t}/mo`:`≈ ${e}+/mo`,macroSourcesTitle:"Verified Official Sources & Open Data",macroSourcesCap:"Every metric in this tab is compiled directly from documented open statistical releases with zero manual placeholders.",macroThSource:"Source",macroThRows:"Rows",macroThCov:"Coverage",macroThUpd:"Updated",macroThLic:"License",macroThLinks:"Links",macroOpenPage:"Source",macroOpenRaw:"Source File",macroBulletinSourceRow:"Labor Market Statistics Bulletin — Q2 2026 (GASTAT)",guideKicker:"SIMPLE GUIDE FOR STUDENTS & PROS · OFFICIAL OPEN DATA",guideHeading:"Saudi Majors, Careers & Future Skills Guide",guideSubtitle:"Clear, jargon-free guidance backed by GASTAT and WEF 2025 — see which majors thrive, how demand shifted, and what to learn at your experience level.",guideAudStudent:"Student / Choosing a Major",guideAudPro:"Working Professional",guideJumpIndex:"Open Full Skills Index",guideHeroNote:"GASTAT + WEF 2025 + Live GCC Postings",guideRStu1Lbl:"Specialist Degree Roles Growth",guideRStu1Desc:"Saudis in Professional occupations grew from 724K to 1.03M between 2023 and 2025 (GOSI).",guideRStu2Lbl:"Lowest Graduate Unemployment",guideRStu2Desc:"Recorded in Health and Engineering & Manufacturing (GASTAT LFS, 2025-Q2).",guideRStu3Lbl:"Avg. Saudi Monthly Wage (Bachelor's)",guideRStu3Val:"SAR 12,134",guideRStu3Desc:"Overall average across all employed Saudi bachelor's holders — not starting salary.",guideRPro1Lbl:"KSA Firms Removing Degree Requirements",guideRPro1Desc:"Expected by 2030 in favor of verified skills — double the 19% global average (WEF 2025).",guideRPro2Lbl:"Core Skills Changing by 2030",guideRPro2Desc:"Expected skill disruption in Saudi Arabia vs 39% globally (WEF 2025).",guideRPro3Lbl:"Work Tasks Automated by 2030",guideRPro3Desc:"Projected in Saudi Arabia vs 34% globally — continuous upskilling keeps you resilient.",guideMajorsTitle:"Check Your University Major (10 Official Fields)",guideMajorsSub:"Saudi unemployment rate for diploma+ holders (2022-Q1 → 2025-Q2, GASTAT) — select any field or search by specific degree.",guideSearchPh:"Search a major (e.g., cybersecurity, finance, medicine)...",guideFiltAll:"All (10)",guideFiltLow:"Low unemployment",guideFiltFast:"Fast sector growth",guideFiltSkill:"Skills-selective",guideTileRate:e=>`${e}% unemp.`,guideTileEmpty:"No matching field found — try a shorter keyword like engineering, data, or finance.",guidePastKicker:"1) Past (2022–2025)",guideNowKicker:"2) Present (2025–2026)",guideFutKicker:"3) Future (2025–2030)",guideGenderSplit:(e,t)=>`Male ${e}% · Female ${t}%`,guideShareText:(e,t)=>`Accounts for ${e}% of unemployed Saudi diploma+ holders (was ${t}% in 2022).`,guideSectorGrowth:(e,t)=>`Saudi GOSI growth in ${e}: ${t} (2023–2025).`,guideDosSkillsTitle:"Skills Needed by Experience Level",guideScopeEmp:"Observed in live collected GCC postings",guideScopeRef:"General career guide + Saudi licenses",guideNextStuLbl:"Best first step as a student this week:",guideNextProLbl:"Best first step as a specialist this week:",guideOpenInIndex:"Explore this track in the Index →",guideGrowthTitle:"Where Did Saudi Jobs Actually Grow?",guideGrowthSub:"Verified change in GOSI on-the-job Saudi participants (2023-Q1 → 2025-Q4).",guideGMFast:"Fastest %",guideGMBig:"Largest volume",guideGMOcc:"By occupation",guideShowAll:"Show all",guideShowTop5:"Show top 5",guideFutureTitle:"Future Outlook Map (2025–2030)",guideFutureSub:"Key takeaways from WEF Future of Jobs Report 2025 (employer surveys across Saudi Arabia & globally).",guideFutRiseLbl:"Fastest-rising skills",guideFutJobsUpLbl:"Fastest-growing roles globally to 2030",guideFutJobsDnLbl:"Roles declining due to automation",guideFutFoot:"Globally to 2030: 170M new roles vs 92M displaced (+78M net) · 85% of employers prioritize upskilling.",guideFutLink:"WEF 2025 Report",guideExpTitle:"Skills Demanded at Your Experience Level",guideExpSub:"Empirically measured directly from live collected Saudi & GCC job postings — pick your experience stage and field.",guideJumpAnalyzer:"Analyze a job posting →",guideExp0:"Early Career",guideExp0Sub:"0–2 yrs",guideExp3:"Mid-Level",guideExp3Sub:"3–5 yrs",guideExp5:"Senior",guideExp5Sub:"5+ yrs",guideTrAll:"All",guideTrPmo:"PMO",guideTrOps:"Operations",guideTrData:"Data & BI",guideExpTopTitle:e=>`Top 6 demanded skills at this level (${e} postings)`,guideExpJumpTitle:(e,t)=>`Skills that jump when leveling up (${e} → ${t})`,guideExpJumpNote:"Advancing doesn't replace fundamentals — it layers stakeholders, budgeting, and governance over hands-on delivery.",guideShareTitle:"Share the Right View for Each Audience",guideShareSub:"Share this simplified guide with students, or copy a direct link to the full skills index and macro data.",guideShareBtnStu:"Copy student link (#guide)",guideShareBtnPro:"Copy LinkedIn link (#index)",guideShareBtnMacro:"Copy macro data link (#macro)",guideShareSources:"Sources: GASTAT LFS (2022–2025, integer-rounded via KAPSARC) · GOSI Admin Records (2023–2025) · JobLeads Riyadh CC BY 4.0 · WEF 2025 · NCA Cybersecurity 2025.",guideShareLinkedin:"Abdulaziz Alharbi · LinkedIn",footerAuthor:"Built by Abdulaziz Alharbi"}};let se=null,lt=null,re=null,V=null,C=null,Me={},Ke=new Map,Mt=[],j={},Ve={},ct=null,Ct=!1,dt=!1,ut={count:null,aiPct:null};const a={lang:"ar",theme:"dark",activeTab:"index",indexExpanded:!1,region:"all",regionMatrixMode:"cards",earthMode:"live",track:"all",expBand:"all",sector:"all",city:"all",platform:"all",category:"all",chartView:"frequency",gapMode:"rising",showAllBars:!1,sortBy:"pct",sortDir:"desc",tableSearch:"",selectedSkillId:null,hoveredSkillId:null,selectedSectorId:"consulting",macroGosiMode:"saudi",macroWbMetric:"unemp",macroAdminDim:"activity",macroAdminSort:"count",macroWageDim:"education",macroRiyadhQ:null,guideAudience:"student",guideSearch:"",guideFilter:"all",guideSelectedMajor:"Business, management and law",guideDosExp:"0-2",guideGrowthMode:"fast",guideGrowthAll:!1,guideExpBand:"0-2",guideExpTrack:"all",csMatrixMode:"skills",dirRegion:"all",dirSector:"all",dirTrack:"all",dirExp:"all",dirWorkMode:"all",dirSalaryOnly:"all",dirPlatform:"all",dirCity:"all",dirSearch:"",dirPage:1,dirPageSize:15,taxCat:"all",taxSearch:"",jdText:"",userChips:new Set,userSkillsText:"",summary:null,customFileName:""};function X(){return!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)}function da(){if(Ct||!window.gsap)return;const e=[window.ScrollTrigger,window.DrawSVGPlugin,window.Flip].filter(Boolean);if(e.length)try{window.gsap.registerPlugin(...e)}catch{}Ct=!0}function ua(){if(!window.gsap||X())return;const e=window.gsap,t=document.querySelectorAll("#hero-stage .hero-anim");if(e.killTweensOf(t),e.from(t,{y:12,duration:.46,stagger:.055,ease:"power3.out",clearProps:"transform"}),window.DrawSVGPlugin){const o=document.querySelectorAll("#hero-stage .reticle-line");o.length&&(e.killTweensOf(o),e.from(o,{drawSVG:"0%",duration:.72,stagger:.06,ease:"power2.out",clearProps:"strokeDashoffset"}))}}function pa(){if(!window.gsap||X()||!dt)return;const e=window.gsap,t=document.querySelectorAll("#viz-body .bar-fill");t.length&&(e.killTweensOf(t),e.from(t,{scaleX:0,duration:.44,stagger:.018,ease:"power3.out",clearProps:"transform"}));const o=document.querySelectorAll("#viz-body .db-shaft");o.length&&window.DrawSVGPlugin&&(e.killTweensOf(o),e.from(o,{drawSVG:"0%",duration:.42,stagger:.018,ease:"power2.out",clearProps:"strokeDashoffset,strokeDasharray"}));const n=document.querySelectorAll("#viz-body .heat-cell");n.length&&(e.killTweensOf(n),e.from(n,{scale:.92,duration:.3,stagger:{amount:.24,from:"start"},ease:"power2.out",clearProps:"transform"}))}function ma(){if(!window.gsap||X())return;const e=window.gsap,t=document.querySelectorAll("#constellation-svg-wrap .const-arc");t.length&&window.DrawSVGPlugin&&(e.killTweensOf(t),e.from(t,{drawSVG:"0%",duration:.56,stagger:{amount:.22},ease:"power2.out",clearProps:"strokeDashoffset,strokeDasharray"}));const o=document.querySelectorAll("#constellation-svg-wrap .hub-halo");o.length&&(e.killTweensOf(o),e.to(o,{scale:1.12,opacity:.42,duration:2.6,repeat:-1,yoyo:!0,stagger:.45,transformOrigin:"center center",ease:"sine.inOut"}))}function ga(){if(!window.gsap||X()||!dt)return;const e=window.gsap,t=document.querySelector("#skill-inspector .radar-poly");t&&(e.killTweensOf(t),e.from(t,{scale:.55,transformOrigin:"80px 76px",duration:.4,ease:"back.out(1.4)",clearProps:"transform"}));const o=document.querySelector("#skill-inspector .seniority-line");o&&window.DrawSVGPlugin&&(e.killTweensOf(o),e.from(o,{drawSVG:"0%",duration:.46,ease:"power2.out",clearProps:"strokeDashoffset,strokeDasharray"}))}function Bt(e,t,o,n,c){const l=document.getElementById(e);if(!l||!window.gsap||X()||t===null||t===o)return;const i={v:t};window.gsap.killTweensOf(i),window.gsap.to(i,{v:o,duration:.42,ease:"power2.out",onUpdate:()=>{const r=c?R(Math.round(i.v*10)/10):H(Math.round(i.v));l.textContent=`${r}${n}`}})}function Ue(e){if(!window.gsap||X())return;const t=document.getElementById(`panel-${e}`);if(t&&(window.gsap.killTweensOf(t),window.gsap.from(t,{y:10,duration:.34,ease:"power2.out",clearProps:"transform"}),window.ScrollTrigger))try{window.ScrollTrigger.refresh()}catch{}}function ha(){try{const e=window.localStorage.getItem("rsi_lang");return e==="en"||e==="ar"?e:"ar"}catch{return"ar"}}function ba(e){try{window.localStorage.setItem("rsi_lang",e)}catch{}}function he(){return a.theme==="light"}function I(){return he()?Tt.light:Tt.dark}function Pe(e){const t=I().gold;if(!e||typeof e!="string")return t;if(!he())return e;const o=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!o)return t;const n=parseInt(o[1],16),c=n>>16&255,l=n>>8&255,i=n&255,r=(.299*c+.587*l+.114*i)/255,p=r>.62?.54:r>.46?.68:.85,u=Math.round(c*p),d=Math.round(l*p),b=Math.round(i*p);return`#${u.toString(16).padStart(2,"0")}${d.toString(16).padStart(2,"0")}${b.toString(16).padStart(2,"0")}`}function ya(){const e=document.documentElement.dataset.theme==="light"?"light":"dark";try{const t=window.localStorage.getItem("rsi_theme");return t==="light"||t==="dark"?t:e}catch{return e}}function $a(e){try{window.localStorage.setItem("rsi_theme",e)}catch{}}const fa=/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,Lt="[^A-Za-z0-9\\u0600-\\u06FF]";function ce(e){return e?String(e).toLowerCase().replace(fa,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/\s+/g," ").trim():""}function va(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function xa(e){return e.skills.map(t=>{const n=Array.from(new Set(t.aliases.map(ce).filter(Boolean))).sort((l,i)=>i.length-l.length).map(va).join("|"),c=new RegExp(`(?:^|${Lt})(?:${n})(?=${Lt}|$)`,"u");return{id:t.id,re:c}})}function Je(e){const t=ce(e),o=new Set;if(!t)return o;for(const n of Mt)n.re.test(t)&&o.add(n.id);return o}function s(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function D(){return ca[a.lang]}function G(e){return a.lang==="ar"?e.name_ar:e.name_en}function pt(e){return a.lang==="ar"?e.name_en:e.name_ar}function Ce(e){return a.lang==="ar"?e.name_ar:e.name_en}function pe(e){const t=he()?ia:na;return t[e]||t.tools}function R(e){const t=Number.isFinite(e)?e:0;return t%1===0?t.toFixed(0):t.toFixed(1)}function ka(e){const t=String(e||"").replace("#","");return/^[0-9a-fA-F]{6}$/.test(t)?[parseInt(t.slice(0,2),16),parseInt(t.slice(2,4),16),parseInt(t.slice(4,6),16)]:he()?[3,105,161]:[56,189,248]}function Sa(e,t){const o=Math.max(0,Math.min(100,t||0))/100,[n,c,l]=ka(Y(e)),i=he()?(.05+o*.34).toFixed(3):(.04+o*.46).toFixed(3);return`rgba(${n}, ${c}, ${l}, ${i})`}function je(e){const t=document.getElementById("toast");t&&(t.textContent=e,t.classList.add("show"),ct&&window.clearTimeout(ct),ct=window.setTimeout(()=>t.classList.remove("show"),2600))}function _a(e){navigator.clipboard&&typeof navigator.clipboard.writeText=="function"?navigator.clipboard.writeText(e).then(()=>je(D().toastCopied),()=>It(e)):It(e)}function It(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();const o=document.execCommand("copy");document.body.removeChild(t),je(o?D().toastCopied:D().toastCopyFail)}catch{je(D().toastCopyFail)}}function Qe(e,t){const o=document.getElementById("viz-tooltip");o&&(o.innerHTML=t,o.classList.remove("hidden"),At(e))}function At(e){const t=document.getElementById("viz-tooltip");if(!t||t.classList.contains("hidden"))return;const o=14;let n=e.clientX+o,c=e.clientY-t.offsetHeight-10;n+t.offsetWidth>window.innerWidth-10&&(n=e.clientX-t.offsetWidth-o),c<10&&(c=e.clientY+o),t.style.left=`${Math.max(8,n)}px`,t.style.top=`${Math.max(8,c)}px`}function Be(){const e=document.getElementById("viz-tooltip");e&&e.classList.add("hidden")}function $e(e){return e?a.lang==="ar"&&la[e]||e:"—"}function wa(e){return e?a.lang==="ar"&&Et[e]||e:"—"}function Ft(e,t){const o=Me[e];return o?t?a.lang==="ar"?o.short_ar:o.short_en:a.lang==="ar"?o.name_ar:o.name_en:e}function Le(e){const t=String(e||"").trim();return/^https?:\/\/[^\s]+$/i.test(t)?t:""}function Ye(){return a.customFileName?!1:a.region!=="all"?!0:!!(re&&(a.sector!=="all"||a.city!=="all"||a.platform!=="all"))}const Ta={r:"remote",h:"hybrid",o:"onsite","":"unspecified"},Ea={ft:"full_time",pt:"part_time",ct:"contract",in:"internship","":"unspecified"};function Ma(e){if(!e||!Array.isArray(e.records))return e;const t=Array.isArray(e.skill_dict)?e.skill_dict:null;return e.records=e.records.map(o=>({...o,k:t&&Array.isArray(o.k)?o.k.map(n=>typeof n=="number"?t[n]:n).filter(Boolean):o.k||[],wm:Ta[o.wm]||o.wm||"unspecified",et:Ea[o.et]||o.et||"unspecified"})),e}let Xe=null;function Re(){return re?Promise.resolve(re):Xe||(Xe=fetch("./data/source_directory.json").then(e=>e.ok?e.json():null).then(e=>(e&&!a.customFileName&&(re=Ma(e),Ke.clear(),xe(),a.activeTab==="index"&&Ye()?J():a.activeTab==="sectors"&&$t()),re)).catch(()=>null),Xe)}function Ca(e){const t=(C?.regions||[]).find(b=>b.id===e);if(!t)return C;const o=t.count||0,n=se.skills.map(b=>b.id),c=Object.fromEntries((t.top_skills||[]).map(b=>[b.id,b])),l=(t.top_tracks||[]).map(b=>b.id),i=l.length?l:ve(C),r=n.map(b=>{const m=c[b];return{id:b,count:m?m.count:0,pct:m?m.pct:0}}).sort((b,m)=>m.count-b.count||b.id.localeCompare(m.id)),p={};["all",...i].forEach(b=>{["all","0-2","3-5","5+"].forEach(m=>{const y=b==="all"?o:(t.top_tracks||[]).find(f=>f.id===b)?.count||0;p[`${b}|${m}`]={count:m==="all"?y:t.exp_counts?.[m]||0,sector_counts:t.sector_counts||{},month_counts:{},skills:r}})});const u=Object.fromEntries((t.cities||[]).map(b=>[b.name,b.count])),d=Object.fromEntries((t.top_tracks||[]).map(b=>[b.id,b.count]));return d.all=o,{...C,meta:{...C.meta,sample_size:o,jobs_with_salary:t.salary?.count??C.meta.jobs_with_salary,median_salary_usd:t.salary?.median_usd_year??C.meta.median_salary_usd},track_counts:d,exp_counts:{all:o,...t.exp_counts||{}},city_counts:u,platform_counts:t.platform_counts||C.platform_counts,work_mode_counts:t.work_mode_counts||C.work_mode_counts,employment_type_counts:t.employment_type_counts||C.employment_type_counts,top_job_titles:(t.top_titles||[]).length?t.top_titles:C.top_job_titles,education_counts:t.education_counts&&Object.keys(t.education_counts).length?t.education_counts:null,region_top_certs:t.top_certs||[],slices:p}}function Ba(e,t,o,n){if(e!=="all"&&t==="all"&&o==="all"&&n==="all")return Ca(e);const c=`${e}|${t}|${o}|${n}`;if(Ke.has(c))return Ke.get(c);const l=(re?.records||[]).filter($=>(e==="all"||$.rg===e)&&(t==="all"||$.s===t)&&(o==="all"||$.c===o)&&(n==="all"||$.p===n)),i=se.skills.map($=>$.id),r=ve(C),p=[...new Set(l.map($=>$.t).filter(Boolean))],u=r.length?r:p.length?p:["pmo","operations","data_bi"],d=["all",...u],b=["all","0-2","3-5","5+"],m=($,h)=>h>0?Math.round($/h*1e3)/10:0;function y($){const h=$.length,T=Object.create(null),g=Object.create(null),v=Object.create(null);for(const M of $){for(const x of M.k||[])T[x]=(T[x]||0)+1;const P=Me[M.s]?.name_en||M.s;g[P]=(g[P]||0)+1,v[M.m]=(v[M.m]||0)+1}const _=i.map(M=>({id:M,count:T[M]||0,pct:m(T[M]||0,h)})).sort((M,P)=>P.count-M.count||M.id.localeCompare(P.id)),w=Object.fromEntries(Object.entries(g).sort((M,P)=>P[1]-M[1])),B=Object.fromEntries(Object.entries(v).sort((M,P)=>M[0].localeCompare(P[0])));return{count:h,sector_counts:w,month_counts:B,skills:_}}const f={};for(const $ of d)for(const h of b){const T=l.filter(g=>($==="all"||g.t===$)&&(h==="all"||g.e===h));f[`${$}|${h}`]=y(T)}const L={};for(const $ of d){const h=f[`${$}|0-2`],T=f[`${$}|3-5`],g=Object.fromEntries(h.skills.map(w=>[w.id,w.pct])),v=Object.fromEntries(T.skills.map(w=>[w.id,w.pct])),_=i.map(w=>({id:w,junior_pct:g[w]||0,mid_pct:v[w]||0,delta_pp:Math.round(((v[w]||0)-(g[w]||0))*10)/10})).sort((w,B)=>B.delta_pp-w.delta_pp||B.mid_pct-w.mid_pct||w.id.localeCompare(B.id));L[$]={n_junior:h.count,n_mid:T.count,items:_}}const k={};for(const $ of i){const h={};for(const g of u){const v=f[`${g}|all`].skills.find(_=>_.id===$)||{count:0,pct:0};h[g]={count:v.count,pct:v.pct}}const T={};for(const g of["0-2","3-5","5+"]){const v=f[`all|${g}`].skills.find(_=>_.id===$)||{count:0,pct:0};T[g]={count:v.count,pct:v.pct}}k[$]={by_track:h,by_exp:T}}const S={...C,meta:{...C.meta,sample_size:l.length},track_counts:Object.fromEntries(d.map($=>[$,f[`${$}|all`].count])),exp_counts:Object.fromEntries(b.map($=>[$,f[`all|${$}`].count])),slices:f,gaps:L,skill_matrix:k};if(e!=="all"&&t==="all"&&o==="all"&&n==="all"){const $=(C?.regions||[]).find(h=>h.id===e);$?.top_titles?.length&&(S.top_job_titles=$.top_titles),S.education_counts=$?.education_counts&&Object.keys($.education_counts).length?$.education_counts:null,S.region_top_certs=$?.top_certs||[]}else if(t!=="all"||o!=="all"||n!=="all"){const $=Object.create(null);for(const h of l)h.edu&&h.edu!=="Unspecified"&&($[h.edu]=($[h.edu]||0)+1);S.education_counts=Object.keys($).length?$:null}return Ke.set(c,S),S}function xe(){Ye()?a.summary=Ba(a.region,a.sector,a.city,a.platform):a.summary=C}function La(e){Me={},(e?.sectors||[]).forEach(t=>{Me[t.id]=t}),e?.sectors?.length&&!Me[a.selectedSectorId]&&(a.selectedSectorId=e.sectors[0].id)}function Pt(){return a.summary.slices[`${a.track}|${a.expBand}`]||{count:0,sector_counts:{},month_counts:{},skills:[]}}function Ze(e){return e.skills.filter(t=>{const o=j[t.id];return o?a.category==="all"||o.category===a.category:!1})}function jt(e){e&&(a.dirSearch=e,a.dirTrack="all",a.dirSector="all",a.dirPage=1,We("sectors"),document.getElementById("directory-card")?.scrollIntoView({behavior:X()?"auto":"smooth",block:"start"}))}function Ia(){const e=D();document.documentElement.lang=a.lang,document.documentElement.dir=a.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=a.theme;const t=C.meta;document.getElementById("brand-title").textContent=e.brandTitle,document.getElementById("header-period").textContent=t.period;const o=document.getElementById("tab-btn-guide");o&&(o.textContent=e.tabGuide),document.getElementById("tab-btn-index").textContent=e.tabIndex;const n=document.getElementById("tab-btn-sectors");n&&(n.textContent=e.tabSectors);const c=document.getElementById("tab-btn-macro");c&&(c.textContent=e.tabMacro),document.getElementById("tab-btn-analyzer").textContent=e.tabAnalyzer,document.getElementById("tab-btn-methodology").textContent=e.tabMethodology,document.getElementById("lang-toggle-label").textContent=e.langBtn;const l=document.getElementById("theme-toggle"),i=document.getElementById("theme-toggle-label");if(l&&i){const y=he(),f=y?e.themeToDark:e.themeToLight;i.textContent=f,l.setAttribute("aria-pressed",String(y)),l.setAttribute("aria-label",e.themeAria),l.setAttribute("title",e.themeAria)}document.querySelectorAll(".nav-tab").forEach(y=>{const f=y.dataset.tab===a.activeTab;y.classList.toggle("active",f),y.setAttribute("aria-selected",String(f))}),["guide","index","sectors","macro","analyzer","methodology"].forEach(y=>{const f=document.getElementById(`panel-${y}`);f&&f.classList.toggle("hidden",a.activeTab!==y)});const r=document.getElementById("status-ribbon"),p=!!a.customFileName;r.classList.toggle("custom-mode",p||!t.is_demo);const u=!p&&(!!t.is_live_market||!!t.is_curated_snapshot);document.getElementById("ribbon-text").textContent=t.is_demo?e.demoBanner(t.sample_size,t.duplicates_removed):e.prodBanner(t.sample_size,t.sector_count||(C.sectors||[]).length||1,t.platform_count||1,t.last_updated,u);const d=document.getElementById("ribbon-meta");d&&(d.textContent=e.ribbonMeta(t.last_updated||t.period||""));const b={guide:e.tabGuide,index:e.tabIndex,sectors:e.tabSectors,macro:e.tabMacro,methodology:e.tabMethodology};document.querySelectorAll("[data-footer-tab]").forEach(y=>{const f=y.getAttribute("data-footer-tab");b[f]&&(y.textContent=b[f])}),document.getElementById("footer-left").textContent=e.footerLeft,document.getElementById("footer-right").textContent=e.footerRight;const m=document.getElementById("footer-linkedin-label");m&&(m.textContent=e.footerAuthor)}const Aa={saudi:{name_ar:"السعودية",name_en:"Saudi Arabia",lat:24.1,lon:45.1,zoom:1.65,color:"#34d399",color_light:"#047857"},middle_east:{name_ar:"الشرق الأوسط",name_en:"Middle East",lat:27.5,lon:42,zoom:.92,color:"#e8c77b",color_light:"#9a6e18"},europe:{name_ar:"أوروبا",name_en:"Europe",lat:50.2,lon:10.5,zoom:.92,color:"#5ec8e5",color_light:"#0369a1"},asia:{name_ar:"آسيا",name_en:"Asia & Pacific",lat:24.5,lon:104,zoom:.68,color:"#a78bfa",color_light:"#6d28d9"},latam:{name_ar:"أمريكا اللاتينية",name_en:"Latin America",lat:-10.5,lon:-60,zoom:.68,color:"#f59e0b",color_light:"#b45309"},north_america:{name_ar:"أمريكا الشمالية",name_en:"North America",lat:39.2,lon:-96.5,zoom:.72,color:"#fb7185",color_light:"#be123c"},africa_other:{name_ar:"أفريقيا والعمل عن بُعد",name_en:"Africa & Remote",lat:-5,lon:22,zoom:.65,color:"#94a3b8",color_light:"#475569"}};let K=null,Oe=null,mt=null;function Rt(){return`<div class="table-swipe-hint" aria-hidden="true">${s(D().tableSwipeHint)}</div>`}function et(e,t){if(!e||!e.parentNode)return;const o=e.previousElementSibling,n=o&&o.classList.contains("table-swipe-hint");if(!t){n&&o.remove();return}if(n)o.textContent=D().tableSwipeHint;else{const c=document.createElement("div");c.className="table-swipe-hint",c.setAttribute("aria-hidden","true"),c.textContent=D().tableSwipeHint,e.parentNode.insertBefore(c,e)}}function gt(e){const t=(C?.regions||[]).find(o=>o.id===e);return t||{id:e,...Aa[e]||{name_ar:e,name_en:e,lat:22,lon:35,zoom:.5,color:"#e2b963",color_light:"#9a6e18"}}}function ke(e){if(!e||e==="all")return D().allRegions;const t=gt(e);return a.lang==="ar"?t.name_ar||t.name_en||e:t.name_en||t.name_ar||e}function tt(e){const t=gt(e);return he()?t.color_light||t.color||"#9a6e18":t.color||"#e2b963"}function at(e){return(t,o)=>{const n=document.documentElement.dir?document.documentElement.dir==="rtl":a.lang==="ar",c=window.innerWidth>980,l=c?n?t*.27:t*.73:t*.5,i=c?o*.42:o*.5,r=c?Math.min(t*.185,o*.25):Math.min(t*.34,o*.42),p=c?94:88;if(!e||e==="all")return{lat:22,lon:36,r:Math.max(p,r),cx:l,cy:i};const u=gt(e),d=Number(u.zoom||.8);return{lat:u.lat??24,lon:u.lon??45,r:Math.max(c?104:92,r*d),cx:l,cy:i}}}function ht(){const e=D(),t=C?.globe_hubs||[];return(a.region==="all"?t:t.filter(n=>n.region===a.region||t.length<=8)).map(n=>{const c=a.lang==="ar"?n.city_ar||$e(n.city):n.city,l=j[n.top_skill],i=l?G(l):"",r=[`${n.count} ${a.lang==="ar"?"وظيفة":"jobs"}`];return i&&r.push(i),{id:n.id,region:n.region,lat:n.lat,lon:n.lon,title:c,sub:r.join(" · "),label:`${c}: ${n.count} ${e.heroTelPostings}`,size:Math.max(10,Math.min(20,Math.round(9+Math.log1p(n.count)*1.4)))}})}function Dt(){const e=document.getElementById("earth-globe-host");!e||!window.EarthHero||K||e.offsetWidth===0||e.offsetHeight===0||(K=window.EarthHero.create(e,{assets:"./vendor/earth/",view:at(a.region),mode:a.earthMode,border:!0,highlight:a.region==="saudi"?.45:0,stars:!0,cities:"major",labels:!0,intro:!1,pulse:!0,drag:!0,wheel:!0,events:ht(),onEvent:t=>{t?.region&&ze(t.region)}}),Oe=a.lang,!mt&&typeof MutationObserver=="function"&&(mt=new MutationObserver(()=>{K&&(Oe=a.lang,typeof K.resize=="function"&&K.resize(),typeof K.fly=="function"&&K.fly(at(a.region),0))}),mt.observe(document.documentElement,{attributes:!0,attributeFilter:["dir"]})))}function Ge(e,t=1250){if(!K){Dt();return}const o=Oe!==a.lang;o&&(Oe=a.lang),typeof K.resize=="function"&&K.resize(),typeof K.setMode=="function"&&K.setMode(a.earthMode),typeof K.setHighlight=="function"&&K.setHighlight(a.region==="saudi"?.45:0),typeof K.setEvents=="function"&&K.setEvents(ht()),o&&typeof K.fly=="function"?K.fly(at(a.region),0):e&&typeof K.fly=="function"&&K.fly(at(a.region),t)}function ze(e,t={}){const o=e||"all";a.region=o,a.dirRegion=o,xe(),J(),Ge(!0),t.scrollToHero&&document.getElementById("hero-stage")?.scrollIntoView({behavior:X()?"auto":"smooth",block:"start"})}function Ht(){const e=D(),t=C.meta,o=!!a.customFileName,n=t.sector_count||(C.sectors||[]).length||10,c=t.platform_count||Object.keys(C.platform_counts||{}).length||0;document.getElementById("hero-eyebrow").textContent=e.heroEyebrow(t.period,t.is_demo&&!o),document.getElementById("index-heading").innerHTML=`${s(e.heroTitlePrefix)}<span class="title-gold">${s(e.heroTitleAccent)}</span>`,document.getElementById("index-subtitle").textContent=e.indexSubtitle,document.getElementById("last-updated-chip").textContent=e.lastUpdated(t.last_updated,H(t.sample_size)),document.getElementById("hero-cta-explore-label").textContent=e.heroCtaExplore;const l=document.getElementById("hero-cta-sectors-label");l&&(l.textContent=e.heroCtaSectors(n));const i=document.getElementById("hero-cta-analyzer-label");i&&(i.textContent=e.heroCtaAnalyzer),["day","live","night"].forEach(S=>{const $=document.getElementById(`earth-btn-${S}`);$&&($.textContent=e.earthModes[S],$.classList.toggle("active",a.earthMode===S),$.setAttribute("aria-pressed",String(a.earthMode===S)))});const r=document.getElementById("earth-btn-reset");r&&(r.textContent=e.earthReset);const p=document.getElementById("earth-btn-zoom-in");p&&(p.setAttribute("aria-label",e.earthZoomIn),p.setAttribute("title",e.earthZoomIn));const u=document.getElementById("earth-btn-zoom-out");u&&(u.setAttribute("aria-label",e.earthZoomOut),u.setAttribute("title",e.earthZoomOut));const d=document.getElementById("earth-drag-hint");d&&(d.textContent=e.earthHint);const b=Number(t.jobs_with_salary||0);document.getElementById("hero-badge-count").innerHTML=`
      <div class="hero-tel-item">
        <span class="hero-tel-val gold num">${H(t.sample_size)}</span>
        <span class="hero-tel-lbl">${s(e.heroTelPostings)}</span>
      </div>
      ${b>0?`
      <span class="hero-tel-sep" aria-hidden="true"></span>
      <div class="hero-tel-item">
        <span class="hero-tel-val emerald num">${H(b)}</span>
        <span class="hero-tel-lbl">${s(e.heroTelSalaries)}</span>
      </div>`:`
      <span class="hero-tel-sep" aria-hidden="true"></span>
      <div class="hero-tel-item">
        <span class="hero-tel-val emerald num">${se.skills.length}</span>
        <span class="hero-tel-lbl">${s(e.heroTelSkills)}</span>
      </div>`}
      <span class="hero-tel-sep" aria-hidden="true"></span>
      <div class="hero-tel-item">
        <span class="hero-tel-val num">${String(t.country_count||n).padStart(2,"0")}</span>
        <span class="hero-tel-lbl">${s(t.is_global_market?a.lang==="ar"?"دولة مرصودة":"Countries":e.heroTelSectors)}</span>
      </div>
      ${c>0?`
      <span class="hero-tel-sep" aria-hidden="true"></span>
      <div class="hero-tel-item">
        <span class="hero-tel-val teal num">${String(c).padStart(2,"0")}</span>
        <span class="hero-tel-lbl">${s(e.heroTelPlatforms)}</span>
      </div>`:""}
    `;const m=document.getElementById("hero-region-bar"),y=C?.regions||[];if(m)if(y.length>0){m.classList.remove("hidden");const S=`
          <button type="button" class="hero-region-btn ${a.region==="all"?"active":""}" data-hero-region="all" style="--reg-col:#e2b963">
            <span class="hero-region-dot" aria-hidden="true"></span>
            <span>${s(e.allRegions)}</span>
            <span class="hero-region-cnt num">${H(t.sample_size)}</span>
          </button>`,$=y.map(h=>`
          <button type="button" class="hero-region-btn ${a.region===h.id?"active":""}" data-hero-region="${s(h.id)}" style="--reg-col:${h.color||"#e2b963"}">
            <span class="hero-region-dot" aria-hidden="true"></span>
            <span>${s(ke(h.id))}</span>
            <span class="hero-region-cnt num">${H(h.count)}</span>
          </button>`).join("");m.innerHTML=S+$}else m.classList.add("hidden"),m.innerHTML="";Dt(),K&&(Oe!==a.lang?Ge(!1):(typeof K.setMode=="function"&&K.setMode(a.earthMode),typeof K.setEvents=="function"&&K.setEvents(ht())));const f=a.summary.track_counts||{},L=Fe(a.summary,8).filter(S=>(f[S]||0)>0||ve(a.summary).length<=3),k=Object.fromEntries(He(a.summary).map(S=>[S.id,S]));document.getElementById("hero-track-bar").innerHTML=L.map(S=>{const $=a.summary.slices[`${S}|all`]?.skills?.[0],h=$&&j[$.id]?`${s(e.heroTopPrefix)} <bdi>${s(G(j[$.id]))}</bdi> <span class="num">(${R($.pct)}%)</span>`:"",T=a.track===S,g=k[S]?.color||"#e8c77b";return`
        <button type="button" class="hero-track-btn ${T?"active":""}" data-hero-track="${S}" style="--track-col:${g}">
          <span class="hero-track-id">
            <span class="hero-track-diamond" aria-hidden="true"></span>
            <span style="min-width:0">
              <span class="hero-track-name">${s(ye(S))}</span>
              <span class="hero-track-top">${h}</span>
            </span>
          </span>
          <span class="hero-track-count num">${H(f[S]||0)}</span>
        </button>
      `}).join("")}function bt(e,t){const o=D(),n=document.getElementById("constellation-readout"),c=j[e];if(!n||!c)return;const l=pe(c.category),i=t.skills.find(d=>d.id===c.id)||{pct:0,count:0},r=a.summary.skill_matrix[c.id],p=Fe(a.summary,6),u=p.map(d=>({tk:d,pct:r.by_track[d]?.pct||0})).sort((d,b)=>b.pct-d.pct)[0]||{tk:p[0]||"pmo",pct:0};n.innerHTML=`
      <div class="const-readout-box" style="--ro-col:${l.fg}">
        <div class="const-readout-head">
          <span class="const-readout-name">${s(G(c))}</span>
          <span class="const-readout-pct num">${R(i.pct)}%</span>
        </div>
        <div class="const-readout-alt">${s(pt(c))} · ${s(o.constDomLabel)} <strong style="color:${Y(u.tk)}">${s(ie(u.tk))}</strong></div>
        <div class="const-readout-splits">
          ${p.slice(0,4).map(d=>`
            <div class="const-split-pill">
              <span style="color:${Y(d)}">${s(ie(d))}</span>
              <strong class="num">${R(r.by_track[d]?.pct||0)}%</strong>
            </div>
          `).join("")}
        </div>
      </div>
    `}function Ot(e,t){const o=D();document.getElementById("constellation-kicker").textContent=o.constKicker,document.getElementById("constellation-title").textContent=o.constTitle,document.getElementById("constellation-sub").textContent=o.constSub;const n=Fe(a.summary,6);document.getElementById("constellation-legend").innerHTML=n.map(d=>`
      <button type="button" class="const-leg-btn ${a.track===d?"active":""}" data-const-hub="${d}" style="--leg-col:${Y(d)}">
        <span class="hero-track-diamond" style="width:7px;height:7px;--track-col:${Y(d)}" aria-hidden="true"></span>
        <span>${s(ie(d))}</span>
      </button>
    `).join("");const c=document.getElementById("constellation-svg-wrap"),l=window.innerWidth<=768,i=(t.length?t:e.skills).slice(0,l?7:9);if(!i.length||e.count===0){c.innerHTML=`<div class="empty-state">${s(o.noDataSlice)}</div>`,document.getElementById("constellation-readout").innerHTML="";return}const r=a.lang==="ar",p=I();if(l){const m=r?314:46,y=r?154:206,f=r?136:224,L=r?"end":"start",k=n.map((g,v)=>{const _=n.length===1?220:52+v/(n.length-1)*336;return{id:g,x:m,y:_,col:Y(g),label:ie(g)}}),S=i.map((g,v)=>{const _=j[g.id],w=a.summary.skill_matrix[g.id],B=i.length===1?440/2:44+v/(i.length-1)*352,M=10+g.pct/100*5,P=pe(_.category),x=G(_),E=x.length>18?`${x.slice(0,16)}…`:x;return{id:g.id,sk:_,pct:g.pct,x:y,y:B,r:M,cc:P,mat:w,shortLbl:E}}),$=[];for(const g of S)for(const v of k){const _=g.mat.by_track[v.id]?.pct||0;if(_<15)continue;const w=(.14+_/100*.44).toFixed(2),B=(.9+_/100*2).toFixed(2),M=(v.x+g.x)*.5,P=r?v.x-18:v.x+18,x=r?g.x+g.r:g.x-g.r,E=`M ${P} ${v.y} C ${M} ${v.y}, ${M} ${g.y}, ${x} ${g.y}`,A=a.selectedSkillId===g.id||a.track===v.id;$.push(`<path class="const-arc ${A?"is-selected-arc":""}" data-arc-skill="${g.id}" data-arc-hub="${v.id}" d="${E}" stroke="${v.col}" stroke-opacity="${A?Math.min(.88,Number(w)+.25):w}" stroke-width="${A?(Number(B)+.5).toFixed(2):B}" />`)}const h=k.map(g=>{const v=a.summary.track_counts[g.id]||0,_=a.track===g.id;return`
          <g class="const-hub" data-const-hub="${g.id}" tabindex="0" role="button" aria-label="${s(ye(g.id))}">
            <circle class="hub-halo" cx="${g.x}" cy="${g.y}" r="${_?24:20}" fill="${g.col}" opacity="${_?.22:.12}" />
            <polygon points="${g.x},${g.y-16} ${g.x+16},${g.y} ${g.x},${g.y+16} ${g.x-16},${g.y}" fill="${p.hubFill}" stroke="${g.col}" stroke-width="${_?2.2:1.7}" />
            <text x="${g.x}" y="${g.y+3.5}" text-anchor="middle" fill="${p.primary}" font-size="9.5" font-weight="800" font-family="var(--font-mono)">${v}</text>
            <text x="${g.x}" y="${g.y-22}" text-anchor="middle" fill="${g.col}" font-size="11.5" font-weight="700">${s(g.label)}</text>
          </g>
        `}).join(""),T=S.map(g=>{const v=a.selectedSkillId===g.id;return`
          <g class="const-node ${v?"selected":""}" data-const-skill="${g.id}" tabindex="0" role="button" aria-label="${s(G(g.sk))} ${R(g.pct)}%">
            ${v?`<circle cx="${g.x}" cy="${g.y}" r="${g.r+5}" fill="none" stroke="${p.gold}" stroke-width="1.3" stroke-dasharray="3 3" />`:""}
            <circle class="node-core" cx="${g.x}" cy="${g.y}" r="${g.r}" fill="${p.nodeFill}" stroke="${v?p.primary:g.cc.fg}" stroke-width="${v?2.2:1.7}" />
            <text x="${g.x}" y="${g.y+3.5}" text-anchor="middle" fill="${p.primary}" font-size="10.5" font-weight="700" font-family="var(--font-mono)">${Math.round(g.pct)}</text>
            <text class="node-label" x="${f}" y="${g.y+4}" text-anchor="${L}" fill="${v?p.primary:p.secondary}" font-size="12" font-weight="${v?700:500}">${s(g.shortLbl)}</text>
          </g>
        `}).join("");c.innerHTML=`
        <svg class="constellation-svg constellation-svg-mobile" id="constellation-svg" viewBox="0 0 360 440" aria-label="${s(o.constTitle)}">
          <rect width="360" height="440" fill="transparent" />
          <g class="const-arcs-layer">${$.join("")}</g>
          <g class="const-hubs-layer">${h}</g>
          <g class="const-nodes-layer">${T}</g>
        </svg>
      `}else{const m=n.length<=1?0:520,y=(760-m)/2,f=n.map((h,T)=>{const g=n.length===1?380:y+T/(n.length-1)*m,v=n.length===1?0:T/(n.length-1)*2-1,_=66-(1-v*v)*16;return{id:h,x:g,y:_,col:Y(h),label:ie(h)}}),L=i.map((h,T)=>{const g=j[h.id],v=a.summary.skill_matrix[h.id],B=i.length===1?760/2:80+T/(i.length-1)*600,M=i.length===1?0:T/(i.length-1)*2-1,P=216-(1-M*M)*28+(T%2===0?-8:10),x=7+h.pct/100*8,E=pe(g.category),A=G(g).length>17?`${G(g).slice(0,15)}…`:G(g);return{id:h.id,sk:g,pct:h.pct,x:B,y:P,r:x,cc:E,mat:v,shortLbl:A}}),k=[];for(const h of L)for(const T of f){const g=h.mat.by_track[T.id]?.pct||0;if(g<18)continue;const v=(.11+g/100*.42).toFixed(2),_=(.7+g/100*2.1).toFixed(2),w=(T.y+h.y)*.5,B=`M ${T.x} ${T.y+18} C ${T.x} ${w}, ${h.x} ${w}, ${h.x} ${h.y-h.r}`,M=a.selectedSkillId===h.id||a.track===T.id;k.push(`<path class="const-arc ${M?"is-selected-arc":""}" data-arc-skill="${h.id}" data-arc-hub="${T.id}" d="${B}" stroke="${T.col}" stroke-opacity="${M?Math.min(.86,Number(v)+.25):v}" stroke-width="${M?(Number(_)+.5).toFixed(2):_}" />`)}const S=f.map(h=>{const T=a.summary.track_counts[h.id]||0,g=a.track===h.id;return`
          <g class="const-hub" data-const-hub="${h.id}" tabindex="0" role="button" aria-label="${s(ye(h.id))}">
            <circle class="hub-halo" cx="${h.x}" cy="${h.y}" r="${g?32:27}" fill="${h.col}" opacity="${g?.22:.12}" />
            <polygon points="${h.x},${h.y-20} ${h.x+20},${h.y} ${h.x},${h.y+20} ${h.x-20},${h.y}" fill="${p.hubFill}" stroke="${h.col}" stroke-width="${g?2.5:1.8}" />
            <text x="${h.x}" y="${h.y+4}" text-anchor="middle" fill="${p.primary}" font-size="12" font-weight="800" font-family="var(--font-mono)">${T}</text>
            <text x="${h.x}" y="${h.y-27}" text-anchor="middle" fill="${h.col}" font-size="15" font-weight="700">${s(h.label)}</text>
          </g>
        `}).join(""),$=L.map((h,T)=>{const g=a.selectedSkillId===h.id,v=T%2===0?h.y+h.r+17:h.y+h.r+31;return`
          <g class="const-node ${g?"selected":""}" data-const-skill="${h.id}" tabindex="0" role="button" aria-label="${s(G(h.sk))} ${R(h.pct)}%">
            ${g?`<circle cx="${h.x}" cy="${h.y}" r="${h.r+6}" fill="none" stroke="${p.gold}" stroke-width="1.4" stroke-dasharray="3 3" />`:""}
            <circle cx="${h.x}" cy="${h.y}" r="${h.r+3}" fill="${h.cc.fg}" opacity="${g?.24:.12}" />
            <circle class="node-core" cx="${h.x}" cy="${h.y}" r="${h.r}" fill="${p.nodeFill}" stroke="${g?p.primary:h.cc.fg}" stroke-width="${g?2.4:1.9}" />
            <text x="${h.x}" y="${h.y+4}" text-anchor="middle" fill="${p.primary}" font-size="15" font-weight="700" font-family="var(--font-mono)">${Math.round(h.pct)}</text>
            <text class="node-label" x="${h.x}" y="${v}" text-anchor="middle" fill="${g?p.primary:p.secondary}" font-size="15">${s(h.shortLbl)}</text>
          </g>
        `}).join("");c.innerHTML=`
        <svg class="constellation-svg" id="constellation-svg" viewBox="0 0 760 296" aria-label="${s(o.constTitle)}">
          <defs>
            <radialGradient id="constGlow" cx="50%" cy="35%" r="60%">
              <stop offset="0%" stop-color="${p.glowStop}" stop-opacity="${p.glowOp}" />
              <stop offset="100%" stop-color="${p.glowEnd}" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="760" height="296" fill="url(#constGlow)" />
          <ellipse cx="380" cy="146" rx="330" ry="102" fill="none" stroke="${p.orbitGold}" stroke-dasharray="3 7" />
          <ellipse cx="380" cy="146" rx="220" ry="66" fill="none" stroke="${p.orbitEmerald}" stroke-dasharray="2 6" />
          <line x1="65" y1="66" x2="695" y2="66" stroke="${p.gridFaint}" />
          <g class="const-arcs-layer">${k.join("")}</g>
          <g class="const-hubs-layer">${S}</g>
          <g class="const-nodes-layer">${$}</g>
        </svg>
      `}const u=a.hoveredSkillId&&j[a.hoveredSkillId]?a.hoveredSkillId:a.selectedSkillId||i[0].id;bt(u,e),Fa(e),ma()}function Fa(e){const t=document.getElementById("constellation-svg");if(!t)return;const o=()=>{t.classList.remove("has-focus"),t.querySelectorAll(".is-lit").forEach(n=>n.classList.remove("is-lit")),a.hoveredSkillId=null,a.selectedSkillId&&bt(a.selectedSkillId,e)};t.querySelectorAll(".const-node").forEach(n=>{const c=n.dataset.constSkill,l=()=>{o(),t.classList.add("has-focus"),n.classList.add("is-lit"),t.querySelectorAll(`.const-arc[data-arc-skill="${c}"]`).forEach(i=>{i.classList.add("is-lit");const r=t.querySelector(`.const-hub[data-const-hub="${i.dataset.arcHub}"]`);r&&r.classList.add("is-lit")}),a.hoveredSkillId=c,bt(c,e)};n.addEventListener("mouseenter",l),n.addEventListener("focus",l),n.addEventListener("mouseleave",o),n.addEventListener("blur",o)}),t.querySelectorAll(".const-hub").forEach(n=>{const c=n.dataset.constHub,l=()=>{o(),t.classList.add("has-focus"),n.classList.add("is-lit"),t.querySelectorAll(`.const-arc[data-arc-hub="${c}"]`).forEach(i=>{i.classList.add("is-lit");const r=t.querySelector(`.const-node[data-const-skill="${i.dataset.arcSkill}"]`);r&&r.classList.add("is-lit")})};n.addEventListener("mouseenter",l),n.addEventListener("focus",l),n.addEventListener("mouseleave",o),n.addEventListener("blur",o)})}function Pa(e){const t=document.getElementById("home-highlights-grid");if(!t)return;const o=D(),n=a.lang==="ar",c=a.region!=="all"?ke(a.region):a.lang==="ar"?"العالم (الكل)":"Global (All)",l=a.summary?.top_job_titles||C?.top_job_titles||[],i=a.track==="all"?l:l.filter(g=>g.track===a.track),r=(i.length?i:l).slice(0,6),p=Math.max(1,...r.map(g=>g.count||0)),u=a.summary?.education_counts,d=u&&Object.keys(u).length>0,b=d?u:C?.education_counts||{},m=["Bachelor's Degree","Bachelor's (Master's/MBA Pref.)","Master's / MBA","Diploma / Associate","Master's / PhD"],y=Object.entries(b).filter(([g,v])=>g!=="Unspecified"&&v>0).sort((g,v)=>v[1]-g[1]||m.indexOf(g[0])-m.indexOf(v[0])),f=y.reduce((g,[,v])=>g+v,0),L={"Bachelor's Degree":"#10b981","Bachelor's (Master's/MBA Pref.)":"#e2b963","Master's / MBA":"#5ec8e5","Diploma / Associate":"#f59e0b","Master's / PhD":"#a78bfa"},k=a.summary?.region_top_certs&&a.summary.region_top_certs.length?a.summary.region_top_certs.slice(0,4).map(g=>({name:g.name,count:g.count})):(C?.cross_sector_matrix?.raw_certs||[]).slice(0,4).map(g=>({name:g.name,count:g.total||0})),S=r.map((g,v)=>{const _=Y(g.track),w=Math.max(8,Math.round((g.count||0)/p*100)),B=g.median_usd_year?`<span class="home-sal-tag num">$${Math.round(g.median_usd_year/1e3)}K</span>`:"";return`
        <div class="home-title-row">
          <div class="home-title-top">
            <span class="home-rank num">0${v+1}</span>
            <button type="button" class="home-title-btn" data-title-dir="${s(g.title)}"><bdi>${s(g.title)}</bdi></button>
            <span class="home-row-val num">${H(g.count)}</span>
          </div>
          <div class="home-title-meta">
            <span class="sector-mini-tag" style="border-color:${_}55;color:${I().tagText}">${s(ie(g.track))}</span>
            ${B}
          </div>
          <div class="home-mini-track"><div class="home-mini-fill" style="width:${w}%;background:${_}"></div></div>
        </div>
      `}).join(""),$=y.length?y.map(([g,v])=>{const _=f>0?Math.round(v/f*1e3)/10:0,w=L[g]||"#34d399",B=a.lang==="ar"&&Et[g]||g;return`
            <div class="home-edu-row">
              <div class="home-edu-head">
                <span class="home-edu-name"><span class="home-edu-dot" style="background:${w}" aria-hidden="true"></span>${s(B)}</span>
                <span class="home-edu-stat num"><strong>${R(_)}%</strong> <span>(${H(v)})</span></span>
              </div>
              <div class="home-mini-track"><div class="home-mini-fill" style="width:${Math.max(4,Math.min(100,_))}%;background:${w}"></div></div>
            </div>
          `}).join(""):`<p class="card-caption">${s(o.homeEduEmpty)}</p>`,h=d?o.homeTopEduSub(H(f),c):o.homeTopEduGlobalSub(H(f)),T=k.length?`<div class="home-certs-strip">
           <span class="home-certs-lbl">${s(o.homeTopCertsLbl)}</span>
           <div class="home-certs-pills">
             ${k.map(g=>`<span class="home-cert-pill"><bdi>${s(g.name)}</bdi> <strong class="num">${H(g.count)}</strong></span>`).join("")}
           </div>
         </div>`:"";t.innerHTML=`
      <article class="card home-hl-card">
        <div class="home-hl-head">
          <div>
            <span class="section-kicker">${s(o.homeTopTitlesKicker)}</span>
            <h2 class="home-hl-title">${s(o.homeTopTitlesTitle)}</h2>
            <p class="card-caption home-hl-sub">${s(o.homeTopTitlesSub(c))}</p>
          </div>
        </div>
        <div class="home-title-list">${S||'<p class="card-caption">—</p>'}</div>
      </article>

      <article class="card home-hl-card">
        <div class="home-hl-head">
          <div>
            <span class="section-kicker">${s(o.homeTopEduKicker)}</span>
            <h2 class="home-hl-title">${s(o.homeTopEduTitle)}</h2>
            <p class="card-caption home-hl-sub">${s(h)}</p>
          </div>
        </div>
        <div class="home-edu-list" style="direction:${n?"rtl":"ltr"}">${$}</div>
        ${T}
      </article>
    `}function J(){const e=D(),t=a.summary.meta,o=Pt(),n=Ze(o),c=a.summary.gaps[a.track]||{n_junior:0,n_mid:0,items:[]},l=a.lang==="ar";(!a.selectedSkillId||!n.some(F=>F.id===a.selectedSkillId))&&(a.selectedSkillId=n.length?n[0].id:o.skills[0]?.id||null);const i=C.meta;Ht();const r=o.skills.filter(F=>j[F.id]?.category==="tools"),p=r[0],u=r.slice(0,6),d=Math.max(1,...u.map(F=>F.pct)),b=c.items.find(F=>a.category==="all"||j[F.id]?.category===a.category)||c.items[0],m=o.skills.find(F=>F.id==="applied_ai")||{pct:0,count:0},y=o.skills.find(F=>F.id==="power_automate")||{pct:0,count:0},f=i.sample_size||t.sample_size||1,L=Ye()||a.track!=="all"||a.expBand!=="all",k=Math.min(1,o.count/f),S=2*Math.PI*17,$=(S*(1-k)).toFixed(2),T=!a.customFileName&&(!!i.is_live_market||!!i.is_curated_snapshot)?e.kpiSampleSubV3(H(i.sample_size),L):e.kpiSampleSub(H(i.sample_size),H(i.duplicates_removed)),g=a.summary.skill_matrix?.applied_ai?.by_exp||{},v=["0-2","3-5","5+"].map(F=>g[F]?.pct||0),_=Math.max(10,...v),w=[6,39,72],B=v.map((F,q)=>({x:w[q],y:27-F/_*21})),M=B.map(F=>`${F.x},${F.y.toFixed(1)}`).join(" "),P=`6,29 ${M} 72,29`,x=I();document.getElementById("kpi-grid").innerHTML=`
      <div class="kpi-card" style="--kpi-accent:${x.gold}">
        <div class="kpi-head">
          <span class="kpi-label">${s(e.kpiSample)}</span>
        </div>
        <div class="kpi-main-row">
          <span class="kpi-value accent num" id="kpi-val-sample">${H(o.count)}</span>
          <svg class="kpi-ring-svg" viewBox="0 0 44 44" aria-hidden="true">
            <circle cx="22" cy="22" r="17" fill="none" stroke="${x.ringTrack}" stroke-width="4" />
            <circle cx="22" cy="22" r="17" fill="none" stroke="${x.gold}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${S.toFixed(2)}" stroke-dashoffset="${$}" transform="rotate(-90 22 22)" />
          </svg>
        </div>
        <span class="kpi-sub">${s(T)}</span>
      </div>

      <div class="kpi-card" style="--kpi-accent:${x.emerald}">
        <div class="kpi-head">
          <span class="kpi-label">${s(e.kpiTopTool)}</span>
        </div>
        <div class="kpi-main-row">
          <span class="kpi-value compact-text"><bdi>${p&&o.count?s(G(j[p.id])):"—"}</bdi></span>
          <div class="kpi-micro-bars" aria-hidden="true">
            ${u.map((F,q)=>`<span class="kpi-micro-bar ${q>0?"dim":""}" style="height:${Math.max(4,Math.round(F.pct/d*28))}px" title="${s(G(j[F.id]))}: ${R(F.pct)}%"></span>`).join("")}
          </div>
        </div>
        <div>
          <span class="kpi-sub">${p&&o.count?`<strong class="num">${R(p.pct)}%</strong> · ${s(e.kpiMentions(H(p.count),H(o.count)))}`:"—"}</span>
          <span class="kpi-mini-meter"><span class="kpi-mini-meter-fill" style="width:${p&&o.count?p.pct:0}%"></span></span>
        </div>
      </div>

      <div class="kpi-card" style="--kpi-accent:${x.gold}">
        <div class="kpi-head">
          <span class="kpi-label">${s(e.kpiTopJump)}</span>
        </div>
        <div class="kpi-main-row">
          <span class="kpi-value compact-text"><bdi>${b&&b.delta_pp>0?s(G(j[b.id])):"—"}</bdi></span>
          <span class="kpi-delta-badge" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
              <polyline points="17 6 23 6 23 12"></polyline>
            </svg>
          </span>
        </div>
        <span class="kpi-sub">${b&&b.delta_pp>0?`<strong class="num">+${R(b.delta_pp)} pp</strong> · ${s(e.kpiTopJumpSub(ye(a.track)))}`:"—"}</span>
      </div>

      <div class="kpi-card" style="--kpi-accent:${x.teal}">
        <div class="kpi-head">
          <span class="kpi-label">${s(e.kpiAiAuto)}</span>
        </div>
        <div class="kpi-main-row">
          <span class="kpi-value teal num" id="kpi-val-ai">${R(m.pct)}%</span>
          <svg class="kpi-spark-svg" viewBox="0 0 78 32" aria-hidden="true">
            <defs>
              <linearGradient id="aiSparkGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="${x.teal}" stop-opacity="0.34" />
                <stop offset="100%" stop-color="${x.teal}" stop-opacity="0.02" />
              </linearGradient>
            </defs>
            <polygon points="${P}" fill="url(#aiSparkGrad)" />
            <polyline points="${M}" fill="none" stroke="${x.teal}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            ${B.map((F,q)=>`<circle cx="${F.x}" cy="${F.y.toFixed(1)}" r="${q===2?3:2.1}" fill="${q===2?x.tealTip:x.teal}" />`).join("")}
          </svg>
        </div>
        <div>
          <span class="kpi-sub">${e.kpiAiAutoSub(R(y.pct))}</span>
          <span class="kpi-mini-meter"><span class="kpi-mini-meter-fill" style="width:${m.pct}%;background:linear-gradient(${l?"270deg":"90deg"},${x.tealDeep},${x.teal})"></span></span>
        </div>
      </div>
    `,Bt("kpi-val-sample",ut.count,o.count,"",!1),Bt("kpi-val-ai",ut.aiPct,m.pct,"%",!0),ut={count:o.count,aiPct:m.pct},Pa(o),qt(),Gt(),Ot(o,n),document.getElementById("lbl-track").textContent=e.lblTrack,document.getElementById("lbl-exp").textContent=e.lblExp,document.getElementById("lbl-cat-sr").textContent=e.allCategories;const E=ve(a.summary);a.track!=="all"&&!E.includes(a.track)&&(a.track="all"),document.getElementById("track-pills").innerHTML=["all",...E].map(F=>{const q=F==="all"?"":`<span class="dot" style="width:6px;height:6px;background:${Y(F)}"></span>`;return`<button type="button" class="pill ${a.track===F?"active":""}" data-track="${F}">${q}${s(F==="all"?e.tracks.all:ie(F))}</button>`}).join("");const A=document.getElementById("exp-filter-group"),z=a.chartView==="gap"||a.chartView==="matrix";A.classList.toggle("is-disabled",z),A.title=z?e.expHintGap:"",document.getElementById("exp-pills").innerHTML=["all","0-2","3-5","5+"].map(F=>`<button type="button" class="pill ${a.expBand===F?"active":""}" data-exp="${F}">${s(e.exps[F])}</button>`).join("");const Z=document.getElementById("category-select");Z.innerHTML=`<option value="all">${s(e.allCategories)}</option>`+se.categories.map(F=>`<option value="${F.id}" ${a.category===F.id?"selected":""}>${s(Ce(F))}</option>`).join("");const de=document.getElementById("dims-filter-row"),ae=(C.regions||[]).length>1,ue=!a.customFileName&&(C.sectors||[]).length>0;if(de){const F=document.getElementById("region-select")?.closest(".dim-select-wrap"),q=document.getElementById("sector-select")?.closest(".dim-select-wrap"),ne=document.getElementById("city-select")?.closest(".dim-select-wrap"),ee=document.getElementById("platform-select")?.closest(".dim-select-wrap");if(F&&F.classList.toggle("hidden",!ae||!!a.customFileName),[q,ne,ee].forEach(W=>{W&&W.classList.toggle("hidden",!ue)}),ae&&!a.customFileName){const W=document.getElementById("lbl-region");W&&(W.textContent=e.lblRegion);const te=document.getElementById("region-select");te&&(te.innerHTML=`<option value="all">${s(e.allRegions)} (${C.meta.sample_size})</option>`+(C.regions||[]).map(ge=>`<option value="${s(ge.id)}" ${a.region===ge.id?"selected":""}>${s(ke(ge.id))} (${ge.count})</option>`).join(""))}if(ue){document.getElementById("lbl-sector").textContent=e.lblSector,document.getElementById("lbl-city").textContent=e.lblCity,document.getElementById("lbl-platform").textContent=e.lblPlatform;const W=document.getElementById("sector-select");W.innerHTML=`<option value="all">${s(e.allSectors)} (${(C.sectors||[]).length})</option>`+(C.sectors||[]).map(le=>`<option value="${s(le.id)}" ${a.sector===le.id?"selected":""}>${s(a.lang==="ar"?le.name_ar:le.name_en)} (${le.count})</option>`).join("");const te=Object.entries(C.city_counts||{}),ge=document.getElementById("city-select");ge.innerHTML=`<option value="all">${s(e.allCities)} (${te.length})</option>`+te.map(([le,De])=>`<option value="${s(le)}" ${a.city===le?"selected":""}>${s($e(le))} (${De})</option>`).join("");const oe=Object.entries(C.platform_counts||{}),it=document.getElementById("platform-select");it.innerHTML=`<option value="all">${s(e.allPlatforms)} (${oe.length})</option>`+oe.map(([le,De])=>`<option value="${s(le)}" ${a.platform===le?"selected":""}>${s(le)} (${De})</option>`).join("")}const N=document.getElementById("active-filter-pill"),Q=document.getElementById("clear-dim-filters-btn"),O=Ye();if(N&&(N.classList.toggle("hidden",!O),O)){const W=[];a.region!=="all"&&W.push(ke(a.region)),a.sector!=="all"&&W.push(Ft(a.sector,!0)),a.city!=="all"&&W.push($e(a.city)),a.platform!=="all"&&W.push(a.platform),N.textContent=`${W.join(" · ")} | ${e.activeFilterCount(a.summary.meta.sample_size)}`}Q&&(Q.classList.toggle("hidden",!O),Q.textContent=e.clearDimFilters)}const U={frequency:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><path d="M4 6h16M4 12h11M4 18h7"/></svg>',gap:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><circle cx="6" cy="8" r="2.5"/><circle cx="18" cy="8" r="2.5" fill="currentColor"/><line x1="8.5" y1="8" x2="15.5" y2="8"/><circle cx="9" cy="16" r="2.5"/><circle cx="16" cy="16" r="2.5" fill="currentColor"/><line x1="11.5" y1="16" x2="13.5" y2="16"/></svg>',matrix:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',table:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="9" y1="10" x2="9" y2="20"/></svg>'};document.getElementById("view-pills").innerHTML=["frequency","gap","matrix","table"].map(F=>`<button type="button" class="pill ${a.chartView===F?"active":""}" data-view="${F}">${U[F]}<span>${s(e.views[F])}</span></button>`).join("");const be=document.getElementById("viz-title"),_e=document.getElementById("viz-caption"),Ae=document.getElementById("viz-legend"),Ee=document.getElementById("viz-body"),St=document.getElementById("gap-sort-wrap"),aa=document.getElementById("table-search-wrap"),nt=document.getElementById("show-more-wrap");if(St.classList.add("hidden"),aa.classList.add("hidden"),nt.classList.add("hidden"),o.count===0&&a.chartView!=="gap"&&a.chartView!=="matrix")be.textContent=e.vizFreqTitle,_e.textContent="",Ae.innerHTML="",Ee.innerHTML=`<div class="empty-state">${s(e.noDataSlice)}</div>`;else if(a.chartView==="frequency"){be.textContent=e.vizFreqTitle,_e.textContent=e.vizFreqCap,Ae.innerHTML=se.categories.map(q=>{const ne=pe(q.id);return`<span class="legend-item"><span class="dot" style="background:${ne.fg};box-shadow:0 0 8px ${ne.glow}"></span>${s(Ce(q))}</span>`}).join("");const F=a.showAllBars?n:n.slice(0,14);Ee.innerHTML=`<div class="bar-list">${F.map((q,ne)=>{const ee=j[q.id],N=pe(ee.category),Q=a.selectedSkillId===q.id,O=q.count>0?Math.max(q.pct,2.5):0,W=l?N.gradRtl:N.grad,te=String(ne+1).padStart(2,"0");return`
          <button type="button" class="bar-row ${Q?"selected":""}" data-skill-id="${ee.id}">
            <span class="bar-rank num">${te}</span>
            <span class="bar-name">
              <span class="dot" style="background:${N.fg}"></span>
              <span class="label-txt"><bdi>${s(G(ee))}</bdi></span>
            </span>
            <span class="bar-track">
              <span class="bar-fill ${q.count===0?"is-zero":""}" style="width:${O}%;background:${W};--bar-glow:${N.glow}"></span>
            </span>
            <span class="bar-stat">
              <span class="bar-pct num">${R(q.pct)}%</span>
              <span class="bar-cnt num">(${q.count})</span>
            </span>
          </button>
        `}).join("")}</div>`,n.length>14&&(nt.classList.remove("hidden"),document.getElementById("show-more-btn").textContent=a.showAllBars?e.showTop:e.showAll(n.length))}else if(a.chartView==="gap"){be.textContent=e.vizGapTitle,_e.textContent=e.vizGapCap(c.n_junior,c.n_mid),St.classList.remove("hidden"),St.innerHTML=`
        <button type="button" class="pill ${a.gapMode==="rising"?"active":""}" data-gap-mode="rising">${s(e.gapRising)}</button>
        <button type="button" class="pill ${a.gapMode==="baseline"?"active":""}" data-gap-mode="baseline">${s(e.gapBaseline)}</button>
      `,Ae.innerHTML=`
        <span class="legend-item"><span class="dot dot-hollow"></span>${s(e.legendJr)}</span>
        <span class="legend-item"><span class="dot" style="background:${x.emerald}"></span>${s(e.legendRise)}</span>
        <span class="legend-item"><span class="dot" style="background:${x.copper}"></span>${s(e.legendDrop)}</span>
      `;const q=[...c.items.filter(N=>a.category==="all"||j[N.id]?.category===a.category)].sort((N,Q)=>a.gapMode==="rising"?Q.delta_pp-N.delta_pp||Q.mid_pct-N.mid_pct:N.delta_pp-Q.delta_pp||Q.junior_pct-N.junior_pct),ne=a.showAllBars?q:q.slice(0,14),ee=`
        <div class="dumbbell-scale" aria-hidden="true">
          <span></span>
          <div class="dumbbell-scale-ticks"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>
          <span></span>
        </div>
      `;Ee.innerHTML=`${ee}<div class="bar-list">${ne.map(N=>{const Q=j[N.id],O=pe(Q.category),W=N.delta_pp>0?"+":"",te=N.delta_pp>2,ge=N.delta_pp<-2,oe=te?"pos":ge?"neg":"",it=te?x.emerald:ge?x.copper:x.neutral,le=a.selectedSkillId===N.id,De=8+Math.max(0,Math.min(100,N.junior_pct))/100*284,sa=8+Math.max(0,Math.min(100,N.mid_pct))/100*284;return`
          <button type="button" class="gap-row ${le?"selected":""}" data-skill-id="${Q.id}">
            <span class="bar-name">
              <span class="dot" style="background:${O.fg}"></span>
              <span class="label-txt"><bdi>${s(G(Q))}</bdi></span>
            </span>
            <span class="dumbbell-wrap">
              <svg class="dumbbell-svg" viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true">
                <line x1="8" y1="13" x2="292" y2="13" stroke="${x.dbTrack}" stroke-width="1.5" />
                <line x1="79" y1="6" x2="79" y2="20" stroke="${x.dbTick}" stroke-width="1" />
                <line x1="150" y1="6" x2="150" y2="20" stroke="${x.dbTick}" stroke-width="1" />
                <line x1="221" y1="6" x2="221" y2="20" stroke="${x.dbTick}" stroke-width="1" />
                <line class="db-shaft" x1="${De.toFixed(1)}" y1="13" x2="${sa.toFixed(1)}" y2="13" stroke="${it}" stroke-width="3.2" stroke-linecap="round" />
                <circle cx="${De.toFixed(1)}" cy="13" r="4.5" fill="${x.dotHollowFill}" stroke="${x.dotHollowStroke}" stroke-width="2" />
                <circle cx="${sa.toFixed(1)}" cy="13" r="5.2" fill="${it}" stroke="${x.dotPeakStroke}" stroke-width="1.3" />
              </svg>
              <span class="dumbbell-meta">
                <span class="num">${s(e.jrShort)}: ${R(N.junior_pct)}% → ${s(e.midShort)}: ${R(N.mid_pct)}%</span>
              </span>
            </span>
            <span class="delta-pill ${oe} num">${W}${R(N.delta_pp)} pp</span>
          </button>
        `}).join("")}</div>`,q.length>14&&(nt.classList.remove("hidden"),document.getElementById("show-more-btn").textContent=a.showAllBars?e.showTop:e.showAll(q.length))}else if(a.chartView==="matrix"){be.textContent=e.vizMatrixTitle,_e.textContent=e.vizMatrixCap,Ae.innerHTML=`
        <span class="legend-item"><span class="dot" style="background:${x.legendLow};border:1px solid ${x.legendBorder}"></span>${s(e.matrixLegendLow)}</span>
        <span class="legend-item"><span class="dot" style="background:${x.legendHigh}"></span>${s(e.matrixLegendHigh)}</span>
        <span class="legend-item"><span class="dot" style="border-radius:2px;background:${x.legendPeakBg};border:1px solid ${x.legendPeakBorder}"></span>${s(e.matrixLegendPeak)}</span>
      `;const F=Ze(a.summary.slices["all|all"]),q=a.showAllBars?F:F.slice(0,14),ne=Fe(a.summary,6);Ee.innerHTML=`
        ${Rt()}
        <div class="matrix-scroll">
          <table class="matrix-table">
            <thead>
              <tr>
                <th>${s(e.thSkill)}</th>
                ${ne.map(ee=>`<th><span class="matrix-th-dot" style="background:${Y(ee)}"></span>${s(ie(ee))}</th>`).join("")}
                <th>${s(e.thOverall)}</th>
              </tr>
            </thead>
            <tbody>
              ${q.map(ee=>{const N=j[ee.id],Q=pe(N.category),O=a.summary.skill_matrix[ee.id],W=ne.map(oe=>({tk:oe,...O.by_track[oe]||{count:0,pct:0}})),te=Math.max(...W.map(oe=>oe.pct));return`
                  <tr class="matrix-row ${a.selectedSkillId===N.id?"selected":""}" data-skill-id="${N.id}">
                    <td><span class="dot" style="background:${Q.fg};margin-inline-end:8px"></span>${s(G(N))}</td>
                    ${W.map(oe=>`
                      <td class="heat-cell num ${oe.pct===te&&te>0?"is-peak":""}" style="background:${Sa(oe.tk,oe.pct)}" title="${s(ye(oe.tk))}: ${R(oe.pct)}% (${oe.count})">
                        ${R(oe.pct)}%
                      </td>
                    `).join("")}
                    <td class="heat-cell heat-cell-all num">${R(ee.pct)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `,F.length>14&&(nt.classList.remove("hidden"),document.getElementById("show-more-btn").textContent=a.showAllBars?e.showTop:e.showAll(F.length))}else{be.textContent=e.vizTableTitle,_e.textContent=e.vizTableCap,Ae.innerHTML="",aa.classList.remove("hidden");const F=document.getElementById("table-search-input");F.placeholder=e.searchPlaceholder,F.value!==a.tableSearch&&(F.value=a.tableSearch);const q=Object.fromEntries(c.items.map(O=>[O.id,O])),ne=ce(a.tableSearch),ee=n.map(O=>{const W=j[O.id],te=q[O.id]||{junior_pct:0,mid_pct:0,delta_pp:0};return{...O,sk:W,junior_pct:te.junior_pct,mid_pct:te.mid_pct,delta_pp:te.delta_pp}}).filter(O=>ne?ce(O.sk.name_en).includes(ne)||ce(O.sk.name_ar).includes(ne)||O.sk.aliases.some(W=>ce(W).includes(ne)):!0),N=a.sortDir==="asc"?1:-1;ee.sort((O,W)=>a.sortBy==="name"?N*G(O.sk).localeCompare(G(W.sk)):N*((O[a.sortBy]||0)-(W[a.sortBy]||0))),document.getElementById("table-count-caption").textContent=e.rowsCount(ee.length);const Q=O=>a.sortBy===O?a.sortDir==="desc"?"↓":"↑":"";Ee.innerHTML=ee.length===0?`<div class="empty-state">${s(e.noDataSlice)}</div>`:`${Rt()}
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th><button type="button" class="sort-btn" data-sort="name">${s(e.thSkill)} ${Q("name")}</button></th>
                  <th>${s(e.thCat)}</th>
                  <th><button type="button" class="sort-btn" data-sort="count">${s(e.thCount)} ${Q("count")}</button></th>
                  <th><button type="button" class="sort-btn" data-sort="pct">${s(e.thPct)} ${Q("pct")}</button></th>
                  <th><button type="button" class="sort-btn" data-sort="junior_pct">${s(e.thJr)} ${Q("junior_pct")}</button></th>
                  <th><button type="button" class="sort-btn" data-sort="mid_pct">${s(e.thMid)} ${Q("mid_pct")}</button></th>
                  <th><button type="button" class="sort-btn" data-sort="delta_pp">${s(e.thDelta)} ${Q("delta_pp")}</button></th>
                </tr>
              </thead>
              <tbody>
                ${ee.map(O=>{const W=pe(O.sk.category),te=O.delta_pp>0?"+":"",ge=O.delta_pp>2?x.emeraldPos:O.delta_pp<-2?x.copperNeg:"var(--ink-muted)";return`
                    <tr data-skill-id="${O.sk.id}" class="${a.selectedSkillId===O.sk.id?"selected":""}">
                      <td><strong>${s(G(O.sk))}</strong></td>
                      <td><span class="cat-badge" style="color:${W.fg};background:${W.bg};border-color:${W.border}">${s(Ce(Ve[O.sk.category]))}</span></td>
                      <td class="num">${O.count}</td>
                      <td class="num">
                        <span class="tbl-pct-cell">
                          <span class="tbl-micro-track"><span class="tbl-micro-fill" style="width:${O.pct}%;background:${W.fg}"></span></span>
                          <strong>${R(O.pct)}%</strong>
                        </span>
                      </td>
                      <td class="num">${R(O.junior_pct)}%</td>
                      <td class="num">${R(O.mid_pct)}%</td>
                      <td class="num" style="color:${ge};font-weight:700">${te}${R(O.delta_pp)}</td>
                    </tr>
                  `}).join("")}
              </tbody>
            </table>
          </div>`}pa(),Da(o),Ha(o,c),Oa()}function ja(e,t){const l=Fe(a.summary,6),i=Math.max(3,l.length),r=l.map((y,f)=>{const L=-Math.PI/2+2*Math.PI*f/i,k=120+Math.cos(L)*72,S=90+Math.sin(L)*68+4,$=Math.abs(Math.cos(L))<.25?"middle":Math.cos(L)>0?"start":"end",h=ie(y),T=h.length>10?`${h.slice(0,9)}…`:h;return{tk:y,rad:L,col:Y(y),lx:k,ly:S,anchor:$,lbl:T}}),p=I(),u=(y,f)=>`${(120+Math.cos(y)*52*f).toFixed(1)},${(90+Math.sin(y)*52*f).toFixed(1)}`,d=[.33,.66,1].map(y=>`<polygon points="${r.map(f=>u(f.rad,y)).join(" ")}" fill="none" stroke="${y===1?p.gridMajor:p.gridMinor}" stroke-width="1" />`).join(""),b=r.map(y=>{const[f,L]=u(y.rad,1).split(",");return`<line x1="120" y1="90" x2="${f}" y2="${L}" stroke="${p.gridMid}" stroke-width="1" />`}).join(""),m=r.map(y=>{const f=Math.max(.06,Math.min(1,(e[y.tk]?.pct||0)/100));return{x:120+Math.cos(y.rad)*52*f,y:90+Math.sin(y.rad)*52*f,col:y.col}});return`
      <svg viewBox="0 0 240 176" aria-hidden="true">
        ${d}
        ${b}
        <polygon class="radar-poly" points="${m.map(y=>`${y.x.toFixed(1)},${y.y.toFixed(1)}`).join(" ")}" fill="${p.radarFill}" stroke="${p.gold}" stroke-width="2" stroke-linejoin="round" />
        ${m.map(y=>`<circle cx="${y.x.toFixed(1)}" cy="${y.y.toFixed(1)}" r="3.6" fill="${y.col}" stroke="${p.dotCutout}" stroke-width="1.3" />`).join("")}
        ${r.map(y=>`<text x="${y.lx.toFixed(1)}" y="${y.ly.toFixed(1)}" text-anchor="${y.anchor}" fill="${y.col}" font-size="11.5" font-weight="700">${s(y.lbl)}</text>`).join("")}
      </svg>
    `}function Ra(e,t,o){const n=["0-2","3-5","5+"],c=[38,120,202],l=30,i=104,r=n.map((b,m)=>{const y=Math.max(0,Math.min(100,e[b]?.pct||0));return{k:b,pct:y,x:c[m],y:i-y/100*(i-l)}}),p=`M ${r[0].x} ${r[0].y.toFixed(1)} C 79 ${r[0].y.toFixed(1)}, 79 ${r[1].y.toFixed(1)}, ${r[1].x} ${r[1].y.toFixed(1)} C 161 ${r[1].y.toFixed(1)}, 161 ${r[2].y.toFixed(1)}, ${r[2].x} ${r[2].y.toFixed(1)}`,u=`${p} L ${r[2].x} ${i} L ${r[0].x} ${i} Z`,d=`senGrad_${n.join("")}`;return`
      <svg viewBox="0 0 240 136" aria-hidden="true">
        <defs>
          <linearGradient id="${d}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${o}" stop-opacity="0.34" />
            <stop offset="100%" stop-color="${o}" stop-opacity="0.01" />
          </linearGradient>
        </defs>
        <line x1="20" y1="30" x2="220" y2="30" stroke="${I().gridMinor}" stroke-dasharray="2 4" />
        <line x1="20" y1="67" x2="220" y2="67" stroke="${I().gridMinor}" stroke-dasharray="2 4" />
        <line x1="20" y1="104" x2="220" y2="104" stroke="${I().gridMajor}" />
        <path d="${u}" fill="url(#${d})" />
        <path class="seniority-line" d="${p}" fill="none" stroke="${o}" stroke-width="2.4" stroke-linecap="round" />
        ${r.map(b=>`
          <circle cx="${b.x}" cy="${b.y.toFixed(1)}" r="4" fill="${I().dotPeakStroke}" stroke="${o}" stroke-width="2" />
          <text x="${b.x}" y="${Math.max(15,b.y-9).toFixed(1)}" text-anchor="middle" fill="${I().primary}" font-size="11.5" font-weight="700" font-family="var(--font-mono)">${Math.round(b.pct)}%</text>
          <text x="${b.x}" y="124" text-anchor="middle" fill="${I().muted}" font-size="11.5" font-family="var(--font-mono)">${s(t.expsShort[b.k])}</text>
        `).join("")}
      </svg>
    `}function Da(e){const t=D(),o=document.getElementById("skill-inspector"),n=a.selectedSkillId?j[a.selectedSkillId]:null;if(!n){o.innerHTML=`<div class="empty-state">${s(t.inspectorEmpty)}</div>`;return}const c=pe(n.category),l=e.skills.find(r=>r.id===n.id)||{count:0,pct:0},i=a.summary.skill_matrix[n.id];o.innerHTML=`
      <span class="cat-badge" style="color:${c.fg};background:${c.bg};border-color:${c.border};margin-bottom:10px">${s(Ce(Ve[n.category]))}</span>
      <h3 class="card-title" style="font-size:1.12rem">${s(G(n))}</h3>
      <div class="inspector-subname">${s(pt(n))}</div>

      <div class="inspector-hero-stat">
        <span style="font-size:0.8rem;color:var(--ink-secondary);font-weight:600">${s(t.inspectorCurrentSlice)}</span>
        <span>
          <strong class="inspector-big-pct num" style="color:${c.fg}">${R(l.pct)}%</strong>
          <span class="num" style="font-size:0.78rem;color:var(--ink-muted)">(${l.count}/${e.count})</span>
        </span>
      </div>

      <div class="inspector-viz-pair">
        <div class="inspector-svg-box">
          <div class="inspector-svg-cap">${s(t.inspectorRadarCap)}</div>
          ${ja(i.by_track,t)}
        </div>
        <div class="inspector-svg-box">
          <div class="inspector-svg-cap">${s(t.inspectorCurveCap)}</div>
          ${Ra(i.by_exp,t,c.fg)}
        </div>
      </div>

      <div class="mini-section">
        <h4>${s(t.inspectorByTrack)}</h4>
        <div class="mini-bar-list">
          ${ve(a.summary).map(r=>({tk:r,...i.by_track[r]||{count:0,pct:0}})).sort((r,p)=>p.pct-r.pct||p.count-r.count).slice(0,6).map(r=>`
              <div class="mini-bar-item">
                <div class="mini-bar-head">
                  <span>${s(ye(r.tk))}</span>
                  <span class="num"><strong>${R(r.pct)}%</strong> <span style="color:var(--ink-muted)">(${r.count})</span></span>
                </div>
                <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${r.pct}%;background:${Y(r.tk)}"></div></div>
              </div>
            `).join("")}
        </div>
      </div>

      <div class="mini-section">
        <h4>${s(t.inspectorByExp)}</h4>
        <div class="mini-bar-list">
          ${["0-2","3-5","5+"].map(r=>{const p=i.by_exp[r]||{count:0,pct:0};return`
              <div class="mini-bar-item">
                <div class="mini-bar-head">
                  <span>${s(t.exps[r])}</span>
                  <span class="num"><strong>${R(p.pct)}%</strong> <span style="color:var(--ink-muted)">(${p.count})</span></span>
                </div>
                <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${p.pct}%;background:${c.fg}"></div></div>
              </div>
            `}).join("")}
        </div>
      </div>

      <div class="mini-section">
        <h4>${s(t.inspectorAliases)}</h4>
        <div class="alias-wrap">
          ${n.aliases.map(r=>`<span class="alias-chip">${s(r)}</span>`).join("")}
        </div>
      </div>
    `,ga()}function Ha(e,t){const o=D(),n=a.summary.track_counts,c=n.all||1,l=Object.entries(e.sector_counts||{}).slice(0,6),i=50,r=2*Math.PI*i,p=3;let u=0;const d=ve(a.summary).filter(M=>(n[M]||0)>0),b=(d.length?d:ve(a.summary)).map(M=>{const P=n[M]||0,x=P/c,E=Math.max(0,x*r-p),A=-u;return u+=x*r,{tk:M,cnt:P,pct:Math.round(x*1e3)/10,len:E,offset:A}});document.getElementById("sample-mix-card").innerHTML=`
      <div class="card-title-row">
        <div>
          <h3 class="card-title">${s(o.mixTitle)}</h3>
          <p class="card-caption">${s(o.mixCap(e.count))}</p>
        </div>
      </div>

      <div class="sub-label">${s(o.mixTracksLabel)}</div>
      <div class="donut-layout">
        <div class="donut-wrap">
          <svg viewBox="0 0 136 136" aria-hidden="true">
            <circle cx="68" cy="68" r="62" fill="none" stroke="${I().donutOuter}" stroke-dasharray="2 5" />
            <circle cx="68" cy="68" r="${i}" fill="none" stroke="${I().donutTrack}" stroke-width="14" />
            <g transform="rotate(-90 68 68)">
              ${b.map(M=>`
                <circle class="donut-seg" data-donut-track="${M.tk}" cx="68" cy="68" r="${i}" fill="none" stroke="${Y(M.tk)}" stroke-width="14" stroke-dasharray="${M.len.toFixed(2)} ${r.toFixed(2)}" stroke-dashoffset="${M.offset.toFixed(2)}" />
              `).join("")}
            </g>
          </svg>
          <div class="donut-center">
            <strong class="num">${n.all||0}</strong>
            <span>${s(o.donutCenterLbl)}</span>
          </div>
        </div>

        <div class="donut-legend">
          ${b.slice(0,8).map(M=>`
            <button type="button" class="donut-leg-row" data-donut-track="${M.tk}">
              <span class="donut-leg-left">
                <span class="dot" style="background:${Y(M.tk)};box-shadow:0 0 8px ${Y(M.tk)}"></span>
                <span>${s(ye(M.tk))}</span>
              </span>
              <span class="num"><strong>${M.cnt}</strong> <span style="color:var(--ink-muted)">(${R(M.pct)}%)</span></span>
            </button>
          `).join("")}
        </div>
      </div>

      <div class="sub-label">${s(o.mixSectorsLabel)}</div>
      <div class="mini-bar-list">
        ${l.length?l.map(([M,P])=>{const x=(C.sectors||[]).find(ae=>ae.name_en===M),E=x&&re&&!a.customFileName?` data-mix-sector="${s(x.id)}"`:"",A=x?a.lang==="ar"?x.name_ar:x.name_en:M,z=Pe(x?.accent),Z=e.count?Math.round(P/e.count*1e3)/10:0,de=l[0]?.[1]?Math.round(P/l[0][1]*100):Z;return`
            <div class="mini-bar-item${E?" clickable":""}"${E}>
              <div class="mini-bar-head">
                <span>${s(A)}</span>
                <span class="num"><strong>${P}</strong> <span style="color:var(--ink-muted)">(${R(Z)}%)</span></span>
              </div>
              <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${de}%;background:linear-gradient(${a.lang==="ar"?"270deg":"90deg"},rgba(169,125,40,0.55),${z})"></div></div>
            </div>
          `}).join(""):`<div class="card-caption">${s(o.noDataSlice)}</div>`}
      </div>
    `;const m=Ze(e)[0],y=t.items.find(M=>M.delta_pp>0&&(a.category==="all"||j[M.id]?.category===a.category)),f=e.skills.find(M=>j[M.id]?.category==="certifications"&&M.count>0),L=Object.entries(e.month_counts||{}).filter(([M,P])=>/^\d{4}-(0[1-9]|1[0-2])$/.test(M)&&P>0).sort((M,P)=>M[0].localeCompare(P[0])),k=L.slice(-6),S=k.reduce((M,P)=>M+P[1],0),$=e.count>0?Math.min(100,Math.round(S/e.count*1e3)/10):0,h=[];m&&e.count>0?h.push(o.insightLead(s(G(j[m.id])),R(m.pct),m.count,e.count)):h.push(s(o.noDataSlice)),y?h.push(o.insightGap(s(G(j[y.id])),R(y.delta_pp),R(y.junior_pct),R(y.mid_pct))):h.push(s(o.insightGapFlat)),f?h.push(o.insightCert(s(G(j[f.id])),R(f.pct))):h.push(s(o.insightCertNone));const T=M=>M>=1e5?`${Math.round(M/1e3)}k`:M>=1e3?`${(M/1e3).toFixed(1).replace(/\.0$/,"")}k`:String(M),g=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],v=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],_=M=>{const[P,x]=M.split("-"),E=Number(x)-1,A=P.slice(2);return a.lang==="ar"?`${g[E]||x} ${A}`:`${v[E]||x} '${A}`};let w=`<div class="card-caption">${s(o.noDataSlice)}</div>`;if(k.length){const z=Math.max(1,...k.map(U=>U[1])),Z=k.length===1?0:376/(k.length-1),de=k.length===1?44:Math.min(40,Math.max(24,Math.floor(376/k.length*.56))),ae=k.map(([U,be],_e)=>{const Ae=k.length===1?230:42+_e*Z,Ee=Math.max(6,be/z*92);return{mo:U,cnt:be,x:Ae,y:122-Ee,h:Ee,label:T(be),tick:_(U)}}),ue=ae.map(U=>`${U.x.toFixed(1)},${U.y.toFixed(1)}`).join(" ");w=`
        <svg class="month-svg" viewBox="0 0 460 162" aria-label="${s(o.monthsLabel)}">
          <defs>
            <linearGradient id="monthBarGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${I().emerald}" stop-opacity="${he()?"0.62":"0.72"}" />
              <stop offset="100%" stop-color="${I().emeraldDeep}" stop-opacity="0.14" />
            </linearGradient>
          </defs>
          <line x1="20" y1="30" x2="440" y2="30" stroke="${I().gridMinor}" stroke-dasharray="3 5" />
          <line x1="20" y1="${152/2}" x2="440" y2="${152/2}" stroke="${I().gridMinor}" stroke-dasharray="3 5" />
          <line x1="20" y1="122" x2="440" y2="122" stroke="${I().goldLine}" />
          ${ae.map(U=>`
            <g>
              <title>${s(U.mo)}: ${U.cnt.toLocaleString("en-US")}</title>
              <rect x="${(U.x-de/2).toFixed(1)}" y="${U.y.toFixed(1)}" width="${de.toFixed(1)}" height="${U.h.toFixed(1)}" rx="4" fill="url(#monthBarGrad)" stroke="${I().monthBarStroke}" stroke-width="1" />
            </g>
          `).join("")}
          ${ae.length>1?`<polyline points="${ue}" fill="none" stroke="${I().gold}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />`:""}
          ${ae.map(U=>`
            <circle cx="${U.x.toFixed(1)}" cy="${U.y.toFixed(1)}" r="3.6" fill="${I().gold}" stroke="${I().dotCutout}" stroke-width="1.4" />
            <text x="${U.x.toFixed(1)}" y="${Math.max(16,U.y-10).toFixed(1)}" text-anchor="middle" fill="${I().primary}" font-size="11.5" font-weight="700" font-family="var(--font-mono)">${s(U.label)}</text>
            <text x="${U.x.toFixed(1)}" y="150" text-anchor="middle" fill="${I().muted}" font-size="11" font-family="${a.lang==="ar"?"var(--font-sans)":"var(--font-mono)"}">${s(U.tick)}</text>
          `).join("")}
        </svg>
      `}const B=L.length>6?a.lang==="ar"?`آخر 6 أشهر نشطة (${R($)}% من العيّنة)`:`Last 6 active months (${R($)}% of sample)`:"";document.getElementById("insights-card").innerHTML=`
      <div class="card-title-row">
        <div>
          <h3 class="card-title">${s(o.insightsTitle)}</h3>
          <p class="card-caption">${s(o.insightsCap)}</p>
        </div>
      </div>
      <ul class="insight-list">
        ${h.map((M,P)=>`<li><span class="insight-idx num">0${P+1}</span><span>${M}</span></li>`).join("")}
      </ul>
      <div class="month-head-row">
        <div class="sub-label">${s(o.monthsLabel)}</div>
        ${B?`<span class="month-scope-note">${s(B)}</span>`:""}
      </div>
      <div class="month-chart-box">${w}</div>
    `}function Gt(){const e=document.getElementById("regional-observatory"),t=document.getElementById("regional-body"),o=document.getElementById("regional-view-pills");if(!e||!t||!o)return;const n=C?.regions||[];if(n.length<2||a.customFileName){e.classList.add("hidden");return}const c=D();if(e.classList.remove("hidden"),document.getElementById("regional-kicker").textContent=c.regKicker,document.getElementById("regional-title").textContent=c.regTitle,document.getElementById("regional-sub").textContent=c.regSub,o.innerHTML=[{id:"cards",label:c.regViewCards},{id:"salaries",label:c.regViewSalaries},{id:"skills",label:c.regViewSkills},{id:"tracks",label:c.regViewTracks}].map(d=>`<button type="button" class="pill ${a.regionMatrixMode===d.id?"active":""}" data-reg-view="${d.id}" aria-pressed="${a.regionMatrixMode===d.id}">${s(d.label)}</button>`).join(""),a.regionMatrixMode==="salaries"){const d=C?.salary_summary||{},b=d.by_region||{},m=n.map(v=>({reg:v,sal:b[v.id]||v.salary||{}})).filter(v=>(v.sal?.count||0)>0&&v.sal?.median_usd_year).sort((v,_)=>(_.sal.median_usd_year||0)-(v.sal.median_usd_year||0)),y=Math.max(1e5,...m.map(v=>v.sal.p75_usd_year||v.sal.median_usd_year||0)),f=Object.entries(d.by_track||{}).map(([v,_])=>({tid:v,sal:_})).filter(v=>(v.sal?.count||0)>0&&v.sal?.median_usd_year).sort((v,_)=>(_.sal.median_usd_year||0)-(v.sal.median_usd_year||0)).slice(0,8),L=Math.max(1e5,...f.map(v=>v.sal.median_usd_year||0)),k=(d.top_paying_skills||[]).slice(0,12),S=C?.work_mode_counts||{},$=C?.employment_type_counts||{},h=["remote","hybrid","onsite"].filter(v=>(S[v]||0)>0),T=["full_time","contract","part_time","internship"].filter(v=>($[v]||0)>0),g=v=>`$${Math.round(v/1e3)}K`;t.innerHTML=m.length===0?`<div class="empty-state">${s(c.salEmpty)}</div>`:`<div class="sal-view-grid">
            <div class="sal-panel">
              <h3 class="sal-panel-title">${s(c.salRegionTitle)}</h3>
              <div class="sal-bars-list">
                ${m.map(({reg:v,sal:_})=>{const w=tt(v.id),B=Math.round((_.p25_usd_year||_.median_usd_year)/y*100),M=Math.round((_.p75_usd_year||_.median_usd_year)/y*100),P=Math.round(_.median_usd_year/y*100);return`
                    <div class="sal-bar-row" style="--reg-col:${w}">
                      <span class="sal-bar-name">${s(ke(v.id))} <small class="num" style="color:var(--ink-muted)">(${_.count})</small></span>
                      <div class="sal-range-track" title="${g(_.p25_usd_year||_.median_usd_year)} - ${g(_.p75_usd_year||_.median_usd_year)}">
                        <div class="sal-range-band" style="inset-inline-start:${B}%;width:${Math.max(4,M-B)}%"></div>
                        <div class="sal-range-fill" style="width:${Math.max(6,P)}%"></div>
                      </div>
                      <span class="sal-bar-val num">${g(_.median_usd_year)} · ${s(c.salSarMonth(_.median_sar_month||0))}</span>
                    </div>`}).join("")}
              </div>
            </div>

            <div class="sal-panel">
              <h3 class="sal-panel-title">${s(c.salTrackTitle)}</h3>
              <div class="sal-bars-list">
                ${f.map(({tid:v,sal:_})=>{const w=Y(v,C),B=Math.max(6,Math.round(_.median_usd_year/L*100));return`
                    <div class="sal-bar-row" style="--reg-col:${w}">
                      <span class="sal-bar-name">${s(ie(v,C))} <small class="num" style="color:var(--ink-muted)">(${_.count})</small></span>
                      <div class="sal-range-track">
                        <div class="sal-range-fill" style="width:${B}%"></div>
                      </div>
                      <span class="sal-bar-val num">${g(_.median_usd_year)}/yr</span>
                    </div>`}).join("")}
              </div>
            </div>

            <div class="sal-panel">
              <h3 class="sal-panel-title">${s(c.salSkillTitle)}</h3>
              <div class="reg-chips-row">
                ${k.map(v=>{const _=j[v.id];return _?`<button type="button" class="sal-skill-chip" data-sal-skill="${s(v.id)}"><span>${s(G(_))}</span><strong class="num">${g(v.median_usd_year)}</strong></button>`:""}).join("")}
              </div>
            </div>

            <div class="sal-panel">
              <h3 class="sal-panel-title">${s(c.salModesTitle)}</h3>
              <div class="sal-mode-grid">
                ${h.map(v=>`<div class="sal-mode-stat"><span class="sal-mode-lbl">${s(c.workModes[v]||v)}</span><span class="sal-mode-num num">${S[v]}</span></div>`).join("")}
                ${T.map(v=>`<div class="sal-mode-stat"><span class="sal-mode-lbl">${s(c.empTypes[v]||v)}</span><span class="sal-mode-num num">${$[v]}</span></div>`).join("")}
              </div>
            </div>
          </div>`;return}if(a.regionMatrixMode==="cards"){t.innerHTML=`<div class="regional-grid">${n.map(d=>{const b=tt(d.id),m=a.region===d.id,y=Math.max(1,...(d.top_tracks||[]).slice(0,3).map(B=>B.pct)),f=(d.top_tracks||[]).slice(0,3).map(B=>`
          <div class="reg-track-row">
            <div>
              <span class="reg-track-label">${s(ie(B.id,C))}</span>
              <div class="reg-track-bar-bg"><div class="reg-track-bar-fill" style="width:${Math.max(4,Math.round(B.pct/y*100))}%"></div></div>
            </div>
            <span class="num" style="text-align:end;color:var(--ink-muted)">${R(B.pct)}%</span>
          </div>`).join(""),L=(d.top_skills||[]).slice(0,4).map(B=>{const M=j[B.id];return`<span class="reg-skill-chip">${s(M?G(M):B.id)} <strong class="num">${R(B.pct)}%</strong></span>`}).join(""),k=d.salary||{},S=k.median_usd_year?`<span class="reg-sal-pill num">${s(c.salMedianLbl)}: $${Math.round(k.median_usd_year/1e3)}K/yr · ${s(c.salSarMonth(k.median_sar_month||0))}</span>`:"",$=d.work_mode_counts||{},h=($.remote||0)+($.hybrid||0)+($.onsite||0),T=h>0?Math.round(($.remote||0)/h*100):0,g=T>0?`<span class="reg-mode-pill num">${s(c.salRemotePct(T))}</span>`:"",v=(d.top_certs||[]).slice(0,3).map(B=>`${B.name} (${B.count})`).join(" · "),_=d.top_titles?.[0]?.title||"",w=(d.countries||[]).slice(0,4).map(B=>`${B.name} (${B.count})`).join(" · ");return`
          <button type="button" class="regional-card ${m?"active":""}" data-select-region="${s(d.id)}" style="--reg-col:${b}">
            <div class="regional-card-head">
              <div>
                <h3 class="regional-card-name"><span class="hero-region-dot" style="background:${b}" aria-hidden="true"></span>${s(ke(d.id))}</h3>
                <p class="regional-card-sub">${s(a.lang==="ar"?d.sub_ar:d.sub_en)}</p>
              </div>
              <div class="regional-card-stat">
                <span class="regional-card-num num">${d.count}</span>
                <span class="regional-card-share num">${s(c.regShareOfGlobal(R(d.share_pct)))}</span>
              </div>
            </div>
            ${S||g?`<div class="reg-card-salary-row">${S}${g}</div>`:""}
            <div>
              <span class="reg-subblock-lbl">${s(c.regTopTracks)}</span>
              <div class="reg-tracks-list">${f}</div>
            </div>
            <div>
              <span class="reg-subblock-lbl">${s(c.regTopSkills)}</span>
              <div class="reg-chips-row">${L}</div>
            </div>
            ${v?`<div class="reg-title-line"><strong>${s(c.regTopCerts)}</strong> <bdi>${s(v)}</bdi></div>`:""}
            ${_?`<div class="reg-title-line"><strong>${s(c.regTopRole)}</strong> <bdi>${s(_)}</bdi></div>`:""}
            ${w?`<div class="reg-countries-line">${s(c.regCountries)} <bdi>${s(w)}</bdi></div>`:""}
          </button>`}).join("")}</div>`;return}const l=C.cross_region_matrix||{},i=a.regionMatrixMode==="tracks"?l.tracks||[]:l.skills||[],r=a.regionMatrixMode==="tracks"?d=>ye(d.id,C):d=>j[d.id]?G(j[d.id]):d.id,p=a.regionMatrixMode==="tracks"?c.regColTrack:c.regColSkill,u=i.map(d=>{const b=n.map(y=>d.by_region?.[y.id]?.pct||0),m=Math.max(.1,...b);return`
        <article class="reg-mob-card">
          <div class="reg-mob-head">
            <span class="reg-mob-name"><bdi>${s(r(d))}</bdi></span>
            <span class="reg-mob-overall num">${R(d.overall_pct)}%</span>
          </div>
          <div class="reg-mob-regions">
            ${n.map(y=>{const f=d.by_region?.[y.id]||{count:0,pct:0},L=tt(y.id),k=f.pct>0?Math.max(6,Math.round(f.pct/m*100)):0;return`
                <button type="button" class="reg-mob-cell${f.pct>0&&f.pct===m?" peak":""}" data-select-region="${s(y.id)}" style="--reg-col:${L}">
                  <div class="reg-mob-cell-top">
                    <span class="reg-mob-rlbl"><span class="hero-region-dot" style="background:${L}" aria-hidden="true"></span>${s(ke(y.id))}</span>
                    <strong class="num">${R(f.pct)}%</strong>
                  </div>
                  <div class="reg-mob-bar"><span style="width:${k}%;background:${L}"></span></div>
                </button>`}).join("")}
          </div>
        </article>`}).join("");t.innerHTML=`
      <div class="reg-desktop-matrix">
        <div class="reg-matrix-scroll">
          <table class="cs-table">
            <thead>
              <tr>
                <th class="cs-sticky-col">${s(p)}</th>
                <th>${s(c.thOverall)}</th>
                ${n.map(d=>`<th><button type="button" class="cs-th-btn" data-select-region="${s(d.id)}" style="color:${tt(d.id)}">${s(ke(d.id))}</button></th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${i.map(d=>{const b=n.map(y=>d.by_region?.[y.id]?.pct||0),m=Math.max(.1,...b);return`
                  <tr>
                    <th class="cs-sticky-col"><bdi>${s(r(d))}</bdi></th>
                    <td class="num">${R(d.overall_pct)}%</td>
                    ${n.map(y=>{const f=d.by_region?.[y.id]||{count:0,pct:0},L=f.pct>0&&f.pct===m,k=f.count===0,S=he()?(.04+f.pct/m*.28).toFixed(2):(.04+f.pct/m*.36).toFixed(2);return`<td class="cs-heat-cell num${k?" zero":""}${L?" peak":""}" style="background:rgba(52,211,153,${S})">${R(f.pct)}%</td>`}).join("")}
                  </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
      <div class="reg-mobile-matrix">${u}</div>`}function Oa(){const e=D(),t=document.getElementById("top-titles-card");if(!t)return;const o=a.summary?.top_job_titles||C?.top_job_titles||[],n=a.track==="all"?o:o.filter(l=>l.track===a.track),c=(n.length?n:o).slice(0,18);if(!c.length){t.classList.add("hidden"),t.innerHTML="";return}t.classList.remove("hidden"),t.innerHTML=`
      <div class="card-title-row">
        <div>
          <span class="section-kicker">${s(e.topTitlesKicker)}</span>
          <h3 class="card-title" style="margin-top:4px">${s(e.topTitlesTitle)}</h3>
          <p class="card-caption">${s(e.topTitlesCap)}</p>
        </div>
      </div>
      <div class="titles-grid">
        ${c.map(l=>{const i=Y(l.track),r=(l.cities||[]).map(u=>$e(u)).join(" · "),p=(l.top_skills||[]).slice(0,5).filter(u=>j[u]).map(u=>`<button type="button" class="title-skill-btn" data-title-skill="${s(u)}">${s(G(j[u]))}</button>`).join("");return`
            <article class="title-card">
              <div class="title-card-head">
                <button type="button" class="title-card-link" data-title-dir="${s(l.title)}"><bdi>${s(l.title)}</bdi></button>
                <span class="title-card-count num">${s(e.topTitlesPostings(l.count))}</span>
              </div>
              <div class="title-card-meta">
                <span class="sector-mini-tag" style="border-color:${i}66;color:${I().tagText}">${s(ie(l.track))}</span>
                ${l.median_usd_year?`<span class="dir-sal-badge num">$${Math.round(l.median_usd_year/1e3)}K/yr</span>`:""}
                ${r?`<span>${s(r)}</span>`:""}
              </div>
              ${p?`<div class="title-skills-row">${p}</div>`:""}
            </article>
          `}).join("")}
      </div>
    `}function yt(){const e=D();document.getElementById("analyzer-kicker").textContent=e.analyzerKicker,document.getElementById("analyzer-heading").textContent=e.analyzerHeading,document.getElementById("analyzer-subtitle").textContent=e.analyzerSubtitle,document.getElementById("analyzer-privacy-pill").innerHTML=`
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
      </svg>
      <span>${s(e.analyzerPrivacy)}</span>
    `,document.getElementById("jd-box-title").textContent=e.jdBoxTitle,document.getElementById("jd-input-sr").textContent=e.jdBoxTitle,document.getElementById("preset-row").innerHTML=`
      <button type="button" class="btn btn-sm btn-outline-gold" data-preset="pmo_en">${s(e.presetPmoEn)}</button>
      <button type="button" class="btn btn-sm btn-outline-gold" data-preset="data_en">${s(e.presetDataEn)}</button>
      <button type="button" class="btn btn-sm btn-outline-gold" data-preset="pmo_ar">${s(e.presetPmoAr)}</button>
      <button type="button" class="btn btn-ghost btn-sm" id="clear-jd-btn">${s(e.clearBtn)}</button>
    `;const t=document.getElementById("jd-input");t.placeholder=e.jdPlaceholder,t.value!==a.jdText&&(t.value=a.jdText),document.getElementById("user-skills-title").textContent=e.userSkillsTitle,document.getElementById("user-skills-text-sr").textContent=e.userSkillsTitle,document.getElementById("clear-user-skills-btn").textContent=e.clearSkillsBtn,document.getElementById("jd-local-hint").textContent=`${e.jdLocalHint} (${se.skills.length})`,document.getElementById("user-skill-chips").innerHTML=oa.map(n=>{const c=j[n],l=a.userChips.has(n);return`<button type="button" class="toggle-chip ${l?"active":""}" data-chip-id="${n}">${l?"✓ ":""}${s(G(c))}</button>`}).join("");const o=document.getElementById("user-skills-text");o.placeholder=e.userSkillsPlaceholder,o.value!==a.userSkillsText&&(o.value=a.userSkillsText),Ne()}function Ga(){let e="";for(let t=0;t<36;t++){const o=t*10*Math.PI/180,n=t%3===0,c=n?56:58.5,l=62,i=(66+Math.cos(o)*c).toFixed(1),r=(66+Math.sin(o)*c).toFixed(1),p=(66+Math.cos(o)*l).toFixed(1),u=(66+Math.sin(o)*l).toFixed(1);e+=`<line x1="${i}" y1="${r}" x2="${p}" y2="${u}" stroke="${n?I().goldTick:I().tickMinor}" stroke-width="${n?1.4:.9}" />`}return e}function Ne(){const e=D(),t=a.jdText.trim(),o=t?t.split(/\s+/).length:0;document.getElementById("jd-counter").textContent=e.jdCounter(o,a.jdText.length);const n=document.getElementById("analyzer-results"),c=Je(a.jdText);if(!t||c.size===0){n.innerHTML=`
        <div class="card empty-state">
          <div class="empty-emblem" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"></polygon>
              <line x1="12" y1="22" x2="12" y2="15.5"></line>
              <polyline points="22 8.5 12 15.5 2 8.5"></polyline>
            </svg>
          </div>
          <span>${s(e.analyzerEmpty)}</span>
        </div>
      `;return}const l=Je(a.userSkillsText),i=new Set([...a.userChips,...l]),r=i.size>0,p=Object.fromEntries(C.slices["all|all"].skills.map(_=>[_.id,_.pct])),u=Array.from(c).sort((_,w)=>(p[w]||0)-(p[_]||0)),d=u.filter(_=>i.has(_)),b=u.filter(_=>!i.has(_)),m=r?Math.round(d.length/u.length*100):100,y=46,f=2*Math.PI*y,L=f-m/100*f,k=I(),S=r?m>=70?k.emerald:m>=40?k.gold:k.copper:k.gold,$=ve(C).map(_=>{const w=Object.fromEntries((C.slices[`${_}|all`]?.skills||[]).map(M=>[M.id,M.pct])),B=u.reduce((M,P)=>M+(w[P]||0),0);return{tk:_,score:B}}),h=$.reduce((_,w)=>_+w.score,0)||1,T=$.map(_=>({tk:_.tk,share:Math.round(_.score/h*100)})).sort((_,w)=>w.share-_.share).slice(0,6),g=se.categories.map(_=>{const w=u.filter(M=>j[M].category===_.id);return w.length?`
        <div class="detected-group">
          <div class="detected-group-title"><span class="dot" style="background:${pe(_.id).fg}"></span>${s(Ce(_))} (${w.length})</div>
          <div class="alias-wrap">
            ${w.map(M=>{const P=j[M],x=i.has(M),E=r?x?"matched":"missing":"",A=r?x?e.statusMatched:e.statusMissing:"";return`<span class="skill-pill ${E}">${A?`<span>${s(A)}</span>`:""}<span>${s(G(P))}</span><span class="mkt-pct num">${s(e.mktLabel(R(p[M]||0)))}</span></span>`}).join("")}
          </div>
        </div>
      `:""}).join(""),v=r&&b.length>0?`
      <div class="card">
        <div class="card-title-row">
          <div>
            <h3 class="card-title">${s(e.gapsTitle)}</h3>
            <p class="card-caption">${s(e.gapsCap)}</p>
          </div>
        </div>
        <div class="mini-bar-list">
          ${b.map(_=>{const w=j[_],B=p[_]||0;return`
              <div class="mini-bar-item">
                <div class="mini-bar-head">
                  <span><strong>${s(G(w))}</strong></span>
                  <span class="num" style="color:${k.copper};font-weight:700">${R(B)}%</span>
                </div>
                <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${B}%;background:linear-gradient(90deg,${k.copperDeep},${k.copper})"></div></div>
              </div>
            `}).join("")}
        </div>
      </div>
    `:"";n.innerHTML=`
      <div class="card" style="border-top:2px solid ${S}">
        <div class="score-summary">
          <div class="ring-wrap">
            <svg viewBox="0 0 132 132" aria-hidden="true">
              ${Ga()}
              <circle cx="66" cy="66" r="${y}" fill="none" stroke="${k.analyzerTrack}" stroke-width="8.5"></circle>
              <circle cx="66" cy="66" r="${y}" fill="none" stroke="${S}" stroke-width="8.5" stroke-linecap="round" stroke-dasharray="${f.toFixed(2)}" stroke-dashoffset="${L.toFixed(2)}" transform="rotate(-90 66 66)"></circle>
            </svg>
            <div class="ring-center">
              <strong class="num" style="color:${S}">${r?`${m}%`:u.length}</strong>
              <span>${s(r?e.ringLabelMatch:e.ringLabelFound)}</span>
            </div>
          </div>
          <div class="score-meta">
            <h3>${s(r?e.matchTitle(d.length,u.length):e.detectedOnlyTitle(u.length))}</h3>
            <p>${s(r?e.matchSub(b.length):e.detectedOnlySub)}</p>
            <div style="margin-top:12px">
              <button type="button" class="btn btn-sm btn-outline-gold" id="copy-report-btn">${s(e.copyReportBtn)}</button>
            </div>
          </div>
        </div>

        <div class="mini-section">
          <h4>${s(e.trackFitTitle)}</h4>
          <div class="mini-bar-list">
            ${T.map(_=>`
              <div class="mini-bar-item">
                <div class="mini-bar-head">
                  <span>${s(ye(_.tk,C))}</span>
                  <span class="num"><strong>${_.share}%</strong></span>
                </div>
                <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${_.share}%;background:${Y(_.tk,C)}"></div></div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      ${v}

      <div class="card">
        <div class="card-title-row">
          <h3 class="card-title">${s(e.detectedGroupTitle)}</h3>
        </div>
        ${g}
      </div>
    `}function za(){const e=D(),t=Array.from(Je(a.jdText)),o=new Set([...a.userChips,...Je(a.userSkillsText)]),n=Object.fromEntries(C.slices["all|all"].skills.map(l=>[l.id,l.pct]));t.sort((l,i)=>(n[i]||0)-(n[l]||0));const c=[`# ${e.brandTitle}: ${e.tabAnalyzer}`,""];if(o.size>0){const l=t.filter(p=>o.has(p)),i=t.filter(p=>!o.has(p)),r=t.length?Math.round(l.length/t.length*100):0;c.push(`**${e.matchTitle(l.length,t.length)} (${r}%)**`,""),c.push(a.lang==="ar"?"## المهارات المتوفرة":"## Matched Skills"),l.forEach(p=>c.push(`- [x] ${G(j[p])} (${R(n[p]||0)}%)`)),c.push("",a.lang==="ar"?"## الفجوات المرتبة حسب السوق":"## Missing Skills (by Index Frequency)"),i.forEach(p=>c.push(`- [ ] ${G(j[p])} (${R(n[p]||0)}%)`))}else c.push(`**${e.detectedOnlyTitle(t.length)}**`,""),t.forEach(l=>c.push(`- ${G(j[l])} (${R(n[l]||0)}%)`));return c.join(`
`)}function zt(){const e=D();document.getElementById("meth-kicker").textContent=e.methKicker,document.getElementById("meth-heading").textContent=e.methHeading,document.getElementById("meth-subtitle").textContent=e.methSubtitle;const t=['<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>','<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>','<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>','<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>'];document.getElementById("pipeline-grid").innerHTML=e.steps.map((l,i)=>`
        <div class="step-card">
          <div class="step-top">
            <span class="step-num num">0${i+1}</span>
            <span class="step-icon" aria-hidden="true">${t[i]||""}</span>
          </div>
          <h3>${s(l.t.replace(/^\d+\.\s*/,""))}</h3>
          <p>${s(l.d)}</p>
        </div>
      `).join("");const o=I(),n=[{col:o.gold,icon:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'},{col:o.emerald,icon:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'},{col:o.teal,icon:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>'}];document.getElementById("gov-grid").innerHTML=e.govCards.map((l,i)=>`
        <div class="card gov-card" style="--gov-col:${n[i].col}">
          <div class="gov-icon" aria-hidden="true">${n[i].icon}</div>
          <h3 class="card-title" style="margin-bottom:6px">${s(l.t)}</h3>
          <p class="card-caption" style="font-size:0.83rem;color:var(--ink-secondary)">${s(l.d)}</p>
        </div>
      `).join(""),document.getElementById("tax-title").textContent=`${e.taxTitle} (${se.skills.length})`,document.getElementById("tax-caption").textContent=e.taxCap;const c=document.getElementById("tax-search-input");c.placeholder=e.taxSearchPlaceholder,c.value!==a.taxSearch&&(c.value=a.taxSearch),document.getElementById("tax-cat-pills").innerHTML=[`<button type="button" class="pill ${a.taxCat==="all"?"active":""}" data-tax-cat="all">${s(e.allCategories)} (${se.skills.length})</button>`,...se.categories.map(l=>{const i=se.skills.filter(p=>p.category===l.id).length,r=pe(l.id);return`<button type="button" class="pill ${a.taxCat===l.id?"active":""}" data-tax-cat="${l.id}"><span class="dot" style="width:6px;height:6px;background:${r.fg}"></span>${s(Ce(l))} (${i})</button>`})].join(""),Nt()}function Nt(){const e=ce(a.taxSearch),t=se.skills.filter(o=>a.taxCat!=="all"&&o.category!==a.taxCat?!1:e?ce(o.name_en).includes(e)||ce(o.name_ar).includes(e)||o.aliases.some(n=>ce(n).includes(e)):!0);document.getElementById("tax-grid").innerHTML=t.length===0?`<div class="empty-state" style="grid-column:1/-1">${s(D().noDataSlice)}</div>`:t.map(o=>{const n=pe(o.category);return`
            <div class="tax-item">
              <div class="tax-item-head">
                <div>
                  <div class="tax-item-title">${s(G(o))}</div>
                  <div class="tax-item-alt">${s(pt(o))}</div>
                </div>
                <span class="cat-badge" style="color:${n.fg};background:${n.bg};border-color:${n.border}">${s(Ce(Ve[o.category]))}</span>
              </div>
              <div class="alias-wrap">
                ${o.aliases.map(c=>`<span class="alias-chip">${s(c)}</span>`).join("")}
              </div>
            </div>
          `}).join("")}function $t(){!re&&!a.customFileName&&Re();const e=D(),t=C.meta,o=C.sectors||[];document.getElementById("sectors-kicker").textContent=e.sectorsKicker,document.getElementById("sectors-heading").textContent=e.sectorsHeading,document.getElementById("sectors-subtitle").textContent=e.sectorsSubtitle,document.getElementById("sectors-snapshot-pill").textContent=e.sectorsSnapshotPill(t.sample_size,t.last_updated);const n=document.getElementById("sectors-card-grid"),c=document.getElementById("sector-dossier-card"),l=document.getElementById("cs-matrix-card"),i=document.getElementById("sources-dist-grid"),r=document.getElementById("directory-card");if(!o.length){n.innerHTML=`<div class="card empty-state" style="grid-column:1/-1">${s(e.sectorsEmpty)}</div>`,c.classList.add("hidden"),l.classList.add("hidden"),i.classList.add("hidden"),r.classList.add("hidden");return}c.classList.remove("hidden"),l.classList.remove("hidden"),i.classList.remove("hidden"),n.innerHTML=o.map(u=>{const d=u.id===a.selectedSectorId,b=u.count||1,m=(u.exp_counts?.["0-2"]||0)/b*100,y=(u.exp_counts?.["3-5"]||0)/b*100,f=(u.exp_counts?.["5+"]||0)/b*100,L=u.top_tools?.[0],k=u.raw_certs?.[0],S=u.top_methods?.[0],$=L&&j[L.id]?`<span class="sector-mini-tag"><bdi>${s(G(j[L.id]))}</bdi></span>`:"",h=k?`<span class="sector-mini-tag cert"><bdi>${s(k.name)} (${k.count})</bdi></span>`:S&&j[S.id]?`<span class="sector-mini-tag"><bdi>${s(G(j[S.id]))}</bdi></span>`:"";return`
        <button type="button" class="sector-card ${d?"active":""}" data-select-sector="${s(u.id)}" style="--tile-hi:${s(Pe(u.accent))}" aria-pressed="${d}">
          <div>
            <div class="sector-card-top">
              <span class="sector-card-dot" aria-hidden="true"></span>
              <span class="sector-card-count num">${u.count}</span>
            </div>
            <div class="sector-card-name" style="margin-top:8px">${s(a.lang==="ar"?u.name_ar:u.name_en)}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px">
            <div class="sector-card-tags">${$}${h}</div>
            <div class="sector-card-exp-bar" title="0–2: ${u.exp_counts?.["0-2"]||0} | 3–5: ${u.exp_counts?.["3-5"]||0} | 5+: ${u.exp_counts?.["5+"]||0}">
              <span style="width:${m.toFixed(1)}%;background:${I().teal}"></span>
              <span style="width:${y.toFixed(1)}%;background:${I().emerald}"></span>
              <span style="width:${f.toFixed(1)}%;background:${I().gold}"></span>
            </div>
          </div>
        </button>
      `}).join(""),Na(),Wt(),Wa();const p=!!(!a.customFileName&&re?.records?.length);r.classList.toggle("hidden",!p),p&&we(!0)}function Na(){const e=D(),t=Me[a.selectedSectorId]||C.sectors?.[0],o=document.getElementById("sector-dossier-card");if(!t||!o)return;o.style.setProperty("--tile-hi",Pe(t.accent));const n=a.lang==="ar",c=t.count||1,l=(t.top_cities||[]).slice(0,3).map(d=>`${$e(d.name)} (${d.count})`).join(" · ")||"—",i=!!(!a.customFileName&&re?.records?.length);function r(d,b,m){if(!d||!d.length)return`<p class="card-caption" style="margin:0">${s(e.dossierNoItems)}</p>`;const y=Math.max(1,d[0].count);return`<div class="mini-bar-list">${d.slice(0,6).map(f=>{const L=j[f.id];if(!L)return"";const k=Math.round(f.count/y*100),S=m&&i?` data-dossier-skill="${s(L.id)}"`:"";return`
          <div class="mini-bar-item${S?" clickable":""}"${S}>
            <div class="mini-bar-head">
              <span style="font-size:0.76rem"><bdi>${s(G(L))}</bdi></span>
              <span class="num" style="font-size:0.73rem"><strong>${f.count}</strong> <span style="color:var(--ink-muted)">(${R(f.pct)}%)</span></span>
            </div>
            <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${k}%;background:${b}"></div></div>
          </div>
        `}).join("")}</div>`}const p=(t.raw_certs||[]).length?`<div class="dossier-cert-cloud">${t.raw_certs.map(d=>`<span class="cert-pill-item"><bdi>${s(d.name)}</bdi><strong class="num">${d.count}</strong></span>`).join("")}</div>`:`<p class="card-caption" style="margin:4px 0 0">${s(e.dossierNoCerts)}</p>`,u=`
      <div class="mini-bar-list">
        ${(t.top_platforms||[]).slice(0,5).map(d=>{const b=Math.max(1,t.top_platforms[0].count),m=Math.round(d.count/b*100);return`
            <div class="mini-bar-item">
              <div class="mini-bar-head">
                <span style="font-size:0.75rem"><bdi>${s(d.name)}</bdi></span>
                <span class="num" style="font-size:0.73rem"><strong>${d.count}</strong></span>
              </div>
              <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${m}%;background:linear-gradient(${n?"270deg":"90deg"},${I().tealSoft},${I().teal})"></div></div>
            </div>
          `}).join("")}
      </div>
      <div class="dossier-cert-cloud" style="margin-top:11px">
        ${(t.top_cities||[]).map(d=>`<span class="edu-chip" style="padding:3px 8px;font-size:0.7rem">${s($e(d.name))} <strong class="num">${d.count}</strong></span>`).join("")}
      </div>
    `;o.innerHTML=`
      <div class="dossier-header">
        <div class="dossier-title-group">
          <div class="section-kicker" style="color:${s(Pe(t.accent))}">${s(e.dossierKicker(t.count,R(t.share_pct),l))}</div>
          <h2 class="dossier-title">${s(a.lang==="ar"?t.name_ar:t.name_en)}</h2>
          <p class="dossier-insight">${s(a.lang==="ar"?t.insight_ar:t.insight_en)}</p>
        </div>
        ${i?`
        <div class="dossier-actions">
          <button type="button" class="btn btn-gold btn-sm" id="dossier-filter-index-btn" data-sector-go="${s(t.id)}">${s(e.dossierFilterBtn)}</button>
          <button type="button" class="btn btn-glass btn-sm" id="dossier-view-dir-btn" data-sector-dir="${s(t.id)}">${s(e.dossierDirBtn)} (${t.count})</button>
        </div>`:""}
      </div>

      <div class="dossier-stat-strip">
        <div class="dossier-split-box">
          <div class="filter-label">${s(e.dossierTrackSplit)}</div>
          ${(()=>{const d=Object.entries(t.track_counts||{}).filter(([,m])=>m>0).sort((m,y)=>y[1]-m[1]),b=d.length?d:ve(C).slice(0,3).map(m=>[m,0]);return`
              <div class="dossier-stacked-bar">
                ${b.map(([m,y])=>`<span style="width:${(y/c*100).toFixed(1)}%;background:${Y(m,C)}"></span>`).join("")}
              </div>
              <div class="dossier-legend-inline">
                ${b.slice(0,5).map(([m,y])=>`<span><i class="dot" style="background:${Y(m,C)}"></i>${s(ie(m,C))}: <strong class="num">${y}</strong></span>`).join("")}
              </div>
            `})()}
        </div>
        <div class="dossier-split-box">
          <div class="filter-label">${s(e.dossierExpSplit)}</div>
          <div class="dossier-stacked-bar">
            <span style="width:${((t.exp_counts?.["0-2"]||0)/c*100).toFixed(1)}%;background:${I().teal}"></span>
            <span style="width:${((t.exp_counts?.["3-5"]||0)/c*100).toFixed(1)}%;background:${I().emerald}"></span>
            <span style="width:${((t.exp_counts?.["5+"]||0)/c*100).toFixed(1)}%;background:${I().gold}"></span>
          </div>
          <div class="dossier-legend-inline">
            <span><i class="dot" style="background:${I().teal}"></i>${s(e.exps["0-2"])}: <strong class="num">${t.exp_counts?.["0-2"]||0}</strong></span>
            <span><i class="dot" style="background:${I().emerald}"></i>${s(e.exps["3-5"])}: <strong class="num">${t.exp_counts?.["3-5"]||0}</strong></span>
            <span><i class="dot" style="background:${I().gold}"></i>${s(e.exps["5+"])}: <strong class="num">${t.exp_counts?.["5+"]||0}</strong></span>
          </div>
        </div>
      </div>

      <div class="dossier-cols">
        <div class="dossier-col" style="--col-accent:${I().emerald}">
          <h4><span class="dot" style="background:${I().emerald}"></span>${s(e.dossierColTools)}</h4>
          ${r(t.top_tools,`linear-gradient(${n?"270deg":"90deg"},${I().emeraldDeep},${I().emerald})`,!0)}
        </div>
        <div class="dossier-col" style="--col-accent:${I().gold}">
          <h4><span class="dot" style="background:${I().gold}"></span>${s(e.dossierColMethods)}</h4>
          ${r(t.top_methods,`linear-gradient(${n?"270deg":"90deg"},${I().goldDeep},${I().gold})`,!0)}
        </div>
        <div class="dossier-col" style="--col-accent:${I().copper}">
          <h4><span class="dot" style="background:${I().copper}"></span>${s(e.dossierColCerts)}</h4>
          ${p}
        </div>
        <div class="dossier-col" style="--col-accent:${I().teal}">
          <h4><span class="dot" style="background:${I().teal}"></span>${s(e.dossierColSources)}</h4>
          ${u}
        </div>
      </div>
    `}function Wt(){const e=D(),t=C.sectors||[],o=C.cross_sector_matrix||{};document.getElementById("cs-matrix-title").textContent=e.csTitle,document.getElementById("cs-matrix-caption").textContent=e.csCaption;const n=[{id:"skills",label:e.csModeSkills},{id:"raw_certs",label:e.csModeRawCerts},{id:"certs",label:e.csModeCertGroups}];document.getElementById("cs-matrix-mode-pills").innerHTML=n.map(u=>`<button type="button" class="pill ${a.csMatrixMode===u.id?"active":""}" data-cs-mode="${u.id}">${s(u.label)}</button>`).join("");const c=o[a.csMatrixMode]||[],l=a.csMatrixMode!=="skills",i=document.getElementById("cs-matrix-wrap");if(!c.length){i.innerHTML=`<div class="empty-state">${s(e.noDataSlice)}</div>`;return}const r=t.map(u=>`
      <th>
        <button type="button" data-select-sector="${s(u.id)}">
          <span class="dot" style="background:${s(Pe(u.accent))};width:6px;height:6px"></span>
          <span>${s(a.lang==="ar"?u.short_ar:u.short_en)}</span>
          <span class="num" style="font-size:0.65rem;color:var(--ink-muted)">n=${u.count}</span>
        </button>
      </th>
    `).join(""),p=c.map(u=>{const d=a.csMatrixMode==="raw_certs"?u.name:j[u.id]?G(j[u.id]):u.id,b=t.map(f=>u.by_sector?.[f.id]?.pct||0),m=Math.max(0,...b),y=t.map(f=>{const L=u.by_sector?.[f.id]||{count:0,pct:0},k=L.count===0,S=!k&&L.pct===m,$=k?0:Math.min(.62,.12+L.pct/Math.max(25,m)*.46),h=k?"transparent":he()?l?`rgba(181,69,36,${($*.62).toFixed(2)})`:`rgba(4,120,87,${($*.58).toFixed(2)})`:l?`rgba(234,149,122,${$.toFixed(2)})`:`rgba(52,211,153,${$.toFixed(2)})`,T=`${a.lang==="ar"?f.name_ar:f.name_en} · ${d}: ${L.count}/${f.count} (${R(L.pct)}%)`;return`<td class="cs-heat-cell num${k?" zero":""}${S?" peak":""}" style="background:${h}" data-cs-tip="${s(T)}">${k?"—":`${Math.round(L.pct)}%`}</td>`}).join("");return`
        <tr>
          <td class="cs-sticky-col"><bdi>${s(d)}</bdi></td>
          <td class="cs-ov-col num">${R(u.overall_pct)}%</td>
          ${y}
        </tr>
      `}).join("");et(i,!0),i.innerHTML=`
      <table class="cs-table">
        <thead>
          <tr>
            <th class="cs-sticky-col">${s(e.csColLabel)}</th>
            <th>${s(e.thOverall)}</th>
            ${r}
          </tr>
        </thead>
        <tbody>${p}</tbody>
      </table>
    `}function Wa(){const e=D(),t=a.lang==="ar",o=Object.entries(C.platform_counts||{}),n=Object.entries(C.city_counts||{}),c=Object.entries(C.education_counts||{}),l=C.meta.sample_size||1,i=Math.max(1,...o.map(b=>b[1])),r=Math.max(1,...n.map(b=>b[1])),p=c.reduce((b,m)=>b+m[1],0),u=Math.max(0,l-p),d=!!(!a.customFileName&&re?.records?.length);document.getElementById("platforms-dist-card").innerHTML=`
      <div class="card-title-row">
        <div>
          <h3 class="card-title">${s(e.platTitle)}</h3>
          <p class="card-caption">${s(e.platCap(o.length))}</p>
        </div>
      </div>
      <div class="dist-bar-list">
        ${o.slice(0,12).map(([b,m])=>{const y=Math.round(m/i*100),f=Math.round(m/l*1e3)/10;return`
            <div class="mini-bar-item${d?" clickable":""}" ${d?`data-dist-platform="${s(b)}"`:""}>
              <div class="mini-bar-head">
                <span><bdi>${s(b)}</bdi></span>
                <span class="num"><strong>${m}</strong> <span style="color:var(--ink-muted)">(${R(f)}%)</span></span>
              </div>
              <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${y}%;background:linear-gradient(${t?"270deg":"90deg"},${I().emeraldDeep},${I().emerald})"></div></div>
            </div>
          `}).join("")}
      </div>
    `,document.getElementById("cities-dist-card").innerHTML=`
      <div class="card-title-row">
        <div>
          <h3 class="card-title">${s(e.cityTitle)}</h3>
          <p class="card-caption">${s(e.cityCap(n.length))}</p>
        </div>
      </div>
      <div class="dist-bar-list">
        ${n.slice(0,8).map(([b,m])=>{const y=Math.round(m/r*100),f=Math.round(m/l*1e3)/10;return`
            <div class="mini-bar-item${d?" clickable":""}" ${d?`data-dist-city="${s(b)}"`:""}>
              <div class="mini-bar-head">
                <span>${s($e(b))}</span>
                <span class="num"><strong>${m}</strong> <span style="color:var(--ink-muted)">(${R(f)}%)</span></span>
              </div>
              <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${y}%;background:linear-gradient(${t?"270deg":"90deg"},${I().goldDeep},${I().gold})"></div></div>
            </div>
          `}).join("")}
      </div>
      ${c.length?`
        <div class="sub-label" style="margin-top:16px">${s(e.eduSubLabel)}</div>
        <div class="dist-edu-grid">
          ${c.map(([b,m])=>`<span class="edu-chip">${s(wa(b))} <strong class="num">${m}</strong></span>`).join("")}
        </div>
        ${u>0?`<p class="card-caption" style="margin-top:7px">${s(e.eduNoteUnspecified(u))}</p>`:""}
      `:""}
    `}function we(e){const t=D(),o=re?.records||[],n=document.getElementById("directory-card");if(n&&o.length>0&&!a.customFileName&&n.classList.remove("hidden"),document.getElementById("dir-title").textContent=t.dirTitle,document.getElementById("dir-caption").textContent=t.dirCap,e){const m=document.getElementById("dir-region-select");if(m){const S=C.regions||[];m.innerHTML=`<option value="all">${s(t.allRegions)}</option>`+S.map($=>`<option value="${s($.id)}" ${a.dirRegion===$.id?"selected":""}>${s(ke($.id))} (${$.count})</option>`).join("")}const y=C.sectors||[];document.getElementById("dir-sector-select").innerHTML=`<option value="all">${s(t.allSectors)}</option>`+y.map(S=>`<option value="${s(S.id)}" ${a.dirSector===S.id?"selected":""}>${s(a.lang==="ar"?S.short_ar:S.short_en)} (${S.count})</option>`).join(""),document.getElementById("dir-track-select").innerHTML=`<option value="all">${s(t.dirAllTracks)}</option>`+He(C).map(S=>`<option value="${s(S.id)}" ${a.dirTrack===S.id?"selected":""}>${s(ye(S.id,C))} (${S.count||0})</option>`).join(""),document.getElementById("dir-exp-select").innerHTML=`<option value="all">${s(t.dirAllExps)}</option>`+["0-2","3-5","5+"].map(S=>`<option value="${S}" ${a.dirExp===S?"selected":""}>${s(t.exps[S])}</option>`).join("");const f=document.getElementById("dir-workmode-select");if(f){const S=C.work_mode_counts||{};f.innerHTML=`<option value="all">${s(t.dirAllWorkModes)}</option>`+["remote","hybrid","onsite"].map($=>`<option value="${$}" ${a.dirWorkMode===$?"selected":""}>${s(t.workModes[$]||$)} (${S[$]||0})</option>`).join("")}const L=document.getElementById("dir-salary-select");if(L){const S=Number(C.meta?.jobs_with_salary||0);L.innerHTML=`<option value="all" ${a.dirSalaryOnly==="all"?"selected":""}>${s(t.dirAllSalaries)}</option><option value="sal" ${a.dirSalaryOnly==="sal"?"selected":""}>${s(t.dirSalaryOnly)} (${S})</option>`}document.getElementById("dir-platform-select").innerHTML=`<option value="all">${s(t.allPlatforms)}</option>`+Object.entries(C.platform_counts||{}).map(([S,$])=>`<option value="${s(S)}" ${a.dirPlatform===S?"selected":""}>${s(S)} (${$})</option>`).join(""),document.getElementById("dir-city-select").innerHTML=`<option value="all">${s(t.allCities)}</option>`+Object.entries(C.city_counts||{}).map(([S,$])=>`<option value="${s(S)}" ${a.dirCity===S?"selected":""}>${s($e(S))} (${$})</option>`).join("");const k=document.getElementById("dir-search-input");k.placeholder=t.dirSearchPh,k.value!==a.dirSearch&&(k.value=a.dirSearch)}const c=ce(a.dirSearch),l=o.filter(m=>a.dirRegion!=="all"&&m.rg!==a.dirRegion||a.dirSector!=="all"&&m.s!==a.dirSector||a.dirTrack!=="all"&&m.t!==a.dirTrack||a.dirExp!=="all"&&m.e!==a.dirExp||a.dirWorkMode!=="all"&&m.wm!==a.dirWorkMode||a.dirSalaryOnly==="sal"&&!m.sal&&!(m.usd>0)||a.dirPlatform!=="all"&&m.p!==a.dirPlatform||a.dirCity!=="all"&&m.c!==a.dirCity?!1:c?ce([m.title,m.co,m.c,$e(m.c),m.p,m.s,m.sal||"",...m.rc||[],...(m.k||[]).map(f=>`${f} ${j[f]?.name_en||""} ${j[f]?.name_ar||""}`)].join(" ")).includes(c):!0),i=re?.total_indexed||o.length;document.getElementById("dir-count-chip").textContent=t.dirCount(l.length,o.length,i);const r=Math.max(1,Math.ceil(l.length/a.dirPageSize));a.dirPage>r&&(a.dirPage=r);const p=(a.dirPage-1)*a.dirPageSize,u=l.slice(p,p+a.dirPageSize),d=document.getElementById("dir-table-wrap");u.length?(et(d,!0),d.innerHTML=`
        <table class="dir-table">
          <thead>
            <tr>
              <th>${s(t.dirThRole)}</th>
              <th>${s(t.dirThSector)}</th>
              <th>${s(t.dirThTrack)}</th>
              <th>${s(t.dirThSalary)}</th>
              <th>${s(t.dirThMode)}</th>
              <th>${s(t.dirThExp)}</th>
              <th>${s(t.dirThCity)}</th>
              <th>${s(t.dirThTags)}</th>
              <th>${s(t.dirThSource)}</th>
            </tr>
          </thead>
          <tbody>
            ${u.map(m=>{const y=Me[m.s],f=(m.rc||[]).slice(0,3).map(g=>`<span class="sector-mini-tag cert"><bdi>${s(g)}</bdi></span>`).join(""),L=(m.k||[]).filter(g=>j[g]?.category==="tools"||j[g]?.category==="methods").slice(0,4).map(g=>`<span class="sector-mini-tag"><bdi>${s(G(j[g]))}</bdi></span>`).join(""),k=Le(m.url),S=k?`<a class="dir-source-link" href="${s(k)}" target="_blank" rel="noopener noreferrer"><bdi>${s(m.p)}</bdi> · ${s(t.dirOpenLink)}</a>`:`<span class="card-caption">${s(m.p)}</span>`,$=m.sal?`<span class="dir-sal-badge num"><bdi>${s(m.sal)}</bdi></span>`:'<span class="card-caption">-</span>',h=[];m.wm&&m.wm!=="unspecified"&&h.push(`<span class="dir-mode-tag">${s(t.workModes[m.wm]||m.wm)}</span>`),m.et&&m.et!=="unspecified"&&h.push(`<span class="dir-mode-tag">${s(t.empTypes[m.et]||m.et)}</span>`);const T=h.length?`<div class="dir-skill-chips">${h.join("")}</div>`:'<span class="card-caption">-</span>';return`
                <tr>
                  <td>
                    <span class="dir-role-title"><bdi>${s(m.title)}</bdi></span>
                    <span class="dir-company"><bdi>${s(m.co)}</bdi>${m.dt&&m.dt!=="unspecified"?` · <span class="num">${s(m.dt)}</span>`:""}</span>
                  </td>
                  <td><span style="display:inline-flex;align-items:center;gap:6px;white-space:nowrap"><i class="dot" style="background:${s(Pe(y?.accent))}"></i>${s(Ft(m.s,!0))}</span></td>
                  <td><span class="sector-mini-tag" style="border-color:${Y(m.t,C)}66;color:${I().tagText}">${s(ie(m.t,C))}</span></td>
                  <td>${$}</td>
                  <td>${T}</td>
                  <td class="num" style="white-space:nowrap">${s(t.expsShort[m.e]||m.e)}</td>
                  <td style="white-space:nowrap">${s($e(m.c))}</td>
                  <td><div class="dir-skill-chips">${f}${L}</div></td>
                  <td>${S}</td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      `):(et(d,!1),d.innerHTML=`<div class="empty-state">${s(t.dirEmpty)}</div>`),document.getElementById("dir-pager").classList.toggle("hidden",r<=1),document.getElementById("dir-prev-btn").textContent=t.dirPrev,document.getElementById("dir-next-btn").textContent=t.dirNext,document.getElementById("dir-prev-btn").disabled=a.dirPage<=1,document.getElementById("dir-next-btn").disabled=a.dirPage>=r,document.getElementById("dir-page-info").textContent=t.dirPageInfo(a.dirPage,r)}const ft=new Set(["guide","index","sectors","macro","analyzer","methodology"]);function qa(){try{const e=new URLSearchParams(window.location.search).get("tab");if(e&&ft.has(e))return e;const t=(window.location.hash||"").replace(/^#/,"").trim().toLowerCase();if(t&&ft.has(t))return t}catch{}return null}function Ka(){try{const e=new URLSearchParams(window.location.search).get("region");return e?e.trim().toLowerCase():null}catch{return null}}function Va(){try{const e=new URLSearchParams(window.location.search).get("expand");return e==="1"||e==="true"}catch{return!1}}function qt(){const e=D(),t=document.getElementById("index-advanced-sections"),o=document.getElementById("index-more-btn"),n=document.getElementById("index-more-label"),c=document.getElementById("index-more-sub"),l=!!a.indexExpanded;t&&t.classList.toggle("hidden",!l),o&&(o.setAttribute("aria-expanded",String(l)),o.classList.toggle("is-expanded",l)),n&&(n.textContent=l?e.indexLessLabel:e.indexMoreLabel),c&&(c.textContent=l?e.indexLessSub:e.indexMoreSub)}function Kt(e,t={}){if(a.indexExpanded=!!e,qt(),a.indexExpanded&&(window.ScrollTrigger&&requestAnimationFrame(()=>window.ScrollTrigger.refresh()),t.scrollToAdvanced)){const o=document.getElementById("index-advanced-sections");o&&o.scrollIntoView({behavior:X()?"auto":"smooth",block:"start"})}}function We(e,t){if(ft.has(e)){t&&t.track&&(a.track=t.track),t&&t.expBand&&(a.expBand=t.expBand),e==="index"&&t&&(t.track||t.expBand)&&(a.indexExpanded=!0),a.activeTab=e;try{window.history&&window.history.replaceState&&window.history.replaceState(null,"",`#${e}`)}catch{}Te(),e==="sectors"&&Re(),e==="index"&&Ge(!1),Ue(e),window.scrollTo({top:0,behavior:X()?"auto":"smooth"})}}const Vt={"Health and well-being":{bucket:"low",status_ar:"طلب قوي · بطالة منخفضة",status_en:"Strong demand · Low unemp.",statusTone:"emerald",actKey:"Human health and social work activities",degrees_ar:["الطب البشري","التمريض","الصيدلة","طب الأسنان","المختبرات الطبية","العلاج الطبيعي","المعلوماتية الصحية"],degrees_en:["Medicine","Nursing","Pharmacy","Dentistry","Lab Sciences","Physiotherapy","Health Informatics"],now_ar:"من أقل التخصصات الجامعية بطالة وأكثرها استقرارا في الطلب بفضل التوسع في المستشفيات والتأمين الصحي والتحول الصحي.",now_en:"Among the lowest-unemployment fields with steady hiring across hospitals, insurance, and healthcare transformation.",fut_ar:"نعم، الشهادة والتصنيف المهني إلزاميان. يصنّف تقرير WEF 2025 التمريض والرعاية الصحية ضمن الوظائف الأعلى نموا عالميا حتى 2030.",fut_en:"Yes — the degree and license are mandatory. WEF 2025 highlights nursing and care roles among the highest-growth globally to 2030.",skills:{"0-2":{ar:["تصنيف الهيئة السعودية للتخصصات الصحية (SCFHS)","أنظمة الملف الصحي الإلكتروني (EHR)","سلامة المرضى وبروتوكولات الجودة","مهارات التواصل السريري واللغة الإنجليزية"],en:["SCFHS Licensing & Classification","Electronic Health Records (EHR)","Patient Safety Protocols","Clinical Communication"]},"3-5":{ar:["الزمالات أو التخصص الدقيق","معايير اعتماد المنشآت (CBAHI / JCI)","تحليل مؤشرات الأداء الإكلينيكي","إدارة حالات متعددة التخصصات"],en:["Sub-specialty / Board Track","CBAHI / JCI Accreditation","Clinical KPI Tracking","Multidisciplinary Coordination"]},"5+":{ar:["إدارة الأقسام والعمليات الصحية","حوكمة الجودة وسلامة الرعاية","اقتصاديات الصحة والتأمين","قيادة التحول الرقمي الطبي"],en:["Healthcare Operations Leadership","Clinical Governance","Health Economics & Insurance","Digital Health Transformation"]}},step_stu_ar:"قارن بين مسارات الرعاية المباشرة (تمريض/طب/علاج) والمسارات الهجينة مثل المعلوماتية الصحية، وتعرّف مبكرا على متطلبات سنة الامتياز.",step_stu_en:"Compare direct-care tracks (nursing/medicine) with hybrid paths like health informatics, and check internship requirements early.",step_pro_ar:"عزّز قيمتك التنافسية بمهارة مساندة مطلوبة حاليا: جودة واعتماد CBAHI/JCI أو تحليل بيانات الرعاية الصحية.",step_pro_en:"Pair your clinical license with CBAHI/JCI quality accreditation or healthcare data analytics to stand out."},"Engineering, manufacturing and building":{bucket:"low",status_ar:"طلب قوي · بطالة منخفضة",status_en:"Strong demand · Low unemp.",statusTone:"emerald",actKey:"Manufacturing",degrees_ar:["الهندسة المدنية","الهندسة الصناعية","الهندسة الميكانيكية","الهندسة الكهربائية","الهندسة الكيميائية","العمارة","الطاقة المتجددة"],degrees_en:["Civil Eng.","Industrial Eng.","Mechanical Eng.","Electrical Eng.","Chemical Eng.","Architecture","Renewable Energy"],now_ar:"يمثّل المجال الهندسي 14.5% من إعلانات الرياض (2026-Q3)، مدفوعا بالمشاريع الكبرى والتصنيع المحلي والبنية التحتية.",now_en:"Engineering accounts for 14.5% of Riyadh job postings (2026-Q3), propelled by gigaprojects, local manufacturing, and infrastructure.",fut_ar:"نعم، البكالوريوس والاعتماد المهني أساسيان. يبرز تقرير WEF 2025 مهندسي الطاقة المتجددة والبيئة والمركبات الكهربائية كأسرع التخصصات الهندسية نموا.",fut_en:"Yes — degree and accreditation remain core. WEF 2025 spotlights renewable energy, environmental, and EV engineers among the fastest-growing.",skills:{"0-2":{ar:["اعتماد الهيئة السعودية للمهندسين (SCE)","برامج التصميم (AutoCAD / Revit / SolidWorks)","قراءة المخططات وحساب الكميات","أساسيات السلامة المهنية (OSHA/HSE)"],en:["Saudi Council of Engineers (SCE)","CAD / BIM (AutoCAD, Revit, SolidWorks)","Quantity Surveying & Drawings","HSE / OSHA Fundamentals"]},"3-5":{ar:["إدارة المشاريع والجدولة (Primavera P6 / PMP)","التحسين المستمر (Lean / Six Sigma)","إدارة العقود والمقاولين والمناقصات","نمذجة معلومات البناء المتقدمة (BIM)"],en:["Scheduling & PM (Primavera P6 / PMP)","Lean / Six Sigma","Contracts & Contractor Management","Advanced BIM Coordination"]},"5+":{ar:["إدارة البرامج والمحافظ الهندسية","ضبط الميزانيات والمخاطر والمطالبات","الاستدامة وكفاءة الطاقة (LEED / ESG)","القيادة الفنية وتوطين التصنيع"],en:["Program & Portfolio Delivery","Cost, Risk & Claims Control","Sustainability (LEED / ESG)","Technical & Localization Leadership"]}},step_stu_ar:"تعلّم برنامجا هندسيا واحدا بعمق (مثل AutoCAD أو SolidWorks أو Excel الهندسي)، وأنجز مشروعا تطبيقيا صغيرا قبل التخرج.",step_stu_en:"Master one core CAD/simulation tool early and complete a hands-on design project before graduation.",step_pro_ar:"اجمع بين خبرتك الميدانية وشهادة مهنية في إدارة المشاريع (PMP / Primavera P6) أو Lean Six Sigma لتعزيز فرصك القيادية ومستوى دخلك.",step_pro_en:"Combine field experience with PMP / Primavera P6 or Lean Six Sigma to transition into higher-paid delivery leads."},"Business, management and law":{bucket:"fast",status_ar:"أكبر سوق · تنافس عالٍ",status_en:"Largest market · Competitive",statusTone:"gold",actKey:"Financial and insurance activities",linkedTrack:"pmo",degrees_ar:["إدارة الأعمال","المالية والتقنية المالية","المحاسبة","سلاسل الإمداد","نظم المعلومات الإدارية (MIS)","الموارد البشرية","التسويق","القانون"],degrees_en:["Business Admin","Finance & FinTech","Accounting","Supply Chain","MIS","Human Resources","Marketing","Law"],now_ar:"تتصدر الإدارة والعمليات إعلانات التوظيف في الرياض (22.3%)، ويعود ارتفاع حصة الباحثين عن عمل من هذا المسار (28%) إلى ضخامة أعداد الخريجين لا إلى ضعف السوق، إذ تراجعت البطالة فيه من 10% إلى 7%.",now_en:"Management & Operations is Riyadh's #1 posting category (22.3%). The 28% share of unemployed reflects huge graduate volume — the actual rate fell from 10% to 7%.",fut_ar:"لم تعد الشهادة العامة وحدها كافية للتميّز؛ إذ يكافئ السوق التخصص الدقيق (التقنية المالية، وسلاسل الإمداد، وتحليل الأعمال، والحوكمة وقانون الشركات) مدعوما بأدوات البيانات والذكاء الاصطناعي.",fut_en:"A generic business degree no longer stands out alone — employers reward specialization (FinTech, supply chain, BI, corporate law) plus data & AI fluency.",step_stu_ar:"لا تعتمد على الشهادة النظرية فقط: اختر مسارا واضحا (مالية / عمليات / مشاريع / تسويق رقمي) وأتقن Excel المتقدم وPower BI.",step_stu_en:"Pick a crisp lane early (finance, ops, PMO, or growth) instead of staying generic, and master Excel + Power BI.",step_pro_ar:"تعرّف على فجوة خبرتك بالأسفل، ودعّم خبرتك بشهادة مهنية معتمدة (مثل PMP أو SOCPA أو CFA أو CIPD حسب مسارك).",step_pro_en:"Check the experience-gap skills below and reinforce your lane with a recognized credential (PMP, SOCPA, CFA, or CIPD)."},"Communication and information technology":{bucket:"skill",status_ar:"نمو سريع · المهارة تحسم",status_en:"Fast growth · Skills-selective",statusTone:"copper",actKey:"Information and communication",linkedTrack:"data_bi",degrees_ar:["علوم الحاسب","هندسة البرمجيات","الذكاء الاصطناعي","الأمن السيبراني","علم البيانات","نظم المعلومات","الشبكات"],degrees_en:["Computer Science","Software Eng.","Artificial Intelligence","Cybersecurity","Data Science","Info Systems","Networks"],now_ar:"مفارقة مهمة للطلاب: نما قطاع المعلومات والاتصالات بنسبة +34.9% وتجاوزت قوى الأمن السيبراني 22 ألف مختص (NCA 2025)، ومع ذلك بقيت بطالة حاملي الدبلوم فأعلى عند 10% لأن الجهات الموظّفة تعتمد في الفرز على المشاريع والمهارات العملية لا الشهادة وحدها.",now_en:"Key takeaway: ICT employment surged +34.9% and cybersecurity topped 22,000 pros (NCA 2025), yet diploma+ unemployment stayed 10% because employers filter heavily for hands-on portfolios over paper degrees.",fut_ar:"أكثر مجال مدعوم عالميا ومحليا حتى 2030: تبحث أكثر من 70% من الشركات في السعودية عن المعرفة التقنية، يليها الأمن السيبراني والذكاء الاصطناعي والبيانات الضخمة (WEF 2025).",fut_en:"Strongest 2030 tailwind: over 70% of KSA employers cite rising demand for tech literacy, followed by cybersecurity and AI & big data (WEF 2025).",step_stu_ar:"تفتح الشهادة الجامعية الباب الأول، غير أن المشاريع التطبيقية المنشورة على GitHub هي معيار المفاضلة الفعلي: أنجز ثلاثة مشاريع منشورة في مسار واحد (البيانات، أو البرمجة، أو الأمن السيبراني، أو الحوسبة السحابية).",step_stu_en:"The degree opens the door, but shipped projects win offers: publish 3 focused projects on GitHub in one lane (data, dev, cyber, or cloud).",step_pro_ar:"طوّر انتقالك من التنفيذ المنفرد إلى الإنتاج: هندسة البيانات، أمن السحابة، نشر حلول الذكاء الاصطناعي، وحوكمة البيانات.",step_pro_en:"Move beyond standalone scripts toward production systems: cloud security, data engineering, applied AI deployment, and governance."},Services:{bucket:"fast",status_ar:"نمو لوجستي وسياحي قوي",status_en:"Strong logistics & travel growth",statusTone:"emerald",actKey:"Transportation and storage",linkedTrack:"operations",degrees_ar:["إدارة اللوجستيات","إدارة السياحة والضيافة","إدارة الفعاليات","الطيران","السلامة والصحة المهنية","الإدارة الرياضية"],degrees_en:["Logistics Mgmt","Tourism & Hospitality","Event Mgmt","Aviation","Occupational Safety","Sports Mgmt"],now_ar:"انخفضت البطالة من 9% إلى 6% وحقّق قطاع النقل والتخزين واللوجستيات أسرع نمو للسعوديين (+37.1% بين 2023 و2025).",now_en:"Unemployment dropped from 9% to 6%, and Transportation & Storage posted the fastest Saudi GOSI growth (+37.1% from 2023 to 2025).",fut_ar:"نعم في الأدوار التشغيلية والإشرافية الحديثة (لوجستيات ذكية، ضيافة فاخرة، إدارة فعاليات)، بينما تتقلّص الأدوار الروتينية منخفضة المهارة.",fut_en:"Strong in modern supervisory & operational roles (smart logistics, luxury hospitality, events), while routine low-skill tasks stagnate.",step_stu_ar:"اجمع بين اللغة الإنجليزية القوية وتدريب عملي ميداني في اللوجستيات أو الضيافة أو تنظيم الفعاليات.",step_stu_en:"Combine strong English fluency with hands-on internship hours in logistics, hospitality, or event operations.",step_pro_ar:"انتقل من التشغيل اليومي إلى إدارة العقود ومؤشرات الخدمة (SLA/KPIs) وأنظمة ERP/WMS.",step_pro_en:"Step up from daily execution into SLA/KPI governance, vendor contracts, and ERP/WMS optimization."},"Social sciences, press and media":{bucket:"low",status_ar:"تحسّن ملحوظ (−5 نقاط)",status_en:"Notable drop (−5 pp)",statusTone:"emerald",actKey:"Professional, scientific and technical activities",degrees_ar:["الاقتصاد","الإعلام الرقمي","العلاقات العامة","الاتصال المؤسسي","علم النفس","العلوم السياسية","السياسات العامة"],degrees_en:["Economics","Digital Media","Public Relations","Corporate Comms","Psychology","Political Science","Public Policy"],now_ar:"تراجعت البطالة من 11% (2022) إلى 6% (2025-Q2)، بحصة 3% فقط من العاطلين الجامعيين، والطلب أقوى للاقتصاد والاتصال المؤسسي والإعلام الرقمي.",now_en:"Unemployment dropped from 11% (2022) to 6% (2025-Q2), just 3% of unemployed graduates — strongest demand in economics and corporate comms.",fut_ar:"الأدوار الرقمية والتحليلية (بحوث سياسات، اتصال استراتيجي، صحة نفسية، محتوى مدعوم بالتحليلات) تنمو، بينما الصحافة التقليدية تتقلّص.",fut_en:"Analytical & strategic tracks (policy research, corporate comms, psychology, data-backed media) hold strong vs declining print roles.",skills:{"0-2":{ar:["كتابة المحتوى والتحرير العربي/الإنجليزي","أدوات الإعلام الرقمي وتحليلات المنصات","البحث الكمي والنوعي وإعداد التقارير","أساسيات العرض والإقناع (PowerPoint)"],en:["Bilingual Writing & Editing","Digital Media & Social Analytics","Research & Briefing Drafting","Executive Slide Storytelling"]},"3-5":{ar:["إدارة الاتصال المؤسسي والسمعة","إدارة الحملات وقياس الأثر (ROI)","تحليل البيانات الاقتصادية/السلوكية","إدارة العلاقات مع الشركاء والإعلام"],en:["Corporate Comms & Reputation","Campaign Analytics & ROI","Economic / Behavioral Analysis","Stakeholder & Media Relations"]},"5+":{ar:["استراتيجيات الاتصال وإدارة الأزمات","تصميم السياسات العامة والاستشارات","قيادة الفرق الإبداعية والميزانيات","بناء الهوية والمناصرة المؤسسية"],en:["Comms Strategy & Crisis Mgmt","Public Policy & Advisory","Creative Team & Budget Leadership","Brand Positioning"]}},step_stu_ar:"أعدّ ملف أعمال (Portfolio) يتضمن تقارير بحثية أو حملات رقمية أو تحليلات سياسات منشورة على منصة لينكد إن.",step_stu_en:"Build a visible portfolio of concise briefs, research posts, or digital campaigns on LinkedIn.",step_pro_ar:"ادمج أدوات الذكاء الاصطناعي التوليدي وقياس البيانات في عملك الإعلامي أو البحثي لمضاعفة سرعتك وأثرك.",step_pro_en:"Embed AI drafting/research workflows and quantitative impact metrics into your comms or policy work."},Education:{bucket:"fast",status_ar:"تراجع كبير بحصة العاطلين",status_en:"Sharp drop in share",statusTone:"gold",actKey:"Education",degrees_ar:["التربية الخاصة","الطفولة المبكرة","تقنيات التعليم","المناهج وطرق التدريس","التدريب والتطوير المؤسسي (L&D)"],degrees_en:["Special Education","Early Childhood","EdTech","Curriculum & Instruction","Corporate L&D"],now_ar:"هبطت حصة التعليم من العاطلين السعوديين من 35% (2022) إلى 22% (2025-Q2)، وانخفضت البطالة من 13% إلى 8%، مع نمو +30.5% في وظائف التعليم بالتأمينات (خاص وأهلي).",now_en:"Education's share of unemployed Saudis fell sharply from 35% (2022) to 22% (2025-Q2), and unemployment dropped from 13% to 8%, with +30.5% GOSI sector growth.",fut_ar:"يبرز التعليم الثانوي والجامعي والتصميم التعليمي الرقمي ضمن الوظائف المتوقع نمو حجمها عالميا حتى 2030 (WEF 2025)، مع توسّع قطاع التدريب المؤسسي.",fut_en:"Secondary/tertiary teaching and digital learning remain resilient in WEF 2025 volume growth, alongside corporate upskilling (85% of employers).",skills:{"0-2":{ar:["الرخصة المهنية للوظائف التعليمية","التعليم الإلكتروني وأنظمة LMS","إدارة الصف والتقويم التكويني","استخدام أدوات الذكاء الاصطناعي في التعليم"],en:["Professional Teaching License","E-Learning & LMS Tools","Classroom & Assessment Skills","AI Classroom Assistants"]},"3-5":{ar:["التصميم التعليمي (Instructional Design)","تحليل نواتج التعلّم وخطط التحسين","الإشراف والتربية الخاصة المدمجة","بناء الحقائب التدريبية للمنظمات"],en:["Instructional Design","Learning Outcome Analytics","Inclusive / Special Ed","Corporate Training Design"]},"5+":{ar:["القيادة المدرسية والجودة التعليمية","إدارة أكاديميات التدريب (L&D / CLO)","اعتماد المناهج والشراكات","استراتيجيات التعلّم الرقمي"],en:["School Leadership & Quality","Corporate Academy Mgmt (L&D)","Accreditation & Partnerships","Digital Learning Strategy"]}},step_stu_ar:"ركّز على التخصصات الأعلى طلبا مثل الطفولة المبكرة، والتربية الخاصة، وتخصصات STEM، وتقنيات التعليم.",step_stu_en:"Prioritize high-need lanes like early childhood, special education, STEM teaching, or EdTech.",step_pro_ar:"يمكنك فتح آفاق قطاع الشركات بتحويل خبرتك التعليمية إلى «التصميم التعليمي» أو «التدريب والتطوير المؤسسي (L&D)».",step_pro_en:"Consider adjacent corporate roles in Instructional Design or Learning & Development (L&D)."},"Arts and humanities":{bucket:"skill",status_ar:"تحسّن كبير (−6 نقاط)",status_en:"Improved sharply (−6 pp)",statusTone:"gold",actKey:"Administrative and support service activities",degrees_ar:["اللغة الإنجليزية والترجمة","التصميم الجرافيكي","تصميم تجربة المستخدم (UX/UI)","التصميم الداخلي","اللغة العربية","الدراسات الإسلامية","التاريخ والآثار"],degrees_en:["English & Translation","Graphic Design","UX / UI Design","Interior Design","Arabic","Islamic Studies","History & Heritage"],now_ar:"سجّل أكبر هبوط في البطالة بين جميع المجالات: من 14% (2022) إلى 8% (2025-Q2)، مع حصة 13% من العاطلين الجامعيين، والطلب أقوى للتصميم واللغات والتراث والسياحة الثقافية.",now_en:"Largest unemployment drop of any field: from 14% (2022) to 8% (2025-Q2), 13% of unemployed graduates — strongest in design, languages, and heritage.",fut_ar:"المهارات الإبداعية والتفكير التصميمي مطلوبة جدا إلى جانب الذكاء الاصطناعي (WEF 2025)، غير أن المسارات النظرية البحتة تحتاج إلى ربطها بمهارة سوقية واضحة (UX، أو توطين المحتوى، أو الموارد البشرية، أو الإرشاد الثقافي).",fut_en:"Creative thinking and design stay highly valued alongside AI (WEF 2025), though purely theoretical tracks benefit from pairing with UX, localization, HR, or heritage tourism.",skills:{"0-2":{ar:["أدوات التصميم الحديثة (Figma / Adobe)","الكتابة الإبداعية وتوطين المحتوى (Localization)","إتقان اللغة الإنجليزية ومهارات التواصل","بناء ملف أعمال مرئي (Behance / LinkedIn)"],en:["Design Tools (Figma / Adobe)","Copywriting & Localization","English & Communication","Portfolio (Behance / LinkedIn)"]},"3-5":{ar:["تجربة المستخدم وبحوث العملاء (UX Research)","إدارة الهوية البصرية والمشاريع الإبداعية","التحرير والمراجعة المدعومة بالذكاء الاصطناعي","التنسيق مع فرق المنتج والتسويق"],en:["UX Research & Prototyping","Brand & Creative Project Mgmt","AI-Assisted Localization","Product & Marketing Alignment"]},"5+":{ar:["الإدارة الإبداعية (Creative / Design Lead)","إدارة المتاحف والبرامج الثقافية والسياحية","حوكمة أنظمة التصميم (Design Systems)","الاستراتيجية الثقافية وبناء الشراكات"],en:["Creative / Design Direction","Cultural & Heritage Programs","Design Systems Governance","Cultural Strategy"]}},step_stu_ar:"اربط تخصصك الإنساني بمهارة عملية ذات طلب مباشر: تصميم تجربة المستخدم (UX/UI)، أو تسويق المحتوى، أو الموارد البشرية، أو التراث والسياحة.",step_stu_en:"Pair your humanities major with one marketable craft: UX/UI design, content marketing, HR, or cultural tourism.",step_pro_ar:"اجمع بين ذائقتك الإبداعية/اللغوية وأدوات الإنتاج بالذكاء الاصطناعي مع فهم مؤشرات الأعمال والتحويل.",step_pro_en:"Combine creative/language judgment with AI production workflows and measurable business KPIs."},"Natural sciences, mathematics, and statistics":{bucket:"skill",status_ar:"بطالة أعلى · بوابة للبيانات",status_en:"Higher unemp. · Data bridge",statusTone:"copper",actKey:"Professional, scientific and technical activities",linkedTrack:"data_bi",degrees_ar:["الإحصاء","الرياضيات","العلوم الاكتوارية","الفيزياء","الكيمياء","الأحياء والتقنية الحيوية","الجيولوجيا والبيئة"],degrees_en:["Statistics","Mathematics","Actuarial Science","Physics","Chemistry","Biology & Biotech","Geology & Environment"],now_ar:"الأعلى في معدل البطالة (11% في 2025-Q2) مقارنة بالتخصصات الأخرى عند الاكتفاء بالمسار الأكاديمي، رغم أن خريجي الرياضيات والإحصاء يملكون أقوى أساس لتحليل البيانات والمالية الاكتوارية.",now_en:"Highest unemployment rate (11% in 2025-Q2) when confined to academic tracks, even though math & stats grads hold the strongest foundation for data science and actuarial roles.",fut_ar:"يحوّل التوجيه المهني المدروس هذا التخصص إلى ميزة تنافسية: أضف Python وSQL للرياضيات والإحصاء (تحليل البيانات والذكاء الاصطناعي)، أو الجودة والمختبرات الصناعية للكيمياء والأحياء، أو الاستدامة للبيئة والجيولوجيا.",fut_en:"Strong pivot upside: pair math/stats with Python & SQL (data/AI/actuarial), chem/bio with industrial QC & biotech, or geology with environmental ESG.",step_stu_ar:"لا تنتظر التخرج للبحث عن وظيفة «باحث أكاديمي» فقط: تعلّم SQL وPython أو اختبارات العلوم الاكتوارية أو جودة المختبرات (ISO 17025).",step_stu_en:"Look beyond academic labs: add SQL/Python, actuarial exams, or ISO 17025 industrial lab quality early.",step_pro_ar:"أقصر جسر لسوق القطاع الخاص لخريجي العلوم هو تحليل البيانات/المخاطر، أو مراقبة الجودة الصناعية والدوائية والبيئية.",step_pro_en:"Your fastest private-sector bridge is data/risk analytics or industrial, pharma, and environmental QA/QC."},"Agriculture, forestry, fisheries and veterinary":{bucket:"low",status_ar:"تخصص نوعي · عيّنة صغيرة",status_en:"Niche field · Small sample",statusTone:"emerald",actKey:"Agriculture, forestry and fishing",degrees_ar:["الطب البيطري","الأمن الغذائي والإنتاج النباتي","الاستزراع المائي","علوم الأغذية","الزراعة الذكية والمستدامة"],degrees_en:["Veterinary Medicine","Food Security","Aquaculture","Food Science","AgriTech & Sustainability"],now_ar:"نسبة البطالة الإجمالية 1% (حصة 0% تقريبا من العاطلين)، غير أنه ينبغي مراعاة صغر حجم العيّنة المسحية، الأمر الذي يفسّر التذبذب الحاد في تفصيل الإناث (37%) مقارنة بالذكور (0%).",now_en:"Overall unemployment is 1% (~0% share of total unemployed), though the survey cell is very small — causing high volatility in the female figure (37%) vs male (0%).",fut_ar:"مجال نوعي مدعوم بمشاريع الأمن الغذائي والزراعة الحديثة وسلامة الغذاء (SFDA) وتقنيات الري المستدام.",fut_en:"A focused niche supported by food security, AgriTech, aquaculture, and food safety (SFDA) standards.",skills:{"0-2":{ar:["أنظمة سلامة الغذاء (HACCP / ISO 22000)","الترخيص البيطري / الزراعي","إدارة المزارع أو المختبرات الغذائية","تحليل البيانات الميدانية الأساسية"],en:["Food Safety (HACCP / ISO 22000)","Veterinary / Agri Licensing","Farm or Food Lab Operations","Basic Field Data Tracking"]},"3-5":{ar:["تقنيات الزراعة الذكية والبيوت المحمية","الامتثال لاشتراطات هيئة الغذاء والدواء (SFDA)","إدارة سلاسل التبريد والإمداد الغذائي","ضبط الجودة والتفتيش الميداني"],en:["Smart AgriTech & Hydroponics","SFDA Regulatory Compliance","Cold-Chain Logistics","QA & Field Inspection"]},"5+":{ar:["إدارة مشاريع الأمن الغذائي والاستزراع","التخطيط البيئي والاستدامة المائية","إدارة العمليات الزراعية الكبرى","دراسات الجدوى وسلاسل القيمة"],en:["Food Security Program Mgmt","Water & Environmental Sustainability","Large-Scale Agri Operations","Feasibility & Value Chains"]}},step_stu_ar:"تدرّب في شركات الأغذية الكبرى أو مشاريع الزراعة الحديثة أو المختبرات المعتمدة لمعرفة الجانب التجاري مبكرا.",step_stu_en:"Intern with major food producers, AgriTech farms, or accredited labs to gain commercial exposure early.",step_pro_ar:"شهادات سلامة الغذاء (ISO 22000 / HACCP) وسلاسل التبريد تفتح لك فرصا واسعة في الصناعات الغذائية والرقابة.",step_pro_en:"ISO 22000 / HACCP and cold-chain expertise expand opportunities across food manufacturing and compliance."}};function Ut(e,t,o){const n=C?.slices?.[`${e}|${t}`]||C?.slices?.[`all|${t}`];return!n||!n.skills?{count:0,items:[]}:{count:n.count||0,items:n.skills.slice(0,o||6)}}function Jt(e,t,o){const n=e.lfs?.specializations,c=document.getElementById("guide-major-dossier");if(!n||!c)return;const l=n.items.find(w=>w.key===a.guideSelectedMajor)||n.items[0];if(!l)return;const i=Vt[l.key];if(!i)return;const r=a.lang==="ar",p=r?l.ar:l.en,u=r?i.status_ar:i.status_en,d=i.statusTone==="gold"?" is-gold":i.statusTone==="copper"?" is-copper":"",b=r?i.degrees_ar:i.degrees_en,m=(e.admin?.activity_growth||[]).find(w=>w.key===i.actKey),y=m?o.guideSectorGrowth(r?m.ar:m.en,me(m.growth_pct,1,"%")):"",f=(l.series_unemp||[]).map((w,B)=>w!=null?{v:w,q:n.quarters[B]}:null).filter(Boolean);let L="";if(f.length>1){const M=Math.max(...f.map(z=>z.v),6)+2,P=z=>12+z/(f.length-1)*256,x=z=>12+48*(1-z/M),E=l.unemp_latest<=4?t.emerald:l.unemp_latest<=8?t.gold:t.copper,A=f.map((z,Z)=>`${P(Z).toFixed(1)},${x(z.v).toFixed(1)}`).join(" ");L=`<div class="guide-mini-spark"><svg viewBox="0 0 280 88" aria-hidden="true">
        <polyline fill="none" stroke="${E}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" points="${A}"/>
        <circle cx="${P(0).toFixed(1)}" cy="${x(f[0].v).toFixed(1)}" r="3.2" fill="${t.muted}"/>
        <circle cx="${P(f.length-1).toFixed(1)}" cy="${x(f[f.length-1].v).toFixed(1)}" r="4" fill="${E}"/>
        <text x="12" y="84" fill="${t.muted}" font-size="14">${f[0].q.slice(0,4)}: ${f[0].v}%</text>
        <text x="268" y="84" text-anchor="end" fill="${E}" font-size="14" font-weight="700">'25Q2: ${f[f.length-1].v}%</text>
      </svg></div>`}const k=w=>{const B=Math.abs(Math.round(w));return B===1?" نقطة":B===2?" نقطتين":B>=3&&B<=10?" نقاط":" نقطة"},S=l.unemp_delta!==null&&l.unemp_delta!==void 0?l.unemp_delta===0?r?"مستقرة":"Flat":me(l.unemp_delta,0,r?k(l.unemp_delta):" pp"):"",$=a.guideDosExp,h=!!i.linkedTrack;let T="";h?T=Ut(i.linkedTrack,$,6).items.map(B=>{const M=j[B.id],P=M?r?M.name_ar:M.name_en:B.id;return`<span class="guide-skill-pill">${s(P)} <strong>${Math.round(B.pct)}%</strong></span>`}).join(""):T=(i.skills?.[$]?.[r?"ar":"en"]||[]).map(B=>`<span class="guide-skill-pill">${s(B)}</span>`).join("");const g=a.guideAudience==="student",v=g?o.guideNextStuLbl:o.guideNextProLbl,_=g?r?i.step_stu_ar:i.step_stu_en:r?i.step_pro_ar:i.step_pro_en;c.innerHTML=`
      <div class="guide-dos-head">
        <h3 class="guide-dos-title">${s(p)}</h3>
        <span class="guide-status-tag${d}">${s(u)}</span>
      </div>
      <div class="guide-deg-pills">${b.map(w=>`<span class="guide-deg-pill">${s(w)}</span>`).join("")}</div>
      <div class="guide-trio">
        <div class="guide-trio-col">
          <span class="guide-trio-kicker">${s(o.guidePastKicker)}</span>
          <span class="guide-trio-big"><bdi dir="ltr">${l.unemp_base}% → ${l.unemp_latest}%</bdi> ${S?`<small style="font-size:0.78rem;color:var(--ink-muted);font-weight:700;">(${s(S)})</small>`:""}</span>
          ${L}
          ${y?`<p class="guide-trio-text" style="margin-top:4px;">${s(y)}</p>`:""}
        </div>
        <div class="guide-trio-col">
          <span class="guide-trio-kicker">${s(o.guideNowKicker)}</span>
          <span class="guide-trio-big">${s(o.guideTileRate(l.unemp_latest))}</span>
          <p class="guide-trio-text" style="font-weight:600;color:var(--ink-primary);">${s(o.guideGenderSplit(l.unemp_male,l.unemp_female))}</p>
          <p class="guide-trio-text">${s(o.guideShareText(l.share_latest,l.share_base))} ${s(r?i.now_ar:i.now_en)}</p>
        </div>
        <div class="guide-trio-col">
          <span class="guide-trio-kicker">${s(o.guideFutKicker)}</span>
          <p class="guide-trio-text" style="margin-top:2px;">${s(r?i.fut_ar:i.fut_en)}</p>
        </div>
      </div>
      <div class="guide-dos-skills">
        <div class="guide-dos-skills-head">
          <span class="guide-dos-skills-title">
            ${s(o.guideDosSkillsTitle)}
            <span class="guide-scope-tag${h?" is-empirical":""}">${s(h?o.guideScopeEmp:o.guideScopeRef)}</span>
          </span>
          <div class="seg-group macro-seg" role="group">
            ${["0-2","3-5","5+"].map(w=>{const B=w==="0-2"?o.guideExp0Sub:w==="3-5"?o.guideExp3Sub:o.guideExp5Sub;return`<button type="button" class="macro-seg-btn${$===w?" active":""}" data-guide-dosexp="${w}">${s(B)}</button>`}).join("")}
          </div>
        </div>
        <div class="guide-skill-pills">${T}</div>
      </div>
      <div class="guide-next-step">
        <div><strong>${s(v)}</strong> ${s(_)}</div>
        ${h?`<button type="button" class="guide-cta-soft" data-open-track="${s(i.linkedTrack)}">${s(o.guideOpenInIndex)}</button>`:""}
      </div>`}function st(e,t,o){const n=e.lfs?.specializations;if(!n)return;const c=a.lang==="ar";document.getElementById("guide-majors-title").textContent=o.guideMajorsTitle,document.getElementById("guide-majors-sub").textContent=o.guideMajorsSub;const l=document.getElementById("guide-major-search");l&&(l.placeholder=o.guideSearchPh);const i=[{key:"all",label:o.guideFiltAll},{key:"low",label:o.guideFiltLow},{key:"fast",label:o.guideFiltFast},{key:"skill",label:o.guideFiltSkill}];document.getElementById("guide-major-filters").innerHTML=i.map(d=>`<button type="button" class="guide-chip${a.guideFilter===d.key?" active":""}" data-guide-filter="${d.key}">${s(d.label)}</button>`).join("");const r=ce(a.guideSearch||"").trim(),p=n.items.filter(d=>{const b=Vt[d.key];return!b||a.guideFilter!=="all"&&b.bucket!==a.guideFilter?!1:r?ce([d.ar,d.en,...b.degrees_ar||[],...b.degrees_en||[]].join(" ")).includes(r):!0});p.length&&!p.some(d=>d.key===a.guideSelectedMajor)&&(a.guideSelectedMajor=p[0].key);const u=document.getElementById("guide-major-grid");p.length?u.innerHTML=p.map(d=>{const b=d.key===a.guideSelectedMajor,m=d.unemp_latest<=4?" is-low":d.unemp_latest<=8?" is-mid":" is-high",y=`${d.unemp_base}% → ${d.unemp_latest}%`;return`
          <button type="button" class="guide-major-tile${b?" active":""}" data-guide-major="${s(d.key)}" role="option" aria-selected="${b}">
            <span class="guide-tile-name">${s(c?d.ar:d.en)}</span>
            <span class="guide-tile-meta">
              <span class="guide-tile-rate${m}">${s(o.guideTileRate(d.unemp_latest))}</span>
              <span class="guide-tile-trend"><bdi dir="ltr">${s(y)}</bdi></span>
            </span>
          </button>`}).join(""):u.innerHTML=`<div class="guide-empty-search">${s(o.guideTileEmpty)}</div>`,Jt(e,t,o)}function vt(e,t,o){const n=a.guideGrowthMode;document.getElementById("guide-growth-title").textContent=o.guideGrowthTitle,document.getElementById("guide-growth-sub").textContent=o.guideGrowthSub,Ie("guide-growth-modes",[{key:"fast",label:o.guideGMFast},{key:"big",label:o.guideGMBig},{key:"occ",label:o.guideGMOcc}],n,"guide-gmode");const c=a.lang==="ar";let l=[];n==="occ"?l=[...e.admin?.occupation_growth||[]].filter(u=>u.base_saudi>=1e4).sort((u,d)=>d.growth_pct-u.growth_pct):n==="big"?l=[...e.admin?.activity_growth||[]].sort((u,d)=>d.latest_saudi-u.latest_saudi):l=[...e.admin?.activity_growth||[]].filter(u=>u.base_saudi>=25e3).sort((u,d)=>d.growth_pct-u.growth_pct);const i=a.guideGrowthAll?l:l.slice(0,5),r=Math.max(...n==="big"?i.map(u=>u.latest_saudi):i.map(u=>Math.abs(u.growth_pct)),1);document.getElementById("guide-growth-list").innerHTML=i.map((u,d)=>{const b=c?u.ar:u.en,m=n==="big",y=m?u.latest_saudi:u.growth_pct,f=Math.max(4,Math.abs(y)/r*100),L=m?d===0?t.gold:t.emerald:u.growth_pct<0?t.copper:d===0?t.gold:t.emerald,k=m?"":u.growth_pct>=0?" is-pos":" is-neg",S=m?Se(u.latest_saudi):me(u.growth_pct,1,"%"),$=m?me(u.growth_pct,1,"%"):Se(u.latest_saudi);return`
        <div class="guide-cbar-row">
          <div class="guide-cbar-top">
            <span class="guide-cbar-name">${s(b)}</span>
            <span class="guide-cbar-val${k}">
              <span class="guide-cbar-sub"><bdi dir="ltr">${s($)}</bdi></span>
              <bdi dir="ltr">${s(S)}</bdi>
            </span>
          </div>
          <div class="macro-track macro-track-lg"><span class="macro-fill" style="width:${f.toFixed(1)}%;background:${L};"></span></div>
        </div>`}).join("");const p=document.getElementById("guide-growth-more");p&&(p.style.display=l.length>5?"inline-flex":"none",p.textContent=a.guideGrowthAll?o.guideShowTop5:`${o.guideShowAll} (${l.length})`)}function Ua(e,t,o){const n=a.lang==="ar";document.getElementById("guide-future-title").textContent=o.guideFutureTitle,document.getElementById("guide-future-sub").textContent=o.guideFutureSub;const c=n?[{t:"المعرفة التقنية (أكثر من 70% بالسعودية)",lead:!0},{t:"الشبكات والأمن السيبراني",lead:!0},{t:"الذكاء الاصطناعي والبيانات الضخمة",lead:!0},{t:"التفكير التحليلي والإبداعي"},{t:"المرونة والتكيّف السريع"},{t:"الفضول والتعلّم المستمر"}]:[{t:"Tech literacy (over 70% in KSA)",lead:!0},{t:"Networks & cybersecurity",lead:!0},{t:"AI & big data",lead:!0},{t:"Analytical & creative thinking"},{t:"Resilience, flexibility & agility"},{t:"Curiosity & lifelong learning"}],l=n?["أخصائيو البيانات الضخمة","مهندسو التقنية المالية (FinTech)","أخصائيو الذكاء الاصطناعي وتعلّم الآلة","مطوّرو البرمجيات والتطبيقات","مهندسو الطاقة المتجددة والبيئة","التمريض والرعاية الصحية","التعليم الثانوي والجامعي"]:["Big Data Specialists","FinTech Engineers","AI & ML Specialists","Software & App Developers","Renewable Energy & Env. Engineers","Nursing & Care Professionals","Secondary & Tertiary Teachers"],i=n?["موظفو إدخال البيانات","صرّافو البنوك","موظفو خدمات البريد","أمناء الصناديق وموظفو التذاكر","السكرتارية والمساعدة الإدارية الروتينية"]:["Data Entry Clerks","Bank Tellers","Postal Service Clerks","Cashiers & Ticket Clerks","Routine Admin & Secretarial Roles"],r=Le(e.future_outlook?.wef_url||"https://www.weforum.org/publications/the-future-of-jobs-report-2025/5-region-economy-and-industry-insights");document.getElementById("guide-future-body").innerHTML=`
      <div class="guide-fut-group">
        <div class="guide-fut-label"><span class="guide-fut-dot" style="background:${t.gold};"></span>${s(o.guideFutRiseLbl)}</div>
        <div class="guide-fut-tags">${c.map(p=>`<span class="guide-fut-tag${p.lead?" is-lead":""}">${s(p.t)}</span>`).join("")}</div>
      </div>
      <div class="guide-fut-group">
        <div class="guide-fut-label"><span class="guide-fut-dot" style="background:${t.emerald};"></span>${s(o.guideFutJobsUpLbl)}</div>
        <div class="guide-fut-tags">${l.map(p=>`<span class="guide-fut-tag">${s(p)}</span>`).join("")}</div>
      </div>
      <div class="guide-fut-group">
        <div class="guide-fut-label"><span class="guide-fut-dot" style="background:${t.copper};"></span>${s(o.guideFutJobsDnLbl)}</div>
        <div class="guide-fut-tags">${i.map(p=>`<span class="guide-fut-tag">${s(p)}</span>`).join("")}</div>
      </div>
      <div class="guide-fut-foot">
        <span>${s(o.guideFutFoot)}</span>
        ${r?`<a class="macro-bulletin-link" href="${s(r)}" target="_blank" rel="noopener noreferrer">${s(o.guideFutLink)}</a>`:""}
      </div>`}function xt(e,t){const o=a.lang==="ar";document.getElementById("guide-exp-title").textContent=t.guideExpTitle,document.getElementById("guide-exp-sub").textContent=t.guideExpSub,document.getElementById("guide-jump-analyzer").textContent=t.guideJumpAnalyzer;const n=[{key:"0-2",lbl:t.guideExp0,sub:t.guideExp0Sub},{key:"3-5",lbl:t.guideExp3,sub:t.guideExp3Sub},{key:"5+",lbl:t.guideExp5,sub:t.guideExp5Sub}];document.getElementById("guide-exp-stages").innerHTML=n.map(k=>`<button type="button" class="guide-stage-btn${a.guideExpBand===k.key?" active":""}" data-guide-exp="${k.key}">${s(k.lbl)} <small>${s(k.sub)}</small></button>`).join("");const c=Fe(C,5);a.guideExpTrack!=="all"&&!c.includes(a.guideExpTrack)&&(a.guideExpTrack="all"),Ie("guide-exp-tracks",[{key:"all",label:t.guideTrAll},...c.map(k=>({key:k,label:ie(k,C)}))],a.guideExpTrack,"guide-track");const l=Ut(a.guideExpTrack,a.guideExpBand,6),i=Math.max(...l.items.map(k=>k.pct||0),1),r=l.items.map((k,S)=>{const $=j[k.id],h=$?o?$.name_ar:$.name_en:k.id;return`
        <div class="guide-cbar-row">
          <div class="guide-cbar-top">
            <span class="guide-cbar-name">${s(h)}</span>
            <span class="guide-cbar-val"><bdi dir="ltr">${k.pct.toFixed(1)}%</bdi></span>
          </div>
          <div class="macro-track macro-track-lg"><span class="macro-fill" style="width:${(k.pct/i*100).toFixed(1)}%;background:${S<2?e.gold:e.emerald};"></span></div>
        </div>`}).join(""),p=a.guideExpBand==="5+"?"0-2":a.guideExpBand,u=a.guideExpBand==="0-2"?"3-5":"5+",d=C?.slices?.[`${a.guideExpTrack}|${p}`]?.skills||[],b=C?.slices?.[`${a.guideExpTrack}|${u}`]?.skills||[],m=Object.fromEntries(d.map(k=>[k.id,k.pct])),y=b.map(k=>({id:k.id,toPct:k.pct,diff:k.pct-(m[k.id]||0)})).filter(k=>k.diff>1).sort((k,S)=>S.diff-k.diff).slice(0,4),f=k=>k==="0-2"?t.guideExp0Sub:k==="3-5"?t.guideExp3Sub:t.guideExp5Sub,L=y.map(k=>{const S=j[k.id],$=S?o?S.name_ar:S.name_en:k.id;return`
        <div class="guide-jump-item">
          <span>${s($)}</span>
          <span class="guide-jump-delta"><bdi dir="ltr">${me(k.diff,1," pp")}</bdi></span>
        </div>`}).join("");document.getElementById("guide-exp-layout").innerHTML=`
      <div class="guide-exp-box">
        <h3 class="guide-exp-box-title">${s(t.guideExpTopTitle(l.count))}</h3>
        <div class="guide-clean-bars">${r}</div>
      </div>
      <div class="guide-exp-box">
        <h3 class="guide-exp-box-title">${s(t.guideExpJumpTitle(f(p),f(u)))}</h3>
        <div class="guide-jump-list">${L}</div>
        <p class="guide-exp-note">${s(t.guideExpJumpNote)}</p>
      </div>`}function Qt(){const e=D(),t=I(),o=V;document.getElementById("guide-kicker").textContent=e.guideKicker,document.getElementById("guide-heading").textContent=e.guideHeading,document.getElementById("guide-subtitle").textContent=e.guideSubtitle,document.getElementById("guide-jump-index").textContent=e.guideJumpIndex;const n=C?.meta?.last_updated?` · ${a.lang==="ar"?"آخر تحديث":"Updated"}: ${C.meta.last_updated}`:"";document.getElementById("guide-hero-note").textContent=`${e.guideHeroNote}${n}`;const c=a.guideAudience==="student";document.getElementById("guide-audience-row").innerHTML=`
      <button type="button" class="guide-aud-btn${c?" active":""}" data-guide-aud="student" aria-pressed="${c}">${s(e.guideAudStudent)}</button>
      <button type="button" class="guide-aud-btn${c?"":" active"}" data-guide-aud="pro" aria-pressed="${!c}">${s(e.guideAudPro)}</button>`;const l=document.getElementById("guide-stack");l&&l.classList.toggle("is-pro",!c);const i=c?[{lbl:e.guideRStu1Lbl,val:"+42.6%",cls:"is-emerald",desc:e.guideRStu1Desc},{lbl:e.guideRStu2Lbl,val:"4%",cls:"is-gold",desc:e.guideRStu2Desc},{lbl:e.guideRStu3Lbl,val:e.guideRStu3Val,cls:"",desc:e.guideRStu3Desc}]:[{lbl:e.guideRPro1Lbl,val:"38%",cls:"is-gold",desc:e.guideRPro1Desc},{lbl:e.guideRPro2Lbl,val:"40%",cls:"is-emerald",desc:e.guideRPro2Desc},{lbl:e.guideRPro3Lbl,val:"45%",cls:"",desc:e.guideRPro3Desc}];document.getElementById("guide-reality-grid").innerHTML=i.map(r=>`
      <article class="guide-reality-card">
        <span class="guide-reality-label">${s(r.lbl)}</span>
        <span class="guide-reality-num ${r.cls}"><bdi>${s(r.val)}</bdi></span>
        <p class="guide-reality-desc">${s(r.desc)}</p>
      </article>`).join(""),o&&(st(o,t,e),vt(o,t,e),Ua(o,t,e)),xt(t,e),document.getElementById("guide-share-bar").innerHTML=`
      <div class="guide-share-copy">
        <strong>${s(e.guideShareTitle)}</strong>
        <span>${s(e.guideShareSub)}</span>
        <span style="display:block;margin-top:4px;font-size:0.72rem;color:var(--ink-muted);">${s(e.guideShareSources)}</span>
      </div>
      <div class="guide-share-actions">
        <button type="button" class="guide-cta-soft" data-share-hash="guide">${s(e.guideShareBtnStu)}</button>
        <button type="button" class="guide-cta-soft" data-share-hash="index">${s(e.guideShareBtnPro)}</button>
        <button type="button" class="guide-cta-soft" data-share-hash="macro">${s(e.guideShareBtnMacro)}</button>
        <a class="guide-cta-soft guide-cta-linkedin" href="https://www.linkedin.com/in/abdulaziz-alharbi-2b8a64256/" target="_blank" rel="noopener noreferrer"><svg class="li-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"/></svg><span>${s(e.guideShareLinkedin)}</span></a>
      </div>`}function H(e){return e==null||Number.isNaN(Number(e))?"—":Math.round(Number(e)).toLocaleString("en-US")}function Se(e){const t=Number(e);return Number.isFinite(t)?Math.abs(t)>=1e6?`${(t/1e6).toFixed(2)}M`:Math.abs(t)>=1e3?`${(t/1e3).toFixed(1)}K`:H(t):"—"}function qe(e){const t=Number(e);if(t===0)return"0";if(Math.abs(t)>=1e6){const o=t/1e6;return`${Number.isInteger(o)?o:o.toFixed(1)}M`}return Math.abs(t)>=1e3?`${Math.round(t/1e3)}K`:String(Math.round(t))}function me(e,t,o){const n=Number(e);return Number.isFinite(n)?`${n>0?"+":n<0?"−":""}${Math.abs(n).toFixed(t)}${o||""}`:"—"}function fe(e){return a.lang==="ar"?e.ar||e.en||"":e.en||e.ar||""}function Ie(e,t,o,n){const c=document.getElementById(e);c&&(c.innerHTML=t.map(l=>{const i=l.key===o;return`<button type="button" class="macro-seg-btn${i?" active":""}" data-${n}="${s(l.key)}" aria-pressed="${i}">${s(l.label)}</button>`}).join(""))}function ot(e){e&&e.querySelectorAll("[data-mtip]").forEach(t=>{t.addEventListener("mouseenter",o=>{Qe(o,t.getAttribute("data-mtip"))}),t.addEventListener("mousemove",o=>{At(o)}),t.addEventListener("mouseleave",Be),t.addEventListener("focus",()=>{const o=t.getBoundingClientRect();Qe({clientX:o.left+o.width/2,clientY:o.top},t.getAttribute("data-mtip"))}),t.addEventListener("blur",Be)})}function Yt(e,t,o){Ie("macro-gosi-modes",[{key:"saudi",label:o.macroGosiModeSaudi},{key:"total",label:o.macroGosiModeTotal},{key:"new",label:o.macroGosiModeNew}],a.macroGosiMode,"gosi-mode");const n=document.getElementById("macro-gosi-legend"),c=document.getElementById("macro-gosi-chart"),l=document.getElementById("macro-gosi-foot"),i=a.macroGosiMode,r=560,p=248,u={top:18,right:20,bottom:32,left:48},d=r-u.left-u.right,b=p-u.top-u.bottom;if(i==="new"){const y=(e.admin.series||[]).filter(T=>(T.new_total||0)>0);n.innerHTML=[{c:t.gold,l:o.macroGosiLegNewS},{c:t.teal,l:o.macroGosiLegNewNS}].map(T=>`<span class="macro-legend-item"><span class="macro-legend-swatch" style="background:${T.c};height:8px;width:8px;border-radius:2px;"></span>${s(T.l)}</span>`).join("");const f=Math.max(...y.map(T=>T.new_total||0),1)*1.14,L=[0,.25,.5,.75,1].map(T=>f*T),k=d/Math.max(y.length,1),S=Math.max(12,Math.min(28,k*.62)),$=T=>u.top+b-T/f*b;let h=`<svg viewBox="0 0 ${r} ${p}" role="img" aria-label="${s(o.macroGosiTitle)}">`;L.forEach(T=>{const g=$(T);h+=`<line x1="${u.left}" y1="${g.toFixed(1)}" x2="${r-u.right}" y2="${g.toFixed(1)}" stroke="${t.gridMinor}" stroke-dasharray="3 3"/>`,h+=`<text x="${u.left-8}" y="${(g+3.5).toFixed(1)}" text-anchor="end" fill="${t.muted}" font-size="10">${s(qe(T))}</text>`}),y.forEach((T,g)=>{const v=u.left+k*(g+.5),_=v-S/2,w=(T.new_saudi||0)/f*b,B=(T.new_non_saudi||0)/f*b,M=u.top+b-w,P=M-B,x=s(`<strong>${T.q}</strong><br>${o.macroGosiLegNewS}: ${H(T.new_saudi)}<br>${o.macroGosiLegNewNS}: ${H(T.new_non_saudi)}<br>${o.macroGosiLegTotal}: ${H(T.new_total)}`);h+=`<g class="macro-hit" tabindex="0" data-mtip="${x}">`,h+=`<rect x="${_.toFixed(1)}" y="${M.toFixed(1)}" width="${S.toFixed(1)}" height="${w.toFixed(1)}" fill="${t.gold}" rx="2"/>`,h+=`<rect x="${_.toFixed(1)}" y="${P.toFixed(1)}" width="${S.toFixed(1)}" height="${B.toFixed(1)}" fill="${t.teal}" rx="2"/>`,(g===y.length-1||T.new_total===Math.max(...y.map(E=>E.new_total)))&&(h+=`<text x="${v.toFixed(1)}" y="${(P-5).toFixed(1)}" text-anchor="middle" fill="${t.primary}" font-size="9.5" font-weight="700">${s(qe(T.new_total))}</text>`),(g%2===0||g===y.length-1)&&(h+=`<text x="${v.toFixed(1)}" y="${p-10}" text-anchor="middle" fill="${t.muted}" font-size="9.5">${s(T.q.replace("20","'"))}</text>`),h+="</g>"}),h+="</svg>",c.innerHTML=h}else{const y=e.admin.series||[],f=i==="saudi"?[{key:"saudi",color:t.gold,width:2.8,fill:!0,label:o.macroGosiLegSaudiAll},{key:"saudi_m",color:t.emerald,width:2,fill:!1,label:o.macroGosiLegSaudiM},{key:"saudi_f",color:t.teal,width:2.1,fill:!1,label:o.macroGosiLegSaudiF}]:[{key:"total",color:t.gold,width:2.8,fill:!0,label:o.macroGosiLegTotal},{key:"non_saudi",color:t.teal,width:2,fill:!1,label:o.macroGosiLegNonSaudi},{key:"saudi",color:t.emerald,width:2.1,fill:!1,label:o.macroGosiLegSaudiAll}];n.innerHTML=f.map(T=>`<span class="macro-legend-item"><span class="macro-legend-swatch" style="background:${T.color};"></span>${s(T.label)}</span>`).join("");const L=Math.max(...y.map(T=>T[f[0].key]||0),1)*1.12,k=[0,.25,.5,.75,1].map(T=>L*T),S=T=>u.left+(y.length>1?T/(y.length-1)*d:d/2),$=T=>u.top+b-T/L*b;let h=`<svg viewBox="0 0 ${r} ${p}" role="img" aria-label="${s(o.macroGosiTitle)}">`;h+=`<defs><linearGradient id="macroGosiGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${t.gold}" stop-opacity="0.26"/><stop offset="100%" stop-color="${t.gold}" stop-opacity="0.01"/></linearGradient></defs>`,k.forEach(T=>{const g=$(T);h+=`<line x1="${u.left}" y1="${g.toFixed(1)}" x2="${r-u.right}" y2="${g.toFixed(1)}" stroke="${t.gridMinor}" stroke-dasharray="3 3"/>`,h+=`<text x="${u.left-8}" y="${(g+3.5).toFixed(1)}" text-anchor="end" fill="${t.muted}" font-size="10">${s(qe(T))}</text>`}),f.forEach(T=>{const g=y.map((_,w)=>`${S(w).toFixed(1)},${$(_[T.key]||0).toFixed(1)}`);T.fill&&g.length>1&&(h+=`<polygon points="${u.left},${(u.top+b).toFixed(1)} ${g.join(" ")} ${(u.left+d).toFixed(1)},${(u.top+b).toFixed(1)}" fill="url(#macroGosiGrad)"/>`),h+=`<polyline fill="none" stroke="${T.color}" stroke-width="${T.width}" stroke-linejoin="round" stroke-linecap="round" points="${g.join(" ")}"/>`;const v=y[y.length-1];if(v){const _=S(y.length-1),w=$(v[T.key]||0);h+=`<circle cx="${_.toFixed(1)}" cy="${w.toFixed(1)}" r="3.6" fill="${T.color}" stroke="${t.nodeFill}" stroke-width="1.5"/>`,h+=`<text x="${(_-5).toFixed(1)}" y="${(w-7).toFixed(1)}" text-anchor="end" fill="${T.color}" font-size="9.5" font-weight="700">${s(Se(v[T.key]))}</text>`}}),y.forEach((T,g)=>{const v=S(g);if(T.q.endsWith("Q1")||g===y.length-1){const w=T.q.endsWith("Q1")?T.q.slice(0,4):"'25Q4";h+=`<text x="${v.toFixed(1)}" y="${p-10}" text-anchor="middle" fill="${t.muted}" font-size="9.5">${s(w)}</text>`}const _=s(`<strong>${T.q}</strong><br>${f.map(w=>`${w.label}: ${H(T[w.key])}`).join("<br>")}`);h+=`<circle class="macro-hit" cx="${v.toFixed(1)}" cy="${$(T[f[0].key]||0).toFixed(1)}" r="8" fill="transparent" tabindex="0" data-mtip="${_}"/>`}),h+="</svg>",c.innerHTML=h}const m=e.admin.latest;l.innerHTML=`
      <div class="macro-foot-cell">
        <span class="macro-foot-label">${s(o.macroGosiFootSaudi)}</span>
        <span class="macro-foot-val num">${s(H(m.gosi_saudi))}</span>
      </div>
      <div class="macro-foot-cell">
        <span class="macro-foot-label">${s(o.macroGosiFootFem)}</span>
        <span class="macro-foot-val num">${s(Se(m.gosi_saudi_f))} (+${m.saudi_f_growth_since_base_pct}%)</span>
      </div>
      <div class="macro-foot-cell">
        <span class="macro-foot-label">${s(o.macroGosiFootNew)}</span>
        <span class="macro-foot-val num">${s(H(m.new_total))}</span>
      </div>`,ot(c)}function Xt(e,t,o){const n=a.macroWbMetric;Ie("macro-wb-metrics",[{key:"unemp",label:o.macroWbUnemp},{key:"lfpr",label:o.macroWbLfpr},{key:"fem_lfpr",label:o.macroWbFem}],n,"wb-metric");const c=e.world_bank,l=c.years||[],i=Object.fromEntries((c.economies||[]).map(x=>[x.code,x])),r=document.getElementById("macro-wb-legend"),p=document.getElementById("macro-wb-chart"),u=document.getElementById("macro-wb-bars"),d=[{code:"SAU",color:t.gold,dashed:!1,width:2.8,label:o.macroWbLegSau},{code:"WLD",color:t.emerald,dashed:!0,width:1.9,label:o.macroWbLegWld},{code:"OED",color:t.teal,dashed:!0,width:1.9,label:o.macroWbLegOed}].filter(x=>i[x.code]);r.innerHTML=d.map(x=>`<span class="macro-legend-item"><span class="macro-legend-swatch${x.dashed?" is-dashed":""}" style="${x.dashed?`border-color:${x.color}`:`background:${x.color}`};"></span>${s(x.label)}</span>`).join("");const b=d.flatMap(x=>(i[x.code][n]||[]).filter(E=>E!=null)),m=Math.min(...b,0),y=Math.max(...b,1),f=n==="unemp"?0:Math.max(0,Math.floor((m-6)/10)*10),L=n==="unemp"?Math.ceil(y+1.5):Math.min(100,Math.ceil((y+6)/10)*10),k=560,S=128,$={top:14,right:38,bottom:24,left:40},h=k-$.left-$.right,T=S-$.top-$.bottom,g=x=>$.left+(l.length>1?x/(l.length-1)*h:h/2),v=x=>$.top+T-(x-f)/Math.max(L-f,1)*T;let _=`<svg viewBox="0 0 ${k} ${S}" role="img" aria-label="${s(o.macroWbTitle)}">`;[0,.5,1].forEach(x=>{const E=f+(L-f)*x,A=v(E);_+=`<line x1="${$.left}" y1="${A.toFixed(1)}" x2="${k-$.right}" y2="${A.toFixed(1)}" stroke="${t.gridMinor}" stroke-dasharray="3 3"/>`,_+=`<text x="${$.left-6}" y="${(A+3.5).toFixed(1)}" text-anchor="end" fill="${t.muted}" font-size="9.5">${E.toFixed(0)}%</text>`}),d.forEach(x=>{const E=i[x.code][n]||[],A=[];E.forEach((z,Z)=>{z!=null&&A.push(`${g(Z).toFixed(1)},${v(z).toFixed(1)}`)}),_+=`<polyline fill="none" stroke="${x.color}" stroke-width="${x.width}"${x.dashed?' stroke-dasharray="5 3.5"':""} stroke-linecap="round" stroke-linejoin="round" points="${A.join(" ")}"/>`});const w=d.map(x=>{const E=i[x.code][n]||[],A=E[E.length-1];return A!=null?{color:x.color,v:A,lx:g(E.length-1),rawY:v(A),y:v(A)}:null}).filter(Boolean).sort((x,E)=>x.rawY-E.rawY);for(let x=1;x<w.length;x++)w[x].y-w[x-1].y<10.5&&(w[x].y=w[x-1].y+10.5);w.forEach(x=>{_+=`<circle cx="${x.lx.toFixed(1)}" cy="${x.rawY.toFixed(1)}" r="3.2" fill="${x.color}"/>`,_+=`<text x="${(x.lx+5).toFixed(1)}" y="${(x.y+3.2).toFixed(1)}" text-anchor="start" fill="${x.color}" font-size="9" font-weight="700">${x.v.toFixed(1)}%</text>`}),l.forEach((x,E)=>{const A=g(E);(E%2===0||E===l.length-1)&&(_+=`<text x="${A.toFixed(1)}" y="${S-6}" text-anchor="middle" fill="${t.muted}" font-size="9">${s(x)}</text>`);const z=d.map(de=>{const ae=i[de.code][n]?.[E];return`${de.label}: ${ae!=null?`${ae.toFixed(2)}%`:"—"}`}).join("<br>"),Z=i.SAU?.[n]?.[E]??f;_+=`<circle class="macro-hit" cx="${A.toFixed(1)}" cy="${v(Z).toFixed(1)}" r="8" fill="transparent" tabindex="0" data-mtip="${s(`<strong>${x}</strong><br>${z}`)}"/>`}),_+="</svg>",p.innerHTML=_;const B=`${n}_delta`,M=[...c.economies||[]].sort((x,E)=>{const A=x.latest?.[n]??0,z=E.latest?.[n]??0;return n==="unemp"?A-z:z-A}),P=Math.max(...M.map(x=>x.latest?.[n]??0),1);u.innerHTML=M.map(x=>{const E=x.latest?.[n]??0,A=x.latest?.[B],z=Math.max(2,E/P*100),Z=x.code==="SAU",de=Z?t.gold:x.group==="gcc"?t.emerald:x.group==="bench"?t.teal:t.neutral,ae=n==="unemp"?A<0:A>0,ue=A==null||Math.abs(A)<.05?"":ae?" is-good":" is-warn";return`
        <div class="macro-rank-row${Z?" is-saudi":""}">
          <span class="macro-rank-name" title="${s(fe(x))}">${s(fe(x))}</span>
          <div class="macro-track"><span class="macro-fill" style="width:${z.toFixed(1)}%;background:${de};"></span></div>
          <span class="macro-rank-val num">${E.toFixed(2)}%</span>
          <span class="macro-rank-delta num${ue}">${s(me(A,2,""))}</span>
        </div>`}).join(""),ot(p)}function kt(e,t,o){Ie("macro-admin-dims",[{key:"activity",label:o.macroAdminAct},{key:"occupation",label:o.macroAdminOcc},{key:"region",label:o.macroAdminReg}],a.macroAdminDim,"admin-dim"),Ie("macro-admin-sorts",[{key:"count",label:o.macroAdminSortN},{key:"pct",label:o.macroAdminSortP}],a.macroAdminSort,"admin-sort");const c=[...{activity:e.admin.by_activity||[],occupation:e.admin.by_occupation||[],region:e.admin.by_region||[]}[a.macroAdminDim]||[]].sort((u,d)=>a.macroAdminSort==="pct"?d.saudization_pct-u.saudization_pct:d.saudi-u.saudi),l=e.admin.latest?.gosi_saudi||1,i=a.macroAdminDim==="activity"?c.slice(0,12):c,r=a.macroAdminSort==="pct"?100:Math.max(...i.map(u=>u.saudi||0),1),p=document.getElementById("macro-admin-list");p.innerHTML=i.map((u,d)=>{const b=Math.max(2,(a.macroAdminSort==="pct"?u.saudization_pct:u.saudi)/r*100),m=d===0,y=a.macroAdminSort==="pct"?u.saudization_pct>=60?t.emerald:u.saudization_pct>=30?t.gold:t.teal:m?t.gold:t.emerald,f=(u.saudi/l*100).toFixed(1),L=a.macroAdminDim==="region"&&a.macroAdminSort==="count"?o.macroAdminShareLbl(f):o.macroAdminSaudLbl(u.saudization_pct.toFixed(1)),k=u.saudization_pct>=50?"":" is-gold";return`
        <div class="macro-bar-row">
          <div class="macro-bar-top">
            <span class="macro-bar-label" title="${s(fe(u))}">${s(fe(u))}</span>
            <span class="macro-bar-nums">
              <span class="num">${s(H(u.saudi))}</span>
              <span class="macro-pill-mini${k}">${s(L)}</span>
            </span>
          </div>
          <div class="macro-track"><span class="macro-fill" style="width:${b.toFixed(1)}%;background:${y};"></span></div>
        </div>`}).join("")}function Zt(e,t,o){Ie("macro-wage-dims",[{key:"education",label:o.macroWageEdu},{key:"age",label:o.macroWageAge},{key:"activity",label:o.macroWageAct}],a.macroWageDim,"wage-dim");const n=e.lfs,l={education:n.by_education||[],age:n.by_age||[],activity:n.by_main_activity||[]}[a.macroWageDim]||[],i=Math.max(...l.map(d=>d.saudi_sar||0),1);document.getElementById("macro-wage-list").innerHTML=l.map(d=>{const b=d.saudi_sar||0,m=Math.max(3,b/i*100),y=!!d.is_total,f=d.key==="Bachelor’s or equivalent level"||d.key==="Bachelor's or equivalent level"||(d.en||"").includes("Bachelor"),L=y?t.gold:f?t.teal:t.emerald;return`
        <div class="macro-bar-row${y?" is-highlight":""}">
          <div class="macro-bar-top">
            <span class="macro-bar-label" title="${s(fe(d))}">${s(fe(d))}</span>
            <span class="macro-bar-nums">${s(o.macroWageSar(H(b)))}</span>
          </div>
          <div class="macro-track macro-track-lg"><span class="macro-fill" style="width:${m.toFixed(1)}%;background:${L};"></span></div>
        </div>`}).join("");const r=n.wage_trend||[],p=r[r.length-1];document.getElementById("macro-wage-spark-title").textContent=o.macroWageSparkTitle,document.getElementById("macro-wage-spark-meta").textContent=p?o.macroWageSparkMeta(H(p.saudi_sar),H(p.total_sar)):"";const u=document.getElementById("macro-wage-spark");if(r.length>1){const m={top:12,right:16,bottom:20,left:42},y=540-m.left-m.right,f=84-m.top-m.bottom,L=r.flatMap(w=>[w.saudi_sar,w.total_sar]).filter(w=>w>0),k=Math.floor((Math.min(...L)-600)/1e3)*1e3,S=Math.ceil((Math.max(...L)+600)/1e3)*1e3,$=w=>m.left+w/(r.length-1)*y,h=w=>m.top+f-(w-k)/Math.max(S-k,1)*f,T=r.map((w,B)=>`${$(B).toFixed(1)},${h(w.saudi_sar).toFixed(1)}`).join(" "),g=r.map((w,B)=>`${$(B).toFixed(1)},${h(w.total_sar).toFixed(1)}`).join(" ");let v=`<svg viewBox="0 0 540 84" role="img" aria-label="${s(o.macroWageSparkTitle)}">`;[k,S].forEach(w=>{const B=h(w);v+=`<line x1="${m.left}" y1="${B.toFixed(1)}" x2="${540-m.right}" y2="${B.toFixed(1)}" stroke="${t.gridMinor}" stroke-dasharray="3 3"/>`,v+=`<text x="${m.left-6}" y="${(B+3.5).toFixed(1)}" text-anchor="end" fill="${t.muted}" font-size="9">${s(qe(w))}</text>`}),v+=`<polyline fill="none" stroke="${t.teal}" stroke-width="1.6" stroke-dasharray="4 3" points="${g}"/>`,v+=`<polyline fill="none" stroke="${t.gold}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" points="${T}"/>`,r.forEach((w,B)=>{const M=$(B);(B===0||B===r.length-1||w.q.endsWith("Q1"))&&(v+=`<text x="${M.toFixed(1)}" y="80" text-anchor="middle" fill="${t.muted}" font-size="8.8">${s(w.q.replace("20","'"))}</text>`);const P=s(`<strong>${w.q}</strong><br>${o.macroGosiModeSaudi}: ${o.macroWageSar(H(w.saudi_sar))}<br>${o.macroGosiModeTotal}: ${o.macroWageSar(H(w.total_sar))}`);v+=`<circle class="macro-hit" cx="${M.toFixed(1)}" cy="${h(w.saudi_sar).toFixed(1)}" r="7" fill="transparent" tabindex="0" data-mtip="${P}"/>`});const _=$(r.length-1);v+=`<circle cx="${_.toFixed(1)}" cy="${h(p.saudi_sar).toFixed(1)}" r="3.2" fill="${t.gold}"/>`,v+="</svg>",u.innerHTML=v,ot(u)}}function ea(e,t,o){const n=e.riyadh,c=n.quarters||[];if(!c.length)return;(!a.macroRiyadhQ||!c.some(E=>E.q===a.macroRiyadhQ))&&(a.macroRiyadhQ=n.latest_quarter);const l=c.find(E=>E.q===a.macroRiyadhQ)||c[c.length-1];document.getElementById("macro-riyadh-quarters").innerHTML=c.map(E=>{const A=E.q===l.q;return`<button type="button" class="macro-q-btn num${A?" active":""}" data-riyadh-q="${s(E.q)}" aria-pressed="${A}">${s(E.q)}</button>`}).join("");const i=l.qoq_pct!==null&&l.qoq_pct!==void 0?`<span class="macro-vel-delta ${l.qoq_pct>=0?"is-pos":"is-neg"}">${s(me(l.qoq_pct,1,"%"))} QoQ</span>`:'<span class="macro-vel-delta">Base</span>',r=(l.idx_city||0)-(l.idx_country||0);document.getElementById("macro-riyadh-velocity").innerHTML=`
      <div class="macro-vel-tile">
        <span class="macro-vel-label">${s(o.macroVelJobs)} (<bdi>${s(l.q)}</bdi>)</span>
        <span class="macro-vel-value num">${s(H(l.new_jobs))} ${i}</span>
      </div>
      <div class="macro-vel-tile">
        <span class="macro-vel-label">${s(o.macroVelPerCo)}</span>
        <span class="macro-vel-value num">${Number(l.jobs_per_company||0).toFixed(2)}</span>
      </div>
      <div class="macro-vel-tile">
        <span class="macro-vel-label">${s(o.macroVelDays)}</span>
        <span class="macro-vel-value num">${l.days_p25} / ${l.days_median} / ${l.days_p75} <small style="font-size:0.72rem;font-weight:600;color:var(--ink-muted);">${s(o.macroVelDaysUnit)}</small></span>
      </div>
      <div class="macro-vel-tile">
        <span class="macro-vel-label">${s(o.macroVelIdx)}</span>
        <span class="macro-vel-value num">${Number(l.idx_city||0).toFixed(1)} vs ${Number(l.idx_country||0).toFixed(1)} <span class="macro-vel-delta ${r>=0?"is-pos":"is-neg"}">${s(me(r,1,""))}</span></span>
      </div>`,document.getElementById("macro-riyadh-vol-title").textContent=o.macroRiyadhVolTitle,document.getElementById("macro-riyadh-vol-note").textContent=o.macroRiyadhVolNote;const p=document.getElementById("macro-riyadh-vol-chart"),u=340,d=205,b={top:22,right:10,bottom:28,left:36},m=u-b.left-b.right,y=d-b.top-b.bottom,f=Math.max(...c.map(E=>E.new_jobs||0),1)*1.15,L=m/c.length,k=Math.min(34,L*.66),S=E=>b.top+y-E/f*y;let $=`<svg viewBox="0 0 ${u} ${d}" role="img" aria-label="${s(o.macroRiyadhVolTitle)}">`;[0,.5,1].forEach(E=>{const A=f*E,z=S(A);$+=`<line x1="${b.left}" y1="${z.toFixed(1)}" x2="${u-b.right}" y2="${z.toFixed(1)}" stroke="${t.gridMinor}" stroke-dasharray="3 3"/>`,$+=`<text x="${b.left-5}" y="${(z+3.5).toFixed(1)}" text-anchor="end" fill="${t.muted}" font-size="9">${s(qe(A))}</text>`}),c.forEach((E,A)=>{const z=b.left+L*(A+.5),Z=z-k/2,de=(E.new_jobs||0)/f*y,ae=b.top+y-de,ue=E.q===l.q,U=ue?t.gold:t.emerald,be=ue?"1":"0.68",_e=s(`<strong>${E.q}</strong><br>${o.macroVelJobs}: ${H(E.new_jobs)}${E.qoq_pct!==null&&E.qoq_pct!==void 0?` (${me(E.qoq_pct,1,"%")})`:""}`);$+=`<g class="macro-hit" data-riyadh-q="${s(E.q)}" tabindex="0" data-mtip="${_e}">`,$+=`<rect x="${Z.toFixed(1)}" y="${ae.toFixed(1)}" width="${k.toFixed(1)}" height="${de.toFixed(1)}" rx="4" fill="${U}" opacity="${be}"/>`,$+=`<text x="${z.toFixed(1)}" y="${(ae-6).toFixed(1)}" text-anchor="middle" fill="${ue?t.gold:t.secondary}" font-size="8.8" font-weight="${ue?"800":"600"}">${(E.new_jobs/1e3).toFixed(1)}K</text>`,$+=`<text x="${z.toFixed(1)}" y="${d-8}" text-anchor="middle" fill="${ue?t.primary:t.muted}" font-size="8.5" font-weight="${ue?"700":"500"}">${s(E.q.replace("20","'"))}</text>`,$+="</g>"}),$+="</svg>",p.innerHTML=$,ot(p),document.getElementById("macro-riyadh-idx-box").innerHTML=`
      <div class="macro-idx-chip">
        <span>${s(o.macroRiyadhIdxCity)}</span>
        <strong class="num" style="color:${t.gold};">${Number(l.idx_city||0).toFixed(2)}</strong>
      </div>
      <div class="macro-idx-chip">
        <span>${s(o.macroRiyadhIdxKsa)}</span>
        <strong class="num" style="color:${t.teal};">${Number(l.idx_country||0).toFixed(2)}</strong>
      </div>`,document.getElementById("macro-riyadh-ind-title").textContent=o.macroRiyadhIndTitle;const h=l.industries||[],T=Math.max(...h.map(E=>E.pct||0),1);document.getElementById("macro-riyadh-ind-list").innerHTML=h.map((E,A)=>`
      <div class="macro-c-row">
        <div class="macro-c-head">
          <span class="macro-c-label" title="${s(fe(E))}">${s(fe(E))}</span>
          <span class="macro-c-val num">${Number(E.pct).toFixed(1)}%</span>
        </div>
        <div class="macro-track"><span class="macro-fill" style="width:${(E.pct/T*100).toFixed(1)}%;background:${A<3?t.gold:t.emerald};"></span></div>
      </div>`).join(""),document.getElementById("macro-riyadh-mix-title").textContent=o.macroRiyadhMixTitle;const g=l.work_setting||[],v=[t.gold,t.emerald,t.teal];document.getElementById("macro-riyadh-worksetting").innerHTML=`
      <div class="macro-sub-note" style="margin-bottom:6px;">${s(o.macroRiyadhWsNote(l.work_setting_quarter||l.q))}</div>
      <div class="macro-ws-bar">${g.map((E,A)=>`<span class="macro-ws-seg" style="width:${E.pct}%;background:${v[A%v.length]};"></span>`).join("")}</div>
      <div class="macro-ws-legend">${g.map((E,A)=>`<span><span class="macro-ws-dot" style="background:${v[A%v.length]};"></span>${s(fe(E))} <strong class="num">${Number(E.pct).toFixed(1)}%</strong></span>`).join("")}</div>`,document.getElementById("macro-riyadh-sen-title").textContent=o.macroRiyadhSenTitle;const _=l.seniority||[],w=Math.max(..._.map(E=>E.pct||0),1);document.getElementById("macro-riyadh-sen-list").innerHTML=_.map(E=>`
      <div class="macro-c-row">
        <div class="macro-c-head">
          <span class="macro-c-label">${s(fe(E))}</span>
          <span class="macro-c-val num">${Number(E.pct).toFixed(1)}% <span class="macro-c-diff">(${s(me(E.diff_pp,1," pp"))})</span></span>
        </div>
        <div class="macro-track"><span class="macro-fill" style="width:${(E.pct/w*100).toFixed(1)}%;background:${t.teal};"></span></div>
      </div>`).join("");let B=l.q,M=l.salary_bands||[];if(!M.length&&n.latest_salary_quarter){const E=c.find(A=>A.q===n.latest_salary_quarter);E&&(E.salary_bands||[]).length&&(M=E.salary_bands,B=E.q)}document.getElementById("macro-riyadh-sal-title").textContent=o.macroRiyadhSalTitle;const P=document.getElementById("macro-riyadh-sal-badge");P.textContent=B===l.q?B:o.macroRiyadhSalLatest(B);const x=Math.max(...M.map(E=>E.pct||0),1);document.getElementById("macro-riyadh-sal-list").innerHTML=M.map(E=>{const A=E.high?`${Math.round(E.low/1e3)}K–${Math.round(E.high/1e3)}K`:`${Math.round(E.low/1e3)}K+`,z=`${(E.low/12e3).toFixed(1)}K`,Z=E.high?`${(E.high/12e3).toFixed(1)}K`:null;return`
        <div class="macro-c-row">
          <div class="macro-c-head">
            <span class="macro-c-label num"><bdi>${s(A)}</bdi> <span class="macro-c-diff">${s(o.macroRiyadhMoApprox(z,Z))}</span></span>
            <span class="macro-c-val num">${Number(E.pct).toFixed(1)}%</span>
          </div>
          <div class="macro-track"><span class="macro-fill" style="width:${(E.pct/x*100).toFixed(1)}%;background:${t.gold};"></span></div>
        </div>`}).join("")}function Ja(e,t){document.getElementById("macro-sources-title").textContent=t.macroSourcesTitle,document.getElementById("macro-sources-caption").textContent=t.macroSourcesCap;const o=e.lfs.gastat_q2_2026_bulletin,n=(e.meta.sources||[]).map(l=>{const i=a.lang==="ar"?l.name_ar:l.name_en,r=Le(l.url),p=Le(l.csv_url);return`
        <tr>
          <td><strong>${s(i)}</strong></td>
          <td class="num">${s(H(l.rows))}</td>
          <td class="num"><bdi>${s(l.coverage)}</bdi></td>
          <td class="num">${s(l.updated)}</td>
          <td><span class="macro-pill-mini is-muted">${s(l.license)}</span></td>
          <td>
            <span class="macro-src-links">
              ${r?`<a class="macro-src-btn" href="${s(r)}" target="_blank" rel="noopener noreferrer">${s(t.macroOpenPage)}</a>`:""}
              ${p&&p!==r?`<a class="macro-src-btn" href="${s(p)}" target="_blank" rel="noopener noreferrer">${s(t.macroOpenRaw)}</a>`:""}
            </span>
          </td>
        </tr>`});o&&Le(o.url)&&n.push(`
        <tr>
          <td><strong>${s(t.macroBulletinSourceRow)}</strong></td>
          <td class="num">PDF</td>
          <td class="num"><bdi>${s(o.period)}</bdi></td>
          <td class="num">2026-09</td>
          <td><span class="macro-pill-mini is-muted">GASTAT</span></td>
          <td><span class="macro-src-links"><a class="macro-src-btn" href="${s(Le(o.url))}" target="_blank" rel="noopener noreferrer">${s(t.macroOpenPage)}</a></span></td>
        </tr>`);const c=document.getElementById("macro-sources-table-wrap");et(c,!0),c.innerHTML=`
      <table class="macro-table">
        <thead>
          <tr>
            <th>${s(t.macroThSource)}</th>
            <th>${s(t.macroThRows)}</th>
            <th>${s(t.macroThCov)}</th>
            <th>${s(t.macroThUpd)}</th>
            <th>${s(t.macroThLic)}</th>
            <th>${s(t.macroThLinks)}</th>
          </tr>
        </thead>
        <tbody>${n.join("")}</tbody>
      </table>`}function Qa(){const e=D(),t=I();document.getElementById("macro-kicker").textContent=e.macroKicker,document.getElementById("macro-heading").textContent=e.macroHeading,document.getElementById("macro-subtitle").textContent=e.macroSubtitle;const o=V;if(!o){document.getElementById("macro-source-pill").textContent="—",document.getElementById("macro-kpi-grid").innerHTML=`<div class="card"><p>${s(e.macroEmpty)}</p></div>`;return}document.getElementById("macro-source-pill").textContent=e.macroSourcePill(H(o.meta.total_source_rows),H(o.riyadh.cumulative_new_postings));const n=o.admin.latest,c=o.riyadh.quarters[o.riyadh.quarters.length-1],l=Object.fromEntries((o.world_bank.economies||[]).map(b=>[b.code,b])),i=l.SAU,r=l.WLD,p=l.OED;document.getElementById("macro-kpi-grid").innerHTML=`
      <article class="kpi-card macro-kpi-card">
        <div class="kpi-head">
          <span class="kpi-label">${s(e.macroKpi1Label)}</span>
          <span class="kpi-badge num">${s(o.admin.latest_quarter)}</span>
        </div>
        <div class="kpi-value num">${s(Se(n.gosi_saudi))}</div>
        <p class="kpi-sub">${s(e.macroKpi1Sub(H(n.gosi_saudi),n.saudi_growth_since_base_pct,Se(n.gosi_saudi_f),n.saudi_f_growth_since_base_pct,o.admin.base_quarter))}</p>
      </article>
      <article class="kpi-card macro-kpi-card">
        <div class="kpi-head">
          <span class="kpi-label">${s(e.macroKpi2Label)}</span>
          <span class="kpi-badge is-emerald">${s(e.macroKpi2Badge(n.saudization_pct))}</span>
        </div>
        <div class="kpi-value num">${s(Se(n.gosi_total))}</div>
        <p class="kpi-sub">${s(e.macroKpi2Sub(H(n.gosi_total),Se(n.civil_service_total)))}</p>
      </article>
      <article class="kpi-card macro-kpi-card">
        <div class="kpi-head">
          <span class="kpi-label">${s(e.macroKpi3Label)}</span>
          <span class="kpi-badge">${s(e.macroKpi3Badge(c.q))}</span>
        </div>
        <div class="kpi-value num">${s(Se(o.riyadh.cumulative_new_postings))}</div>
        <p class="kpi-sub">${s(e.macroKpi3Sub(H(c.new_jobs),me(c.qoq_pct,1,"%")))}</p>
      </article>
      <article class="kpi-card macro-kpi-card">
        <div class="kpi-head">
          <span class="kpi-label">${s(e.macroKpi4Label)}</span>
          <span class="kpi-badge is-emerald">${s(e.macroKpi4Badge(me(i.latest.unemp_delta,2,""),o.world_bank.base_year))}</span>
        </div>
        <div class="kpi-value num">${i.latest.unemp.toFixed(2)}%</div>
        <p class="kpi-sub">${s(e.macroKpi4Sub(r.latest.unemp.toFixed(2),p.latest.unemp.toFixed(2),o.world_bank.latest_year))}</p>
      </article>`;const u=o.lfs.gastat_q2_2026_bulletin,d=Le(u.url);document.getElementById("macro-bulletin-bar").innerHTML=`
      <span class="macro-bulletin-lead"><span class="macro-bulletin-dot" aria-hidden="true"></span>${s(e.macroBulletinLead(u.period))}</span>
      <div class="macro-bulletin-metrics">
        <span class="macro-b-item">${s(e.macroBTotalUnemp)} <strong class="num">${u.total_unemp_pct.toFixed(1)}%</strong></span>
        <span class="macro-b-item">${s(e.macroBTotalLfpr)} <strong class="num">${u.total_lfpr_pct.toFixed(1)}%</strong></span>
        <span class="macro-b-item">${s(e.macroBSaudiUnemp)} <strong class="num">${u.saudi_unemp_pct.toFixed(1)}%</strong></span>
        <span class="macro-b-item">${s(e.macroBSaudiLfpr)} <strong class="num">${u.saudi_lfpr_pct.toFixed(1)}%</strong></span>
        <span class="macro-b-item">${s(e.macroBSaudiFem)} <strong class="num">${u.saudi_female_unemp_pct.toFixed(1)}%</strong> (${s(e.macroBSaudiFemLfpr)} <bdi class="num" style="font-weight:800;color:var(--ink-primary);">${u.saudi_female_lfpr_pct.toFixed(1)}%</bdi>)</span>
        <span class="macro-b-item">${s(e.macroBSaudiMale)} <strong class="num">${u.saudi_male_unemp_pct.toFixed(1)}%</strong></span>
      </div>
      ${d?`<a class="macro-bulletin-link" href="${s(d)}" target="_blank" rel="noopener noreferrer">${s(e.macroBulletinLink)}</a>`:""}
      <div class="macro-bulletin-caveat">${s(e.macroBulletinCaveat)}</div>`,document.getElementById("macro-gosi-title").textContent=e.macroGosiTitle,document.getElementById("macro-gosi-caption").textContent=e.macroGosiCap(o.admin.quarter_span),document.getElementById("macro-wb-title").textContent=e.macroWbTitle,document.getElementById("macro-wb-caption").textContent=e.macroWbCap(o.world_bank.base_year,o.world_bank.latest_year),document.getElementById("macro-admin-title").textContent=e.macroAdminTitle,document.getElementById("macro-admin-caption").textContent=e.macroAdminCap(o.admin.latest_quarter),document.getElementById("macro-wage-title").textContent=e.macroWageTitle,document.getElementById("macro-wage-caption").textContent=e.macroWageCap(o.lfs.latest_quarter),document.getElementById("macro-riyadh-title").textContent=e.macroRiyadhTitle,document.getElementById("macro-riyadh-caption").textContent=e.macroRiyadhCap(o.riyadh.quarter_span,H(o.riyadh.cumulative_new_postings)),Yt(o,t,e),Xt(o,t,e),kt(o,t,e),Zt(o,t,e),ea(o,t,e),Ja(o,e)}function Te(){Be(),xe(),Ia(),a.activeTab==="guide"?Qt():a.activeTab==="index"?J():a.activeTab==="sectors"?$t():a.activeTab==="macro"?Qa():a.activeTab==="analyzer"?yt():zt()}function Ya(){document.querySelectorAll(".nav-tab").forEach(i=>{i.addEventListener("click",()=>{a.activeTab!==i.dataset.tab&&We(i.dataset.tab)})}),document.getElementById("hero-cta-explore").addEventListener("click",()=>{Kt(!0);const i=document.getElementById("explorer-anchor");i&&i.scrollIntoView({behavior:X()?"auto":"smooth",block:"start"})}),document.getElementById("index-more-btn")?.addEventListener("click",()=>{Kt(!a.indexExpanded,{scrollToAdvanced:!a.indexExpanded})}),document.getElementById("hero-cta-sectors")?.addEventListener("click",()=>{a.activeTab="sectors",Te(),Ue("sectors"),window.scrollTo({top:0,behavior:X()?"auto":"smooth"})}),document.getElementById("hero-cta-analyzer")?.addEventListener("click",()=>{a.activeTab="analyzer",Te(),Ue("analyzer"),window.scrollTo({top:0,behavior:X()?"auto":"smooth"})}),document.getElementById("hero-track-bar").addEventListener("click",i=>{const r=i.target.closest("[data-hero-track]");if(!r)return;const p=r.dataset.heroTrack;a.track=a.track===p?"all":p,J()}),document.getElementById("hero-region-bar")?.addEventListener("click",i=>{const r=i.target.closest("[data-hero-region]");if(!r)return;const p=r.dataset.heroRegion;ze(a.region===p&&p!=="all"?"all":p)}),document.getElementById("earth-controls")?.addEventListener("click",i=>{const r=i.target.closest("[data-earth-mode]");if(r){a.earthMode=r.dataset.earthMode,Ht();return}if(i.target.closest("#earth-btn-reset")){ze("all");return}if(i.target.closest("#earth-btn-zoom-in")){K?.zoomBy?.(1.45,240);return}i.target.closest("#earth-btn-zoom-out")&&K?.zoomBy?.(1/1.45,240)}),document.getElementById("regional-observatory")?.addEventListener("click",i=>{const r=i.target.closest("[data-reg-view]");if(r){a.regionMatrixMode=r.dataset.regView,Gt();return}const p=i.target.closest("[data-sal-skill]");if(p){a.selectedSkillId=p.dataset.salSkill,J(),document.getElementById("skill-inspector")?.scrollIntoView({behavior:X()?"auto":"smooth",block:"center"});return}const u=i.target.closest("[data-select-region]");if(u){const d=u.dataset.selectRegion;ze(a.region===d?"all":d,{scrollToHero:a.region!==d})}}),document.getElementById("constellation-section").addEventListener("click",i=>{const r=i.target.closest("[data-const-skill]");if(r){a.selectedSkillId=r.dataset.constSkill,J();return}const p=i.target.closest("[data-const-hub]");if(p){const u=p.dataset.constHub;a.track=a.track===u?"all":u,J()}}),document.getElementById("constellation-section").addEventListener("keydown",i=>{if(i.key!=="Enter"&&i.key!==" ")return;const r=i.target.closest("[data-const-skill], [data-const-hub]");r&&(i.preventDefault(),r.click())}),document.getElementById("sample-mix-card").addEventListener("click",i=>{const r=i.target.closest("[data-donut-track]");if(r){const u=r.dataset.donutTrack;a.track=a.track===u?"all":u,J();return}const p=i.target.closest("[data-mix-sector]");if(p){const u=p.dataset.mixSector;a.sector=a.sector===u?"all":u,xe(),J()}});const e=document.getElementById("theme-toggle");e&&e.addEventListener("click",()=>{a.theme=a.theme==="dark"?"light":"dark",$a(a.theme),Te()}),document.getElementById("lang-toggle").addEventListener("click",()=>{a.lang=a.lang==="ar"?"en":"ar",ba(a.lang),Te(),a.activeTab==="index"&&K&&Ge(!1)}),document.getElementById("region-select")?.addEventListener("change",i=>{ze(i.target.value)}),document.getElementById("sector-select")?.addEventListener("change",async i=>{a.sector=i.target.value,a.sector!=="all"&&await Re(),xe(),J()}),document.getElementById("city-select")?.addEventListener("change",async i=>{a.city=i.target.value,a.city!=="all"&&await Re(),xe(),J()}),document.getElementById("platform-select")?.addEventListener("change",async i=>{a.platform=i.target.value,a.platform!=="all"&&await Re(),xe(),J()}),document.getElementById("clear-dim-filters-btn")?.addEventListener("click",()=>{a.region="all",a.dirRegion="all",a.sector="all",a.city="all",a.platform="all",xe(),J(),Ge(!0)}),document.getElementById("panel-sectors")?.addEventListener("click",i=>{const r=i.target.closest("[data-select-sector]");if(r){a.selectedSectorId=r.dataset.selectSector,$t(),r.closest("#cs-matrix-card")&&document.getElementById("sector-dossier-anchor")?.scrollIntoView({behavior:X()?"auto":"smooth",block:"start"});return}const p=i.target.closest("[data-sector-go]");if(p){a.sector=p.dataset.sectorGo,a.city="all",a.platform="all",a.activeTab="index",a.indexExpanded=!0,Te(),Ue("index"),document.getElementById("explorer-anchor")?.scrollIntoView({behavior:X()?"auto":"smooth",block:"start"});return}const u=i.target.closest("[data-sector-dir]");if(u){a.dirSector=u.dataset.sectorDir,a.dirPage=1,we(!0),document.getElementById("directory-card")?.scrollIntoView({behavior:X()?"auto":"smooth",block:"start"});return}const d=i.target.closest("[data-dossier-skill]");if(d){a.sector=a.selectedSectorId,a.selectedSkillId=d.dataset.dossierSkill,a.activeTab="index",a.indexExpanded=!0,Te(),document.getElementById("explorer-anchor")?.scrollIntoView({behavior:X()?"auto":"smooth",block:"start"});return}const b=i.target.closest("[data-cs-mode]");if(b){a.csMatrixMode=b.dataset.csMode,Wt();return}const m=i.target.closest("[data-dist-platform]");if(m){a.dirPlatform=a.dirPlatform===m.dataset.distPlatform?"all":m.dataset.distPlatform,a.dirPage=1,we(!0),document.getElementById("directory-card")?.scrollIntoView({behavior:X()?"auto":"smooth",block:"start"});return}const y=i.target.closest("[data-dist-city]");y&&(a.dirCity=a.dirCity===y.dataset.distCity?"all":y.dataset.distCity,a.dirPage=1,we(!0),document.getElementById("directory-card")?.scrollIntoView({behavior:X()?"auto":"smooth",block:"start"}))});const t=document.getElementById("cs-matrix-wrap");t?.addEventListener("mousemove",i=>{const r=i.target.closest("[data-cs-tip]");if(!r){Be();return}Qe(i,`<span class="num">${s(r.dataset.csTip)}</span>`)}),t?.addEventListener("mouseleave",Be),["dir-region-select","dir-sector-select","dir-track-select","dir-exp-select","dir-workmode-select","dir-salary-select","dir-platform-select","dir-city-select"].forEach(i=>{document.getElementById(i)?.addEventListener("change",r=>{i==="dir-region-select"?a.dirRegion=r.target.value:i==="dir-sector-select"?a.dirSector=r.target.value:i==="dir-track-select"?a.dirTrack=r.target.value:i==="dir-exp-select"?a.dirExp=r.target.value:i==="dir-workmode-select"?a.dirWorkMode=r.target.value:i==="dir-salary-select"?a.dirSalaryOnly=r.target.value:i==="dir-platform-select"?a.dirPlatform=r.target.value:i==="dir-city-select"&&(a.dirCity=r.target.value),a.dirPage=1,we(!1)})}),document.getElementById("dir-search-input")?.addEventListener("input",i=>{a.dirSearch=i.target.value,a.dirPage=1,we(!1)}),document.getElementById("dir-prev-btn")?.addEventListener("click",()=>{a.dirPage>1&&(a.dirPage-=1,we(!1))}),document.getElementById("dir-next-btn")?.addEventListener("click",()=>{a.dirPage+=1,we(!1)}),document.getElementById("track-pills").addEventListener("click",i=>{const r=i.target.closest("[data-track]");r&&(a.track=r.dataset.track,J())}),document.getElementById("top-titles-card")?.addEventListener("click",i=>{const r=i.target.closest("[data-title-skill]");if(r){a.selectedSkillId=r.dataset.titleSkill,J(),document.getElementById("skill-inspector")?.scrollIntoView({behavior:X()?"auto":"smooth",block:"nearest"});return}const p=i.target.closest("[data-title-dir]");p&&jt(p.dataset.titleDir)}),document.getElementById("home-highlights-grid")?.addEventListener("click",i=>{const r=i.target.closest("[data-title-dir]");r&&jt(r.dataset.titleDir)});let o=window.innerWidth<=768,n=null;window.addEventListener("resize",()=>{window.clearTimeout(n),n=window.setTimeout(()=>{const i=window.innerWidth<=768;if(i!==o&&(o=i,a.activeTab==="index"&&a.indexExpanded)){const r=Pt();Ot(r,Ze(r))}},150)}),document.getElementById("exp-pills").addEventListener("click",i=>{const r=i.target.closest("[data-exp]");r&&(a.expBand=r.dataset.exp,J())}),document.getElementById("category-select").addEventListener("change",i=>{a.category=i.target.value,J()}),document.getElementById("view-pills").addEventListener("click",i=>{const r=i.target.closest("[data-view]");r&&(a.chartView=r.dataset.view,a.showAllBars=!1,J())}),document.getElementById("gap-sort-wrap").addEventListener("click",i=>{const r=i.target.closest("[data-gap-mode]");r&&(a.gapMode=r.dataset.gapMode,J())}),document.getElementById("show-more-btn").addEventListener("click",()=>{a.showAllBars=!a.showAllBars,J()}),document.getElementById("table-search-input").addEventListener("input",i=>{a.tableSearch=i.target.value,J()}),document.getElementById("viz-body").addEventListener("click",i=>{const r=i.target.closest("[data-sort]");if(r){const u=r.dataset.sort;a.sortBy===u?a.sortDir=a.sortDir==="desc"?"asc":"desc":(a.sortBy=u,a.sortDir=u==="name"?"asc":"desc"),J();return}const p=i.target.closest("[data-skill-id]");p&&(a.selectedSkillId=p.dataset.skillId,J())}),document.getElementById("viz-body").addEventListener("mousemove",i=>{const r=i.target.closest(".heat-cell[title]");if(!r){Be();return}const p=r.getAttribute("title");p&&Qe(i,`<span class="num">${s(p)}</span>`)}),document.getElementById("viz-body").addEventListener("mouseleave",Be),document.getElementById("preset-row").addEventListener("click",i=>{const r=i.target.closest("[data-preset]");if(r){a.jdText=ra[r.dataset.preset]||"",document.getElementById("jd-input").value=a.jdText,Ne();return}i.target.closest("#clear-jd-btn")&&(a.jdText="",document.getElementById("jd-input").value="",Ne())}),document.getElementById("jd-input").addEventListener("input",i=>{a.jdText=i.target.value,Ne()}),document.getElementById("user-skill-chips").addEventListener("click",i=>{const r=i.target.closest("[data-chip-id]");if(!r)return;const p=r.dataset.chipId;a.userChips.has(p)?a.userChips.delete(p):a.userChips.add(p),yt()}),document.getElementById("user-skills-text").addEventListener("input",i=>{a.userSkillsText=i.target.value,Ne()}),document.getElementById("clear-user-skills-btn").addEventListener("click",()=>{a.userChips.clear(),a.userSkillsText="",document.getElementById("user-skills-text").value="",yt()}),document.getElementById("analyzer-results").addEventListener("click",i=>{i.target.closest("#copy-report-btn")&&_a(za())}),document.getElementById("tax-cat-pills").addEventListener("click",i=>{const r=i.target.closest("[data-tax-cat]");r&&(a.taxCat=r.dataset.taxCat,zt())}),document.getElementById("tax-search-input").addEventListener("input",i=>{a.taxSearch=i.target.value,Nt()});const c=document.getElementById("panel-guide");if(c){c.addEventListener("click",r=>{const p=r.target.closest("[data-guide-aud]");if(p){a.guideAudience=p.getAttribute("data-guide-aud"),a.guideAudience==="pro"&&a.guideExpBand==="0-2"?(a.guideExpBand="3-5",a.guideDosExp="3-5"):a.guideAudience==="student"&&(a.guideExpBand="0-2",a.guideDosExp="0-2"),Qt();return}if(r.target.closest("#guide-jump-index")){We("index");return}if(r.target.closest("#guide-jump-analyzer")){We("analyzer");return}const u=r.target.closest("[data-guide-filter]");if(u&&V){a.guideFilter=u.getAttribute("data-guide-filter"),st(V,I(),D());return}const d=r.target.closest("[data-guide-major]");if(d&&V){a.guideSelectedMajor=d.getAttribute("data-guide-major"),st(V,I(),D());return}const b=r.target.closest("[data-guide-dosexp]");if(b&&V){a.guideDosExp=b.getAttribute("data-guide-dosexp"),Jt(V,I(),D());return}const m=r.target.closest("[data-open-track]");if(m){We("index",{track:m.getAttribute("data-open-track"),expBand:a.guideDosExp});return}const y=r.target.closest("[data-guide-gmode]");if(y&&V){a.guideGrowthMode=y.getAttribute("data-guide-gmode"),a.guideGrowthAll=!1,vt(V,I(),D());return}if(r.target.closest("#guide-growth-more")&&V){a.guideGrowthAll=!a.guideGrowthAll,vt(V,I(),D());return}const f=r.target.closest("[data-guide-exp]");if(f){a.guideExpBand=f.getAttribute("data-guide-exp"),xt(I(),D());return}const L=r.target.closest("[data-guide-track]");if(L){a.guideExpTrack=L.getAttribute("data-guide-track"),xt(I(),D());return}const k=r.target.closest("[data-share-hash]");if(k){const S=k.getAttribute("data-share-hash"),$=`${window.location.origin}${window.location.pathname}`.replace(/^null/,""),h=$&&!$.startsWith("about:")?`${$}#${S}`:`#${S}`;navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(h).then(()=>je(D().toastCopied),()=>je(D().toastCopyFail)):je(D().toastCopyFail)}});const i=document.getElementById("guide-major-search");i&&i.addEventListener("input",()=>{a.guideSearch=i.value||"",V&&st(V,I(),D())})}const l=document.getElementById("panel-macro");l&&l.addEventListener("click",i=>{if(!V)return;const r=i.target.closest("[data-gosi-mode]");if(r){a.macroGosiMode=r.getAttribute("data-gosi-mode"),Yt(V,I(),D());return}const p=i.target.closest("[data-wb-metric]");if(p){a.macroWbMetric=p.getAttribute("data-wb-metric"),Xt(V,I(),D());return}const u=i.target.closest("[data-admin-dim]");if(u){a.macroAdminDim=u.getAttribute("data-admin-dim"),kt(V,I(),D());return}const d=i.target.closest("[data-admin-sort]");if(d){a.macroAdminSort=d.getAttribute("data-admin-sort"),kt(V,I(),D());return}const b=i.target.closest("[data-wage-dim]");if(b){a.macroWageDim=b.getAttribute("data-wage-dim"),Zt(V,I(),D());return}const m=i.target.closest("[data-riyadh-q]");m&&(a.macroRiyadhQ=m.getAttribute("data-riyadh-q"),ea(V,I(),D()))})}async function ta(){da(),a.lang=ha(),a.theme=ya();const e=qa();if(e&&(a.activeTab=e),window.__RSI_TAXONOMY__&&window.__RSI_SUMMARY__){if(se=window.__RSI_TAXONOMY__,lt=window.__RSI_SUMMARY__,re=window.__RSI_DIRECTORY__||null,V=window.__RSI_MACRO__||null,!V)try{const n=await fetch("./data/macro_data.json");n.ok&&(V=await n.json())}catch{V=null}}else{const[n,c,l,i]=await Promise.all([fetch("./data/skill_taxonomy.json"),fetch("./data/skills_summary.json"),fetch("./data/source_directory.json").catch(()=>null),fetch("./data/macro_data.json").catch(()=>null)]);se=await n.json(),lt=await c.json(),re=l&&l.ok?await l.json():null,V=i&&i.ok?await i.json():null}C=lt,La(C);const t=Ka(),o=new Set((C.regions||[]).map(n=>n.id));t&&(t==="all"||o.has(t))&&(a.region=t,a.dirRegion=t),Va()&&(a.indexExpanded=!0),xe(),j=Object.fromEntries(se.skills.map(n=>[n.id,n])),Ve=Object.fromEntries(se.categories.map(n=>[n.id,n])),Mt=xa(se),Ya(),Te(),ua(),dt=!0,a.activeTab==="sectors"&&Re()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ta):ta()})();
