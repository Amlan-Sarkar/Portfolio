const portfolioData = {
  personalInfo: {
    name: "Amlan Sarkar",
    handle: "@amlansarkar",
    tagline: "B.Tech CSE Student · Data Analytics · Python · SQL",
    role: "CSE Undergrad",
    location: "Ranchi, Jharkhand, India",
    timezone: "Asia/Kolkata",
    utcOffset: "+05:30",
    phone: "+91 62991-05883",
    email: "amlan.sarkar404@gmail.com",
    linkedin: "https://www.linkedin.com/in/amlansarkar-",
    github: "https://github.com/Amlan-Sarkar",
    githubUsername: "Amlan-Sarkar",
    resumeFile: "Amlan_Sarkar_Resume.pdf"
  },

  about: {
    title: "About Me",
    description:
      "B.Tech Computer Science & Engineering student specializing in Data Science. I work with Python, SQL, data analysis, visualization, feature engineering, and machine learning to turn raw data into meaningful insights and practical solutions."
  },

  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Sarala Birla University",
      location: "Jharkhand, India",
      duration: "Aug 2023 – Present",
      specialization: "Data Science",
      cgpa: "7.65 / 10"
    }
  ],

  experience: [
    {
      id: "exp-ibm",
      role: "Data Analytics Intern",
      company: "IBM SkillsBuild | AICTE",
      duration: "Aug 2026 – Sep 2026",
      link: "",
      description: [
        "Engineered a leak-free retail forecasting pipeline over 14,204 records (8,523 train + 5,681 test across 1,559 SKUs and 10 outlets) with fold-wise imputation, EDA, and engineered pricing/outlet features (4-tier MRP_Cluster, Outlet_Age).",
        "Benchmarked 7 regression models under 5-fold GroupKFold (XGBoost R² 0.6000, -34.7% RMSE vs baseline; holdout R² 0.6189) and calibrated conformal intervals reaching 90.0% coverage, 95.91% 10-store roll-up accuracy (R² 0.9988), and 0.8894 top-quartile SKU AUC.",
        "Shipped a 4-tab Streamlit intelligence suite featuring live grouped SHAP drivers (Item MRP 42.7%, Outlet Type 41.1%), a What-If Simulator, Batch CSV Roll-Up, and Error Analysis."
      ],
      skills: [
        "Python",
        "SQL",
        "Pandas",
        "NumPy",
        "Scikit-Learn",
        "XGBoost",
        "SHAP",
        "Data Cleaning",
        "EDA",
        "Data Visualization",
        "Feature Engineering",
        "Streamlit"
      ]
    },

    {
      id: "exp-iiit",
      role: "Machine Learning Intern",
      company: "IIIT Ranchi (IEEE Sponsored)",
      duration: "May 2026 – Jul 2026",
      link: "",
      description: [
        "Re-architected an extrapolating price-scaler pipeline around stationary return features, 11 technical indicators, and a 60-day lookback window to eliminate data leakage.",
        "Benchmarked BiLSTM, GRU, XGBoost, Random Forest, Linear Regression, and an outlier-filtered Top-4 Ensemble against Naive Persistence across 5-fold walk-forward CV (R² 0.9968 · 99.02% price accuracy) and a 125-day holdout (R² 0.8510).",
        "Delivered +11.00% strategy returns (Sharpe 1.08 vs +6.62% Buy & Hold), 68.42% Top-30% high-conviction directional accuracy, and 97.6% conformal 95% band coverage inside a 5-tab Streamlit + SHAP workbench."
      ],
      skills: [
        "Python",
        "Machine Learning",
        "Scikit-Learn",
        "BiLSTM",
        "GRU",
        "XGBoost",
        "Random Forest",
        "SHAP",
        "Streamlit"
      ]
    }
  ],

  projects: [
    {
      id: "bigmart-sales",
      title: "BigMart Sales Intelligence & Prediction",
      category: "Data Analytics & Machine Learning",
      banner: "assets/bigmart-sales-banner.svg",
      summary:
        "Leak-free retail demand forecasting and decision system combining 5-fold GroupKFold validation, calibrated conformal risk intervals, store/category roll-ups, and grouped SHAP explainability.",
      cardHighlights: [
        "**Benchmarked** 7 regression models under 5-fold GroupKFold (**XGBoost R² 0.6000**, **-34.7% RMSE** vs baseline), lifting SKU forecasts to **95.91% store roll-up accuracy** (**R² 0.9988**) and **94.92% category roll-up**.",
        "**Calibrated** out-of-fold 90% conformal intervals (**90.0% coverage**) and top-quartile SKU detection (**0.8894 ROC-AUC**) inside a 4-tab Streamlit app with live **grouped SHAP** drivers."
      ],
      metrics: [
        { value: "95.91%", label: "Store Roll-Up Acc", highlight: true },
        { value: "90.0%", label: "Conformal Coverage" },
        { value: "AUC 0.8894", label: "Top-25% SKU" },
        { value: "R² 0.6000", label: "5-Fold CV · XGBoost" }
      ],
      descriptions: [
        "Analyzed 14,204 records (8,523 train + 5,681 test) across 1,559 products and 10 outlets using Python, Pandas, NumPy, and leak-free fold-wise imputation.",
        "Compared Ridge Regression, Random Forest, Extra Trees, XGBoost, LightGBM, HistGBR (Poisson), and a Stacking Ensemble under 5-fold GroupKFold grouped by Item Identifier.",
        "Selected XGBoost (GroupKFold R² 0.6000, RMSE ₹1,078.5, -34.7% RMSE vs baseline; holdout R² 0.6189, Stacking Ensemble R² 0.6194) and calibrated out-of-fold 90% conformal quantile intervals (90.0% coverage).",
        "Rolled up SKU forecasts to 10-store budgets (95.91% accuracy, R² 0.9988) and 30 Outlet × Category segments (94.92% accuracy, R² 0.9992), plus top-quartile SKU classification (ROC-AUC 0.8894).",
        "Identified Item MRP (42.7%), Outlet Type (41.1%), and Outlet ID (7.3%) via permutation R² drop and built a 4-tab Streamlit app with live grouped SHAP drivers and a What-If Simulator."
      ],
      caseStudy: {
        problem:
          "Predict item-level outlet sales across 1,559 retail SKUs and 10 outlets without memorizing Item Identifiers, while turning ~0.60 R² SKU estimates into calibrated risk bands and budget-grade store forecasts.",
        pipeline: [
          { step: "1. Leak-Free Prep", detail: "14,204 records with fold-wise weight & size imputation" },
          { step: "2. Feature Engineering", detail: "4-tier MRP_Cluster, FD/DR/NC & zero-visibility fix" },
          { step: "3. GroupKFold CV", detail: "7 models benchmarked on unseen Item Identifiers" },
          { step: "4. Conformal & Roll-Up", detail: "90% q05/q95 calibration + 95.91% store aggregation" },
          { step: "5. 4-Tab Streamlit App", detail: "Live grouped SHAP, What-If Simulator & Batch CSV" }
        ],
        drivers: ["Item MRP (42.7% R² Drop)", "Outlet Type (41.1% R² Drop)", "Outlet ID (7.3% R² Drop)"],
        modelsEvaluated: [
          { name: "XGBoost Regressor", badge: "Selected", note: "GroupKFold R² 0.6000 · Holdout R² 0.6189" },
          { name: "Stacking Ensemble", badge: "Evaluated", note: "Holdout R² 0.6194" },
          { name: "Store & Category Roll-Ups", badge: "95.91% Acc", note: "10 stores R² 0.9988 · 30 segments 94.92%" },
          { name: "Conformal 90% Intervals", badge: "90.0% Cov", note: "Calibrated q05/q95 (Δ ±₹16.5)" },
          { name: "Top-Quartile Classifier", badge: "AUC 0.8894", note: "Spots high-revenue SKUs (≥ ₹3,101)" },
          { name: "Extra Trees / RF / LightGBM / HistGBR / Ridge", badge: "Benchmarked" }
        ],
        visualType: "bigmart"
      },
      techStack: [
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-Learn",
        "XGBoost",
        "LightGBM",
        "SHAP",
        "Streamlit"
      ],
      link: "https://bigmart-sales-intelligence-amlan-sarkar.streamlit.app/",
      github: "https://github.com/Amlan-Sarkar/BigMart-Sales-Intelligence"
    },

    {
      id: "stock-prediction",
      title: "Stock Market Prediction System",
      category: "Machine Learning & Analytics",
      banner: "assets/stock-prediction-banner.svg",
      summary:
        "Leak-free equity forecasting workbench benchmarking 6 ML and Deep Learning architectures against Naive Persistence with 5-fold walk-forward CV, conformal risk bands, and strategy backtesting.",
      cardHighlights: [
        "**Re-architected** scaling around stationary returns and 11 technical indicators across a 60-day lookback, reaching **99.02% walk-forward accuracy** (**R² 0.9968**, 1,135 days) and **R² 0.8510** on the 125-day Testset.",
        "**Delivered** **+11.00% strategy returns** (**Sharpe 1.08** vs +6.62% Buy & Hold), **68.42% Top-30% high-conviction DA** (vs 44.00% Naive), and **97.6% conformal band coverage** inside a 5-tab Streamlit + SHAP dashboard."
      ],
      metrics: [
        { value: "R² 0.9968", label: "5-Fold Walk-Forward", highlight: true },
        { value: "97.6%", label: "Conformal Coverage" },
        { value: "68.42%", label: "Top-30% High-Conv DA" },
        { value: "+11.00%", label: "RF Strategy · Sharpe 1.08" }
      ],
      descriptions: [
        "Built a 5-tab Streamlit forecasting workbench comparing BiLSTM, GRU, XGBoost, Random Forest, Linear Regression, and an outlier-filtered Top-4 Ensemble against a Naive Persistence baseline.",
        "Diagnosed price-level MinMaxScaler extrapolation failure and rebuilt around stationary return features with a 60-day lookback window and 11 technical indicators.",
        "Achieved R² 0.9968 and 99.02% price accuracy (MAPE 0.98%) across 1,135 days of 5-fold expanding walk-forward validation (2013–2018), plus R² 0.8510 on the 125-day Testset with RF (RMSE 18.4719) and BiLSTM (18.4728).",
        "Reached 68.42% Top-30% high-conviction directional accuracy (BiLSTM & Ensemble vs 44.00% Naive), 97.6% empirical coverage on 95% volatility-scaled conformal bands (±$42.21), and +11.00% strategy return (Sharpe 1.08 vs +6.62% Buy & Hold).",
        "Integrated live T+1 next-day forecast cards, SHAP feature attribution, and 5 automated CI unit tests across the inference and backtesting pipeline."
      ],
      caseStudy: {
        problem:
          "Standard price-level MinMaxScaler pipelines fail out-of-range and look accurate only from lag-1 price autocorrelation; rebuild with stationary returns, benchmark against Naive Persistence, and quantify risk with conformal bands and strategy backtesting.",
        pipeline: [
          { step: "1. Stationary Returns", detail: "60-day lookback + 11 technical indicators (no leakage)" },
          { step: "2. 5-Fold Walk-Forward", detail: "Expanding 2013–2018 CV achieving R² 0.9968 · 99.02% Acc" },
          { step: "3. Multi-Model & Naive", detail: "BiLSTM, GRU, XGBoost, RF, LR & Top-4 Ensemble vs Naive" },
          { step: "4. Conformal & Strategy", detail: "97.6% interval coverage + +11.00% / Sharpe 1.08 backtest" },
          { step: "5. 5-Tab Streamlit App", detail: "Next-day T+1 forecast, Strategy Backtest & SHAP" }
        ],
        drivers: ["99.02% Walk-Forward Price Acc", "68.42% Top-30% High-Conv DA", "+11.00% RF Strategy (Sharpe 1.08)"],
        modelsEvaluated: [
          { name: "Random Forest", badge: "Top RMSE 18.47", note: "R² 0.8510 · 98.74% Acc · +11.00% (Sharpe 1.08)" },
          { name: "BiLSTM", badge: "Top R² 0.8510", note: "68.42% Top-30% DA · +9.51% (Sharpe 0.86)" },
          { name: "Top-4 Filtered Ensemble", badge: "Beats Naive", note: "R² 0.8503 · 68.42% Top-30% DA" },
          { name: "GRU / XGBoost / Linear Reg.", badge: "Benchmarked", note: "Outlier LR excluded from Ensemble" },
          { name: "Naive Persistence Baseline", badge: "Benchmark", note: "RMSE 18.5546 · R² 0.8496 · DA 44.00%" }
        ],
        visualType: "stock"
      },
      techStack: [
        "Python",
        "Streamlit",
        "BiLSTM",
        "GRU",
        "XGBoost",
        "Random Forest",
        "SHAP"
      ],
      link: "https://stock-market-prediction-amlan-sarkar.streamlit.app/",
      github: "https://github.com/Amlan-Sarkar/Stock-Market-Prediction"
    },

    {
      id: "droply",
      title: "Droply — Cross-Platform Media Engine",
      category: "Full-Stack Desktop & Android App",
      banner: "assets/droply-banner.svg",
      linkBadge: "Release v1.4.7",
      linkLabel: "Releases",
      drawerLinkLabel: "View Release v1.4.7",
      summary:
        "Local-first Windows & Android media downloader combining a hardened FastAPI + SSE desktop backend and native Kotlin + Jetpack Compose app with live telemetry and zero tracking.",
      cardHighlights: [
        "**Engineered** a dual-platform downloader across **1,000+ media sites** (up to 4K video and 4 audio codecs) featuring **live SSE telemetry**, pause/resume queues, Win32 system tray mode, and native **Android SAF** storage.",
        "**Hardened** local control surfaces via `127.0.0.1` binding, startup cryptographic **X-Auth-Token**, cross-site & path-traversal guards, HTTP 403 auto-retry, **4 automated test suites**, and **SHA-256** checksummed releases."
      ],
      metrics: [
        { value: "v1.4.7", label: "Windows & Android", highlight: true },
        { value: "1,000+", label: "Supported Sources" },
        { value: "FastAPI", label: "SSE · WebView2 UI" },
        { value: "100% Local", label: "Zero Telemetry" }
      ],
      descriptions: [
        "Engineered a cross-platform media downloader in Python (FastAPI + Edge WebView2 on Windows 10/11) and native Kotlin + Jetpack Compose on Android 7.0+ supporting 1,000+ media sites up to 4K/2160p and 4 audio codecs (MP3 320kbps, AAC/M4A, OPUS, WAV).",
        "Built a real-time Server-Sent Events (SSE) progress, speed, and ETA pipeline with pause/resume recovery, batch queue parsing, URL drag-and-drop, and a Win32 System Tray background mode with completion alerts.",
        "Implemented hardened local security: 127.0.0.1-only binding, Host & cross-site origin checks, startup cryptographic X-Auth-Token gating all API/SSE routes, traversal guards (is_safe_subpath), and SHA-256 checksummed releases.",
        "Added self-healing runtime tooling including Deno JS challenge solving, curl_cffi TLS impersonation, HTTP 403 Stable/Nightly extractor auto-retry, SponsorBlock segment skipping, and in-app Windows/Android updaters.",
        "Built native Android System Share integration, foreground download service, MediaStore/SAF storage routing (Movies/Music/Custom folders), and Netscape cookies.txt authentication alongside automated API, engine, and hardening test suites."
      ],
      caseStudy: {
        problem:
          "Build a fast, privacy-preserving media downloader for Windows and Android that survives frequent upstream extractor/bot-challenge breakages while locking down local HTTP control surfaces against cross-site or traversal attacks.",
        pipeline: [
          { step: "1. Hardened API", detail: "127.0.0.1 FastAPI server + X-Auth-Token & origin checks" },
          { step: "2. Resilient Core", detail: "yt-dlp, Deno EJS, curl_cffi TLS & 403 auto-retry" },
          { step: "3. Live SSE Queue", detail: "Pause/resume persistence, speed, ETA & Win32 tray" },
          { step: "4. Native Android", detail: "Kotlin + Jetpack Compose, Share intent, MediaStore & SAF" },
          { step: "5. CI & Releases", detail: "4 pytest suites, Inno Setup/Portable ZIP, APK & SHA256SUMS" }
        ],
        drivers: ["Zero-Telemetry Local Architecture", "X-Auth-Token & Traversal Hardening", "Dual-Platform Windows + Android"],
        modelsEvaluated: [
          { name: "Windows Desktop (v1.4.7)", badge: "Selected", note: "FastAPI + SSE + Edge WebView2 + Win32 Tray" },
          { name: "Android Native Edition", badge: "Selected", note: "Kotlin + Jetpack Compose + youtubedl-android" },
          { name: "Extraction & Hardening", badge: "Verified", note: "Deno JS, curl_cffi TLS, X-Auth-Token, SHA-256" },
          { name: "Automated Test Suite", badge: "Verified", note: "API, Engine, Hardening/Updater & Download tests" }
        ],
        visualType: "droply"
      },
      techStack: [
        "Python",
        "FastAPI",
        "Kotlin",
        "Jetpack Compose",
        "WebView2",
        "FFmpeg",
        "GitHub"
      ],
      link: "https://github.com/Amlan-Sarkar/Droply/releases",
      github: "https://github.com/Amlan-Sarkar/Droply"
    }
  ],

  skills: {
    languages: [
      {
        name: "Python",
        level: "Primary"
      },
      {
        name: "SQL",
        level: "Intermediate"
      }
    ],

    dataAnalysis: [
      "Microsoft Excel",
      "SQL",
      "Data Cleaning",
      "Exploratory Data Analysis (EDA)",
      "Data Visualization"
    ],

    machineLearning: [
      "Scikit-Learn",
      "XGBoost",
      "Feature Engineering",
      "Predictive Modeling",
      "Model Evaluation",
      "Cross-Validation",
      "SHAP Explainability"
    ],

    frameworksAndTools: [
      "Streamlit",
      "Pandas",
      "NumPy",
      "VS Code",
      "Jupyter Notebook",
      "Git",
      "GitHub"
    ],

    csFundamentals: [
      "Data Structures & Algorithms",
      "DBMS",
      "Object-Oriented Programming",
      "Computer Networks"
    ],

    softSkills: [
      "Analytical Thinking",
      "Problem Solving",
      "Communication",
      "Attention to Detail",
      "Adaptability"
    ]
  },

  certifications: [
    {
      name: "Getting Started with Data",
      issuer: "IBM SkillsBuild",
      category: "Data Analytics",
      credentialUrl: "https://www.credly.com/badges/6a72de4c-587a-45cd-bbb9-4e68d44b3753/public_url"
    },
    {
      name: "Data Fundamentals",
      issuer: "IBM SkillsBuild",
      category: "Data Analytics",
      credentialUrl: "https://www.credly.com/badges/5e4bad80-53e8-4d69-8c6a-b7ed1d6602c1/public_url"
    },
    {
      name: "Generative AI Essentials: Using LLMs to Work with Data",
      issuer: "IBM SkillsBuild",
      category: "Generative AI",
      credentialUrl: "https://www.credly.com/badges/79be1f7b-18ce-4c6a-9705-359d46a0c8a1/public_url"
    },
    {
      name: "Data Analytics Essentials",
      issuer: "Cisco Networking Academy",
      category: "Data Analytics",
      credentialUrl: "https://www.credly.com/badges/c72d67a3-614e-41be-b868-4e2d2920bed6/public_url"
    },
    {
      name: "Introduction to Data Science",
      issuer: "Cisco Networking Academy",
      category: "Data Science",
      credentialUrl: "https://www.credly.com/badges/cb0b49bb-162a-4958-940e-ad9a04a7d08b/public_url"
    },
    {
      name: "Find Insights with AI",
      issuer: "Cisco Networking Academy",
      category: "Artificial Intelligence",
      credentialUrl: "https://www.credly.com/badges/99109996-11ce-42f7-8460-d11c29aa8920/public_url"
    },
    {
      name: "Python Essentials 1",
      issuer: "Cisco Networking Academy",
      category: "Python",
      credentialUrl: "https://www.credly.com/badges/8184041a-20fe-4c68-a939-11e272c2e26c/public_url"
    },
    {
      name: "Introduction to Modern AI",
      issuer: "Cisco Networking Academy",
      category: "Artificial Intelligence",
      credentialUrl: "https://www.credly.com/badges/1398700b-063c-48a5-807c-e2fe04aebaaa/public_url"
    }
  ],

  interests: [
    "Gaming",
    "Music",
    "Football",
    "Badminton"
  ]
};