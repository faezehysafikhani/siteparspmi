import { ServiceItem, SolutionItem, ProjectItem, TrainingCourse, WhyChooseUsItem } from '../types';

export const servicesDataEn: ServiceItem[] = [
  {
    id: 'pmis',
    title: 'Enterprise Project Management System Design & Implementation',
    shortDesc: 'Implementing comprehensive project management systems (EPMIS) tailored to organizational structure and governance requirements.',
    fullDesc: 'Software architecture design, process configuration, and deployment of integrated project management systems including schedule management, cost control, technical documentation, and management reporting in a secure, centralized platform.',
    iconName: 'LayoutGrid',
    features: [
      'Seamless integration with enterprise ERP, finance, and HR platforms',
      'Engineering document management (EDMS) and site minutes archive',
      'Granular security roles and multi-stage approval workflows',
      'Executive Power BI dashboards for real-time project analytics'
    ],
    deliverables: [
      'PMIS architecture blueprint and tailored workflow specifications',
      'Operational system deployed on enterprise cloud or on-premise servers',
      'Administrator and user manuals with role-based training programs',
      'Continuous technical support and version upgrades'
    ],
    targetAudience: 'Project-driven enterprises, holding companies, and General Contractors (GC/EPC)'
  },
  {
    id: 'consulting',
    title: 'Project Governance Consulting & PMO Implementation',
    shortDesc: 'Organizational maturity assessment, methodology design, and establishment of project management offices based on recognized standards.',
    fullDesc: 'Project management maturity assessment using OPM3 and P3M3 models, process re-engineering aligned with organizational culture, and establishment of agile and hybrid Project Management Offices (PMO).',
    iconName: 'Briefcase',
    features: [
      'Comprehensive maturity assessment and multi-year transformation roadmap',
      'Bespoke methodology formulation based on PMBOK and PRINCE2 standards',
      'Establishment of Enterprise Project Management Offices (Enterprise PMO)',
      'Systematized risk, change, and contractor claims management'
    ],
    deliverables: [
      'Comprehensive maturity assessment and structural gap report',
      'Documented project governance charters and standard operating procedures',
      'Enterprise KPI framework and performance metrics dashboard',
      'Leadership coaching and technical mentoring for project teams'
    ],
    targetAudience: 'Planning executives, CEOs, PMO directors, and organizational transformation leaders'
  },
  {
    id: 'ppm',
    title: 'Enterprise Project Portfolio Management (PPM)',
    shortDesc: 'Strategic project prioritization, optimal resource allocation, and alignment monitoring with organizational strategic objectives.',
    fullDesc: 'Designing evaluation and selection mechanisms for projects and programs based on scenario analysis, resource capacity, and return on investment, accompanied by executive monitoring dashboards.',
    iconName: 'PieChart',
    features: [
      'Scientific multi-criteria scoring models for project proposals (MCDM)',
      'Resource capacity analysis, liquidity constraints, and What-If scenario simulations',
      'Portfolio risk-return balancing dashboard for executive committees',
      'Cross-project dependency tracking and program management'
    ],
    deliverables: [
      'Strategic project prioritization matrix',
      'Centralized portfolio health monitoring dashboard for board of directors',
      'Stage-Gate governance regulations and review protocols',
      'Enterprise shared resource allocation framework'
    ],
    targetAudience: 'Board of directors, chief strategy officers, institutional investors, and holding executives'
  },
  {
    id: 'training',
    title: 'Specialized Project Management Training',
    shortDesc: 'Delivering practical courses in project planning and control, specialized software, and international standards.',
    fullDesc: 'Conducting specialized training programs covering project management principles and concepts, Primavera P6 and Microsoft Project software, Power BI for business intelligence, and Earned Value Management (EVM) for organizations and individuals.',
    iconName: 'GraduationCap',
    features: [
      'Curricula customized to specific organizational challenges and datasets',
      'Experiential learning based on real project case studies',
      'International standards: PMBOK, Agile/Scrum, and Earned Value Management (EVM)',
      'Training effectiveness evaluation and verified competency certifications'
    ],
    deliverables: [
      'Comprehensive corporate training package and documentation',
      'Ready-to-use project templates, charter formats, and dashboards',
      'Hands-on workshop for WBS formulation and CPM baseline scheduling',
      'Staff competency matrix and performance assessment report'
    ],
    targetAudience: 'Project controllers, project managers, PMO analysts, and engineering leads'
  }
];

