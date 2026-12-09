import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BarChart3, BrainCircuit, BriefcaseBusiness,
  Check, ChevronDown, Database, Leaf, Mail, Menu, Moon, Network, Sun, X,
} from 'lucide-react'

const github = 'https://github.com/Sampath1503'
const linkedin = 'https://www.linkedin.com/in/sampath-kumar-panthagani-2147a6250'
const navigation = ['Home', 'Projects', 'About', 'Experience', 'Skills', 'Education', 'Contact']
const currentYear = new Date().getFullYear()

function GithubMark({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3.01 0 4.27-2.6 5.21-5.08 5.48.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  )
}

function BrandMark() {
  return (
    <span className="brand-dots" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  )
}

const projects = [
  {
    number: '01',
    accent: 'blue',
    title: 'Telecom Churn Predictor',
    category: 'Machine learning · Classification',
    description: 'Leakage-controlled XGBoost + SMOTETomek churn classifier trained on telecom usage and billing records, deployed as an interactive Streamlit retention intelligence app.',
    metrics: ['97.7% Accuracy', '92.5% ROC-AUC', '91.4% F1'],
    technologies: ['Python', 'XGBoost', 'Scikit-learn', 'SMOTETomek', 'Pandas', 'Streamlit'],
    icon: BrainCircuit,
    github: `${github}/Telecom-Churn-Predictor`,
    demo: 'https://churnprediction2-6samtgcybmbcw2c37ua9sp.streamlit.app/',
    caseStudy: [
      ['Problem statement', 'Telecom providers face revenue loss from customer churn and need reliable early identification of at-risk accounts for targeted retention outreach.'],
      ['Project objective', 'Build a leakage-controlled binary classification pipeline with threshold-adjustable probability scoring and deploy it via Streamlit.'],
      ['Dataset information', 'P585 Churn.xlsx telecom dataset split 80:20 (stratified), evaluated on 1,000 held-out test records (859 non-churn, 141 churn) across 22 numeric and 4 categorical features after engineering.'],
      ['Exploratory data analysis', 'Analyzed day, evening, night, and international usage, billing charges, plan subscriptions, and customer service call patterns alongside minority-class churn imbalance.'],
      ['Data preprocessing', 'Built a ColumnTransformer pipeline with median numeric imputation, most-frequent categorical imputation, StandardScaler, OneHotEncoder, and engineered features (total_charge, total_mins, charge_per_min, total_calls, mins_per_call, service_call_bin, pay_as_you_go_intl).'],
      ['Methodology & model development', 'Applied SMOTETomek inside each 5-fold StratifiedKFold CV training fold with RandomizedSearchCV (50 candidates, optimizing F1) for XGBClassifier (Churn_XGB_CV_Corrected.ipynb).'],
      ['Evaluation & key findings', 'Held-out test set (n=1,000): 97.7% accuracy, 92.5% ROC-AUC, 96.8% precision, 86.5% recall, 91.4% F1 (0.9238 CV F1); confusion matrix [[855, 4], [19, 122]].'],
      ['Limitations', '19 of 141 test churners were missed; probability bands (<0.20 Low, 0.20–0.50 Moderate, >=0.50 High) act as decision support without per-customer feature attribution in the app.'],
    ],
  },
  {
    number: '02',
    accent: 'red',
    title: 'Automated Telecom Churn Pipeline',
    category: 'ML automation · Business intelligence',
    description: 'End-to-end churn workflow sourcing 10,000 SQL Server records with ImbPipeline + XGBClassifier, automated daily batch scoring, risk segmentation, and Power BI dashboards.',
    metrics: ['10,000 SQL Records', 'Daily Batch Scoring', '~98% Accuracy'],
    technologies: ['Python', 'SQL Server', 'XGBoost', 'SMOTETomek', 'Power BI', 'Batch Logging'],
    icon: Database,
    github: `${github}/telecom-churn-prediction-ml-automation`,
    caseStudy: [
      ['Problem statement', 'Manual churn reporting delays retention outreach; operations teams need automated daily risk scoring connected to executive BI reporting.'],
      ['Project objective', 'Automate telecom churn ingestion, pipeline training, scheduled CSV batch scoring with logging, and Power BI risk-monitoring dashboards.'],
      ['Dataset information', '10,000 telecom customer records (21 columns; 8,586 non-churn, 1,414 churn) sourced from SQL Server (TeleArchive.dbo.telecom) via pyodbc; raw data excluded from repo for privacy.'],
      ['Exploratory data analysis', 'Profiled usage across day, evening, night, and international calls, billing charges, tenure, and service calls in SQL-backed EDA notebooks.'],
      ['Data preprocessing', 'Standardized schema validation and engineered total_charge, total_mins, total_calls, service_call_bin, and pay_as_you_go_intl alongside median/mode imputation, scaling, and one-hot encoding.'],
      ['Methodology & model development', 'Trained an ImbPipeline (ColumnTransformer + SMOTETomek + XGBClassifier) with 5-fold RandomizedSearchCV (20 candidates, scoring F1) and automated daily inference via predict_churn_daily.py.'],
      ['Evaluation & key findings', 'Reported benchmark on 1,000-row test split: ~98% accuracy, ~87% churn recall, and ~98% churn precision (confusion matrix [[856, 3], [19, 122]]); outputs Low (<0.30), Medium (0.30–0.70), and High (>=0.70) risk segments to Power BI.'],
      ['Limitations', 'Training script (train_churn_model.py) does not log test evaluation metrics directly, and raw SQL/CSV snapshots plus trained pipeline artifacts are omitted from version control.'],
    ],
  },
  {
    number: '03',
    accent: 'amber',
    title: 'E-Commerce Customer Churn, CLV & Revenue at Risk',
    category: 'Customer analytics · Probabilistic CLV',
    description: 'Three-module retention intelligence system combining leakage-free churn scoring, BG/NBD + Gamma-Gamma 6-month CLV forecasting, and Revenue-at-Risk prioritization.',
    metrics: ['0.7997 ROC-AUC', '27.52% Rev at Risk', '87.51% Top-Tier CLV'],
    technologies: ['Python', 'Scikit-learn', 'Lifetimes', 'Plotly', 'Power BI', 'Streamlit'],
    icon: BarChart3,
    github: `${github}/customer-analytics-portfolio-e-commerce`,
    demo: 'https://customer-analytics-portfolio-e-commerce.streamlit.app/',
    caseStudy: [
      ['Problem statement', 'E-commerce teams need to quantify both who is likely to disengage and how much future revenue is exposed so retention budgets focus on high-value accounts.'],
      ['Project objective', 'Integrate 90-day churn probabilities with 6-month probabilistic CLV forecasts (Revenue at Risk = Churn Probability × CLV_6M) across Power BI and a multi-page Streamlit app.'],
      ['Dataset information', 'UCI Online Retail dataset (541,909 raw transactions over ~12 months, 2010-12-01 to 2011-12-09): 406,789 cleaned rows / 4,371 customers for churn (875 test records); 397,884 positive-revenue rows / 4,338 customers for CLV & retention integration.'],
      ['Exploratory data analysis', 'Evaluated UK-centric revenue concentration (~$8.91M gross sales across 406,789 cleaned transactions), repeat purchase intervals, and active vs. 90-day churned customer behavior.'],
      ['Data preprocessing', 'Removed missing CustomerIDs, invalid/cancelled invoices, and non-positive unit prices; aggregated customer-level frequency, monetary, avg_basket_value, customer_lifetime_days, purchase_velocity, and return_ratio prior to snapshot cutoff.'],
      ['Methodology & model development', 'Excluded recency from LogisticRegression(class_weight="balanced") to prevent target leakage; fitted BG/NBD (2,845 repeat-eligible subjects) and Gamma-Gamma (4,338 customers, 6-month horizon, 0.01 discount rate) models via Lifetimes.'],
      ['Evaluation & key findings', 'Churn test set (n=875): 0.7997 ROC-AUC, 0.83 churn recall, 0.69 accuracy (0.52 precision, 0.64 F1). Integrated CLV (n=4,338): 717,537.19 total 6-month CLV, 197,481.15 (27.52%) revenue at risk, and top 33.3% High-Value customers (1,446) driving 87.51% (627,884.46) of CLV.'],
      ['Limitations', 'BG/NBD and Gamma-Gamma holdout error metrics (RMSE/MAE) are not computed in the modeling notebook, and the Streamlit home overview card shows static summary figures while sub-pages compute live CSV metrics.'],
    ],
  },
  {
    number: '04',
    accent: 'green',
    title: 'CO₂ Emissions Predictor — CarbonSense',
    category: 'Predictive analytics · Regression',
    description: 'Multi-model regression pipeline with IsolationForest outlier scoring, LassoCV feature selection, and Optuna-tuned XGBRegressor deployed in the CarbonSense Streamlit app.',
    metrics: ['99.74% Test R²', '3.0575 g/km RMSE', '2.1903 g/km MAE'],
    technologies: ['Python', 'XGBoost', 'Scikit-learn', 'Optuna', 'Statsmodels', 'Streamlit'],
    icon: Leaf,
    github: 'https://github.com/farah-web/co2-emission-predictor',
    demo: 'https://co2-emission-predictor-qqnxndpkyfdcfp3pya64so.streamlit.app/',
    caseStudy: [
      ['Problem statement', 'Estimate passenger vehicle tailpipe CO₂ emissions (g/km) accurately from engine specifications, transmission, and fuel consumption metrics.'],
      ['Project objective', 'Benchmark multiple regression architectures with multicollinearity control and Bayesian hyperparameter tuning, then deploy real-time inference via Streamlit.'],
      ['Dataset information', 'co2_emissions.csv containing 7,385 raw records and 12 columns (6,273 rows after deduplication), split 70/15/15 into 4,391 train, 941 validation, and 941 test vehicles across 6 numeric and 5 categorical features.'],
      ['Exploratory data analysis', 'Identified right-skewed numeric features, extreme correlation (>0.95) among city/highway/combined L/100km fuel metrics, and -0.91 inverse correlation between MPG and CO₂ emissions.'],
      ['Data preprocessing', 'Built a ColumnTransformer pipeline with a custom IsolationForest OutlierScorer, Yeo-Johnson PowerTransformer, StandardScaler, OneHotEncoder, VIF diagnostics, and SelectFromModel(LassoCV) retaining 28 features.'],
      ['Methodology & model development', 'Compared LinearRegression, ElasticNetCV, RandomForestRegressor, XGBRegressor, SVR, and KNeighborsRegressor via 5-fold KFold CV (XGBRegressor achieved lowest mean CV RMSE of 3.5223), followed by Optuna TPE tuning.'],
      ['Evaluation & key findings', 'Final Optuna-tuned XGBRegressor on unseen test set (n=941): R² = 99.74%, RMSE = 3.0575 g/km, MAE = 2.1903 g/km (Train+Val: R² = 99.84%, RMSE = 2.3912 g/km, MAE = 1.8153 g/km).'],
      ['Limitations', 'Trained on laboratory vehicle test records for passenger cars; real-world driving factors (traffic, road grade, weather, maintenance) and heavy commercial vehicles are outside model scope.'],
    ],
  },
]

