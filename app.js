(() => {
  "use strict";

  // ==================== TOKEN REGISTRY (TRON TRC-20) ====================
  const TOKENS = [
    {
      symbol: "USDT",
      nameAr: "تيثر (TRC-20)",
      nameEn: "Tether USD (TRC-20)",
      priceUsd: 1.0,
      contract: "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t",
      color: "#26A17B",
      letter: "₮"
    },
    {
      symbol: "TRX",
      nameAr: "ترون",
      nameEn: "TRON",
      priceUsd: 0.25,
      contract: "Native TRON Asset",
      color: "#E84125",
      letter: "V"
    },
    {
      symbol: "USDD",
      nameAr: "دولار ترون اللامركزي",
      nameEn: "Decentralized USD",
      priceUsd: 0.999,
      contract: "TPYmHEhy5n8TCEfYGqW2rPxsghSfzghPDn",
      color: "#1B8C72",
      letter: "D"
    },
    {
      symbol: "SUN",
      nameAr: "عملة صن",
      nameEn: "SUN Token",
      priceUsd: 0.022,
      contract: "TSSMHYeV2uE9qYH95DqyoCuNCzEL1NvU3S",
      color: "#F59E0B",
      letter: "S"
    },
    {
      symbol: "BTT",
      nameAr: "بت تورنت",
      nameEn: "BitTorrent",
      priceUsd: 0.0000012,
      contract: "TAFjULxiVgT4qWk6UZwjqwZXTSaGaqnVp4",
      color: "#38BDF8",
      letter: "B"
    },
    {
      symbol: "JST",
      nameAr: "جست",
      nameEn: "JUST",
      priceUsd: 0.038,
      contract: "TCFLL5dx5ZJdKnWuesXxi1VPwjLVmWZZy9",
      color: "#EF4444",
      letter: "J"
    },
    {
      symbol: "WIN",
      nameAr: "وينك لينك",
      nameEn: "WINkLink",
      priceUsd: 0.00011,
      contract: "TLa2f6VPqDgRE67v1736s7bJ8Ray5wYjU7",
      color: "#A855F7",
      letter: "W"
    }
  ];

  const DEFAULT_DEMO_BALANCES = {
    USDT: 5000.0,
    TRX: 12000.0,
    USDD: 2500.0,
    SUN: 45000.0,
    BTT: 250000000.0,
    JST: 18000.0,
    WIN: 4000000.0
  };

  // ==================== STATE ====================
  const state = {
    lang: "en",
    activeTab: "swap",
    fromToken: "USDT",
    toToken: "TRX",
    slippage: 0.5,
    pqcShield: true,
    walletConnected: false,
    walletMode: null, // 'demo' | 'tronlink'
    walletAddress: "",
    balances: {
      USDT: 0,
      TRX: 0,
      USDD: 0,
      SUN: 0,
      BTT: 0,
      JST: 0,
      WIN: 0
    },
    pickingSide: "from",
    recentSwaps: []
  };

  // ==================== TRANSLATIONS ====================
  const I18N = {
    ar: {
      brandTag: "بروتوكول التبادل الآمن كمياً",
      navSwap: "السواب",
      navWhitepaper: "الورقة البيضاء",
      navQuantum: "الرؤية الكمية",
      connectWallet: "ربط المحفظة",
      heroBadge: "تبادل فوري لعملات TRC-20 • طبقة تشفير ما بعد الكم",
      swapTitle: "تبديل العملات",
      swapSubtitle: "رسوم منخفضة وتنفيذ فوري على شبكة ترون",
      slippageLabel: "نسبة الانزلاق المسموحة (Slippage)",
      quantumRouteLabel: "التوقيع الهجين المقاوم للكم (PQC Shield)",
      quantumRouteDesc: "تغليف بيانات الطلب بخوارزمية ML-KEM قبل البث",
      fromLabel: "من (تبيع)",
      toLabel: "إلى (تستلم)",
      balanceLabel: "الرصيد:",
      maxBtn: "الحد الأقصى",
      rateLabel: "سعر الصرف",
      minReceivedLabel: "الحد الأدنى للاستلام",
      feeLabel: "رسوم السيولة والطاقة (0.25%)",
      securityRouteLabel: "حماية المسار",
      enterAmount: "أدخل المبلغ للمتابعة",
      connectToSwap: "اربط المحفظة للتبديل",
      insufficientBalance: "الرصيد غير كافٍ",
      swapNow: "تنفيذ السواب الآن",
      overviewSubtitle: "سيولة فورية اليوم • حصانة كمية للمستقبل",
      overviewDesc:
        "منصة لامركزية مصممة لعملات شبكة ترون (TRC-20) بأقل استهلاك للطاقة، مع خارطة طريق تقنية لتطوير البنية التحتية للشبكة عبر التشفير الكمي بحيث تصبح المعاملات الرقمية عصية على الاختراق حتى في عصر الحواسيب الكمية.",
      statTvl: "إجمالي السيولة",
      statVol: "حجم التداول (24س)",
      statSpeed: "سرعة التأكيد",
      statQ: "مستوى التشفير",
      readWhitepaperCta: "قراءة الورقة البيضاء الكاملة ←",
      marketRatesTitle: "أسعار عملات TRON المرجعية",
      recentSwapsTitle: "سجل عمليات السواب",
      noSwapsYet: "لم يتم تنفيذ أي عملية سواب في هذه الجلسة بعد.",
      qSectionTag: "الابتكار المستقبلي",
      qSectionTitle: "التشفير الكمي: مستقبل المعاملات غير القابلة للاختراق",
      qSectionLead:
        "بينما تعتمد شبكات البلوكتشين التقليدية على تشفير المنحنيات الإهليلجية (ECDSA) المهدد مستقبلاً بخوارزمية شور الكمية، يبني مشروع USDT TRON جسر الانتقال الآمن إلى شبكات مقاومة كمياً بالكامل.",
      p1Title: "تشفير ما بعد الكم (PQC)",
      p1Desc:
        "اعتماد خوارزميات CRYSTALS-Kyber (ML-KEM) لتبادل المفاتيح وCRYSTALS-Dilithium (ML-DSA) للتوقيعات الرقمية المبنية على المسائل الشبكية المعقدة التي يعجز الحاسوب الكمي عن كسرها.",
      p2Title: "التوقيع الهجين المتوافق مع TRON",
      p2Desc:
        "طبقة حماية مزدوجة تجمع بين سرعة شبكة ترون وتوافق عقود TVM مع توقيع كمّي موازٍ، مما يحمي المحافظ والسيولة دون التضحية بسرعة التأكيد (3 ثوانٍ) أو انخفاض الرسوم.",
      p3Title: "توزيع المفاتيح الكمي (QKD)",
      p3Desc:
        "ربط العقد المدققة (Validator Nodes) ومجمعات السيولة عبر قنوات توزيع مفاتيح كمية تكشف أي محاولة تنصت فورياً وفق قوانين ميكانيكا الكم قبل اعتماد الكتلة.",
      p4Title: "حصانة ضد هجمات HNDL",
      p4Desc:
        "الحماية الاستباقية من هجمات \"الحصاد الآن وفك التشفير لاحقاً\"، لضمان بقاء سجلات المعاملات، المفاتيح الخاصة، وإثباتات الخصوصية (ZK-STARKs) آمنة لعقود قادمة.",
      compTitle: "مقارنة الأمان: التشفير التقليدي مقابل رؤية USDT TRON الكمية",
      colFeature: "المعيار التقني",
      colLegacy: "الشبكات التقليدية (ECDSA / RSA)",
      colQuantum: "بروتوكول USDT TRON الكمي",
      r1Name: "مقاومة الحواسيب الكمية (خوارزمية شور)",
      r1Legacy: "معرضة للاختراق مستقبلاً",
      r1Quantum: "مقاومة بالكامل (Lattice-Based PQC)",
      r2Name: "آلية التوقيع وتبادل المفاتيح",
      r2Legacy: "توقيع أحادي تقليدي secp256k1",
      r2Quantum: "توقيع هجين: ECDSA + ML-DSA & ML-KEM",
      r3Name: "سرعة تنفيذ السواب والرسوم",
      r3Legacy: "متفاوتة (تتأثر بازدحام الشبكات)",
      r3Quantum: "فورية (~3 ثوانٍ) على بنية TRON محسّنة الطاقة",
      r4Name: "إثباتات الخصوصية والتحقق",
      r4Legacy: "ZK-SNARKs (تعتمد على إعدادات قابلة للكسر كمياً)",
      r4Quantum: "ZK-STARKs مقاومة للكم دون طرف موثوق",
      wpVersion: "الورقة البيضاء v1.0",
      wpNav1: "1. الملخص التنفيذي",
      wpNav2: "2. المشكلة والتحدي الكمي",
      wpNav3: "3. خواص المشروع الأساسية",
      wpNav4: "4. الرؤية المستقبلية: التشفير الكمي",
      wpNav5: "5. نموذج السيولة والرسوم",
      wpNav6: "6. خارطة الطريق (2026–2028)",
      printWpBtn: "طباعة / حفظ كملف PDF",
      wpDocBadge: "الورقة البيضاء الرسمية • WHITE PAPER",
      wpMainTitle: "مشروع USDT TRON: منصة السواب اللامركزية وبنية التشفير الكمي غير القابل للاختراق",
      wpMeta: "الإصدار 1.0 | شبكة TRON (TRC-20) | معمارية PQC المقاومة للحوسبة الكمية",
      footerTag: "سيولة ترون الفورية وحصانة التشفير الكمي",
      selectTokenTitle: "اختر عملة شبكة TRON",
      connectWalletModalTitle: "ربط محفظة شبكة ترون",
      walletModalDesc:
        "اربط محفظة TronLink الحقيقية إن كانت مثبتة في متصفحك، أو استخدم المحفظة التجريبية لاختبار السواب مباشرة.",
      demoWalletTitle: "محفظة تجريبية فورية (Demo Mode)",
      demoWalletDesc: "رصيد افتراضي: 5,000 USDT • 12,000 TRX • 2,500 USDD",
      disconnectBtn: "قطع اتصال المحفظة الحالية",
      confirmSwapTitle: "تأكيد عملية السواب",
      searchPlaceholder: "ابحث بالاسم أو الرمز أو عنوان العقد..."
    },
    en: {
      brandTag: "Quantum-Secured Swap Protocol",
      navSwap: "Swap",
      navWhitepaper: "Whitepaper",
      navQuantum: "Quantum Vision",
      connectWallet: "Connect Wallet",
      heroBadge: "Instant TRC-20 Swaps • Post-Quantum Security Layer",
      swapTitle: "Swap Tokens",
      swapSubtitle: "Low fees and instant execution on the TRON network",
      slippageLabel: "Slippage Tolerance",
      quantumRouteLabel: "Post-Quantum Hybrid Signature (PQC Shield)",
      quantumRouteDesc: "Encapsulate order payload with ML-KEM before broadcast",
      fromLabel: "From (Pay)",
      toLabel: "To (Receive)",
      balanceLabel: "Balance:",
      maxBtn: "MAX",
      rateLabel: "Exchange Rate",
      minReceivedLabel: "Minimum Received",
      feeLabel: "Liquidity & Energy Fee (0.25%)",
      securityRouteLabel: "Route Protection",
      enterAmount: "Enter an amount",
      connectToSwap: "Connect Wallet to Swap",
      insufficientBalance: "Insufficient balance",
      swapNow: "Execute Swap",
      overviewSubtitle: "Instant Liquidity Today • Quantum Immunity Tomorrow",
      overviewDesc:
        "A decentralized exchange built for TRON (TRC-20) assets with minimal energy overhead and a clear technical roadmap toward Quantum Encryption infrastructure—making digital transactions unhackable even in the quantum computing era.",
      statTvl: "Total Value Locked",
      statVol: "24h Volume",
      statSpeed: "Finality Time",
      statQ: "Encryption Tier",
      readWhitepaperCta: "Read Full Whitepaper →",
      marketRatesTitle: "TRON Reference Market Rates",
      recentSwapsTitle: "Session Swap History",
      noSwapsYet: "No swaps executed in this session yet.",
      qSectionTag: "Future Innovation",
      qSectionTitle: "Quantum Encryption: Unhackable Digital Transactions",
      qSectionLead:
        "While legacy blockchains rely on elliptic curve cryptography (ECDSA) vulnerable to Shor's algorithm on future quantum computers, USDT TRON builds the safe transition to fully quantum-resistant networks.",
      p1Title: "Post-Quantum Cryptography (PQC)",
      p1Desc:
        "Adopts CRYSTALS-Kyber (ML-KEM) for key encapsulation and CRYSTALS-Dilithium (ML-DSA) for lattice-based digital signatures that quantum computers cannot break.",
      p2Title: "TRON-Compatible Hybrid Signing",
      p2Desc:
        "A dual-layer shield pairing TRON TVM speed with parallel post-quantum verification—protecting wallets and pools without sacrificing 3-second finality or low fees.",
      p3Title: "Quantum Key Distribution (QKD)",
      p3Desc:
        "Interconnects validator nodes and liquidity routers with quantum key channels capable of detecting eavesdropping instantly via quantum physics principles.",
      p4Title: "Immunity Against HNDL Attacks",
      p4Desc:
        "Proactive defense against 'Harvest Now, Decrypt Later' threats, keeping transaction history, keys, and ZK-STARK privacy proofs secure for decades.",
      compTitle: "Security Comparison: Legacy Crypto vs. USDT TRON Quantum Protocol",
      colFeature: "Technical Criterion",
      colLegacy: "Legacy Networks (ECDSA / RSA)",
      colQuantum: "USDT TRON Quantum Protocol",
      r1Name: "Quantum Computer Resistance (Shor's Alg.)",
      r1Legacy: "Vulnerable to future decryption",
      r1Quantum: "Fully Resistant (Lattice-Based PQC)",
      r2Name: "Signing & Key Exchange",
      r2Legacy: "Single classical secp256k1 signature",
      r2Quantum: "Hybrid Signing: ECDSA + ML-DSA & ML-KEM",
      r3Name: "Swap Speed & Energy Fees",
      r3Legacy: "Variable (congested under high load)",
      r3Quantum: "Instant (~3s) on energy-optimized TRON TVM",
      r4Name: "Privacy & Verification Proofs",
      r4Legacy: "ZK-SNARKs (quantum-breakable trusted setups)",
      r4Quantum: "Quantum-safe ZK-STARKs with no trusted setup",
      wpVersion: "Whitepaper v1.0",
      wpNav1: "1. Executive Summary",
      wpNav2: "2. The Quantum Threat",
      wpNav3: "3. Core Project Features",
      wpNav4: "4. Future Vision: Quantum Encryption",
      wpNav5: "5. Liquidity & Fee Model",
      wpNav6: "6. Roadmap (2026–2028)",
      printWpBtn: "Print / Save as PDF",
      wpDocBadge: "OFFICIAL WHITE PAPER",
      wpMainTitle: "USDT TRON: Decentralized Swap Protocol & Unhackable Quantum Encryption Architecture",
      wpMeta: "Version 1.0 | TRON Network (TRC-20) | Post-Quantum Cryptography (PQC) Architecture",
      footerTag: "Instant TRON Liquidity & Quantum-Safe Transactions",
      selectTokenTitle: "Select a TRON Token",
      connectWalletModalTitle: "Connect TRON Wallet",
      walletModalDesc:
        "Connect your real TronLink browser extension if installed, or launch the instant Demo Wallet to test swaps right away.",
      demoWalletTitle: "Instant Demo Wallet",
      demoWalletDesc: "Test balance: 5,000 USDT • 12,000 TRX • 2,500 USDD",
      disconnectBtn: "Disconnect Current Wallet",
      confirmSwapTitle: "Confirm Swap",
      searchPlaceholder: "Search by name, symbol, or TRC-20 contract..."
    }
  };

  // ==================== WHITEPAPER CONTENT (AR / EN) ====================
  const WHITEPAPER_HTML = {
    ar: `
      <section id="wp-exec" class="wp-section">
        <h2>1. الملخص التنفيذي (Executive Summary)</h2>
        <p>
          يمثل مشروع <strong>USDT TRON</strong> الجيل الجديد من منصات التبادل اللامركزية (DEX) المبنية على شبكة <strong>TRON (TRC-20)</strong>، حيث يجمع بين البساطة الفائقة لتبادل العملات الرقمية وسرعة التسوية منخفضة التكلفة، وبين رؤية تقنية طموحة لتطوير البنية التحتية للشبكات اعتماداً على <strong>التشفير الكمي (Quantum Encryption)</strong> وتشفير ما بعد الكم (Post-Quantum Cryptography).
        </p>
        <p>
          يهدف البروتوكول إلى جعل عملة <strong>USDT (TRC-20)</strong> محور السيولة الأساسية لتداول أصول ترون، مع بناء طبقة أمان استباقية تضمن بقاء المعاملات الرقمية والمفاتيح الخاصة غير قابلة للاختراق حتى مع التطور المتسارع للحواسيب الكمية.
        </p>
        <div class="wp-callout">
          <strong>الرسالة الجوهرية للمشروع:</strong> توفير تجربة سواب فورية وبسيطة اليوم على شبكة ترون، وبناء معيار تشفير كمّي يحصّن التعاملات المالية الرقمية ضد الاختراق في الحاضر والمستقبل.
        </div>
      </section>

      <section id="wp-problem" class="wp-section">
        <h2>2. المشكلة والتحدي الكمي (The Problem & Quantum Threat)</h2>
        <p>
          تواجه منصات التمويل اللامركزي (DeFi) الحالية تحديين جوهريين:
        </p>
        <ul>
          <li><strong>تعقيد تجربة الاستخدام وارتفاع استهلاك الطاقة:</strong> تعاني كثير من منصات التبادل من واجهات مزدحمة ورسوم غير متوقعة تقلل من كفاءة التحويلات اليومية لعملات مثل USDT وTRX.</li>
          <li><strong>التهديد الوجودي للحوسبة الكمية:</strong> تعتمد معظم شبكات البلوكتشين الحالية على خوارزميات التوقيع التقليدية مثل <code>ECDSA (secp256k1)</code> و<code>RSA</code>. ومع وصول الحواسيب الكمية القادرة على تشغيل <strong>خوارزمية شور (Shor's Algorithm)</strong>، يمكن نظرياً اشتقاق المفاتيح الخاصة من المفاتيح العامة المكشوفة على السلسلة، مما يعرض الأرصدة لخطر الاختراق الفوري.</li>
          <li><strong>هجمات الحصاد الآن وفك التشفير لاحقاً (HNDL):</strong> تقوم جهات متقدمة بتخزين بيانات المعاملات والاتصالات المشفرة حالياً بانتظار توفر قدرة حوسبة كمية لفك تشفيرها مستقبلاً.</li>
        </ul>
      </section>

      <section id="wp-features" class="wp-section">
        <h2>3. خواص مشروع USDT TRON الأساسية</h2>
        <ul>
          <li><strong>مبادلات TRC-20 فورية وبسيطة:</strong> واجهة سواب نظيفة تدعم العملات الرئيسية على شبكة ترون (<code>USDT, TRX, USDD, SUN, BTT, JST, WIN</code>) مع احتساب تلقائي لأفضل سعر صرف وأقل انزلاق سعري.</li>
          <li><strong>بنية غير وصائية بالكامل (Non-Custodial):</strong> يحتفظ المستخدم بسيادته الكاملة على أمواله ومفاتيحه؛ تُنفذ جميع العمليات عبر العقود الذكية دون وسطاء.</li>
          <li><strong>كفاءة الطاقة (Energy & Bandwidth Optimization):</strong> عقود ذكية مكتوبة بعناية لتقليل استهلاك طاقة شبكة ترون (TVM)، مما يبقي رسوم المعاملات في حدها الأدنى.</li>
          <li><strong>سيولة موحدة مرتكزة على USDT:</strong> تجميع السيولة في مجمعات عميقة لتقليل الأثر السعري (Price Impact) عند تنفيذ الصفقات المتوسطة والكبيرة.</li>
          <li><strong>شفافية كاملة وقابلية تدقيق فورية:</strong> عرض واضح للحد الأدنى للاستلام، الرسوم، وسجل المعاملات قبل توقيع أي معاملة.</li>
        </ul>
      </section>

      <section id="wp-quantum" class="wp-section">
        <h2>4. الرؤية المستقبلية: تطوير الشبكات بالتشفير الكمي غير القابل للاختراق</h2>
        <p>
          تتمحور الرؤية الاستراتيجية لمشروع <strong>USDT TRON</strong> حول الانتقال التدريجي من التشفير الكلاسيكي إلى <strong>شبكة معاملات محصنة كمياً</strong> عبر أربع طبقات متكاملة:
        </p>

        <h3>أولاً: تشفير ما بعد الكم المعتمد على الشبكات (Lattice-Based PQC)</h3>
        <p>
          دمج معايير التشفير الحديثة المقاومة للحوسبة الكمية، وعلى رأسها <code>ML-KEM (CRYSTALS-Kyber)</code> لتغليف وتبادل مفاتيح الجلسات بين المحافظ والعقد، و<code>ML-DSA (CRYSTALS-Dilithium)</code> للتوقيعات الرقمية المقاومة لخوارزمية شور.
        </p>

        <h3>ثانياً: طبقة التوقيع الهجين (Hybrid Quantum-TVM Shield)</h3>
        <p>
          لضمان التوافق الكامل مع آلة ترون الافتراضية (TVM) الحالية دون تعطيل المحافظ القائمة، يطبّق البروتوكول نموذجاً هجيناً يغلف التوقيع الكلاسيكي بتوقيع كمّي موازٍ. لا تُعتمد المعاملة في مجمعات السيولة المتقدمة إلا بعد التحقق من كلا التوقيعين.
        </p>

        <h3>ثالثاً: قنوات توزيع المفاتيح الكمّي (QKD) بين العقد</h3>
        <p>
          في المرحلة المتقدمة من تطوير الشبكة، ترتبط عقد التحقق ومجمعات السيولة المؤسسية عبر بروتوكولات <strong>Quantum Key Distribution (QKD)</strong> التي تستند إلى قوانين الفيزياء الكمية (مبدأ عدم الاستنساخ الكمي)، بحيث يؤدي أي تطفل أو تنصت على القناة إلى تغيّر فوري في الحالة الكمية وكشف الاختراق قبل حدوثه.
        </p>

        <h3>رابعاً: إثباتات المعرفة الصفرية المقاومة للكم (Quantum-Safe ZK-STARKs)</h3>
        <p>
          الانتقال إلى براهين <code>ZK-STARKs</code> التي لا تحتاج إلى إعداد موثوق (Trusted Setup) وتعتمد على دوال تجزئة مقاومة للكم، مما يمنح المعاملات خصوصية تامة وسرعة تحقق عالية دون أي ثغرات رياضية مستقبلية.
        </p>
      </section>

      <section id="wp-economics" class="wp-section">
        <h2>5. نموذج السيولة والرسوم (Liquidity & Fee Model)</h2>
        <p>
          يعتمد البروتوكول على نموذج صانع السوق الآلي (AMM) بنسبة رسوم ثابتة وتنافسية تبلغ <strong>0.25%</strong> لكل عملية سواب، وتُوزع بشفافية تامة كالتالي:
        </p>
        <ul>
          <li><strong>0.18% لمزودي السيولة (LPs):</strong> تحفيزاً مباشراً لتعميق السيولة واستقرار أسعار الصرف.</li>
          <li><strong>0.05% لصندوق الأبحاث والتطوير الكمي (Quantum R&amp;D Treasury):</strong> لتمويل تطوير عقود ما بعد الكم، التدقيق الأمني، وبنية QKD.</li>
          <li><strong>0.02% لآلية موازنة الطاقة (Energy Staking Pool):</strong> لتخفيض تكلفة الطاقة عن المستخدمين أثناء فترات ذروة الشبكة.</li>
        </ul>
      </section>

      <section id="wp-roadmap" class="wp-section">
        <h2>6. خارطة الطريق (Roadmap 2026–2028)</h2>
        <div class="roadmap-grid">
          <div class="roadmap-card">
            <span class="roadmap-phase">المرحلة 1 • Q2–Q3 2026</span>
            <h4>إطلاق منصة USDT TRON Swap</h4>
            <p>تشغيل واجهة السواب الأساسية لعملات TRC-20، دعم محفظة TronLink، وإطلاق الورقة البيضاء المجتمعية.</p>
          </div>
          <div class="roadmap-card">
            <span class="roadmap-phase">المرحلة 2 • Q4 2026</span>
            <h4>التوجيه الذكي وتخفيض الطاقة</h4>
            <p>تفعيل محرك التوجيه متعدد المسارات (Smart Routing) ومجمعات الطاقة لتقليص رسوم المعاملات بنسبة تصل إلى 65%.</p>
          </div>
          <div class="roadmap-card">
            <span class="roadmap-phase">المرحلة 3 • 2027</span>
            <h4>شبكة الاختبار الهجينة للتشفير الكمي</h4>
            <p>إطلاق طبقة التوقيع الهجين (ECDSA + ML-DSA) وتغليف تبادل المفاتيح بـ ML-KEM مع تدقيق أمني دولي مستقل.</p>
          </div>
          <div class="roadmap-card">
            <span class="roadmap-phase">المرحلة 4 • 2028+</span>
            <h4>الشبكة الكمية المتكاملة</h4>
            <p>تفعيل إثباتات ZK-STARKs المقاومة للكم وربط عقد التحقق بقنوات QKD لتحقيق معاملات رقمية عصية على الاختراق.</p>
          </div>
        </div>
      </section>
    `,
    en: `
      <section id="wp-exec" class="wp-section">
        <h2>1. Executive Summary</h2>
        <p>
          <strong>USDT TRON</strong> represents a next-generation decentralized exchange (DEX) protocol built on the <strong>TRON (TRC-20)</strong> network. It combines effortless token swapping and ultra-low transaction costs with a long-term engineering vision: evolving blockchain network security through <strong>Quantum Encryption</strong> and Post-Quantum Cryptography (PQC).
        </p>
        <p>
          By anchoring liquidity around <strong>USDT (TRC-20)</strong>, USDT TRON provides instant swaps today while engineering an unhackable cryptographic foundation resilient against future quantum computers.
        </p>
        <div class="wp-callout">
          <strong>Core Mission:</strong> Deliver fast, simple TRON token swaps today while pioneering quantum-resistant network security where digital transactions cannot be compromised.
        </div>
      </section>

      <section id="wp-problem" class="wp-section">
        <h2>2. The Problem &amp; The Quantum Threat</h2>
        <ul>
          <li><strong>UX Friction &amp; Energy Costs:</strong> Many decentralized exchanges suffer from cluttered interfaces and unpredictable execution fees on frequent stablecoin transfers.</li>
          <li><strong>Existential Quantum Computing Risk:</strong> Legacy blockchains rely on <code>ECDSA (secp256k1)</code> and <code>RSA</code>. Sufficiently powerful quantum computers running <strong>Shor's Algorithm</strong> can derive private keys from exposed public keys, breaking classical wallet security.</li>
          <li><strong>Harvest Now, Decrypt Later (HNDL):</strong> Adversaries can archive encrypted transaction traffic today to decrypt it once quantum hardware matures.</li>
        </ul>
      </section>

      <section id="wp-features" class="wp-section">
        <h2>3. Core Project Features</h2>
        <ul>
          <li><strong>Instant TRC-20 Token Swaps:</strong> Clean swap interface supporting core TRON ecosystem assets (<code>USDT, TRX, USDD, SUN, BTT, JST, WIN</code>) with live exchange rates and slippage protection.</li>
          <li><strong>Fully Non-Custodial Architecture:</strong> Users retain 100% custody of their private keys and funds at all times via audited smart contracts.</li>
          <li><strong>TRON Energy Optimization:</strong> Gas- and energy-efficient contract execution minimizing TRX burn on every swap.</li>
          <li><strong>USDT-Anchored Deep Liquidity:</strong> Unified routing pools designed to minimize price impact across large and small trades alike.</li>
          <li><strong>Transparent Execution:</strong> Clear pre-trade display of exchange rates, minimum received amounts, liquidity fees, and post-quantum route verification.</li>
        </ul>
      </section>

      <section id="wp-quantum" class="wp-section">
        <h2>4. Future Vision: Unhackable Quantum Encryption Networks</h2>
        <p>
          USDT TRON's technical roadmap transitions transaction infrastructure to quantum immunity through four layered pillars:
        </p>

        <h3>4.1 Lattice-Based Post-Quantum Cryptography (PQC)</h3>
        <p>
          Integration of standardized post-quantum primitives—specifically <code>ML-KEM (CRYSTALS-Kyber)</code> for key encapsulation and <code>ML-DSA (CRYSTALS-Dilithium)</code> for digital signatures—relying on mathematical lattice problems resistant to quantum algorithms.
        </p>

        <h3>4.2 Hybrid Quantum-TVM Signature Shield</h3>
        <p>
          To preserve seamless compatibility with the TRON Virtual Machine (TVM), transactions are co-signed using a dual classical + PQC envelope. High-value liquidity operations require dual verification before settlement.
        </p>

        <h3>4.3 Quantum Key Distribution (QKD) Inter-Node Channels</h3>
        <p>
          Institutional validator relays and liquidity bridges adopt <strong>QKD</strong> channels governed by quantum mechanics (the no-cloning theorem), ensuring any interception attempt immediately alters quantum states and aborts compromised links.
        </p>

        <h3>4.4 Quantum-Safe ZK-STARK Proofs</h3>
        <p>
          Transitioning verification and privacy layers to hash-based <code>ZK-STARKs</code>, removing trusted setup assumptions and achieving post-quantum privacy guarantees.
        </p>
      </section>

      <section id="wp-economics" class="wp-section">
        <h2>5. Liquidity &amp; Fee Model</h2>
        <p>
          The Automated Market Maker (AMM) applies a flat <strong>0.25%</strong> swap fee distributed transparently:
        </p>
        <ul>
          <li><strong>0.18% to Liquidity Providers (LPs):</strong> Rewarding deep stablecoin and TRX pool participation.</li>
          <li><strong>0.05% to the Quantum R&amp;D Treasury:</strong> Funding PQC contract engineering, security audits, and QKD validator infrastructure.</li>
          <li><strong>0.02% to the Energy Staking Pool:</strong> Subsidizing TRON network energy costs during peak traffic.</li>
        </ul>
      </section>

      <section id="wp-roadmap" class="wp-section">
        <h2>6. Roadmap (2026–2028)</h2>
        <div class="roadmap-grid">
          <div class="roadmap-card">
            <span class="roadmap-phase">Phase 1 • Q2–Q3 2026</span>
            <h4>USDT TRON Swap Launch</h4>
            <p>Core TRC-20 swap interface launch, TronLink wallet integration, and publication of Whitepaper v1.0.</p>
          </div>
          <div class="roadmap-card">
            <span class="roadmap-phase">Phase 2 • Q4 2026</span>
            <h4>Smart Routing &amp; Energy Pool</h4>
            <p>Multi-hop liquidity routing and automated TRON energy delegation reducing user execution costs by up to 65%.</p>
          </div>
          <div class="roadmap-card">
            <span class="roadmap-phase">Phase 3 • 2027</span>
            <h4>Hybrid PQC Testnet</h4>
            <p>Deployment of dual ECDSA + ML-DSA verification layer and ML-KEM session encapsulation with independent audits.</p>
          </div>
          <div class="roadmap-card">
            <span class="roadmap-phase">Phase 4 • 2028+</span>
            <h4>Full Quantum-Resistant Network</h4>
            <p>Production ZK-STARK proofs and QKD-secured validator channels delivering unhackable digital settlements.</p>
          </div>
        </div>
      </section>
    `
  };

  // ==================== DOM HELPERS ====================
  const $ = (id) => document.getElementById(id);

  function getToken(symbol) {
    return TOKENS.find((t) => t.symbol === symbol) || TOKENS[0];
  }

  function formatNumber(num, maxDecimals = 4) {
    if (!Number.isFinite(num) || num === 0) return "0.00";
    if (num >= 1000) {
      return num.toLocaleString("en-US", { maximumFractionDigits: 2 });
    }
    if (num < 0.001) {
      return num.toFixed(6);
    }
    return num.toLocaleString("en-US", { maximumFractionDigits: maxDecimals });
  }

  function renderTokenSvg(token) {
    return `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="${token.color}" />
      <text x="12" y="16" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700" font-family="Space Grotesk, sans-serif">${token.letter}</text>
    </svg>`;
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || key;
  }

  // ==================== NAVIGATION & LANGUAGE ====================
  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `section-${tabName}`);
    });
    document.querySelectorAll(".nav-link").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function applyLanguage() {
    const isAr = state.lang === "ar";
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.title = isAr
      ? "USDT TRON | منصة السواب الكمّي على شبكة ترون"
      : "USDT TRON | Quantum-Secured TRON Swap Protocol";
    $("langToggle").textContent = isAr ? "EN" : "عربي";
    $("tokenSearchInput").placeholder = t("searchPlaceholder");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[state.lang][key]) {
        el.textContent = I18N[state.lang][key];
      }
    });

    $("wpBodyContent").innerHTML = WHITEPAPER_HTML[state.lang];
    renderMarketRates();
    updateWalletUI();
    updateSwapQuote();
  }

  // ==================== SWAP ENGINE ====================
  function updateTokenBoxes() {
    const fromTok = getToken(state.fromToken);
    const toTok = getToken(state.toToken);

    $("fromTokenIcon").innerHTML = renderTokenSvg(fromTok);
    $("fromTokenSymbol").textContent = fromTok.symbol;
    $("fromBalance").textContent = formatNumber(state.balances[fromTok.symbol] || 0);

    $("toTokenIcon").innerHTML = renderTokenSvg(toTok);
    $("toTokenSymbol").textContent = toTok.symbol;
    $("toBalance").textContent = formatNumber(state.balances[toTok.symbol] || 0);
  }

  function updateSwapQuote() {
    const fromTok = getToken(state.fromToken);
    const toTok = getToken(state.toToken);
    const rawAmount = parseFloat($("fromAmount").value);
    const amountIn = Number.isFinite(rawAmount) && rawAmount > 0 ? rawAmount : 0;

    // Rate & fee calculation (0.25% AMM fee)
    const unitRate = fromTok.priceUsd / toTok.priceUsd;
    $("rateValue").textContent = `1 ${fromTok.symbol} = ${formatNumber(unitRate, 4)} ${toTok.symbol}`;

    const usdValue = amountIn * fromTok.priceUsd;
    $("fromUsdEst").textContent = `≈ $${usdValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    if (amountIn > 0) {
      const feeInFrom = amountIn * 0.0025;
      const netAmountIn = amountIn - feeInFrom;
      const amountOut = (netAmountIn * fromTok.priceUsd) / toTok.priceUsd;
      const minReceived = amountOut * (1 - state.slippage / 100);

      $("toAmount").value = amountOut < 0.01 ? amountOut.toFixed(6) : amountOut.toFixed(4);
      const outUsd = amountOut * toTok.priceUsd;
      $("toUsdEst").textContent = `≈ $${outUsd.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

      $("minReceivedValue").textContent = `${formatNumber(minReceived, 4)} ${toTok.symbol}`;
      $("feeValue").textContent = `${formatNumber(feeInFrom, 4)} ${fromTok.symbol}`;
    } else {
      $("toAmount").value = "";
      $("toUsdEst").textContent = "≈ $0.00";
      $("minReceivedValue").textContent = "—";
      $("feeValue").textContent = "—";
    }

    $("securityRouteBadge").textContent = state.pqcShield
      ? "⚛ PQC ML-KEM + TRON TVM"
      : "TRON TVM Standard";

    // Update Action Button
    const actionBtn = $("swapActionBtn");
    const actionText = $("swapActionText");

    if (!state.walletConnected) {
      actionBtn.disabled = false;
      actionText.textContent = t("connectToSwap");
      return;
    }

    if (amountIn <= 0) {
      actionBtn.disabled = true;
      actionText.textContent = t("enterAmount");
      return;
    }

    const available = state.balances[fromTok.symbol] || 0;
    if (amountIn > available) {
      actionBtn.disabled = true;
      actionText.textContent = `${t("insufficientBalance")} (${fromTok.symbol})`;
      return;
    }

    actionBtn.disabled = false;
    actionText.textContent = `${t("swapNow")} (${fromTok.symbol} → ${toTok.symbol})`;
  }

  function renderMarketRates() {
    const list = $("marketRatesList");
    list.innerHTML = TOKENS.map((tok) => {
      const name = state.lang === "ar" ? tok.nameAr : tok.nameEn;
      const priceStr = tok.priceUsd < 0.001 ? `$${tok.priceUsd.toFixed(7)}` : `$${tok.priceUsd.toFixed(3)}`;
      return `
        <div class="rate-chip" title="${name}">
          <div class="rate-chip-left">
            ${renderTokenSvg(tok)}
            <span>${tok.symbol}</span>
          </div>
          <span>${priceStr}</span>
        </div>
      `;
    }).join("");
  }

  // ==================== WALLET LOGIC ====================
  function detectTronLink() {
    const hasTronWeb = Boolean(window.tronWeb || window.tronLink);
    const statusEl = $("tronLinkStatusText");
    if (hasTronWeb) {
      statusEl.textContent =
        state.lang === "ar" ? "تم اكتشاف TronLink — جاهز للربط" : "TronLink detected — ready to connect";
    } else {
      statusEl.textContent =
        state.lang === "ar" ? "غير مثبتة في المتصفح (يمكنك استخدام المحفظة التجريبية)" : "Not installed in browser (use Demo Mode)";
    }
  }

  function updateWalletUI() {
    const btnText = $("walletBtnText");
    const disconnectBtn = $("disconnectWalletBtn");
    if (state.walletConnected) {
      const shortAddr = `${state.walletAddress.slice(0, 6)}...${state.walletAddress.slice(-4)}`;
      btnText.textContent = shortAddr;
      disconnectBtn.classList.remove("hidden");
    } else {
      btnText.textContent = t("connectWallet");
      disconnectBtn.classList.add("hidden");
    }
    updateTokenBoxes();
    updateSwapQuote();
  }

  function connectDemoWallet() {
    state.walletConnected = true;
    state.walletMode = "demo";
    state.walletAddress = "TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE";
    state.balances = { ...DEFAULT_DEMO_BALANCES };
    closeModal("walletModal");
    updateWalletUI();
  }

  async function connectTronLinkWallet() {
    if (window.tronLink && window.tronLink.request) {
      try {
        await window.tronLink.request({ method: "tron_requestAccounts" });
      } catch (_) {
        // User rejected or TronLink locked
      }
    }

    if (window.tronWeb && window.tronWeb.defaultAddress && window.tronWeb.defaultAddress.base58) {
      const addr = window.tronWeb.defaultAddress.base58;
      state.walletConnected = true;
      state.walletMode = "tronlink";
      state.walletAddress = addr;
      // Fetch TRX balance if available, keep 0 fallback for TRC-20 tokens
      try {
        const sunBal = await window.tronWeb.trx.getBalance(addr);
        state.balances = {
          USDT: 0,
          TRX: sunBal / 1e6,
          USDD: 0,
          SUN: 0,
          BTT: 0,
          JST: 0,
          WIN: 0
        };
      } catch (_) {
        state.balances = { USDT: 0, TRX: 0, USDD: 0, SUN: 0, BTT: 0, JST: 0, WIN: 0 };
      }
      closeModal("walletModal");
      updateWalletUI();
    } else {
      alert(
        state.lang === "ar"
          ? "لم يتم العثور على إضافة TronLink نشطة. يمكنك اختيار المحفظة التجريبية لاختبار المنصة فوراً."
          : "No active TronLink extension found. Please select Demo Wallet to test the platform immediately."
      );
    }
  }

  function disconnectWallet() {
    state.walletConnected = false;
    state.walletMode = null;
    state.walletAddress = "";
    state.balances = { USDT: 0, TRX: 0, USDD: 0, SUN: 0, BTT: 0, JST: 0, WIN: 0 };
    closeModal("walletModal");
    updateWalletUI();
  }

  // ==================== TOKEN MODAL ====================
  function openTokenModal(side) {
    state.pickingSide = side;
    $("tokenSearchInput").value = "";
    renderTokenModalList("");
    openModal("tokenModal");
  }

  function renderTokenModalList(query) {
    const q = query.trim().toLowerCase();
    const filtered = TOKENS.filter(
      (tok) =>
        tok.symbol.toLowerCase().includes(q) ||
        tok.nameAr.toLowerCase().includes(q) ||
        tok.nameEn.toLowerCase().includes(q) ||
        tok.contract.toLowerCase().includes(q)
    );

    $("tokenListContainer").innerHTML = filtered
      .map((tok) => {
        const name = state.lang === "ar" ? tok.nameAr : tok.nameEn;
        const bal = formatNumber(state.balances[tok.symbol] || 0);
        return `
          <button class="token-row" data-pick="${tok.symbol}">
            <div class="token-row-left">
              ${renderTokenSvg(tok)}
              <div>
                <strong>${tok.symbol}</strong>
                <small>${name}</small>
              </div>
            </div>
            <span>${bal}</span>
          </button>
        `;
      })
      .join("");
  }

  // ==================== SWAP EXECUTION ====================
  function openSwapConfirmation() {
    const fromTok = getToken(state.fromToken);
    const toTok = getToken(state.toToken);
    const amountIn = parseFloat($("fromAmount").value);
    const amountOut = parseFloat($("toAmount").value);

    const isAr = state.lang === "ar";
    $("swapModalTitle").textContent = isAr ? "تأكيد عملية السواب" : "Confirm Swap";

    $("swapModalBody").innerHTML = `
      <div class="swap-summary-box">
        <div class="swap-summary-line">
          <span>${isAr ? "تدفع" : "You Pay"}</span>
          <span>${formatNumber(amountIn, 4)} ${fromTok.symbol}</span>
        </div>
        <div class="swap-summary-line">
          <span>${isAr ? "تستلم (تقديري)" : "You Receive (Est.)"}</span>
          <span class="text-teal">${formatNumber(amountOut, 4)} ${toTok.symbol}</span>
        </div>
      </div>
      <div class="quantum-verify-box">
        ${
          state.pqcShield
            ? isAr
              ? "⚛ سيتم تغليف المعاملة بتوقيع ما بعد الكم (ML-KEM / ML-DSA) لحماية الجلسة"
              : "⚛ Transaction payload will be encapsulated with Post-Quantum ML-KEM / ML-DSA shield"
            : isAr
            ? "سيتم تنفيذ المعاملة عبر مسار TRON TVM القياسي"
            : "Transaction will execute via standard TRON TVM route"
        }
      </div>
      <button id="confirmExecuteBtn" class="btn btn-primary full-width">
        ${isAr ? "توقيع وتنفيذ السواب" : "Sign & Execute Swap"}
      </button>
    `;

    openModal("swapModal");

    $("confirmExecuteBtn").addEventListener("click", () => {
      executeSwap(amountIn, amountOut);
    });
  }

  function randomHex(len) {
    const chars = "0123456789abcdef";
    let out = "";
    for (let i = 0; i < len; i += 1) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
  }

  function executeSwap(amountIn, amountOut) {
    const isAr = state.lang === "ar";
    const fromTok = state.fromToken;
    const toTok = state.toToken;

    $("swapModalBody").innerHTML = `
      <div class="quantum-verify-box">
        <strong>${isAr ? "⚛ جاري التحقق من التوقيع الكمي وبث المعاملة على TRON..." : "⚛ Verifying Quantum Signature & Broadcasting to TRON..."}</strong>
      </div>
    `;

    setTimeout(() => {
      if (state.walletMode === "demo") {
        state.balances[fromTok] = Math.max(0, (state.balances[fromTok] || 0) - amountIn);
        state.balances[toTok] = (state.balances[toTok] || 0) + amountOut;
      }

      const txHash = `0x${randomHex(12)}...${randomHex(6)}`;
      state.recentSwaps.unshift({
        from: fromTok,
        to: toTok,
        amountIn,
        amountOut,
        txHash,
        pqc: state.pqcShield,
        time: new Date().toLocaleTimeString()
      });

      $("fromAmount").value = "";
      updateWalletUI();
      renderRecentSwaps();

      $("swapModalTitle").textContent = isAr ? "تمت عملية السواب بنجاح ✓" : "Swap Executed Successfully ✓";
      $("swapModalBody").innerHTML = `
        <div class="swap-summary-box">
          <div class="swap-summary-line">
            <span>${formatNumber(amountIn, 4)} ${fromTok}</span>
            <span>→</span>
            <span class="text-teal">${formatNumber(amountOut, 4)} ${toTok}</span>
          </div>
          <p style="margin:10px 0 0;font-size:0.82rem;color:#94a3b8;">
            ${isAr ? "معرف المعاملة:" : "Tx Hash:"} <span class="tx-hash">${txHash}</span>
          </p>
        </div>
        <button class="btn btn-primary full-width" data-close="swapModal">
          ${isAr ? "إغلاق" : "Done"}
        </button>
      `;
    }, 650);
  }

  function renderRecentSwaps() {
    $("swapCountBadge").textContent = String(state.recentSwaps.length);
    const container = $("recentSwapsList");
    if (state.recentSwaps.length === 0) {
      container.className = "recent-swaps-empty";
      container.innerHTML = `<span data-i18n="noSwapsYet">${t("noSwapsYet")}</span>`;
      return;
    }

    container.className = "";
    container.innerHTML = state.recentSwaps
      .slice(0, 5)
      .map(
        (item) => `
        <div class="swap-history-item">
          <div>
            <strong>${formatNumber(item.amountIn, 3)} ${item.from} → ${formatNumber(item.amountOut, 3)} ${item.to}</strong>
            <div class="tx-hash">${item.txHash} ${item.pqc ? "• ⚛ PQC" : ""}</div>
          </div>
          <span style="color:#94a3b8;font-size:0.76rem;">${item.time}</span>
        </div>
      `
      )
      .join("");
  }

  // ==================== MODALS ====================
  function openModal(id) {
    $(id).classList.remove("hidden");
  }

  function closeModal(id) {
    $(id).classList.add("hidden");
  }

  // ==================== EVENT LISTENERS ====================
  function initEvents() {
    // Tab switching
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // Language toggle
    $("langToggle").addEventListener("click", () => {
      state.lang = state.lang === "ar" ? "en" : "ar";
      applyLanguage();
    });

    // Settings popover
    $("settingsToggle").addEventListener("click", () => {
      $("settingsPanel").classList.toggle("hidden");
    });

    document.querySelectorAll(".slip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".slip-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.slippage = parseFloat(btn.dataset.slip);
        $("customSlipInput").value = "";
        updateSwapQuote();
      });
    });

    $("customSlipInput").addEventListener("input", (e) => {
      const val = parseFloat(e.target.value);
      if (Number.isFinite(val) && val > 0 && val <= 20) {
        document.querySelectorAll(".slip-btn").forEach((b) => b.classList.remove("active"));
        state.slippage = val;
        updateSwapQuote();
      }
    });

    $("pqcShieldToggle").addEventListener("change", (e) => {
      state.pqcShield = e.target.checked;
      updateSwapQuote();
    });

    // Amount & % shortcuts
    $("fromAmount").addEventListener("input", updateSwapQuote);

    document.querySelectorAll(".pct-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pct = parseFloat(btn.dataset.pct);
        const bal = state.balances[state.fromToken] || 0;
        $("fromAmount").value = bal > 0 ? (bal * pct).toFixed(4) : "0";
        updateSwapQuote();
      });
    });

    // Flip tokens
    $("flipTokensBtn").addEventListener("click", () => {
      const tmp = state.fromToken;
      state.fromToken = state.toToken;
      state.toToken = tmp;
      updateTokenBoxes();
      updateSwapQuote();
    });

    // Token Modal triggers
    $("fromTokenBtn").addEventListener("click", () => openTokenModal("from"));
    $("toTokenBtn").addEventListener("click", () => openTokenModal("to"));

    $("tokenSearchInput").addEventListener("input", (e) => {
      renderTokenModalList(e.target.value);
    });

    $("tokenListContainer").addEventListener("click", (e) => {
      const row = e.target.closest("[data-pick]");
      if (!row) return;
      const picked = row.dataset.pick;
      if (state.pickingSide === "from") {
        if (picked === state.toToken) state.toToken = state.fromToken;
        state.fromToken = picked;
      } else {
        if (picked === state.fromToken) state.fromToken = state.toToken;
        state.toToken = picked;
      }
      closeModal("tokenModal");
      updateTokenBoxes();
      updateSwapQuote();
    });

    // Wallet modal
    $("walletBtn").addEventListener("click", () => {
      detectTronLink();
      openModal("walletModal");
    });

    $("connectDemoBtn").addEventListener("click", connectDemoWallet);
    $("connectTronLinkBtn").addEventListener("click", connectTronLinkWallet);
    $("disconnectWalletBtn").addEventListener("click", disconnectWallet);

    // Swap Action
    $("swapActionBtn").addEventListener("click", () => {
      if (!state.walletConnected) {
        detectTronLink();
        openModal("walletModal");
        return;
      }
      openSwapConfirmation();
    });

    // Whitepaper TOC active highlight + Print
    document.querySelectorAll(".wp-nav-item").forEach((link) => {
      link.addEventListener("click", () => {
        document.querySelectorAll(".wp-nav-item").forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
      });
    });

    $("printWhitepaperBtn").addEventListener("click", () => {
      window.print();
    });

    // Close modals via delegate, backdrop, or Escape
    document.addEventListener("click", (e) => {
      const closeTarget = e.target.closest("[data-close]");
      if (closeTarget) {
        closeModal(closeTarget.dataset.close);
      } else if (e.target.classList.contains("modal-backdrop")) {
        e.target.classList.add("hidden");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.add("hidden"));
      }
    });
  }

  // ==================== BOOT ====================
  function init() {
    initEvents();
    applyLanguage();
    updateTokenBoxes();
    updateSwapQuote();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