export const solutionsDataEn: SolutionItem[] = [
  {
    id: 'epmis-cloud',
    title: 'Comprehensive Enterprise PMIS Platform',
    tagline: 'Real-time visibility from charter to final asset turnover',
    description: 'A structured enterprise environment for logging site events, physical progress, daily site reports, change orders, and technical submittals with configurable multi-stage workflows.',
    category: 'pmis',
    benefits: [
      'Eliminates data discrepancies between site offices and headquarters',
      'Reduces executive management reporting preparation time by 60%',
      'Total auditability in tracking variation orders and financial claims'
    ],
    modules: [
      'Engineering Document Management System (EDMS)',
      'Correspondence and Approval Workflows',
      'Earned Value Time and Cost Control (EVM)',
      'EPC Procurement & Subcontractor Tracking'
    ]
  },
  {
    id: 'ppm-governance',
    title: 'Strategy & Portfolio Management System (PPM)',
    tagline: 'Smart capital allocation into value-generating initiatives',
    description: 'A powerful tool for proposal evaluation, scenario modeling, risk scoring, Net Present Value (NPV) calculation, and human capital capacity balancing.',
    category: 'ppm',
    benefits: [
      'Guarantees 100% alignment between active projects and long-term vision',
      'Optimizes cash flow distribution and avoids stagnant half-finished initiatives',
      'Accurate ROI forecasting across the entire program lifecycle'
    ],
    modules: [
      'Multi-Criteria Decision-Making (MCDM)',
      'Resource Capacity & Balancing Engine',
      'Portfolio Cash Flow Projection',
      'Stage-Gate Phase Approval Protocols'
    ]
  },
  {
    id: 'pmo-maturity',
    title: 'Agile & Hybrid PMO Implementation Framework',
    tagline: 'Embedding institutional governance into the organizational fabric',
    description: 'Deploying structured procedures calibrated to project types (blending Agile/Scrum and Waterfall/EPC) coupled with periodic maturity assessments.',
    category: 'pmo',
    benefits: [
      'Substantially mitigates rework and schedule variance',
      'Empowers team leads to proactively resolve critical path blockers',
      'Systematized repository of organizational Lessons Learned'
    ],
    modules: [
      'Lessons Learned & Template Knowledge Base',
      'Quality Compliance & Audit Framework',
      'Enterprise Integrated Risk Register',
      'PM Leadership Competency Model'
    ]
  },
  {
    id: 'bi-dashboards',
    title: 'Executive Dashboards & Business Intelligence (Power BI)',
    tagline: 'Crystal-clear KPI visualization for rapid executive decision-making',
    description: 'Transforming vast streams of raw schedule updates, cost accounting, and physical progress data into dynamic analytical dashboards and automated alerts.',
    category: 'control',
    benefits: [
      'Early detection of critical risks and potential schedule slippage',
      'Secure, mobile-optimized access for directors and executives on the go',
      'Seamless data pipeline combining P6, Excel, and corporate databases'
    ],
    modules: [
      'CPI/SPI Trend Forecast and Variance Predictor',
      'Portfolio Risk Heatmaps',
      'Cash Flow and Expenditure S-Curves',
      'Procurement Bottleneck & Expediting Tracker'
    ]
  }
];

