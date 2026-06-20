(function () {
  const STORAGE_KEY = "tcm_lang";
  const DEFAULT_LANG = "zh";
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");

  const dict = {
    en: {
      "site.brand": "TCM Culture Guide",
      "site.title": "TCM Culture Guide",
      "title.home": "TCM Culture Guide",
      "title.people": "Masters | TCM Culture Guide",
      "title.knowledge": "TCM Basics | TCM Culture Guide",
      "title.category": "Categories | TCM Culture Guide",
      "title.detail": "Master Profile | TCM Culture Guide",
      "title.knowledgeDetail": "TCM Topic Details | TCM Culture Guide",
      "title.categoryDetail": "Category Details | TCM Culture Guide",
      "skip.main": "Skip to main content",
      "nav.aria": "Main navigation",
      "nav.home": "Home",
      "nav.people": "Masters",
      "nav.knowledge": "TCM Basics",
      "nav.category": "Categories",
      "lang.toggle.aria": "Switch language",
      "lang.label": "中 / EN",
      "footer.disclaimer": "This website is for cultural and basic educational purposes only. It is not medical advice and should not be used for diagnosis, treatment, or medication decisions.",
      "home.hero.eyebrow": "Traditional Culture × Modern View",
      "home.hero.title": "Traditional Chinese Medicine Culture Guide",
      "home.hero.desc": "Start with the great physicians of the past, then explore core TCM ideas and categories. This home page is a simple guide that helps you<br>choose whether to meet the masters, learn the basics, or browse by topic.",
      "home.cta.people": "Meet the Masters",
      "home.cta.knowledge": "Learn TCM Basics",
      "home.entry01": "Entry 01",
      "home.entry02": "Entry 02",
      "home.entry03": "Entry 03",
      "home.card.peopleTitle": "Masters",
      "home.card.peopleDesc": "Read about historic TCM masters, their lives, writings, contributions, and related topics. Click a person to open the profile page.",
      "home.card.knowledgeTitle": "TCM Basics",
      "home.card.knowledgeDesc": "Understand si zhen (four diagnostic methods), yin-yang (complementary forces), wu xing (five phases), jing-luo (meridians), zang-fu (organ-function systems), bian zheng lun zhi (pattern-based reasoning), and classic texts.",
      "home.card.categoryTitle": "Categories",
      "home.card.categoryDesc": "Explore TCM through basic theory, diagnosis, zhong yao (Chinese medicinals), formulas, acupuncture, health cultivation, and clinical branches.",
      "people.hero.eyebrow": "Masters",
      "people.hero.title": "Historic TCM Masters",
      "people.hero.desc": "From Bian Que and Hua Tuo to Zhang Zhongjing and Li Shizhen, each card shows a master’s era, role, contribution tags, and a link to the full profile.",
      "people.section.title": "Master Directory",
      "people.section.desc": "Click any profile card to read more about that person.",
      "knowledge.hero.eyebrow": "TCM Basics",
      "knowledge.hero.title": "Core Ideas and Classic Lineages",
      "knowledge.hero.desc": "Learn through cards about si zhen (four diagnostic methods), yin-yang (complementary forces), wu xing (five phases), jing-luo (meridians), zang-fu (organ-function systems), bian zheng lun zhi (pattern-based reasoning), classic texts, and health cultivation.",
      "knowledge.section.title": "Topic Cards",
      "knowledge.section.desc": "These pages explain culture and basic ideas only. They do not provide diagnosis, treatment, or medication guidance.",
      "category.hero.eyebrow": "Categories",
      "category.hero.title": "Build a Structured Knowledge Map",
      "category.hero.desc": "Break TCM into basic theory, diagnosis, zhong yao (Chinese medicinals), formulas,<br>acupuncture, tui na (therapeutic massage), health cultivation, and clinical branches.",
      "category.section.title": "Category Guide",
      "category.section.desc": "Each category connects to masters and topic cards, making it easier to understand how the knowledge system fits together.",
      "knowledgeDetail.eyebrow": "TCM Topic Details",
      "knowledgeDetail.title": "Topic Details",
      "knowledgeDetail.desc": "Each topic card opens a detail page with clearer explanations, related masters, and safe reading notes.",
      "knowledgeDetail.back": "Back to TCM Basics",
      "detail.field.name": "Name",
      "detail.field.alias": "Alias / Courtesy name",
      "detail.field.era": "Era",
      "detail.field.life": "Life dates",
      "detail.field.origin": "Origin or area of activity",
      "detail.field.role": "Historical role",
      "detail.field.works": "Representative works",
      "detail.label.works": "Representative works",
      "detail.label.contributions": "Key contributions",
      "detail.label.related": "Related topics",
      "detail.label.path": "Suggested reading path",
      "detail.label.keypoints": "Key points",
      "detail.label.relatedMasters": "Related masters",
      "detail.disclaimer.short": "This website is for cultural and basic educational purposes only. It is not medical advice and should not be used for diagnosis, treatment, or medication decisions.",
      "detail.disclaimer.long": "This website is for cultural and basic educational purposes only. It is not medical advice and should not be used for diagnosis, treatment, or medication decisions. Please consult qualified medical professionals for health concerns.",
      "categoryDetail.subhead": "TCM Category Guide",
      "title.suffixMaster": " | TCM Culture Guide",
      "title.suffixKnowledge": " | TCM Basics | TCM Culture Guide",
      "title.suffixCategory": " | Categories | TCM Culture Guide"
    },
    zh: {
      "site.brand": "中医文化指南",
      "site.title": "中医文化指南",
      "title.home": "中医文化指南",
      "title.people": "名家介绍 | 中医文化指南",
      "title.knowledge": "中医知识 | 中医文化指南",
      "title.category": "中医分类 | 中医文化指南",
      "title.detail": "名家详情 | 中医文化指南",
      "title.knowledgeDetail": "中医知识详情 | 中医文化指南",
      "title.categoryDetail": "中医分类详情 | 中医文化指南",
      "skip.main": "跳转到主要内容",
      "nav.aria": "主导航",
      "nav.home": "首页",
      "nav.people": "名家介绍",
      "nav.knowledge": "中医知识",
      "nav.category": "中医分类",
      "lang.toggle.aria": "切换语言",
      "lang.label": "EN / 中",
      "footer.disclaimer": "本网站仅用于中医文化与基础知识教育，不构成医疗建议，也不能用于诊断、治疗或用药决策。",
      "home.hero.eyebrow": "传统文化 × 现代视角",
      "home.hero.title": "中医文化指南",
      "home.hero.desc": "从古代名家出发，进入中医基础知识与分类脉络。首页只做导览，让用户<br>快速选择“看人物”“学知识”或“看分类”。",
      "home.cta.people": "认识名家",
      "home.cta.knowledge": "学习中医知识",
      "home.entry01": "入口 01",
      "home.entry02": "入口 02",
      "home.entry03": "入口 03",
      "home.card.peopleTitle": "名家介绍",
      "home.card.peopleDesc": "阅读历代中医名家的生平、著作、贡献与相关主题。点击任一人物即可进入详情页。",
      "home.card.knowledgeTitle": "中医知识",
      "home.card.knowledgeDesc": "理解四诊、阴阳五行、经络脏腑、辨证论治与经典著作。",
      "home.card.categoryTitle": "中医分类",
      "home.card.categoryDesc": "通过基础理论、诊断、中药、方剂、针灸、养生与临床分科探索中医。",
      "people.hero.eyebrow": "名家介绍",
      "people.hero.title": "古代中医名家",
      "people.hero.desc": "从扁鹊、华佗到张仲景、李时珍，每张卡片展示名家的朝代、身份、贡献标签和详情入口。",
      "people.section.title": "名家目录",
      "people.section.desc": "点击任意人物卡片，可查看更多介绍。",
      "knowledge.hero.eyebrow": "中医知识",
      "knowledge.hero.title": "基础概念与经典脉络",
      "knowledge.hero.desc": "用卡片方式介绍四诊、阴阳五行、经络脏腑、辨证论治、经典著作与养生观念。",
      "knowledge.section.title": "知识卡片",
      "knowledge.section.desc": "本站只解释文化与基础观念，不提供诊断、治疗或用药指引。",
      "category.hero.eyebrow": "中医分类",
      "category.hero.title": "建立系统化知识结构",
      "category.hero.desc": "把中医内容拆解为基础理论、诊断、中药、方剂、<br>针灸、推拿、养生和临床分科。",
      "category.section.title": "分类导览",
      "category.section.desc": "每个分类都与名家、知识卡片相互联系，帮助你理解知识体系的整体结构。",
      "knowledgeDetail.eyebrow": "中医知识详情",
      "knowledgeDetail.title": "主题详情",
      "knowledgeDetail.desc": "每张知识卡片对应一份详情，包含更清晰的解释、相关人物与阅读边界提示。",
      "knowledgeDetail.back": "返回中医知识",
      "detail.field.name": "姓名",
      "detail.field.alias": "字 / 别号",
      "detail.field.era": "时期",
      "detail.field.life": "生卒",
      "detail.field.origin": "籍贯或主要活动地",
      "detail.field.role": "历史角色",
      "detail.field.works": "代表著作",
      "detail.label.works": "代表著作",
      "detail.label.contributions": "主要贡献",
      "detail.label.related": "相关主题",
      "detail.label.path": "建议阅读路径",
      "detail.label.keypoints": "知识要点",
      "detail.label.relatedMasters": "相关名家",
      "detail.disclaimer.short": "本网站仅用于中医文化与基础知识教育，不构成医疗建议，也不能用于诊断、治疗或用药决策。",
      "detail.disclaimer.long": "本网站仅用于中医文化与基础知识教育，不构成医疗建议，也不能用于诊断、治疗或用药决策。如有健康问题，请咨询专业医务人员。",
      "categoryDetail.subhead": "中医分类导览",
      "title.suffixMaster": " | 中医文化指南",
      "title.suffixKnowledge": " | 中医知识 | 中医文化指南",
      "title.suffixCategory": " | 中医分类 | 中医文化指南"
    }
  };

  function readLang() {
    if (urlLang === "zh" || urlLang === "en") return urlLang;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function writeLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function t(key) {
    const lang = window.TCM_I18N.lang;
    return (dict[lang] && dict[lang][key]) || (dict.en[key] || key);
  }

  function applyDataset(lang) {
    const src = lang === "zh" ? window.TCM_DATA_ZH : window.TCM_DATA_EN;
    if (src) window.TCM_DATA = src;
  }

  function applyStaticTexts() {
    document.documentElement.lang = window.TCM_I18N.lang === "zh" ? "zh-CN" : "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const mode = el.getAttribute("data-i18n-mode") || "html";
      const text = t(key);
      if (mode === "text") {
        el.textContent = text;
      } else {
        el.innerHTML = text;
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(key));
    });

    const titleEl = document.querySelector("title[data-i18n-title]");
    if (titleEl) {
      titleEl.textContent = t(titleEl.getAttribute("data-i18n-title"));
    }
  }

  function ensureLanguageButton() {
    const nav = document.querySelector(".site-header .nav");
    if (!nav) return;
    let btn = document.querySelector("#langToggle");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "langToggle";
      btn.type = "button";
      btn.className = "lang-toggle";
      btn.setAttribute("data-i18n-aria", "lang.toggle.aria");
      btn.innerHTML = '<span data-i18n="lang.label">中 / EN</span>';
      nav.appendChild(btn);
      btn.addEventListener("click", () => {
        const next = window.TCM_I18N.lang === "zh" ? "en" : "zh";
        window.TCM_I18N.setLang(next);
      });
    }
  }

  function rerenderDynamic() {
    if (window.TCM_RENDER && typeof window.TCM_RENDER.refresh === "function") {
      window.TCM_RENDER.refresh();
    }
  }

  window.TCM_I18N = {
    lang: readLang(),
    t: t,
    setLang: function (lang) {
      if (lang !== "zh" && lang !== "en") return;
      window.TCM_I18N.lang = lang;
      writeLang(lang);
      applyDataset(lang);
      applyStaticTexts();
      rerenderDynamic();
    },
    init: function () {
      applyDataset(window.TCM_I18N.lang);
      ensureLanguageButton();
      applyStaticTexts();
    }
  };

  window.TCM_I18N.init();
})();
