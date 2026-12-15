// Source: references/BDQM_2027_Proposal_LNCS_2026-11-12.pdf
export const workshop = {
  acronym: 'BDQM',
  year: 2027,
  name: 'Big Data Quality Management',
  host: 'DASFAA 2027',
  hostUrl: 'https://dasfaa2027.github.io/',
  status: 'Proposed for',
  location: 'Shenyang, China',
  format: 'Half-day workshop',
  description: 'BDQM 2027 is a proposed workshop at DASFAA 2027 in Shenyang, China, on data quality at scale and the role of large language models in data cleaning and evaluation.',
};

export const overview = [
  'BDQM brings together researchers and practitioners who work with large datasets from many sources. We explore how to measure data quality, trace the origins of records, and resolve errors when combining data across systems.',
  'This year’s focus is the relationship between large language models and data quality. How can these models help detect and repair errors? How can we improve the data used to train, adapt and evaluate them?',
];

export const deadlines = [
  { label: 'Paper submission', date: 'TBD' },
  { label: 'Notification of acceptance', date: 'TBD' },
  { label: 'Camera-ready papers', date: 'TBD' },
  { label: 'Workshop date', date: 'TBD' },
];

export const authors = {
  publication: 'We plan to publish accepted papers in the joint DASFAA 2027 workshop proceedings as part of Springer’s Lecture Notes in Computer Science (LNCS) series.',
  submissionNote: 'Paper length, formatting and review guidelines will be announced here.',
  // Only set this to a paper submission portal, not the workshop proposal address.
  submissionUrl: '',
};

// Wording and order from references/DASFAA 2024 Workshop (BDQM) Proposal.pdf, p. 1.
export const callForPapers = {
  introduction: 'The workshop topics include, but are not limited to:',
  topics: [
    'Data Quality Models and Theory',
    'Data Quality Measures and Evaluations',
    'Data Cleaning Algorithms',
    'Record Linkage and Entity Resolution',
    'Privacy Preservation and Security Issues in the Process of Data Cleaning',
    'Data Quality Policies and Standards',
    'Data Provenance and Annotation',
    'Data Quality in Information Retrieval and Extraction',
    'Probabilistic, Fuzzy, and Uncertain Data Management',
    'Data Quality in Sensor Networks and CPS',
    'Data Quality in Information Integration',
    'Crowdsourcing for Data Quality',
    'Master Data Management',
    'Applications for Data Quality Management',
    'Error-Tolerate Computation',
  ],
};

export const organizers = [
  {
    name: 'Xiaoou Ding',
    role: 'Associate Professor',
    affiliation: 'Faculty of Computing, Harbin Institute of Technology, China',
    email: 'dingxiaoou@hit.edu.cn',
    profile: 'https://homepage.hit.edu.cn/dingxiaoou',
    bio: 'Xiaoou Ding studies data preparation for machine learning and industrial time series. She helped develop Cleanits, a system for cleaning industrial time-series data, and co-organized BDQM in 2022, 2023 and 2024.',
  },
  {
    name: 'Hongzhi Wang',
    role: 'Professor',
    affiliation: 'Faculty of Computing, Harbin Institute of Technology, China',
    email: 'wangzh@hit.edu.cn',
    profile: 'https://homepage.hit.edu.cn/wang',
    bio: 'Hongzhi Wang directs the Massive Data Computing Research Center at Harbin Institute of Technology. His research covers database systems, large-scale data management and analytics, and data governance.',
  },
];

export const editions = [
  {
    year: 2024,
    date: '2 July 2024',
    location: 'Gifu, Japan',
    website: 'https://dbqm.github.io/2024/',
    volume: 14667,
    proceedings: 'https://link.springer.com/book/10.1007/978-981-96-0914-7',
  },
  {
    year: 2023,
    date: '17 April 2023',
    location: 'Tianjin, China',
    website: 'https://bdqm2023.github.io/',
    volume: 13922,
    proceedings: 'https://link.springer.com/book/10.1007/978-3-031-35415-1',
  },
  {
    year: 2022,
    date: '11 April 2022',
    location: 'Online',
    website: 'https://bdqm2022.github.io/',
    volume: 13248,
    proceedings: 'https://link.springer.com/book/10.1007/978-3-031-11217-1',
  },
];