export const projectsDataEn: ProjectItem[] = [
  {
    id: 'p1',
    client: 'Energy & Infrastructure Development Holding',
    sector: 'Energy & Oil/Gas',
    title: 'Enterprise Portfolio Management Deployment Across 12 Petrochemical Megaprojects',
    summary: 'Architecting governance frameworks and centralizing portfolio oversight over $2B+ in capital investments.',
    challenge: 'Opaque contractor reporting, cascading procurement delays, and absence of an integrated executive dashboard for the board.',
    solution: 'Deploying a custom PPM platform, standardizing WBS/CBS hierarchies, and automating real-time Earned Value Management (EVM).',
    outcome: '18% reduction in schedule deviations and substantial cost savings in rework mitigation within the first 24 months.',
    year: '2023'
  },
  {
    id: 'p2',
    client: 'National Railway Construction Corporation',
    sector: 'Infrastructure & Civil',
    title: 'Enterprise PMO (EPMO) Setup and Engineering Document Management System',
    summary: 'Standardizing project governance processes across national rail lines and deploying an integrated EDMS system.',
    challenge: 'Manual circulation of hundreds of thousands of engineering submittals, lengthy approval cycles, and delayed executive decisions.',
    solution: 'Automated digital workflow engines, RACI matrix institutionalization, and synchronized data links between consultant and contractor.',
    outcome: '45% acceleration in submittal review turnaround times and 100% compliance with QA/QC project audits.',
    year: '2022'
  },
  {
    id: 'p3',
    client: 'Financial Services & Banking Group',
    sector: 'Financial & Banking',
    title: 'Digital Transformation & Modern Banking Project Portfolio Governance',
    summary: 'Prioritizing and monitoring 50+ active IT and digital banking projects through a hybrid agile-governance delivery model.',
    challenge: 'Software engineering resource contention between concurrent projects and misalignment with digital transformation priorities.',
    solution: 'Formulating matrix prioritization criteria, resource capacity balancing dashboards, and implementing Scrum at the squad level.',
    outcome: '35% boost in on-time feature releases and optimized utilization of senior engineering talent.',
    year: '2024'
  },
  {
    id: 'p4',
    client: 'National Minerals & Metals Industrial Complex',
    sector: 'Manufacturing & Industry',
    title: 'OPM3 Project Maturity Assessment & Custom PM Methodology Design',
    summary: 'Evaluating process maturity across 7 industrial manufacturing subsidiaries and re-engineering risk and change control procedures.',
    challenge: 'Fragmented maturity across divisions, disparate informal procedures, and absence of formal risk management.',
    solution: 'Executing an enterprise audit, building a 4-year maturity roadmap, and conducting interactive masterclasses for operations leaders.',
    outcome: 'Maturity elevated from Level 1 to Level 3; 30% decline in plant downtime caused by unforeseen project risks.',
    year: '2023'
  }
];