const skillGroups = [
  ['Programming', 'Python', 'SQL', 'SQL Server (SSMS)'],
  ['Libraries', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Plotly'],
  ['Machine learning', 'Scikit-learn', 'XGBoost', 'Random Forest', 'Regression & Classification', 'Optuna', 'SMOTETomek'],
  ['Data analytics', 'Data Cleaning', 'EDA', 'Feature Engineering', 'CLV (BG/NBD & Gamma-Gamma)', 'Churn & Risk Modeling'],
  ['Statistics', 'Descriptive Statistics', 'Probability', 'Multicollinearity (VIF)', 'Correlation', 'Hypothesis Testing'],
  ['Tools', 'Jupyter Notebook', 'Git', 'GitHub', 'Streamlit', 'Power BI', 'Batch Automation'],
]

const experienceWorkItems = [
  'SQL data sourcing, preprocessing & exploratory data analysis',
  'Feature engineering & SMOTETomek class imbalance handling',
  'XGBoost classification, cross-validation & threshold tuning',
  'Interactive Streamlit web app development & deployment',
  'Power BI dashboards for churn & risk reporting',
]

const educationItems = [
  ['2023 — 2025', 'M.Sc. Computational Data Science', 'Acharya Nagarjuna University', 'Postgraduate study'],
  ['2020 — 2023', 'B.Sc. Statistics (MSCS)', 'Vijaya Jyothi Degree College', 'Undergraduate study'],
]

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="section-intro">{text}</p>}
    </div>
  )
}

