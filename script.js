const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
const mobileLinks = document.querySelectorAll('.mobile-nav a');
const form = document.getElementById('contact-form');
const success = document.getElementById('contact-success');
const resetButton = document.getElementById('reset-form');
const themeButtons = [document.getElementById('theme-toggle'), document.getElementById('mobile-theme-toggle')].filter(Boolean);
const langButtons = [document.getElementById('lang-toggle'), document.getElementById('mobile-lang-toggle')].filter(Boolean);
const root = document.documentElement;
const body = document.body;

const translations = {
  zh: {
    page_title: 'SiliconForge | 天工智擎',
    page_desc: 'SiliconForge 天工智擎为油气、水电等大型企业提供高性价比的私有化 AI 解决方案，保障数据安全并显著提升组织效率。',
    brand_sub: '成都天工智擎科技有限公司',
    nav_home: '首页',
    nav_industries: '行业方案',
    nav_advantages: '核心优势',
    nav_contact: '联系我们',
    header_cta: '申请演示',
    theme_button: '暗色',
    hero_eyebrow: '私有化部署 · 数据安全留存 · 企业级提效',
    hero_title: '让大型企业真正用好 AI',
    hero_copy: 'SiliconForge 天工智擎专注油气行业与水电行业 AI 落地，以更低成本、更高质量的私有化方案，帮助大型企业在保障数据安全的同时实现效率的颠覆性提升。',
    hero_primary: '查看行业方案',
    hero_secondary: '预约演示',
    proof_1: '价格低廉',
    proof_2: '质量可靠',
    proof_3: '数据安全留存',
    proof_4: '大型企业效率跃升',
    industries_tag: '行业方案',
    industries_title: '从高价值场景切入 AI 生产力',
    industries_copy: '我们优先聚焦流程复杂、数据敏感、知识密集的大型行业。当前核心业务案例集中在油气行业和水电行业。',
    industry_oil_label: '油气行业',
    industry_oil_title: '面向勘探、生产与运营协同的企业 AI',
    industry_oil_copy: '支持知识问答、生产文档检索、设备运维辅助、流程协同和管理决策支持，让分散在系统和报告中的经验重新变成生产力。',
    industry_oil_item_1: '地质与生产文档统一问答',
    industry_oil_item_2: '运维知识库与故障辅助分析',
    industry_oil_item_3: '多部门协同效率显著提升',
    industry_hydro_label: '水电行业',
    industry_hydro_title: '面向调度、安全与运检体系的智能化升级',
    industry_hydro_copy: '围绕设备巡检、技术规范、运行记录、调度经验和安全制度构建企业级 AI 助手，让现场与总部共享同一套高质量智能能力。',
    industry_hydro_item_1: '规程制度与运检记录统一检索',
    industry_hydro_item_2: '调度分析与报告生成辅助',
    industry_hydro_item_3: '知识沉淀转化为一线效率',
    advantages_tag: '核心优势',
    advantages_title: '高质量私有化 AI，真正适合大型企业',
    advantages_copy: '我们不是单纯卖模型，而是交付一套更低成本、更高可控、更贴近企业生产流程的 AI 系统。',
    adv_price_title: '价格低廉',
    adv_price_copy: '以更合理的总体投入完成部署与落地，降低企业试点和规模化上线门槛。',
    adv_quality_title: '质量好',
    adv_quality_copy: '围绕业务知识、流程与场景打磨输出质量，而不是只追求通用演示效果。',
    adv_private_title: '私有化更安全',
    adv_private_copy: '在私有化部署场景下，企业数据留存在本地环境，权限和数据边界更清晰可控。',
    adv_efficiency_title: '效率颠覆性提高',
    adv_efficiency_copy: '对大型企业而言，AI 不只是提速工具，而是重塑知识流转、决策支持和执行效率的核心能力。',
    monitor_title: '企业 AI 价值面板',
    monitor_line_1: '统一企业知识入口，减少重复沟通与重复检索。',
    monitor_line_2: '将经验、制度、文档和流程沉淀为可复用能力。',
    monitor_line_3: '在私有化环境下保障数据留存和数据安全。',
    monitor_line_4: '让油气与水电等大型企业实现跨层级提效。',
    metric_1_label: '部署方式',
    metric_1_value: '私有化',
    metric_2_label: '核心行业',
    metric_2_value: '油气 / 水电',
    metric_3_label: '价值方向',
    metric_3_value: '降本增效',
    contact_tag: '联系我们',
    contact_title: '和天工智擎一起规划企业 AI 落地',
    contact_copy: '如果你正在评估大型企业私有化 AI，尤其是油气行业或水电行业的实际应用场景，我们可以一起梳理试点路径、数据边界和交付方式。',
    company_name: '成都天工智擎科技有限公司',
    form_name: '姓名',
    form_email: '企业邮箱',
    form_company: '公司 / 单位',
    placeholder_name: '张三',
    placeholder_email: 'name@company.com',
    placeholder_company: '成都天工智擎科技有限公司',
    form_submit: '提交需求',
    form_note: '表单仅用于商务沟通，建议在正式项目中接入真实提交接口。',
    success_title: '提交成功',
    success_copy: '我们已经收到你的需求信息，后续会尽快与你联系。',
    success_reset: '继续提交',
    footer_copy: '天工智擎专注大型企业私有化 AI 落地。'
  },
  en: {
    page_title: 'SiliconForge | Enterprise Private AI',
    page_desc: 'SiliconForge delivers cost-effective private AI systems for large enterprises in oil & gas and hydropower, with strong data retention, security, and operational efficiency gains.',
    brand_sub: 'Chengdu Tiangong Zhiqing Technology Co., Ltd.',
    nav_home: 'Home',
    nav_industries: 'Industries',
    nav_advantages: 'Advantages',
    nav_contact: 'Contact',
    header_cta: 'Book a Demo',
    theme_button: 'Dark',
    hero_eyebrow: 'Private Deployment · Secure Data Retention · Enterprise Efficiency',
    hero_title: 'Make AI Actually Work for Large Enterprises',
    hero_copy: 'SiliconForge focuses on AI deployment for oil & gas and hydropower enterprises. With lower cost, stronger quality, and private deployment, we help large organizations improve efficiency without compromising data security.',
    hero_primary: 'View Industry Solutions',
    hero_secondary: 'Book a Demo',
    proof_1: 'Lower Cost',
    proof_2: 'High Quality',
    proof_3: 'Secure Data Retention',
    proof_4: 'Transformational Efficiency',
    industries_tag: 'Industries',
    industries_title: 'Start from High-Value AI Use Cases',
    industries_copy: 'We focus on data-sensitive, knowledge-heavy, process-complex industries. Our primary business cases today are in oil & gas and hydropower.',
    industry_oil_label: 'Oil & Gas',
    industry_oil_title: 'Enterprise AI for exploration, production, and operations',
    industry_oil_copy: 'Support knowledge Q&A, production document retrieval, maintenance assistance, process collaboration, and decision support so experience buried in systems and reports becomes productive again.',
    industry_oil_item_1: 'Unified Q&A across geology and production documents',
    industry_oil_item_2: 'Maintenance knowledge base and fault analysis support',
    industry_oil_item_3: 'Significant cross-team efficiency improvements',
    industry_hydro_label: 'Hydropower',
    industry_hydro_title: 'Intelligent upgrades for dispatching, safety, and maintenance',
    industry_hydro_copy: 'Build enterprise AI assistants around inspections, technical standards, operating records, dispatching knowledge, and safety rules so field teams and headquarters share the same high-quality intelligence layer.',
    industry_hydro_item_1: 'Unified retrieval across procedures and maintenance records',
    industry_hydro_item_2: 'Dispatch analysis and report generation support',
    industry_hydro_item_3: 'Turn institutional knowledge into frontline efficiency',
    advantages_tag: 'Advantages',
    advantages_title: 'Private AI Built for Real Enterprise Operations',
    advantages_copy: 'We do not just deliver a model. We deliver a lower-cost, higher-control AI system aligned with enterprise processes and production environments.',
    adv_price_title: 'Affordable',
    adv_price_copy: 'Reduce deployment and scaling costs, lowering the barrier for pilots and enterprise-wide rollout.',
    adv_quality_title: 'High Quality',
    adv_quality_copy: 'We optimize around business knowledge, workflow, and operational quality instead of generic demo performance.',
    adv_private_title: 'Safer with Private Deployment',
    adv_private_copy: 'In private deployment scenarios, enterprise data remains within local environments with clearer boundaries and stronger control.',
    adv_efficiency_title: 'Disruptive Efficiency Gains',
    adv_efficiency_copy: 'For large enterprises, AI is not just a speed tool. It reshapes knowledge flow, decision support, and execution efficiency.',
    monitor_title: 'Enterprise AI Value Panel',
    monitor_line_1: 'Create one unified knowledge entry point across the enterprise.',
    monitor_line_2: 'Turn experience, policy, documents, and workflows into reusable capability.',
    monitor_line_3: 'Preserve data retention and security inside private infrastructure.',
    monitor_line_4: 'Drive cross-level efficiency gains for oil & gas and hydropower operators.',
    metric_1_label: 'Deployment',
    metric_1_value: 'Private',
    metric_2_label: 'Core Industries',
    metric_2_value: 'Oil & Gas / Hydro',
    metric_3_label: 'Business Value',
    metric_3_value: 'Cost Down, Efficiency Up',
    contact_tag: 'Contact',
    contact_title: 'Plan Enterprise AI Deployment with SiliconForge',
    contact_copy: 'If you are evaluating private AI for a large enterprise, especially in oil & gas or hydropower, we can help define pilot scope, data boundaries, and delivery strategy.',
    company_name: 'Chengdu Tiangong Zhiqing Technology Co., Ltd.',
    form_name: 'Full Name',
    form_email: 'Corporate Email',
    form_company: 'Company / Organization',
    placeholder_name: 'Jane Doe',
    placeholder_email: 'name@company.com',
    placeholder_company: 'Chengdu Tiangong Zhiqing Technology Co., Ltd.',
    form_submit: 'Submit Request',
    form_note: 'This form is for demo purposes. Connect it to a real backend for production use.',
    success_title: 'Request Sent',
    success_copy: 'We have received your information and will contact you soon.',
    success_reset: 'Submit Another',
    footer_copy: 'SiliconForge focuses on private AI deployment for large enterprises.'
  }
};