export const trainingCoursesDataEn: TrainingCourse[] = [
  {
    id: 'pmp-pmbok7',
    title: 'Professional Project Management: PMBOK Standards & Agile Approaches',
    level: 'Advanced & Strategic',
    duration: '40 Hours',
    format: 'Corporate / In-House',
    description: 'Comprehensive exploration of project performance domains, guiding principles, tailoring methods, and hybrid delivery models for project directors and senior controllers.',
    topics: [
      'The 12 Project Management Principles and Systems Thinking',
      'Integrated Governance, Stakeholder Engagement, and Change Control',
      'Agile, Predictive, and Hybrid Delivery Lifecycles',
      'Practical Workshop: Project Charter & Baseline Management Plan'
    ],
    targetRoles: ['Project Directors', 'Program Managers', 'Site Superintendents', 'PMO Staff']
  },
  {
    id: 'p6-enterprise',
    title: 'Mastering Primavera P6 Professional: Planning, Scheduling & Control',
    level: 'Intermediate',
    duration: '32 Hours',
    format: 'Specialized Workshop',
    description: 'Intensive, hands-on workshop covering EPS and WBS creation, activity dependency networks, resource leveling, and critical path analysis in P6.',
    topics: [
      'Standard WBS hierarchies, activity coding, and sequencing',
      'Resource and cost loading, S-Curve cost distributions',
      'Baseline comparisons, schedule updates, and delay claim analysis',
      'Advanced reporting and Critical Path Method (CPM) diagnostics'
    ],
    targetRoles: ['Planning & Cost Control Engineers', 'Technical Office Leads', 'PMO Specialists']
  },
  {
    id: 'evm-control',
    title: 'Earned Value Management (EVM) & Integrated Cost/Schedule Diagnostics',
    level: 'Intermediate',
    duration: '16 Hours',
    format: 'Corporate / In-House',
    description: 'Scientific standard method for measuring joint time-cost performance, forecasting Estimate at Completion (EAC), and calculating variance indexes.',
    topics: [
      'Calculation of core parameters: PV, EV, and AC',
      'Performance indices analysis: CPI, SPI, TCPI',
      'Predictive forecasting: Estimate at Completion (EAC & ETC)',
      'Root-cause deviation diagnostics and corrective action playbooks'
    ],
    targetRoles: ['Project Controls Managers', 'Contracts & Commercial Leads', 'Owner Representatives']
  },
  {
    id: 'powerbi-pm',
    title: 'Designing Executive Project Dashboards with Power BI & Business Intelligence',
    level: 'Intermediate',
    duration: '24 Hours',
    format: 'Specialized Workshop',
    description: 'Connecting P6 and Excel databases to Power BI, writing advanced DAX formulas, and assembling dynamic visual executive dashboards.',
    topics: [
      'Multi-source data modeling and relationship management in Power BI',
      'Advanced DAX calculations for physical and financial PM metrics',
      'Dynamic S-Curves, Gantt charts, and progress matrices',
      'Enterprise cloud publishing and role-level security (RLS)'
    ],
    targetRoles: ['Project Controls Engineers', 'PMO Data Analysts', 'Corporate IT Specialists']
  },
  {
    id: 'ppm-strategic',
    title: 'Strategic Project Portfolio Management (PPM) for Senior Executives',
    level: 'Advanced & Strategic',
    duration: '20 Hours',
    format: 'Online & Hybrid',
    description: 'Understanding strategic scoring frameworks, organizational capacity analysis, capital optimization, and enterprise risk management.',
    topics: [
      'Strategic alignment metrics and project scoring models',
      'Cross-project resource capacity leveling and bottlenecks',
      'Portfolio-level risk diversification and interdependency maps',
      'Portfolio governance rhythm and Stage-Gate review cadences'
    ],
    targetRoles: ['CEOs & Board Members', 'VPs of Strategy & Planning', 'Portfolio Directors']
  }
];

export const whyChooseUsPillarsEn: WhyChooseUsItem[] = [
  {
    id: 'real-experience',
    title: 'Over 15 Years of Practical Experience',
    description: 'Continuous activity in oil, gas, petrochemical, automotive and infrastructure industries with more than 50 successful projects delivered.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'enterprise-vision',
    title: 'Comprehensive Systems Approach',
    description: 'An integrated perspective from strategic board-level decisions to operational project execution, with deep understanding of organizational needs.',
    iconName: 'Network'
  },
  {
    id: 'tailored-solutions',
    title: 'Custom-Designed for Each Organization',
    description: 'Avoiding generic templates; implementing solutions aligned with organizational culture, project types, and internal team capabilities.',
    iconName: 'Sliders'
  },
  {
    id: 'tech-methodology',
    title: 'Integration of Standards & Technology',
    description: 'Combining international project management standards (PMBOK, PRINCE2) with modern business intelligence tools and digital platforms.',
    iconName: 'Cpu'
  },
  {
    id: 'executable-results',
    title: 'Tangible & Practical Deliverables',
    description: 'Focusing on results that are implementable in real organizational structures, not merely theoretical reports that end up archived.',
    iconName: 'Target'
  }
];
