/**
 * Central Portfolio Configuration for Dr. Deepthi Sasidharan
 * -----------------------------------------------------------
 * Edit this file to update any personal details, research projects,
 * publications, teaching experience, IEEE roles, or contact links.
 * No build step is required — save the file and refresh the browser.
 */

export const PROFILE = {
  meta: {
    title: "Dr. Deepthi Sasidharan — Associate Professor & Head of IT, GEC Barton Hill",
    description:
      "Academic portfolio of Dr. Deepthi Sasidharan, Associate Professor and Head of Information Technology at Government Engineering College Barton Hill, Thiruvananthapuram. Research in IoT routing, AI bias detection, deep learning, and medical image analysis.",
    author: "Dr. Deepthi Sasidharan",
    monogram: "DS",
  },

  hero: {
    eyebrow: "Associate Professor & Head · Dept. of Information Technology",
    institution: "Government Engineering College Barton Hill, Thiruvananthapuram",
    name: "Dr. Deepthi Sasidharan",
    headline: "Advancing reliable IoT networks, responsible AI, and engineering education.",
    summary:
      "Educator and researcher with over 20 years of experience in Information Technology. Teaching Data Science and Artificial Intelligence while investigating AI bias detection, IoT security, and medical image analysis.",
    location: "Thiruvananthapuram, Kerala, India",
    portrait: {
      src: "assets/deepthi-photo.jpg",
      alt: "Portrait of Dr. Deepthi Sasidharan, Associate Professor and Head of Information Technology",
      caption: "GEC Barton Hill · Thiruvananthapuram",
    },
    primaryCta: {
      label: "Explore Research & Projects",
      href: "#research",
    },
    secondaryCta: {
      label: "Contact & Collaboration",
      href: "#contact",
    },
    highlights: [
      { label: "Experience", value: "20+ Years in IT" },
      { label: "Ph.D.", value: "NIT Calicut (IoT)" },
      { label: "IEEE", value: "Senior Member · SIGHT Vice-Chair" },
    ],
  },

  about: {
    heading: "Teaching, research, and academic leadership",
    lead:
      "My work sits at the intersection of foundational network engineering and applied machine learning—building systems that are both resource-aware and human-centered.",
    paragraphs: [
      "Over two decades in higher technical education across Kerala and Tamil Nadu, I have taught undergraduate and postgraduate courses in Data Science, Artificial Intelligence, and Soft Computing, while mentoring more than 25 B.Tech and 10 M.Tech student projects.",
      "My doctoral research at the National Institute of Technology Calicut focused on extending network lifetime and reliability in constrained Internet of Things (IoT) environments. Today, my research extends to AI bias detection, deep learning, IoT security, and interdisciplinary medical image analysis—including an ongoing collaboration with Government Dental College to predict orthodontic relapse.",
      "Beyond the classroom and lab, I contribute to curriculum design as a member of the Board of Studies (Information Science) at APJ Abdul Kalam Technological University and actively mentor student innovators through IEEE."
    ],
    currentlyExploring: [
      "AI Bias Detection & Fairness",
      "Multimodal & Medical Image Analysis",
      "IoT Routing Security",
      "Deep Learning for Clinical Decision Support",
    ],
  },

  capabilities: [
    {
      group: "Research Domains",
      items: [
        "AI Bias Detection",
        "Deep Learning",
        "Machine Learning",
        "IoT Security",
        "Network Routing Protocols",
        "Multimodal & Medical Image Analysis",
      ],
    },
    {
      group: "Teaching & Curriculum",
      items: [
        "Data Science (UG & PG)",
        "Artificial Intelligence",
        "Soft Computing",
        "Computer Networks",
        "KTU Syllabus Revision (B.Tech IT & M.Tech DS/AI)",
      ],
    },
    {
      group: "Tools & Simulation",
      items: [
        "ns-3 Network Simulator",
        "IPv6 / LOADng Protocol Stack",
        "Python & R for Data Analytics",
        "Scientific Computing",
        "LoRaWAN & IoT Testbeds",
      ],
    },
    {
      group: "Academic Leadership",
      items: [
        "Department Administration (HoD)",
        "Board of Studies (KTU)",
        "Undergraduate & Postgraduate Mentoring",
        "University Examination Chair & Scrutiny",
        "Networking Lab Design",
      ],
    },
  ],

  projects: [
    {
      id: "iot-lifetime-reliability",
      category: "IoT & Routing",
      year: "2018",
      title: "Longer-Lasting, Reliable IoT Networks via LOADng",
      venue: "Ad Hoc Networks (Elsevier) · Ph.D. Research",
      stack: ["LOADng Protocol", "Machine-Type Communications", "Energy-Aware Routing"],
      award: "Basis of Best Ph.D. Thesis Award (GraTE'7, 2019)",
      problem:
        "Machine-type and IoT devices operate on constrained batteries and lossy wireless links, causing premature node failures and unstable multi-hop routes.",
      approach:
        "Designed reliability- and energy-aware routing enhancements within the Lightweight On-demand Ad hoc Distance-vector routing protocol — Next Generation (LOADng).",
      contribution:
        "First author and principal doctoral researcher; formulated the protocol modifications, ran comparative simulations, and analyzed network lifetime trade-offs.",
      outcome:
        "Published in Ad Hoc Networks (vol. 73, pp. 27–39, 2018), demonstrating measurable improvements in route stability and operational longevity for constrained IoT deployments.",
      link: "https://doi.org/10.1016/j.adhoc.2018.02.007",
      linkLabel: "View Journal Article",
    },
    {
      id: "ns3-ipv6-framework",
      category: "IoT & Routing",
      year: "2018",
      title: "IPv6 Reactive Routing Framework for ns-3",
      venue: "Simulation Modelling Practice and Theory",
      stack: ["ns-3 Simulator", "IPv6", "C++", "LOADng"],
      award: null,
      problem:
        "Researchers evaluating IPv6 reactive routing protocols for IoT lacked a clean, extensible implementation framework inside the ns-3 discrete-event simulator.",
      approach:
        "Architected a modular IPv6-compatible reactive routing framework in ns-3, using LOADng as the reference case study.",
      contribution:
        "First author; designed the packet handling, route discovery integration, and IPv6 interface bindings within ns-3.",
      outcome:
        "Published in Simulation Modelling Practice and Theory (vol. 82, pp. 32–54, 2018), providing a reproducible simulation baseline for IPv6 IoT routing studies.",
      link: "https://doi.org/10.1016/j.simpat.2017.12.007",
      linkLabel: "View Journal Article",
    },
    {
      id: "composite-routing-metrics",
      category: "IoT & Routing",
      year: "2017",
      title: "Composite Routing Metrics for IoT Applications",
      venue: "16th International Conference on Networks (ICN 2017), Venice",
      stack: ["LOADng", "Composite Metrics", "IoT"],
      award: "Best Paper Award · ICN 2017",
      problem:
        "Single-metric routing (such as hop count alone) often routes traffic through depleted nodes or congested links in heterogeneous IoT topologies.",
      approach:
        "Combined multiple link and node health indicators into composite routing metrics tailored for LOADng path selection.",
      contribution:
        "First author; defined the metric composition, implemented protocol evaluation scenarios, and presented the findings in Venice.",
      outcome:
        "Recognized with the Best Paper Award at ICN 2017 for advancing practical multi-criteria path selection in low-power networks.",
      link: "http://www.thinkmind.org/index.php?view=article&articleid=icn_2017_1_30_30049",
      linkLabel: "Read Conference Paper",
    },
    {
      id: "multipath-energy-routing",
      category: "IoT & Routing",
      year: "2016",
      title: "Energy & Bandwidth Efficient Multipath Routing",
      venue: "22nd National Conference on Communication (NCC 2016), Guwahati",
      stack: ["LOADng", "Multipath Routing", "Bandwidth Optimization"],
      award: null,
      problem:
        "Single-path reactive routing triggers frequent, bandwidth-heavy route rediscoveries whenever a wireless link degrades.",
      approach:
        "Extended LOADng with multipath-aware route maintenance to balance traffic across alternative paths while conserving energy and control overhead.",
      contribution:
        "First author; designed the multipath extension and benchmarked energy and bandwidth efficiency.",
      outcome:
        "Published in IEEE NCC 2016 proceedings, establishing the foundation for later reliability-focused doctoral work.",
      link: "https://doi.org/10.1109/NCC.2016.7561118",
      linkLabel: "View IEEE Paper",
    },
    {
      id: "dental-medical-imaging",
      category: "AI & Medical Imaging",
      year: "Ongoing",
      title: "Predicting Orthodontic Relapse via Medical Imaging",
      venue: "Interdisciplinary Collaboration with Govt. Dental College",
      stack: ["AI / Machine Learning", "Medical Image Analysis", "Clinical Collaboration"],
      award: "Work in Progress",
      problem:
        "Post-treatment orthodontic relapse is difficult to anticipate early using manual clinical assessment alone.",
      approach:
        "Developing AI and machine learning models on clinical dental imaging data in partnership with specialists at Government Dental College.",
      contribution:
        "Co-leading the AI/ML modeling and medical image analysis pipeline alongside clinical dental researchers.",
      outcome:
        "Active interdisciplinary research initiative translating deep learning and image analysis into clinical decision support.",
      link: null,
      linkLabel: null,
    },
    {
      id: "student-research-mentorship",
      category: "Mentorship",
      year: "2009–Present",
      title: "Undergraduate & Postgraduate Research Supervision",
      venue: "GEC Barton Hill & GEC Idukki",
      stack: ["AI Bias Detection", "Deep Learning", "IoT Security"],
      award: "25+ B.Tech & 10+ M.Tech Projects",
      problem:
        "Preparing engineering students to move from textbook theory to rigorous, publishable, and ethically grounded technical work.",
      approach:
        "Guided student cohorts through problem formulation, experimental design, and validation across AI bias detection, deep learning, and IoT security.",
      contribution:
        "Faculty supervisor and thesis advisor for over 25 B.Tech capstone teams and 10 M.Tech dissertations.",
      outcome:
        "Sustained pipeline of student-led prototypes, theses, and competitive programming teams including 50+ IEEEXtreme teams mentored.",
      link: null,
      linkLabel: null,
    },
  ],

  publications: [
    {
      type: "Journals",
      year: "2018",
      citation:
        "D. Sasidharan, L. Jacob, “Improving network lifetime and reliability for machine type communications based on LOADng routing protocol,” Ad Hoc Networks, vol. 73, pp. 27–39, 2018.",
      doi: "https://doi.org/10.1016/j.adhoc.2018.02.007",
      badge: "Elsevier",
      award: null,
    },
    {
      type: "Journals",
      year: "2018",
      citation:
        "D. Sasidharan, L. Jacob, “A framework for the IPv6 based implementation of a reactive routing protocol in ns-3: Case study using LOADng,” Simulation Modelling Practice and Theory, vol. 82, pp. 32–54, 2018.",
      doi: "https://doi.org/10.1016/j.simpat.2017.12.007",
      badge: "Elsevier",
      award: null,
    },
    {
      type: "Journals",
      year: "2015",
      citation:
        "A. Ahmad, D. Sasidharan, “Handover efficiency improvement in proxy mobile IPv6 (PMIPv6) networks,” Procedia Computer Science, vol. 46, pp. 1064–1071, 2015.",
      doi: null,
      badge: "Procedia CS",
      award: null,
    },
    {
      type: "Conferences",
      year: "2017",
      citation:
        "D. Sasidharan, L. Jacob, “Design of composite routing metrics in LOADng routing protocol for IoT applications,” 16th International Conference on Networks (ICN 2017), Venice, Italy, Apr. 2017, pp. 15–20.",
      doi: "http://www.thinkmind.org/index.php?view=article&articleid=icn_2017_1_30_30049",
      badge: "ICN 2017 · Venice",
      award: "Best Paper Award",
    },
    {
      type: "Conferences",
      year: "2016",
      citation:
        "D. Sasidharan, L. Jacob, “Energy and bandwidth efficient multipath-enhanced LOADng routing protocol,” 22nd National Conference on Communication (NCC 2016), Guwahati, Mar. 2016, pp. 1–6.",
      doi: "https://doi.org/10.1109/NCC.2016.7561118",
      badge: "IEEE NCC 2016",
      award: null,
    },
    {
      type: "Research Forums",
      year: "2018",
      citation:
        "D. Sasidharan, L. Jacob, “Secure routing in LOADng based IoT,” Workshop on Women in Cybersecurity Research (WCR'18), IIITM-K, Thiruvananthapuram, May 2018.",
      doi: null,
      badge: "WCR'18",
      award: null,
    },
    {
      type: "Research Forums",
      year: "2017",
      citation:
        "D. Sasidharan, L. Jacob, “Improved P2P communication in IoT using LOADng routing protocol,” IEEE International 5G Summit – IoT & Cybersecurity, Thiruvananthapuram, Jul. 2017.",
      doi: null,
      badge: "IEEE 5G Summit",
      award: null,
    },
  ],

  experience: [
    {
      period: "Nov 2023 – Present",
      role: "Associate Professor & Head of Department (Sept 2025 – Present)",
      organization: "Government Engineering College Barton Hill, Thiruvananthapuram",
      details:
        "Leading the Department of Information Technology, teaching UG/PG Data Science and AI, supervising research, and serving on academic governance committees.",
    },
    {
      period: "Aug 2021 – Nov 2023",
      role: "Associate Professor & Head of Department of IT (Jan – Nov 2023)",
      organization: "Government Engineering College Idukki, Kerala",
      details:
        "Headed the IT department in 2023, overseeing academic operations, faculty coordination, and undergraduate instruction.",
    },
    {
      period: "Jun 2009 – Aug 2021",
      role: "Assistant Professor & Associate Professor in Information Technology",
      organization: "Government Engineering College Barton Hill, Thiruvananthapuram",
      details:
        "Coordinated the design of the Networking Lab, served as Staff Advisor, PTA Secretary, Examination Chair, and guided UG/PG projects.",
    },
    {
      period: "Jul 2006 – Mar 2007 · Jul 2008 – Feb 2009",
      role: "Lecturer in Computer Science and Engineering",
      organization: "Jerusalem College of Engineering, Chennai",
      details: "Delivered core undergraduate Computer Science and Engineering coursework and lab instruction.",
    },
    {
      period: "Jun 2005 – May 2006",
      role: "Lecturer in Division of Computing Sciences",
      organization: "Rajagiri School of Engineering and Technology, Kerala",
      details: "Taught foundational computing courses and mentored undergraduate students.",
    },
  ],

  education: [
    {
      period: "2014 – 2018",
      degree: "Ph.D. in Engineering",
      institution: "National Institute of Technology Calicut, Kerala",
      detail: "Thesis: “Improving Network Lifetime and Reliability in Internet of Things”",
    },
    {
      period: "2003 – 2005",
      degree: "M.Tech in Computer and Information Sciences",
      institution: "Cochin University of Science and Technology (CUSAT), Kerala",
      detail: "CGPA: 7.96",
    },
    {
      period: "1999 – 2003",
      degree: "B.Tech in Information Technology",
      institution: "Cochin University of Science and Technology (CUSAT), Kerala",
      detail: "76.2%",
    },
  ],

  governanceAndTraining: {
    governance: [
      "Member, Board of Studies (Information Science), APJ Abdul Kalam Technological University (2023 – Present)",
      "Syllabus Revision Committee Member — B.Tech IT (2024 Scheme) & M.Tech Data Science and AI",
      "Chair, Scrutiny Board & Pass Board Member for Kerala University and KTU examinations",
      "Reviewer, International Conference on Smart Electronics and Communication Systems (ISENSE 2024), IIIT Kottayam",
    ],
    fdpsOrganized: [
      "DTE Kerala FDP on Mathematical Foundation on Logic and Combinatorics (Dec 2019, 6 Days)",
      "DTE Kerala FDP on Recent Trends in Communication and Networking (Jan 2020, 6 Days)",
    ],
    trainingAttended: [
      "ATAL FDP: Data Analytics using Python/R Programming — NIT Puducherry (Aug 2021)",
      "FDP: LoRaWAN and IoT Applications — LBS Kasaragod & ICFOSS (Jul 2021)",
      "Online FDP: Tech FOSS — ICFOSS (Apr 2021)",
      "TEQIP STTP: Scientific Computing with Python (Nov 2020)",
      "ATAL FDPs: Data Sciences & Leadership and Excellence (2020)",
    ],
  },

  awards: [
    {
      year: "2019",
      title: "Best Ph.D. Thesis Award",
      detail:
        "Graduate Congress GraTE'7 (“Graduate Thesis Evaluation in 7 minutes”), jointly organized by IEEE ComSoc Bangalore and Kerala Chapters.",
    },
    {
      year: "2017",
      title: "Best Paper Award — ICN 2017",
      detail:
        "16th International Conference on Networks (Venice, Italy) for composite routing metrics in LOADng for IoT.",
    },
  ],

  ieeeService: {
    memberships: ["Senior Member, IEEE", "Life Member, ISTE"],
    sectionLeadership: [
      { role: "Vice-Chair", org: "IEEE SIGHT, Kerala Section", period: "Mar 2026 – Present" },
      { role: "Chair", org: "IEEE Computer Society Kerala Section Chapter", period: "Jan 2024 – Jan 2026" },
      { role: "Vice-Chair", org: "IEEE Computer Society Kerala Section Chapter", period: "Jan 2022 – Dec 2023" },
      { role: "Secretary", org: "IEEE Computer Society Kerala Section Chapter", period: "Mar 2020 – Dec 2021" },
    ],
    studentBranch: [
      { role: "Counselor", org: "IEEE Student Branch, GEC Barton Hill", period: "Jan 2026 – Present" },
      { role: "Advisor", org: "IEEE MTT-S Student Branch Chapter, GEC Barton Hill", period: "Feb 2024 – Feb 2027" },
      { role: "Advisor", org: "IEEE WIE Affinity Group, GEC Barton Hill", period: "Feb 2021 – Jan 2022 · Feb 2024 – Jun 2026" },
      { role: "Proctor & Mentor", org: "IEEEXtreme Programming Competition", period: "50+ Student Teams" },
    ],
  },

  contact: {
    heading: "Connect for research, supervision, and academic collaboration",
    description:
      "Open to interdisciplinary research collaborations, invited talks, academic peer review, and student mentorship inquiries.",
    emails: [
      { label: "Institutional Email", address: "deepthi@gecbh.ac.in" },
      { label: "IEEE Email", address: "deepths@ieee.org" },
    ],
    links: [
      {
        label: "GitHub",
        handle: "github.com/dr-deepthi",
        url: "https://github.com/dr-deepthi/",
      },
    ],
    office: "Department of Information Technology, Government Engineering College Barton Hill, Thiruvananthapuram, Kerala, India",
  },
};