function CaseStudy({ project, onClose }) {
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.body.classList.add('dialog-open')
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.classList.remove('dialog-open')
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [onClose])

  return (
    <div
      className="dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section className="case-study" role="dialog" aria-modal="true" aria-labelledby="case-title">
        <button className="icon-button dialog-close" type="button" onClick={onClose} aria-label="Close case study">
          <X size={18} />
        </button>
        <p className="eyebrow">Project {project.number} · Case study</p>
        <h2 id="case-title">{project.title}</h2>
        <p className="case-lead">Verified workflow, dataset scope, modeling pipeline, and evaluation results.</p>
        {project.metrics && (
          <div className="case-metrics" aria-label="Verified project metrics">
            {project.metrics.map((metric) => (
              <span className="metric-pill" key={metric}>{metric}</span>
            ))}
          </div>
        )}
        <div className="case-sections">
          {project.caseStudy.map(([title, description], index) => (
            <article className="case-item" key={title}>
              <span className="case-index">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="case-footer">
          <div className="tags">
            {project.technologies.map((tag) => (
              <span className="tag" key={tag}>{tag}</span>
            ))}
          </div>
          <div className="project-links">
            {project.github && (
              <a className="project-pill-link" href={project.github} target="_blank" rel="noreferrer">
                Repository <ArrowUpRight size={15} />
              </a>
            )}
            {project.demo && (
              <a className="project-pill-link project-pill-link-primary" href={project.demo} target="_blank" rel="noreferrer">
                Live application <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

function ApproachCard() {
  return (
    <aside className="approach-card" aria-labelledby="approach-title">
      <div className="approach-card-top">
        <span className="approach-kicker">
          <i aria-hidden="true" /> THE WAY I THINK ABOUT DATA
        </span>
        <span className="approach-index">A PERSONAL NOTE</span>
      </div>
      <div className="approach-orbit" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="approach-card-copy">
        <span className="approach-quote-mark" aria-hidden="true">“</span>
        <h2 id="approach-title">
          The pattern matters.<br />
          <em>So does the story.</em>
        </h2>
        <p>I enjoy exploring datasets, identifying patterns, and communicating analytical findings in ways people can understand.</p>
      </div>
      <div className="approach-values">
        <span>CURIOSITY</span>
        <span>STATISTICAL THINKING</span>
        <span>CLARITY</span>
      </div>
      <div className="approach-card-bottom">
        <span>DATA SCIENCE, WITH CONTEXT</span>
        <BarChart3 size={18} aria-hidden="true" />
      </div>
    </aside>
  )
}

function ThemeToggle({ isDark, onToggle }) {
  const Icon = isDark ? Sun : Moon
  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={onToggle}
      aria-pressed={isDark}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      <Icon size={16} aria-hidden="true" />
      <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
    </button>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState(null)
  const [activeSection, setActiveSection] = useState('home')
  const [isDark, setIsDark] = useState(() => {
    try {
      return window.localStorage.getItem('sampath-portfolio-dark') === 'true'
    } catch {
      return false
    }
  })

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    try {
      window.localStorage.setItem('sampath-portfolio-dark', String(isDark))
    } catch {
      /* Theme remains active for this visit. */
    }
    document.documentElement.classList.toggle('theme-dark', isDark)
    const themeMeta = document.querySelector('meta[name="theme-color"]')
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#131314' : '#ffffff')
    }
  }, [isDark])

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter(Boolean)

    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <div className={`site-shell${isDark ? ' theme-dark' : ''}`}>
      <header className="site-header">
        <nav className="nav-wrap" aria-label="Main navigation">
          <a href="#home" className="brand" onClick={closeMenu}>
            <BrandMark />
            <span>Sampath Kumar Panthagani</span>
          </a>

          <div className="desktop-nav">
            {navigation.map((item) => {
              const id = item.toLowerCase()
              return (
                <a
                  key={item}
                  href={`#${id}`}
                  className={activeSection === id ? 'is-active' : undefined}
                  aria-current={activeSection === id ? 'page' : undefined}
                >
                  {item}
                </a>
              )
            })}
          </div>

          <div className="nav-actions">
            <ThemeToggle isDark={isDark} onToggle={() => setIsDark((value) => !value)} />
            <a className="nav-contact" href="#contact">
              Let’s talk <ArrowUpRight size={15} />
            </a>
            <button
              className="icon-button menu-toggle"
              type="button"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="mobile-nav">
            {navigation.map((item) => {
              const id = item.toLowerCase()
              return (
                <a
                  key={item}
                  href={`#${id}`}
                  className={activeSection === id ? 'is-active' : undefined}
                  onClick={closeMenu}
                >
                  {item}
                  <ArrowUpRight size={15} />
                </a>
              )
            })}
            <ThemeToggle isDark={isDark} onToggle={() => setIsDark((value) => !value)} />
          </div>
        )}
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="section-wrap hero">
            <div className="hero-copy">
              <p className="hero-role">
                <span className="hero-role-dot" aria-hidden="true" />
                Data Scientist <span className="role-sep">·</span> Data Analyst <span className="role-sep">·</span> Machine Learning Engineer
              </p>
              <h1>
                Turning Data Into <span>Meaningful</span> Solutions.
              </h1>
              <p className="hero-description">
                I work with data, statistics, and machine learning to understand problems, discover insights, and develop data-driven solutions.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  Explore projects <ArrowRight size={17} />
                </a>
                <a className="button button-quiet" href={github} target="_blank" rel="noreferrer">
                  <GithubMark /> GitHub <ArrowUpRight size={15} />
                </a>
              </div>
              <a className="scroll-cue" href="#projects">
                <span>Scroll to explore</span>
                <ArrowDown size={14} />
              </a>
            </div>
            <ApproachCard />
          </div>
        </section>

        <section id="projects" className="projects-section section-pad">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="Selected work · Verified projects"
              title="Projects with purpose."
              text="Applied machine learning, customer analytics, and automated pipelines—each grounded in verified repository results."
            />
            <div className="projects-grid">
              {projects.map((project) => {
                const Icon = project.icon
                return (
                  <article className="project-card" key={project.number}>
                    <div className="project-top">
                      <span className="project-number">
                        {project.number} <span>/ 04</span>
                      </span>
                      <span className={`project-icon project-icon-${project.accent}`} aria-hidden="true">
                        <Icon size={20} strokeWidth={1.75} />
                      </span>
                    </div>
                    <p className="project-category">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    {project.metrics && (
                      <div className="project-metrics" aria-label="Verified project metrics">
                        {project.metrics.map((metric) => (
                          <span className="metric-pill" key={metric}>{metric}</span>
                        ))}
                      </div>
                    )}
                    <div className="tags">
                      {project.technologies.map((technology) => (
                        <span className="tag" key={technology}>{technology}</span>
                      ))}
                    </div>
                    <div className="card-bottom">
                      <button
                        className="text-link"
                        type="button"
                        onClick={() =>
                          project.caseStudy
                            ? setActiveProject(project)
                            : document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                        }
                      >
                        {project.caseStudy ? 'Read case study' : 'Discuss this project'} <ArrowRight size={15} />
                      </button>
                      <div className="project-links">
                        {project.github && (
                          <a aria-label={`Open ${project.title} repository`} href={project.github} target="_blank" rel="noreferrer">
                            <GithubMark />
                          </a>
                        )}
                        {project.demo && (
                          <a aria-label={`Open ${project.title} live application`} href={project.demo} target="_blank" rel="noreferrer">
                            <ArrowUpRight size={17} />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="about" className="about-section section-pad">
          <div className="section-wrap about-grid">
            <div>
              <SectionHeading eyebrow="A little about me" title="Data, with context." />
              <div className="about-copy">
                <p>
                  I have six months of experience as a Data Science Intern at AiVariant, where I worked on data science and machine learning tasks, including customer churn prediction.
                </p>
                <p>
                  I hold an M.Sc. in Computational Data Science and a B.Sc. in Statistics. My interests include statistical analysis, predictive modeling, customer analytics, and applying machine learning techniques to practical problems.
                </p>
                <p>
                  I enjoy exploring datasets, identifying patterns, building predictive models, and communicating analytical findings.
                </p>
              </div>
            </div>
            <aside className="about-aside">
              <div className="aside-mark" aria-hidden="true">“</div>
              <p>Good analysis starts with a thoughtful question and ends with a clear explanation.</p>
              <span>SAMPATH KUMAR PANTHAGANI</span>
            </aside>
          </div>
        </section>

        <section id="experience" className="experience-section section-pad">
          <div className="section-wrap experience-layout">
            <SectionHeading eyebrow="Experience · 6 months" title="Learning by doing." />
            <article className="experience-card">
              <div className="experience-header">
                <div>
                  <p className="experience-period">APR 2025 — OCT 2025</p>
                  <h3>Data Science Intern</h3>
                  <p className="company">AiVariant</p>
                </div>
                <span className="experience-icon" aria-hidden="true">
                  <BriefcaseBusiness size={20} strokeWidth={1.75} />
                </span>
              </div>
              <p className="experience-description">
                Worked on data science and machine learning tasks, including a customer churn prediction project and supporting analytical applications.
              </p>
              <div className="experience-rule" />
              <p className="experience-label">PROJECT WORK INCLUDED</p>
              <ul className="experience-list">
                {experienceWorkItems.map((item) => (
                  <li key={item}>
                    <span className="experience-check" aria-hidden="true">
                      <Check size={13} strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section id="skills" className="skills-section section-pad">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="Toolkit"
              title="Skills & methods."
              text="Tools and techniques used across analysis, modeling, and application development."
            />
            <div className="skills-grid">
              {skillGroups.map(([group, ...skills], index) => (
                <article className="skill-group" key={group}>
                  <div className="skill-group-head">
                    <span className="skill-index">0{index + 1}</span>
                    <h3>{group}</h3>
                  </div>
                  <div className="skill-list">
                    {skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="education-section section-pad">
          <div className="section-wrap education-layout">
            <SectionHeading eyebrow="Education" title="A strong foundation." />
            <div className="education-list">
              {educationItems.map(([years, degree, institution, detail], index) => (
                <article className="education-item" key={degree}>
                  <span className="education-years">{years}</span>
                  <div className="education-body">
                    <h3>{degree}</h3>
                    <p>{institution}</p>
                  </div>
                  <span className="education-detail">0{index + 1} / {detail}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="section-wrap">
            <div className="contact-panel">
              <div className="contact-copy">
                <p className="eyebrow">Contact · Open to opportunities</p>
                <h2>
                  Let’s make data<br />
                  <span>more meaningful.</span>
                </h2>
                <p className="contact-intro">
                  For opportunities in data science, analytics, and machine learning, feel free to get in touch.
                </p>
              </div>
              <div className="contact-links">
                <a href="mailto:sampath967610@gmail.com">
                  <span className="contact-link-label">
                    <span className="contact-link-icon contact-icon-blue" aria-hidden="true">
                      <Mail size={18} />
                    </span>
                    Email
                  </span>
                  <ArrowUpRight size={18} className="contact-arrow" />
                </a>
                <a href={linkedin} target="_blank" rel="noreferrer">
                  <span className="contact-link-label">
                    <span className="contact-link-icon contact-icon-green" aria-hidden="true">
                      <Network size={18} />
                    </span>
                    LinkedIn
                  </span>
                  <ArrowUpRight size={18} className="contact-arrow" />
                </a>
                <a href={github} target="_blank" rel="noreferrer">
                  <span className="contact-link-label">
                    <span className="contact-link-icon contact-icon-neutral" aria-hidden="true">
                      <GithubMark size={18} />
                    </span>
                    GitHub
                  </span>
                  <ArrowUpRight size={18} className="contact-arrow" />
                </a>
              </div>
            </div>

            <footer className="site-footer">
              <a href="#home" className="brand">
                <BrandMark />
                <span>Sampath Kumar Panthagani</span>
              </a>
              <span className="footer-copy">© {currentYear} Sampath Kumar Panthagani</span>
              <a href="#home" className="back-top">
                Back to top <ChevronDown size={14} />
              </a>
            </footer>
          </div>
        </section>
      </main>

      {activeProject && <CaseStudy project={activeProject} onClose={() => setActiveProject(null)} />}
    </div>
  )
}

export default App