const setTheme = (theme) => {
  body.classList.toggle('theme-dark', theme === 'dark');
  localStorage.setItem('sf_theme', theme);
  themeButtons.forEach((button) => {
    const label = button.querySelector('[data-i18n="theme_button"]');
    if (label) {
      label.textContent = theme === 'dark' ? (currentLang === 'zh' ? '亮色' : 'Light') : (currentLang === 'zh' ? '暗色' : 'Dark');
    } else {
      button.textContent = `${theme === 'dark' ? '◑' : '◐'} ${theme === 'dark' ? (currentLang === 'zh' ? '亮色' : 'Light') : (currentLang === 'zh' ? '暗色' : 'Dark')}`;
    }
  });
};

const applyLanguage = (lang) => {
  const dict = translations[lang];
  root.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = dict.page_title;
  document.querySelector('meta[name="description"]').setAttribute('content', dict.page_desc);

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (dict[key]) node.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    if (dict[key]) node.setAttribute('placeholder', dict[key]);
  });

  langButtons.forEach((button) => {
    button.textContent = lang === 'zh' ? 'EN' : '中文';
  });

  const theme = body.classList.contains('theme-dark') ? 'dark' : 'light';
  themeButtons.forEach((button) => {
    const label = button.querySelector('[data-i18n="theme_button"]');
    const value = theme === 'dark' ? (lang === 'zh' ? '亮色' : 'Light') : (lang === 'zh' ? '暗色' : 'Dark');
    if (label) label.textContent = value;
    else button.textContent = `${theme === 'dark' ? '◑' : '◐'} ${value}`;
  });

  localStorage.setItem('sf_lang', lang);
};

let currentLang = localStorage.getItem('sf_lang') || 'zh';
const preferredTheme = localStorage.getItem('sf_theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    mobileNav.classList.toggle('is-open', !expanded);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('is-open');
    });
  });
}

if (form && success && resetButton) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.hidden = true;
    success.hidden = false;
  });

  resetButton.addEventListener('click', () => {
    form.reset();
    success.hidden = true;
    form.hidden = false;
  });
}

themeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const nextTheme = body.classList.contains('theme-dark') ? 'light' : 'dark';
    setTheme(nextTheme);
  });
});

langButtons.forEach((button) => {
  button.addEventListener('click', () => {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    applyLanguage(currentLang);
  });
});

setTheme(preferredTheme);
applyLanguage(currentLang);
