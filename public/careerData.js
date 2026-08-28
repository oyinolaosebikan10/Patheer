const careerData = {

  "English Language": {
    description: "English Language trains you in communication, writing, editing and language analysis — a foundation that opens into media, publishing, education and corporate communication.",
    waecSubjects: ["English Language", "Literature in English", "Government or CRS", "Any two Arts/Social Science subjects"],
    jambCombination: ["English Language", "Literature in English", "Government or CRS"],
    jobs: [
      {
        title: "Content Strategist",
        tasks: ["Plan and structure content across platforms", "Edit and polish written material", "Write with search visibility in mind (SEO)"],
        skills: ["Strong, clear writing", "Research skills", "A working understanding of SEO basics"],
        advantages: ["Genuinely remote-friendly work", "Creative, varied day-to-day"],
        disadvantages: ["A competitive field with a lot of freelancers chasing the same clients", "Income can be inconsistent, especially early on"],
        realityCheck: "Most people spend a year or two freelancing or in junior roles before landing a stable, well-paying in-house position — patience with inconsistency matters here.",
        salary: { entry: "₦100k–200k/month", mid: "₦300k–600k/month", senior: "₦700k+/month" },
        remoteWork: "High",
        companies: ["Media firms", "Publishing houses", "Tech startups"],
        steps: ["Build a writing portfolio", "Intern or freelance to gain real experience", "Apply to media or content teams"],
        growth: "Content Strategist → Editorial Director → Communications Manager",
        futureDemand: "Growing, driven by how much brands now invest in digital content",
        automationRisk: "Moderate — AI tools handle drafting, but strategy and editing judgment still need a person",
        verified: false
      },
      {
        title: "Journalist",
        tasks: ["Investigate and research stories", "Interview sources", "Write and file reports under deadline"],
        skills: ["Fast, accurate writing under pressure", "Interviewing", "Fact-checking"],
        advantages: ["Real-world impact and visibility", "Varied, rarely repetitive work"],
        disadvantages: ["Hours can be irregular and unpredictable", "Some beats carry real physical or legal risk"],
        realityCheck: "Traditional print journalism tends to pay modestly in Nigeria — broadcast and digital-first journalism generally offer better pay and growth right now.",
        salary: { entry: "₦80k–150k/month", mid: "₦200k–400k/month", senior: "₦500k+/month" },
        remoteWork: "Low to moderate",
        companies: ["Newspapers", "TV/radio stations", "Online news platforms"],
        steps: ["Build a portfolio of published clips", "Intern at a newsroom", "Apply for staff writer or reporter roles"],
        growth: "Reporter → Senior Correspondent → Editor",
        futureDemand: "Stable overall, but shifting heavily toward digital-first formats",
        automationRisk: "Low to moderate — routine reporting can be assisted by AI, but original investigation still needs a person",
        verified: false
      },
      {
        title: "Editor",
        tasks: ["Review and refine written work for clarity and accuracy", "Manage editorial standards and style", "Work closely with writers to shape final drafts"],
        skills: ["Meticulous attention to detail", "Strong grasp of grammar and style", "Diplomacy when giving feedback to writers"],
        advantages: ["Central, respected role in any publication or content team", "Deep, satisfying craft work"],
        disadvantages: ["Can be a behind-the-scenes role with less visibility than writing", "Often involves tight publishing deadlines"],
        realityCheck: "Most editors were writers first — this is rarely an entry-level job, so expect a few years of writing experience before moving into editing.",
        salary: { entry: "₦100k–200k/month", mid: "₦300k–550k/month", senior: "₦650k+/month" },
        remoteWork: "High",
        companies: ["Publishing houses", "Media firms", "Corporate communications teams"],
        steps: ["Build strong writing experience first", "Develop a sharp eye for editing through practice", "Move into editorial roles at a publication or firm"],
        growth: "Copy Editor → Senior Editor → Editorial Director",
        futureDemand: "Steady — quality control on written content remains valuable even as more content is produced",
        automationRisk: "Moderate — grammar-checking tools handle basics, but nuanced editorial judgment stays human",
        verified: false
      }
    ]
  },

  "Computer Science": {
    description: "Computer Science covers software, systems, data and the broader world of digital technology — how computers work, and how to build things with them.",
    waecSubjects: ["Mathematics", "English Language", "Physics", "Chemistry or Further Mathematics"],
    jambCombination: ["Mathematics", "Physics", "Chemistry or Biology"],
    jobs: [
      {
        title: "Software Engineer",
        tasks: ["Write and test code", "Design system architecture", "Debug and deploy software", "Collaborate with product teams"],
        skills: ["Programming (JavaScript, Python, etc.)", "Data structures and algorithms", "Version control (Git)", "Problem-solving"],
        advantages: ["High salary potential", "Global remote opportunities", "Strong long-term demand across almost every industry"],
        disadvantages: ["A lot of time spent at a screen, which isn't for everyone", "The tools and frameworks keep changing, so you're always learning something new", "Deadlines can get tight, especially close to a release"],
        realityCheck: "Landing your first role is usually the hardest part — a portfolio of real, working projects tends to matter more early on than certificates alone.",
        salary: { entry: "₦150k–350k/month", mid: "₦500k–1.2m/month", senior: "₦1.5m+/month, often more if you work remotely for an international company" },
        remoteWork: "Very high — one of the most remote-friendly careers globally",
        companies: ["Tech companies", "FinTech firms", "Startups", "Remote/international companies"],
        steps: ["Learn programming fundamentals", "Build real projects for a portfolio", "Apply for internships", "Contribute to open source or freelance to gain experience"],
        growth: "Junior Engineer → Senior Engineer → Tech Lead → Engineering Manager or CTO",
        futureDemand: "Very high, especially as more industries lean on software and AI",
        automationRisk: "Low to moderate — AI tools are changing parts of the job rather than eliminating it, though routine junior-level coding is shifting",
        verified: false
      },
      {
        title: "Data Scientist / Analyst",
        tasks: ["Analyze large datasets", "Build predictive models", "Communicate insights to stakeholders in plain language"],
        skills: ["Statistics", "Python or R", "SQL", "Data visualization"],
        advantages: ["High demand across almost every industry", "Intellectually engaging, puzzle-like work"],
        disadvantages: ["Needs a genuine comfort with math and statistics", "A lot of the job is cleaning messy data, which can feel tedious"],
        realityCheck: "Most of the actual work is data cleaning and wrangling, not glamorous modelling — patience with messy, incomplete data matters more than people expect going in.",
        salary: { entry: "₦180k–350k/month", mid: "₦450k–900k/month", senior: "₦1m+/month" },
        remoteWork: "High",
        companies: ["Banks", "Tech firms", "Consulting firms", "Telecoms"],
        steps: ["Learn statistics and a programming language", "Build a portfolio of data projects", "Apply for analyst or junior data roles"],
        growth: "Analyst → Data Scientist → Lead Data Scientist or ML Engineer",
        futureDemand: "High and growing steadily",
        automationRisk: "Low — human judgment is still central to interpreting results",
        verified: false
      },
      {
        title: "Cybersecurity Specialist",
        tasks: ["Monitor systems for threats", "Conduct security audits", "Respond to breaches", "Implement security policies"],
        skills: ["Network security fundamentals", "Ethical hacking basics", "Risk assessment", "Close attention to detail"],
        advantages: ["Critical, growing demand as more of life moves online", "Well-compensated once you specialize"],
        disadvantages: ["Can be high-pressure during an active incident", "Requires ongoing certification and learning to stay current"],
        realityCheck: "Entry-level cybersecurity roles are competitive — most people start in general IT or networking roles first, then specialize once they've built a foundation.",
        salary: { entry: "₦150k–300k/month", mid: "₦400k–800k/month", senior: "₦1m+/month" },
        remoteWork: "Moderate to high",
        companies: ["Banks", "Telecoms", "Government agencies", "Cybersecurity consultancies"],
        steps: ["Learn networking fundamentals", "Get certifications like CompTIA Security+ or CEH", "Gain general IT experience", "Move into security-focused roles"],
        growth: "Security Analyst → Security Engineer → CISO",
        futureDemand: "Very high — rising cyber threats globally keep this in demand",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Medicine and Surgery": {
    description: "Medicine and Surgery trains you to diagnose, treat and prevent illness — it's a long road, but one that opens into many different specialties, not just one fixed job.",
    waecSubjects: ["English Language", "Mathematics", "Biology", "Chemistry", "Physics"],
    jambCombination: ["Biology", "Chemistry", "Physics"],
    jobs: [
      {
        title: "General Practitioner (GP)",
        tasks: ["Examine and diagnose patients", "Prescribe medication and treatment plans", "Refer patients to specialists when needed"],
        skills: ["Clinical diagnosis", "Bedside manner and communication", "Attention to detail under pressure"],
        advantages: ["Deeply respected profession", "Strong, stable earnings once established", "Direct, meaningful impact on people's lives"],
        disadvantages: ["A genuinely long training road — six years of school plus a year of housemanship before you're fully licensed", "Emotionally demanding, especially with critical cases", "Long, often unpredictable hours"],
        realityCheck: "The training is long and intense on purpose — most people don't feel like a \"real doctor\" until well into their residency, so patience with the process matters as much as academic ability.",
        salary: { entry: "₦150k–300k/month during housemanship/NYSC", mid: "₦400k–800k/month", senior: "₦1m+/month, especially in private practice or abroad" },
        remoteWork: "Very low — mostly requires physical presence with patients",
        companies: ["Government hospitals", "Private clinics", "Teaching hospitals"],
        steps: ["Complete 6 years of medical school (MBBS)", "Complete 1 year of housemanship", "Complete NYSC", "Register with the Medical and Dental Council of Nigeria (MDCN)"],
        growth: "House Officer → General Practitioner → Specialist (via residency) → Consultant",
        futureDemand: "Consistently high — healthcare needs don't shrink",
        automationRisk: "Low — diagnosis and patient care still rely heavily on human judgment",
        verified: false
      },
      {
        title: "Surgeon",
        tasks: ["Perform operations", "Assess surgical risk", "Manage pre- and post-operative care"],
        skills: ["Precision and steady hands", "Composure under high pressure", "Deep anatomical knowledge"],
        advantages: ["Among the most respected medical specialties", "High earning potential, especially in private practice"],
        disadvantages: ["An even longer training path than general practice — years of residency after medical school", "Physically and mentally exhausting, with long hours on your feet"],
        realityCheck: "Surgical residency alone can take 4-6 years after housemanship — this is a career for people who are certain, not those still deciding.",
        salary: { entry: "₦300k–600k/month during residency", mid: "₦800k–1.5m/month", senior: "₦2m+/month in established private practice" },
        remoteWork: "None",
        companies: ["Teaching hospitals", "Specialist hospitals", "Private surgical centers"],
        steps: ["Complete medical school and housemanship", "Enter surgical residency", "Pass fellowship exams (e.g. West African College of Surgeons)"],
        growth: "Resident → Consultant Surgeon → Head of Department",
        futureDemand: "Stable and high, particularly for specialized surgery",
        automationRisk: "Low — though robotic-assisted surgery is a growing tool, not a replacement",
        verified: false
      },
      {
        title: "Public Health Physician",
        tasks: ["Design health intervention programs", "Analyze disease patterns in populations", "Work with governments or NGOs on health policy"],
        skills: ["Epidemiology", "Data analysis", "Policy and communication skills"],
        advantages: ["More predictable hours than clinical practice", "Work with real, population-level impact"],
        disadvantages: ["Less direct patient contact, which isn't for everyone who went into medicine for that reason", "Often tied to donor/NGO funding cycles"],
        realityCheck: "This path suits doctors who care as much about systems and prevention as they do about treating individuals — it's a real shift in mindset from clinical practice.",
        salary: { entry: "₦200k–400k/month", mid: "₦500k–900k/month", senior: "₦1m+/month, especially with international organizations" },
        remoteWork: "Moderate — research and policy work can allow flexibility",
        companies: ["Ministries of Health", "WHO", "NGOs", "Research institutions"],
        steps: ["Complete medical school and housemanship", "Pursue a Master's in Public Health (MPH)", "Gain experience with health programs or research"],
        growth: "Program Officer → Public Health Consultant → Director of Health Programs",
        futureDemand: "Growing, especially post-pandemic emphasis on public health systems",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Civil Engineering": {
    description: "Civil Engineering trains you to design, build and maintain the physical infrastructure everyone depends on — roads, buildings, water systems and more.",
    waecSubjects: ["Mathematics", "English Language", "Physics", "Chemistry"],
    jambCombination: ["Mathematics", "Physics", "Chemistry"],
    jobs: [
      {
        title: "Civil Engineer",
        tasks: ["Plan and design infrastructure projects", "Supervise construction sites", "Ensure projects meet safety and quality standards"],
        skills: ["Structural analysis", "Project planning", "Technical drawing/CAD software"],
        advantages: ["Steady demand tied to ongoing construction and infrastructure growth", "Tangible, visible impact — you can point at what you built"],
        disadvantages: ["Site work can be physically demanding and involve real safety exposure", "Project timelines can be stressful, especially near deadlines"],
        realityCheck: "A lot of the real learning happens on site during internship (SIWES) and early jobs — classroom theory only gets you so far before hands-on experience takes over.",
        salary: { entry: "₦120k–250k/month", mid: "₦350k–700k/month", senior: "₦900k+/month" },
        remoteWork: "Low — site presence is central to the work",
        companies: ["Construction firms", "Government infrastructure agencies", "Engineering consultancies"],
        steps: ["Complete a Civil Engineering degree", "Complete SIWES/industrial training", "Register with COREN (Council for the Regulation of Engineering in Nigeria)"],
        growth: "Site Engineer → Project Manager → Chief Engineer",
        futureDemand: "Strong and stable, tied to housing and infrastructure development",
        automationRisk: "Low — physical construction and site judgment are hard to automate",
        verified: false
      },
      {
        title: "Structural Engineer",
        tasks: ["Analyze and design load-bearing structures", "Ensure buildings can withstand stress and environmental factors", "Review architectural plans for structural feasibility"],
        skills: ["Advanced structural analysis", "Understanding of building codes", "Software like AutoCAD or structural analysis tools"],
        advantages: ["Highly specialized and well-respected within engineering", "Central role in ensuring public safety"],
        disadvantages: ["High-stakes work — errors can have serious safety consequences", "Requires precise, detail-heavy work"],
        realityCheck: "This specialization usually comes after general civil engineering experience — it's rare to start here straight out of school.",
        salary: { entry: "₦150k–300k/month", mid: "₦400k–800k/month", senior: "₦1m+/month" },
        remoteWork: "Low to moderate — design work can be remote, but site verification usually isn't",
        companies: ["Engineering consultancies", "Construction firms", "Architecture firms"],
        steps: ["Complete Civil Engineering degree with a structural focus", "Gain general civil engineering experience", "Pursue further structural specialization/certification"],
        growth: "Structural Engineer → Senior Structural Engineer → Engineering Consultant",
        futureDemand: "Stable, especially with growing urban development",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Literature in English": {
    description: "Literature in English trains you to read closely, analyze critically and write about texts and culture — a foundation for work in academia, media, publishing and criticism.",
    waecSubjects: ["English Language", "Literature in English", "Government or CRS", "Any two Arts subjects"],
    jambCombination: ["Literature in English", "Government or CRS", "Any other Arts subject"],
    jobs: [
      {
        title: "Literary Critic / Analyst",
        tasks: ["Analyze literary texts", "Write reviews and critical essays", "Contribute to publications or academic journals"],
        skills: ["Strong analytical reading", "Sharp, persuasive writing", "Familiarity with literary theory"],
        advantages: ["Deep intellectual and creative fulfillment", "Genuine opportunities in academia and publishing"],
        disadvantages: ["High-paying roles specifically in criticism are limited outside academic institutions", "Can be a slow field to build a name in"],
        realityCheck: "Most people in this space combine criticism with teaching, editing, or writing elsewhere — pure literary criticism alone rarely pays the bills on its own in Nigeria.",
        salary: { entry: "₦80k–150k/month", mid: "₦200k–400k/month", senior: "₦500k+/month, often combined with academic or editorial roles" },
        remoteWork: "Moderate to high",
        companies: ["Universities", "Media houses", "Publishing firms"],
        steps: ["Build a portfolio of published writing", "Intern in media or publishing", "Apply for research, teaching, or editorial roles"],
        growth: "Contributor → Senior Critic/Lecturer → Literary Consultant",
        futureDemand: "Modest but steady, tied closely to the health of publishing and academia",
        automationRisk: "Low — critical, interpretive writing stays firmly human",
        verified: false
      },
      {
        title: "Lecturer (Literature)",
        tasks: ["Teach literature courses at tertiary level", "Design curricula and assessments", "Conduct academic research and publish papers"],
        skills: ["Deep subject expertise", "Teaching and communication ability", "Academic research and writing"],
        advantages: ["Stable, structured career path", "Intellectually stimulating environment"],
        disadvantages: ["Requires postgraduate study (usually a Master's, often a PhD for advancement)", "Academic salaries in Nigeria can lag behind private sector pay"],
        realityCheck: "A first degree alone isn't enough here — expect to pursue at least a Master's, and likely a PhD, before this becomes a full-time, stable career.",
        salary: { entry: "₦100k–200k/month as a graduate assistant", mid: "₦250k–450k/month", senior: "₦600k+/month as a senior lecturer or professor" },
        remoteWork: "Low — teaching is largely in-person",
        companies: ["Universities", "Colleges of education"],
        steps: ["Complete a first degree in Literature", "Pursue a Master's degree (and eventually PhD)", "Apply for graduate assistant or lecturer positions"],
        growth: "Graduate Assistant → Lecturer → Senior Lecturer → Professor",
        futureDemand: "Stable, tied to the size of the university system",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "History & International Studies": {
    description: "History & International Studies covers global history, political systems and international relations — a foundation for policy work, diplomacy, research and analysis.",
    waecSubjects: ["English Language", "History", "Government", "Any other Arts/Social Science subject"],
    jambCombination: ["History", "Government", "Any other Arts/Social Science subject"],
    jobs: [
      {
        title: "Policy Analyst",
        tasks: ["Research and evaluate policy issues", "Analyze international and political trends", "Prepare reports and briefs for decision-makers"],
        skills: ["Strong research skills", "Clear analytical writing", "Understanding of political and economic systems"],
        advantages: ["Meaningful work with real government or NGO impact", "Intellectually engaging and varied"],
        disadvantages: ["Private sector roles specifically for this path are limited", "Can involve navigating slow-moving institutions"],
        realityCheck: "Breaking in usually means starting with internships at NGOs, think tanks, or government bodies — this field rewards patience and networking as much as academic strength.",
        salary: { entry: "₦100k–200k/month", mid: "₦300k–600k/month, higher at international organizations", senior: "₦700k+/month" },
        remoteWork: "Moderate",
        companies: ["Government ministries", "Think tanks", "NGOs", "International organizations"],
        steps: ["Intern with a government body or NGO", "Build experience through research projects", "Apply for analyst or associate roles"],
        growth: "Research Assistant → Senior Analyst → Policy Advisor → Director",
        futureDemand: "Steady, particularly as governance and international engagement grow in importance",
        automationRisk: "Low — policy interpretation and judgment stay human-centered",
        verified: false
      },
      {
        title: "Diplomat / Foreign Service Officer",
        tasks: ["Represent national interests abroad", "Negotiate agreements between countries", "Manage relations with foreign governments and organizations"],
        skills: ["Cross-cultural communication", "Negotiation", "Deep knowledge of international affairs"],
        advantages: ["Prestigious, globally engaged career", "Opportunity to live and work internationally"],
        disadvantages: ["Entry is highly competitive, often through a national foreign service exam", "Postings can mean long periods away from home"],
        realityCheck: "Getting into the foreign service is genuinely competitive and can take multiple attempts — it's worth building relevant experience (languages, international internships) while trying.",
        salary: { entry: "₦150k–300k/month", mid: "₦400k–800k/month, more with international postings and allowances", senior: "₦1m+/month at senior diplomatic ranks" },
        remoteWork: "Low — the role is inherently location-based",
        companies: ["Ministry of Foreign Affairs", "Embassies", "International organizations (UN, AU, etc.)"],
        steps: ["Complete a relevant degree", "Sit for the national foreign service examination", "Undergo diplomatic training if selected"],
        growth: "Foreign Service Officer → Counsellor → Ambassador",
        futureDemand: "Stable, limited by the number of available government positions",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Linguistics": {
    description: "Linguistics is the study of how language actually works — its structure, sound, meaning and social use — and feeds into education, tech (NLP), translation and research.",
    waecSubjects: ["English Language", "Literature in English", "Government or CRS", "Any other Arts subject"],
    jambCombination: ["English Language", "Literature in English", "Any other Arts/Social Science subject"],
    jobs: [
      {
        title: "Language Consultant / Researcher",
        tasks: ["Develop language learning programs and materials", "Analyze communication and language patterns", "Conduct linguistic research"],
        skills: ["Strong analytical and research skills", "Deep knowledge of language structure", "Clear technical writing"],
        advantages: ["Opportunities in both academia and applied research", "Intellectually rich, specialized field"],
        disadvantages: ["Corporate opportunities outside academia and tech are relatively limited", "Can require further study to access the best-paying roles"],
        realityCheck: "This field rewards specialization — a linguist who also understands programming or NLP has a very different (and often better-paying) set of opportunities than one who doesn't.",
        salary: { entry: "₦90k–180k/month", mid: "₦250k–450k/month", senior: "₦550k+/month" },
        remoteWork: "Moderate to high, especially for research and tech-adjacent roles",
        companies: ["Universities", "Language institutes", "Publishers"],
        steps: ["Build a portfolio through coursework and research projects", "Intern at a language research center or institute", "Apply for research or teaching roles"],
        growth: "Research Assistant → Senior Researcher → Academic Lecturer or Consultant",
        futureDemand: "Steady, with a growing niche in language technology",
        automationRisk: "Low to moderate — depends heavily on specialization",
        verified: false
      },
      {
        title: "NLP / Computational Linguist",
        tasks: ["Work with language data to train AI/NLP models", "Analyze and annotate text datasets", "Collaborate with software engineers on language technology"],
        skills: ["Linguistic analysis", "Basic programming (often Python)", "Understanding of how machine learning handles language"],
        advantages: ["Sits at a genuinely growing intersection of linguistics and tech", "Often better compensated than traditional linguistics roles"],
        disadvantages: ["Usually requires picking up technical/programming skills beyond a standard linguistics degree", "A relatively new, still-developing field in Nigeria specifically"],
        realityCheck: "Pure linguistics training alone won't get you this role — pairing it with self-taught or additional programming skills is what actually opens this path.",
        salary: { entry: "₦150k–300k/month", mid: "₦400k–800k/month", senior: "₦1m+/month, especially remote for international companies" },
        remoteWork: "High",
        companies: ["Tech firms (NLP/AI)", "Research labs", "International remote employers"],
        steps: ["Build a strong linguistics foundation", "Learn programming basics (Python is common)", "Build NLP-focused projects or contribute to open-source work"],
        growth: "Junior NLP Specialist → NLP Engineer → Lead Computational Linguist",
        futureDemand: "High and growing quickly with AI/language tech expansion",
        automationRisk: "Low — this role exists specifically because of automation growth, not despite it",
        verified: false
      }
    ]
  },

  "Theatre Arts": {
    description: "Theatre Arts trains you in performance, direction, production and stage design — a foundation for work across live theatre, film, TV and events.",
    waecSubjects: ["English Language", "Literature in English", "Government or CRS", "Any other Arts subject"],
    jambCombination: ["Literature in English", "Government or CRS", "Any other Arts subject"],
    jobs: [
      {
        title: "Actor",
        tasks: ["Rehearse and perform roles in plays, film or TV", "Interpret scripts and develop characters", "Audition for roles regularly"],
        skills: ["Emotional range and stage presence", "Memorization", "Resilience — auditions outnumber roles by a lot"],
        advantages: ["Deep creative fulfillment when it works", "Real entertainment industry opportunities as Nollywood and local theatre grow"],
        disadvantages: ["Highly competitive, with far more actors than steady roles", "Income is often irregular, especially early on"],
        realityCheck: "Most working actors piece together income from multiple sources — ads, voiceover, teaching, side gigs — rather than living off acting fees alone, especially in the first several years.",
        salary: { entry: "Highly variable — often ₦0-50k/month between gigs", mid: "₦100k–400k/month for consistently working actors", senior: "₦500k+/month for established names, far higher for lead film/TV roles" },
        remoteWork: "Low — performance is inherently in-person",
        companies: ["Theatre companies", "Film/TV productions", "Event companies"],
        steps: ["Attend acting workshops or a Theatre Arts program", "Get on stage in student or community productions", "Audition consistently and build a demo reel"],
        growth: "Supporting Actor → Lead Actor → Director/Producer",
        futureDemand: "Growing, driven by Nollywood's expansion and streaming demand",
        automationRisk: "Low",
        verified: false
      },
      {
        title: "Theatre/Film Director",
        tasks: ["Interpret scripts and shape overall creative vision", "Direct actors and coordinate production teams", "Oversee rehearsals or shoots from start to finish"],
        skills: ["Strong leadership and communication", "Deep understanding of storytelling and performance", "Project coordination"],
        advantages: ["Full creative control over a production", "Highly respected role once established"],
        disadvantages: ["Usually requires years of on-the-ground experience before directing your own work", "High-pressure, high-responsibility role"],
        realityCheck: "Directors almost always start in other roles first — assistant director, actor, stage manager — building the practical experience directing actually requires.",
        salary: { entry: "₦80k–150k/month as an assistant director", mid: "₦250k–600k/month", senior: "₦800k+/month, much higher for established film directors" },
        remoteWork: "Low",
        companies: ["Theatre companies", "Film/TV production houses", "Event companies"],
        steps: ["Gain experience as an actor, assistant director, or stage manager", "Direct smaller productions to build a portfolio", "Network within the theatre/film industry"],
        growth: "Assistant Director → Director → Producer → Artistic Director",
        futureDemand: "Growing alongside Nigeria's film and streaming industry",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Music": {
    description: "A Music degree covers performance, composition, theory and production — and branches into performing, producing, teaching, or working behind the scenes in the industry.",
    waecSubjects: ["English Language", "Music", "Any two Arts subjects"],
    jambCombination: ["Music", "Government or CRS", "Any other Arts subject"],
    jobs: [
      {
        title: "Music Producer",
        tasks: ["Record and mix tracks in the studio", "Work with artists to shape a song's sound", "Manage studio sessions and equipment"],
        skills: ["Sound engineering and production software (e.g. FL Studio, Ableton)", "A trained ear for music", "Collaboration with artists"],
        advantages: ["Creative, hands-on work at the center of the music industry", "Can build an independent business with the right clients"],
        disadvantages: ["Highly competitive, with a lot of self-taught producers in the market", "Income is often project-based and inconsistent early on"],
        realityCheck: "Building a name as a producer takes time and a real portfolio of released work — most successful producers spend years building relationships with artists before consistent, well-paid work comes in.",
        salary: { entry: "₦50k–150k/month, often per-project", mid: "₦200k–500k/month", senior: "₦700k+/month for in-demand producers, far higher for hit-makers" },
        remoteWork: "Moderate to high — a lot of production work can happen from a home studio",
        companies: ["Music studios", "Independent artists", "Record labels"],
        steps: ["Learn production software and sound engineering", "Build a portfolio by producing for yourself or others", "Network with artists and studios"],
        growth: "Studio Assistant → Music Producer → Senior Producer/Label A&R",
        futureDemand: "Strong, tied to the continued global rise of Afrobeats and Nigerian music",
        automationRisk: "Low to moderate — AI production tools are emerging, but creative production judgment stays human",
        verified: false
      },
      {
        title: "Performing Musician",
        tasks: ["Rehearse and perform live", "Record music", "Build and engage an audience"],
        skills: ["Instrument or vocal proficiency", "Stage presence", "Self-promotion and audience-building"],
        advantages: ["Direct creative expression and performance fulfillment", "Real growth potential with digital platforms and streaming"],
        disadvantages: ["Income is highly variable and often unpredictable", "Requires constant self-promotion, not just musical skill"],
        realityCheck: "Streaming pays very little per play — most working musicians make their real income from live performances, brand deals, and merchandise, not streaming royalties alone.",
        salary: { entry: "Highly variable — often ₦0-100k/month starting out", mid: "₦150k–500k/month for consistently gigging musicians", senior: "₦1m+/month for established artists" },
        remoteWork: "Moderate — recording and promotion can be remote, performing can't",
        companies: ["Concert promoters", "Record labels", "Independent/self-managed"],
        steps: ["Develop your craft consistently", "Build an audience through performances and social media", "Release music independently or seek a label deal"],
        growth: "Emerging Artist → Established Performer → Headliner/Entertainment Entrepreneur",
        futureDemand: "Strong globally for Nigerian music specifically",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Fine & Applied Arts": {
    description: "Fine & Applied Arts develops visual, design and applied creative skills — spanning fine art, graphic design and advertising-facing creative work.",
    waecSubjects: ["English Language", "Fine Art", "Any two other subjects"],
    jambCombination: ["Fine Art", "Government or CRS", "Any other Arts subject"],
    jobs: [
      {
        title: "Visual Artist",
        tasks: ["Create original artworks (painting, sculpture, mixed media)", "Develop a personal artistic style and body of work", "Exhibit and sell work through galleries or independently"],
        skills: ["Technical artistic skill across chosen mediums", "A distinct creative voice", "Basic business sense for selling work"],
        advantages: ["Full creative freedom over your own work", "Genuine entrepreneurial and freelance options"],
        disadvantages: ["Income is often inconsistent, tied to commissions and sales", "Highly competitive, with success often taking years to build"],
        realityCheck: "Very few visual artists make a stable living from gallery sales alone early on — many combine fine art with teaching, commercial illustration, or design work to stay afloat while building a name.",
        salary: { entry: "Highly variable — often ₦0-80k/month", mid: "₦150k–400k/month once established", senior: "₦500k+/month for well-known artists, far higher for internationally recognized names" },
        remoteWork: "High for selling work online, low for physical creation itself",
        companies: ["Art galleries", "Independent/freelance", "Advertising agencies (part-time)"],
        steps: ["Build a strong portfolio", "Exhibit work locally to build visibility", "Network with galleries, collectors and other artists"],
        growth: "Emerging Artist → Established Artist → Gallery-Represented Artist",
        futureDemand: "Modest but stable, with growing online markets helping visibility",
        automationRisk: "Low — original fine art is inherently a human creative act",
        verified: false
      },
      {
        title: "Graphic Designer",
        tasks: ["Design visual content for brands (logos, layouts, digital assets)", "Work with clients to translate ideas into visuals", "Collaborate with marketing or advertising teams"],
        skills: ["Design software (Adobe Photoshop, Illustrator, Figma)", "Typography and layout principles", "Client communication"],
        advantages: ["More consistent income than pure fine art, with steady commercial demand", "Highly remote-friendly and freelance-compatible"],
        disadvantages: ["Can involve repetitive client revisions", "A crowded field, so standing out takes a strong portfolio"],
        realityCheck: "Clients often want fast turnarounds and multiple revisions — the creative satisfaction here is real, but it's balanced against genuine commercial pressure and deadlines.",
        salary: { entry: "₦80k–180k/month", mid: "₦250k–500k/month", senior: "₦600k+/month, more with an established freelance client base" },
        remoteWork: "Very high",
        companies: ["Advertising agencies", "Tech startups", "Freelance/independent"],
        steps: ["Build a portfolio using real or personal projects", "Learn industry-standard design software", "Take on freelance work or apply to agencies"],
        growth: "Junior Designer → Senior Designer → Creative Director",
        futureDemand: "High, tied to ongoing digital marketing and branding needs",
        automationRisk: "Moderate — AI design tools are changing routine work, but original creative direction stays human",
        verified: false
      }
    ]
  },

  "Philosophy": {
    description: "Philosophy trains you in rigorous reasoning, ethics and critical thinking — a foundation that transfers surprisingly well into law, consulting, writing and policy work, not just academia.",
    waecSubjects: ["English Language", "Government or CRS", "Any two Arts subjects"],
    jambCombination: ["Government or CRS", "Literature in English or another Arts subject", "Any other subject"],
    jobs: [
      {
        title: "Academic / Lecturer",
        tasks: ["Teach philosophy courses at tertiary level", "Conduct research and publish academic work", "Supervise student research"],
        skills: ["Deep analytical and argumentative ability", "Strong academic writing", "Teaching and mentorship"],
        advantages: ["Deeply intellectually engaging work", "Structured, respected academic career path"],
        disadvantages: ["Requires postgraduate study, usually a PhD, for real career progression", "Academic salaries in Nigeria can lag behind private sector pay"],
        realityCheck: "A first degree in Philosophy alone won't sustain an academic career — expect years of further study (Master's, then PhD) before this becomes a stable full-time path.",
        salary: { entry: "₦100k–200k/month as a graduate assistant", mid: "₦250k–450k/month", senior: "₦600k+/month as a senior lecturer or professor" },
        remoteWork: "Low — teaching is largely in-person",
        companies: ["Universities", "Research institutes"],
        steps: ["Complete a first degree in Philosophy", "Pursue a Master's and eventually a PhD", "Apply for graduate assistant or lecturer roles"],
        growth: "Graduate Assistant → Lecturer → Senior Lecturer → Professor",
        futureDemand: "Stable, tied to the size of the university system",
        automationRisk: "Low",
        verified: false
      },
      {
        title: "Ethics/Policy Consultant",
        tasks: ["Advise organizations on ethical frameworks and decision-making", "Contribute to policy design in government or NGOs", "Research and write on complex ethical issues"],
        skills: ["Rigorous critical thinking", "Clear, persuasive writing", "Ability to translate abstract ethical questions into practical guidance"],
        advantages: ["Applies philosophical training to real-world, high-stakes decisions", "Growing relevance as organizations face more complex ethical questions (AI, data privacy, etc.)"],
        disadvantages: ["This is a relatively niche path in Nigeria specifically, so opportunities take active searching", "Often requires building credibility through other credentials or experience first"],
        realityCheck: "This career rarely exists as a single defined job title — most people build it by combining a philosophy background with a related field like law, public policy, or corporate governance.",
        salary: { entry: "₦100k–200k/month", mid: "₦300k–600k/month", senior: "₦700k+/month, more with international NGOs or consultancies" },
        remoteWork: "Moderate to high",
        companies: ["NGOs", "Government bodies", "Corporate governance/compliance teams"],
        steps: ["Build a strong foundation in philosophy and ethics", "Gain experience in a related field (policy, law, corporate governance)", "Position yourself through writing, research or consulting work"],
        growth: "Research Associate → Ethics Consultant → Senior Advisor",
        futureDemand: "Growing, especially as AI and data ethics become mainstream concerns",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Religious Studies": {
    description: "Religious Studies covers world religions, theology and spiritual practice — leading into education, chaplaincy, community leadership and NGO work.",
    waecSubjects: ["English Language", "CRS or Islamic Studies", "Government", "Any other Arts subject"],
    jambCombination: ["CRS or Islamic Studies", "Government", "Any other Arts subject"],
    jobs: [
      {
        title: "Religious Educator",
        tasks: ["Teach religious studies at schools or institutions", "Design curricula on theology and ethics", "Mentor students on moral and spiritual development"],
        skills: ["Deep subject knowledge", "Teaching and communication", "Patience and empathy"],
        advantages: ["Meaningful, community-facing work", "Stable demand within schools and religious institutions"],
        disadvantages: ["Salaries in this field tend to be modest compared to other sectors", "Career growth can be slower outside of larger institutions"],
        realityCheck: "This career is genuinely more about calling and community impact than financial reward — it's worth going in with realistic expectations about pay.",
        salary: { entry: "₦60k–120k/month", mid: "₦150k–300k/month", senior: "₦350k+/month in senior educational or institutional roles" },
        remoteWork: "Low",
        companies: ["Schools", "Religious institutions", "Educational NGOs"],
        steps: ["Complete a degree in Religious Studies", "Gain teaching experience through internship or NYSC", "Apply for teaching or program roles at schools or institutions"],
        growth: "Teacher → Senior Educator → Director of Religious Programs",
        futureDemand: "Stable, tied closely to schools and religious institutions",
        automationRisk: "Low",
        verified: false
      },
      {
        title: "Chaplain / Community Program Leader",
        tasks: ["Provide spiritual guidance and counseling", "Organize community outreach and religious programs", "Support individuals through personal or communal challenges"],
        skills: ["Strong interpersonal and counseling skills", "Deep theological knowledge", "Community organizing"],
        advantages: ["Directly impactful, ethically fulfilling work", "Deep community trust and respect once established"],
        disadvantages: ["Limited opportunities outside religious or community institutions", "Modest and sometimes unpredictable income, especially in independent or community-funded roles"],
        realityCheck: "Many chaplains and community leaders combine this work with another role or ministry income — treating it as a sole, high-earning career path isn't realistic for most people.",
        salary: { entry: "₦50k–100k/month, often supplemented by ministry support", mid: "₦120k–250k/month", senior: "₦300k+/month in larger institutional roles" },
        remoteWork: "Low — the work is inherently in-person and community-based",
        companies: ["Churches or mosques", "Hospitals (chaplaincy)", "NGOs"],
        steps: ["Complete relevant theological or religious studies training", "Gain experience through internships or volunteer community work", "Build trust within a community over time"],
        growth: "Community Volunteer → Chaplain → Senior Community Leader",
        futureDemand: "Stable, tied to ongoing community and institutional need",
        automationRisk: "Very low — this is fundamentally relational, human work",
        verified: false
      }
    ]
  },

  "Foreign Languages": {
    description: "Foreign Languages trains you to communicate and translate across languages like French, German or Arabic — opening doors into diplomacy, translation, media and international business.",
    waecSubjects: ["English Language", "A Foreign Language (French/Arabic etc.)", "Any two other subjects"],
    jambCombination: ["French or Arabic", "English Language", "Any other Arts subject"],
    jobs: [
      {
        title: "Translator / Interpreter",
        tasks: ["Translate written documents between languages", "Interpret live conversations or meetings", "Proofread and localize multilingual content"],
        skills: ["High fluency in at least one foreign language", "Precision and attention to nuance", "Cultural awareness"],
        advantages: ["Genuinely global opportunities", "Remote work is very possible"],
        disadvantages: ["Requires near-native proficiency to compete seriously", "Entry-level pay can be modest until you build a strong reputation"],
        realityCheck: "Fluency from a degree alone often isn't enough — the translators who do well tend to have spent real time immersed in the language, through study abroad, work, or intensive practice.",
        salary: { entry: "₦80k–150k/month", mid: "₦200k–450k/month", senior: "₦600k+/month, much higher for certified conference interpreters" },
        remoteWork: "High",
        companies: ["Diplomatic services", "International organizations", "Media and translation agencies"],
        steps: ["Build strong fluency through study or immersion", "Get certified as a translator/interpreter", "Take on freelance work to build experience and a client base"],
        growth: "Junior Translator → Senior Translator → Language Consultant or Diplomatic Advisor",
        futureDemand: "Steady, though AI translation tools are changing the entry-level end of the market",
        automationRisk: "Moderate — machine translation handles basic text, but nuanced, high-stakes or live interpretation stays human",
        verified: false
      }
    ]
  },

   // --- Social Sciences ---
  "Economics": {
    description: "Economics studies how resources are produced, distributed and consumed — training you to understand and influence decisions in government, business and finance.",
    waecSubjects: ["Mathematics", "English Language", "Economics", "Government or Commerce"],
    jambCombination: ["Economics", "Mathematics", "Government or any other Social Science subject"],
    jobs: [
      {
        title: "Economist",
        tasks: ["Analyze economic trends and data", "Prepare reports and forecasts", "Advise organizations or government on economic decisions"],
        skills: ["Strong statistical and analytical ability", "Economic modelling", "Clear report writing"],
        advantages: ["Real influence over policy or business strategy", "Opportunities across government, banking, and research"],
        disadvantages: ["Work can feel theoretical or abstract at times", "Requires constant engagement with data and reports"],
        realityCheck: "A first degree gets you in the door, but the most influential and best-paid economist roles usually go to people with a Master's — worth planning for if you want to go far in this field.",
        salary: { entry: "₦120k–250k/month", mid: "₦350k–700k/month", senior: "₦900k+/month, especially with international organizations" },
        remoteWork: "Moderate",
        companies: ["Government ministries", "Banks", "Research institutes", "NGOs"],
        steps: ["Complete a degree in Economics", "Gain experience through internship or research assistantship", "Apply for analyst or research roles"],
        growth: "Research Analyst → Senior Economist → Policy Advisor → Director",
        futureDemand: "Steady, tied closely to the health of the financial and policy sectors",
        automationRisk: "Low to moderate — data work is increasingly automated, but interpretation and advisory roles stay human",
        verified: false
      },
      {
        title: "Investment/Financial Analyst",
        tasks: ["Evaluate investment opportunities", "Analyze company and market financials", "Prepare recommendations for investors or management"],
        skills: ["Financial modelling", "Strong Excel/analytical tools proficiency", "Attention to detail"],
        advantages: ["Strong earning potential, especially in banking and investment firms", "Clear, structured career ladder"],
        disadvantages: ["High-pressure, target-driven environment", "Long hours are common, especially in investment banking"],
        realityCheck: "This path is genuinely demanding early on — expect long hours and steep learning curves in your first few years, especially at larger banks or investment firms.",
        salary: { entry: "₦150k–300k/month", mid: "₦400k–900k/month", senior: "₦1.2m+/month" },
        remoteWork: "Low to moderate",
        companies: ["Banks", "Investment firms", "Asset management companies"],
        steps: ["Complete a degree in Economics or a related field", "Pursue relevant certifications (e.g. CFA)", "Apply for graduate analyst programs at banks or investment firms"],
        growth: "Junior Analyst → Senior Analyst → Portfolio Manager → Director",
        futureDemand: "Strong, tied to the growth of Nigeria's financial and investment sector",
        automationRisk: "Moderate — a lot of routine analysis is increasingly automated",
        verified: false
      }
    ]
  },

  "Political Science": {
    description: "Political Science examines governance, public policy and political behavior — a strong foundation for policy work, public service, and political analysis.",
    waecSubjects: ["English Language", "Government", "Any two other subjects"],
    jambCombination: ["Government", "Any two other Arts/Social Science subjects"],
    jobs: [
      {
        title: "Policy Analyst",
        tasks: ["Research public policy issues", "Evaluate political and governance trends", "Draft policy briefs and reports"],
        skills: ["Strong research and analytical skills", "Clear, persuasive writing", "Understanding of governance structures"],
        advantages: ["Genuinely impactful, meaningful work", "Real opportunities across government and NGOs"],
        disadvantages: ["Can involve navigating real political pressure or sensitivity", "Pay in some public-sector roles can be modest relative to private sector"],
        realityCheck: "Progress in this field often depends as much on networking and internships as on academic performance — getting your foot in the door early matters a lot.",
        salary: { entry: "₦90k–180k/month", mid: "₦250k–500k/month", senior: "₦600k+/month, higher in international organizations" },
        remoteWork: "Moderate",
        companies: ["Government agencies", "Think tanks", "International organizations"],
        steps: ["Intern with a government agency or NGO", "Build research experience", "Apply for analyst or associate roles"],
        growth: "Research Assistant → Senior Analyst → Policy Advisor → Director",
        futureDemand: "Steady, tied to governance and public sector activity",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Sociology & Anthropology": {
    description: "Sociology & Anthropology studies society, culture and human behavior — training you to understand people and communities through research, useful for NGOs, research, HR and policy work.",
    waecSubjects: ["English Language", "Government or CRS", "Any two other subjects"],
    jambCombination: ["Government or CRS", "Any two other Arts/Social Science subjects"],
    jobs: [
      {
        title: "Social Researcher",
        tasks: ["Design and conduct surveys or field studies", "Analyze social and behavioral data", "Prepare research reports for organizations"],
        skills: ["Research design and methodology", "Basic statistical analysis", "Clear technical writing"],
        advantages: ["Genuinely insightful, meaningful work", "Real opportunities across NGOs, academia and research firms"],
        disadvantages: ["Corporate-sector roles specifically for this path are limited", "Pay tends to be moderate compared to more technical fields"],
        realityCheck: "Fieldwork can be physically and logistically demanding — a lot of the real work happens outside the office, in communities, which isn't for everyone.",
        salary: { entry: "₦80k–150k/month", mid: "₦200k–400k/month", senior: "₦500k+/month, higher with international NGOs" },
        remoteWork: "Low to moderate — fieldwork is often required, analysis can be remote",
        companies: ["NGOs", "Universities", "Research institutions"],
        steps: ["Intern with a research organization or NGO", "Build experience as a research assistant", "Apply for full research roles"],
        growth: "Research Assistant → Senior Researcher → Project Lead → Consultant",
        futureDemand: "Steady, tied to ongoing NGO and development sector activity",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Psychology": {
    description: "Psychology studies mental processes, behavior and therapy — branching into clinical work, organizational psychology, and research, not just one-on-one therapy.",
    waecSubjects: ["English Language", "Biology", "Mathematics", "Any other Science or Arts subject"],
    jambCombination: ["Biology", "Mathematics or Chemistry", "Any other subject"],
    jobs: [
      {
        title: "Clinical Psychologist",
        tasks: ["Assess patients' mental health", "Conduct therapy sessions", "Develop and monitor treatment plans"],
        skills: ["Strong interpersonal and listening skills", "Clinical assessment techniques", "Emotional resilience"],
        advantages: ["High and growing demand as mental health awareness increases", "Deeply meaningful, direct impact on people's lives"],
        disadvantages: ["Genuinely emotionally demanding work over time", "Requires further postgraduate training and licensing beyond a first degree"],
        realityCheck: "A bachelor's degree in Psychology alone doesn't make you a licensed clinical psychologist — that requires further postgraduate study and supervised practice, which takes real time and commitment.",
        salary: { entry: "₦100k–200k/month during supervised training", mid: "₦300k–600k/month", senior: "₦800k+/month in private practice" },
        remoteWork: "Moderate — teletherapy is increasingly common",
        companies: ["Hospitals", "Private practice", "NGOs"],
        steps: ["Complete a degree in Psychology", "Pursue postgraduate clinical training", "Obtain licensing and supervised practice hours"],
        growth: "Trainee Psychologist → Licensed Psychologist → Senior/Lead Therapist",
        futureDemand: "High and growing, as mental health stigma decreases",
        automationRisk: "Low — therapy relies fundamentally on human connection",
        verified: false
      },
      {
        title: "Organizational/HR Psychologist",
        tasks: ["Advise organizations on workplace behavior and culture", "Design employee assessments and training programs", "Support recruitment and talent development"],
        skills: ["Understanding of workplace dynamics", "Data-informed decision-making", "Communication with both staff and leadership"],
        advantages: ["More predictable hours and pay structure than clinical work", "Growing relevance as companies invest more in workplace wellbeing"],
        disadvantages: ["Less direct one-on-one therapeutic impact, which isn't for everyone drawn to psychology for that reason", "Often requires additional HR or organizational psychology training"],
        realityCheck: "This path suits people who like psychology applied to systems and teams rather than individual therapy — it's a genuinely different day-to-day from clinical work.",
        salary: { entry: "₦120k–250k/month", mid: "₦350k–650k/month", senior: "₦800k+/month" },
        remoteWork: "Moderate to high",
        companies: ["Corporates", "HR consultancies", "Large organizations with in-house HR/psychology teams"],
        steps: ["Complete a degree in Psychology", "Gain HR or organizational experience", "Consider further certification in organizational psychology"],
        growth: "HR Associate → Organizational Psychologist → Head of People/Talent",
        futureDemand: "Growing, as companies place more emphasis on culture and retention",
        automationRisk: "Low to moderate",
        verified: false
      }
    ]
  },

  "Mass Communication": {
    description: "Mass Communication covers media, journalism, public relations and advertising — training you to inform, persuade and manage communication at scale.",
    waecSubjects: ["English Language", "Government or CRS", "Literature in English or another Arts subject"],
    jambCombination: ["English Language", "Literature in English", "Government or CRS"],
    jobs: [
      {
        title: "Broadcast/Print Journalist",
        tasks: ["Research and write news stories", "Interview sources", "File reports under deadline"],
        skills: ["Fast, accurate writing", "Interviewing", "On-camera or on-air presence (for broadcast)"],
        advantages: ["High visibility and public impact", "Varied, fast-paced work"],
        disadvantages: ["Deadline pressure is constant", "Hours can be irregular"],
        realityCheck: "Broadcast journalism generally pays and grows faster than print in Nigeria right now — worth factoring into which specialization you lean toward.",
        salary: { entry: "₦80k–150k/month", mid: "₦200k–450k/month", senior: "₦550k+/month" },
        remoteWork: "Low to moderate",
        companies: ["Media houses", "TV/radio stations", "Online news platforms"],
        steps: ["Intern at a media house", "Build a portfolio of published or aired work", "Apply for reporter or correspondent roles"],
        growth: "Reporter → Senior Correspondent → Editor/News Director",
        futureDemand: "Stable, shifting toward digital-first formats",
        automationRisk: "Low to moderate",
        verified: false
      },
      {
        title: "Public Relations Officer",
        tasks: ["Manage an organization's public image and messaging", "Write press releases and media statements", "Coordinate media campaigns and crisis communication"],
        skills: ["Strong writing and messaging skills", "Composure under pressure, especially during crises", "Relationship management with media contacts"],
        advantages: ["High demand across corporates, government, and entertainment", "Creative, strategic work"],
        disadvantages: ["Crisis situations can mean high-pressure, after-hours work", "Success can be hard to measure and is sometimes undervalued internally"],
        realityCheck: "PR is as much about relationship-building with journalists and stakeholders over time as it is about writing skill — the network you build matters as much as the craft.",
        salary: { entry: "₦100k–200k/month", mid: "₦300k–600k/month", senior: "₦700k+/month" },
        remoteWork: "Moderate",
        companies: ["PR firms", "Corporates", "Government agencies"],
        steps: ["Intern at a PR firm or corporate communications team", "Build a portfolio of campaigns or media placements", "Apply for PR officer or associate roles"],
        growth: "PR Associate → PR Manager → Communications Director",
        futureDemand: "Steady, growing with brand and reputation management needs",
        automationRisk: "Low to moderate",
        verified: false
      }
    ]
  },

  "Social Work": {
    description: "Social Work trains you to support individuals, families and communities through real challenges — poverty, abuse, disability, displacement — with practical, hands-on care.",
    waecSubjects: ["English Language", "Government or CRS", "Any two other subjects"],
    jambCombination: ["Government or CRS", "Any two other Arts/Social Science subjects"],
    jobs: [
      {
        title: "Social Worker",
        tasks: ["Assess clients' needs and circumstances", "Develop and implement support plans", "Coordinate with other services (health, legal, housing)"],
        skills: ["Genuine empathy and active listening", "Case management", "Composure in emotionally difficult situations"],
        advantages: ["Directly, tangibly helps people through hard circumstances", "Strong opportunities with government and NGOs"],
        disadvantages: ["Can involve real emotional weight over time — burnout is a genuine risk in this field", "Pay tends to be modest relative to the emotional demands"],
        realityCheck: "This work can be emotionally heavy — most social workers need to actively build their own support systems and boundaries to sustain a long career in the field.",
        salary: { entry: "₦70k–130k/month", mid: "₦180k–350k/month", senior: "₦400k+/month" },
        remoteWork: "Low — the work is inherently in-person and community-based",
        companies: ["NGOs", "Government agencies", "Hospitals"],
        steps: ["Complete a degree in Social Work", "Intern with an NGO or government agency", "Apply for social worker or case manager roles"],
        growth: "Social Worker → Senior Social Worker → Project Manager → Director",
        futureDemand: "Steady, tied to ongoing social and humanitarian needs",
        automationRisk: "Very low — this is fundamentally relational, human work",
        verified: false
      }
    ]
  },

  "International Relations": {
    description: "International Relations studies foreign affairs, diplomacy and global policy — training focused specifically on how nations and international bodies interact.",
    waecSubjects: ["English Language", "Government", "Any two other Arts/Social Science subjects"],
    jambCombination: ["Government", "Any two other Arts/Social Science subjects"],
    jobs: [
      {
        title: "Diplomatic Officer",
        tasks: ["Manage foreign relations on behalf of a government", "Draft policy briefs and diplomatic correspondence", "Represent national interests at international meetings"],
        skills: ["Strong cross-cultural communication", "Negotiation", "Deep knowledge of international law and affairs"],
        advantages: ["Prestigious, globally engaged career", "Opportunities to live and work internationally"],
        disadvantages: ["Entry is highly competitive, typically via a national foreign service exam", "High responsibility, and postings can mean extended time away from home"],
        realityCheck: "Foreign service entry is genuinely competitive and can take more than one attempt — building relevant experience through internships at embassies or international bodies while trying helps a lot.",
        salary: { entry: "₦150k–300k/month", mid: "₦400k–800k/month, more with international postings", senior: "₦1m+/month at senior ranks" },
        remoteWork: "Low",
        companies: ["Foreign ministry", "Embassies", "International organizations"],
        steps: ["Complete a degree in International Relations", "Intern at an embassy or international organization", "Sit for the national foreign service examination"],
        growth: "Foreign Service Officer → Counsellor → Ambassador",
        futureDemand: "Stable, limited by available government positions",
        automationRisk: "Low",
        verified: false
      },
      {
        title: "International Development/NGO Officer",
        tasks: ["Design and manage development programs", "Coordinate with international donors and partners", "Monitor and report on program impact"],
        skills: ["Program/project management", "Grant writing and reporting", "Cross-cultural collaboration"],
        advantages: ["Meaningful, globally connected work", "Opportunities to work across countries and cultures"],
        disadvantages: ["Roles are often tied to donor funding cycles, which can affect job security", "May involve travel to challenging or remote locations"],
        realityCheck: "A lot of this sector runs on project-based, donor-funded contracts rather than permanent positions — building a diverse network across multiple organizations helps with long-term stability.",
        salary: { entry: "₦150k–300k/month", mid: "₦400k–800k/month", senior: "₦1m+/month with major international NGOs" },
        remoteWork: "Moderate",
        companies: ["NGOs", "UN agencies", "International development organizations"],
        steps: ["Complete a degree in International Relations", "Gain experience through internships with NGOs or development organizations", "Apply for program or project officer roles"],
        growth: "Program Assistant → Program Officer → Program Manager → Country Director",
        futureDemand: "Steady, tied to global development and humanitarian funding",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Criminology": {
    description: "Criminology studies criminal behavior, law enforcement and justice systems — a foundation for careers in policing, crime analysis, corrections and security.",
    waecSubjects: ["English Language", "Government", "Any two other subjects"],
    jambCombination: ["Government", "Any two other Arts/Social Science subjects"],
    jobs: [
      {
        title: "Crime Analyst",
        tasks: ["Analyze crime patterns and data", "Support investigations with research", "Prepare reports for law enforcement or policy bodies"],
        skills: ["Data analysis", "Attention to detail", "Understanding of criminal justice systems"],
        advantages: ["Genuinely contributes to public safety", "Growing use of data in modern policing creates real opportunity"],
        disadvantages: ["Government-sector pay can be modest compared to private sector analyst roles", "Can involve exposure to disturbing case material"],
        realityCheck: "This role is still relatively new and evolving in Nigeria — most opportunities so far are with government agencies or research bodies rather than a wide private-sector market.",
        salary: { entry: "₦80k–150k/month", mid: "₦200k–400k/month", senior: "₦500k+/month" },
        remoteWork: "Low to moderate",
        companies: ["Police", "Government agencies", "Research institutions"],
        steps: ["Complete a degree in Criminology", "Gain experience through internship with law enforcement or research bodies", "Apply for analyst roles"],
        growth: "Junior Analyst → Crime Analyst → Analyst Lead → Policy Advisor",
        futureDemand: "Growing, as data-driven policing expands",
        automationRisk: "Low to moderate",
        verified: false
      },
      {
        title: "Law Enforcement Officer",
        tasks: ["Enforce laws and respond to incidents", "Investigate crimes", "Maintain public order and safety"],
        skills: ["Physical fitness and resilience", "Sound judgment under pressure", "Knowledge of law and procedure"],
        advantages: ["Stable government career with clear structure", "Directly contributes to community safety"],
        disadvantages: ["Genuinely high-pressure, sometimes dangerous work", "Irregular hours, including nights and emergencies"],
        realityCheck: "This career demands real physical and psychological resilience — it's worth being honest with yourself about that before committing, not just the academic side of criminology.",
        salary: { entry: "₦60k–120k/month", mid: "₦150k–300k/month", senior: "₦400k+/month at senior ranks" },
        remoteWork: "None",
        companies: ["Police", "Government security agencies", "Private security firms"],
        steps: ["Complete relevant training and recruitment process", "Join a law enforcement agency", "Gain experience and pursue promotions"],
        growth: "Officer → Senior Officer → Unit Commander",
        futureDemand: "Stable, tied to ongoing public safety needs",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  // --- Management & Administration ---
  "Accounting": {
    description: "Accounting trains you to manage, audit and interpret financial information — the backbone every organization needs to actually know if it's making money.",
    waecSubjects: ["Mathematics", "English Language", "Economics", "Financial Accounting", "Commerce"],
    jambCombination: ["Mathematics", "Economics", "Accounting or Commerce"],
    jobs: [
      {
        title: "Chartered Accountant",
        tasks: ["Audit financial records", "Plan and file taxes", "Prepare financial reports", "Advise on financial decisions"],
        skills: ["Attention to detail", "Financial analysis", "Integrity under pressure — you're often the one people trust with numbers"],
        advantages: ["Stable, structured career path", "High demand across virtually every industry", "Professional certification travels well internationally"],
        disadvantages: ["Deadline pressure is real, especially around audit and tax season", "Can involve long hours during reporting periods"],
        realityCheck: "The ICAN or ACCA certification exams are genuinely tough and take real discipline to pass — most people study for years alongside work, not full-time.",
        salary: { entry: "₦100k–200k/month before certification", mid: "₦300k–600k/month once certified", senior: "₦800k+/month as a Finance Manager or CFO" },
        remoteWork: "Moderate — some accounting and advisory work can be remote",
        companies: ["Audit firms (KPMG, PwC, Deloitte, EY)", "Banks", "Corporations", "Government agencies"],
        steps: ["Complete an accounting degree", "Register for and pass ICAN or ACCA exams", "Intern or work in an audit firm to gain experience"],
        growth: "Junior Accountant → Senior Accountant → Finance Manager → CFO",
        futureDemand: "Steady and reliable — every business needs financial oversight",
        automationRisk: "Moderate — routine bookkeeping is increasingly automated, but analysis and advisory work still needs a person",
        verified: false
      },
      {
        title: "Tax Consultant",
        tasks: ["Advise individuals and businesses on tax strategy", "Prepare and file tax returns", "Stay current on tax law changes"],
        skills: ["Deep knowledge of tax law", "Analytical thinking", "Clear client communication"],
        advantages: ["High demand from both businesses and individuals", "Can build an independent consulting practice"],
        disadvantages: ["Tax law changes often, so continuous learning is non-negotiable", "Busy season can mean long hours"],
        realityCheck: "A lot of the real value in this career comes from experience and specialization — general tax knowledge alone won't set you apart in a competitive market.",
        salary: { entry: "₦120k–250k/month", mid: "₦350k–700k/month", senior: "₦900k+/month, more with an established consultancy" },
        remoteWork: "Moderate to high, depending on the client base",
        companies: ["Tax consultancies", "Audit firms", "Corporate finance departments"],
        steps: ["Complete an accounting degree", "Get certified (ICAN/ACCA or a tax-specific certification)", "Gain experience in a tax advisory role"],
        growth: "Tax Associate → Senior Tax Consultant → Tax Partner",
        futureDemand: "Stable — tax obligations aren't going away",
        automationRisk: "Moderate — filing software handles routine work, but strategic advice remains human-led",
        verified: false
      }
    ]
  },

  "Business Administration": {
    description: "Business Administration gives you a broad foundation in how organizations actually run — strategy, operations, people and decision-making — which opens into a wide range of management-track careers.",
    waecSubjects: ["Mathematics", "English Language", "Economics", "Commerce or Government"],
    jambCombination: ["Mathematics", "Economics", "Government or Commerce"],
    jobs: [
      {
        title: "Business Analyst",
        tasks: ["Analyze business processes for inefficiencies", "Gather requirements between business and technical teams", "Recommend and help implement improvements"],
        skills: ["Analytical thinking", "Communication across teams", "Basic data analysis"],
        advantages: ["A genuine bridge role between business and technical teams — useful skillset almost anywhere", "Diverse entry points into many industries"],
        disadvantages: ["Can involve navigating conflicting priorities between departments", "Success is sometimes hard to measure directly"],
        realityCheck: "This role varies a lot by company — some Business Analyst jobs are close to project management, others closer to data analysis, so it's worth clarifying the actual day-to-day before accepting an offer.",
        salary: { entry: "₦120k–250k/month", mid: "₦350k–700k/month", senior: "₦900k+/month" },
        remoteWork: "Moderate to high",
        companies: ["Corporates", "Startups", "Consulting firms", "Banks"],
        steps: ["Graduate with a relevant degree", "Intern in an analyst or operations role", "Build practical experience with process improvement or data tools"],
        growth: "Business Analyst → Senior Analyst → Product/Operations Manager",
        futureDemand: "Steady, especially as companies keep digitizing their processes",
        automationRisk: "Low to moderate",
        verified: false
      },
      {
        title: "Operations Manager",
        tasks: ["Oversee day-to-day business operations", "Manage budgets and resources", "Coordinate across departments to keep things running smoothly"],
        skills: ["Organization and planning", "Leadership", "Problem-solving under pressure"],
        advantages: ["Central, high-visibility role in any organization", "Skills transfer easily across industries"],
        disadvantages: ["Comes with real responsibility — when something breaks, it's often your problem to fix", "Can mean long, unpredictable hours during busy periods"],
        realityCheck: "This role tends to go to people who've proven themselves in a more junior operational role first — it's rarely a first job straight out of school.",
        salary: { entry: "₦150k–300k/month", mid: "₦400k–800k/month", senior: "₦1m+/month" },
        remoteWork: "Low to moderate — often requires on-site presence",
        companies: ["Corporates", "Manufacturing firms", "Retail chains", "Startups"],
        steps: ["Graduate", "Gain experience in an entry-level operations or coordination role", "Build a track record before moving into management"],
        growth: "Operations Coordinator → Operations Manager → Director of Operations → COO",
        futureDemand: "Stable — every growing business needs someone keeping operations tight",
        automationRisk: "Low",
        verified: false
      },
      {
        title: "Entrepreneur / Business Owner",
        tasks: ["Identify and validate business opportunities", "Manage finances, staff and operations", "Make high-stakes decisions with incomplete information"],
        skills: ["Resilience", "Financial literacy", "Sales and negotiation", "Adaptability"],
        advantages: ["Full control over your work and direction", "Unlimited earning ceiling if it works"],
        disadvantages: ["Income is unpredictable, especially in the early years", "The responsibility and risk sit entirely on you"],
        realityCheck: "Most businesses take years to become reliably profitable, and a meaningful number don't survive at all — a Business Administration degree helps with the fundamentals, but it doesn't remove the risk.",
        salary: { entry: "Highly variable — often ₦0 or a loss in year one", mid: "Highly variable depending on the business", senior: "Uncapped, but far from guaranteed" },
        remoteWork: "Depends entirely on the business model",
        companies: ["Self-employed", "Own business"],
        steps: ["Identify a real problem worth solving", "Start small and validate demand before scaling", "Learn continuously from customers and mistakes"],
        growth: "There's no fixed ladder — growth here is measured by the business itself, not a job title",
        futureDemand: "Always relevant, though outcomes vary hugely by sector and execution",
        automationRisk: "Not applicable in the traditional sense",
        verified: false
      }
    ]
  },

  "Banking & Finance": {
    description: "Banking & Finance trains you in financial services, investment and risk management — one of the more structured, well-trodden career paths with clear entry routes.",
    waecSubjects: ["Mathematics", "English Language", "Economics", "Financial Accounting or Commerce"],
    jambCombination: ["Mathematics", "Economics", "Accounting or Commerce"],
    jobs: [
      {
        title: "Banking Officer",
        tasks: ["Manage customer accounts and relationships", "Process transactions and financial products", "Meet sales and service targets"],
        skills: ["Numerical accuracy", "Customer service", "Sales ability"],
        advantages: ["Structured, well-defined career path", "Relatively stable employment with established banks"],
        disadvantages: ["Target pressure is real and constant in most banking roles", "Hours can be long, especially around reporting periods"],
        realityCheck: "Graduate banking programs are competitive to get into, and the early years often involve real target pressure — it's worth going in with clear eyes about the pace.",
        salary: { entry: "₦100k–200k/month", mid: "₦300k–600k/month", senior: "₦800k+/month" },
        remoteWork: "Low",
        companies: ["Banks", "Investment firms", "Insurance companies"],
        steps: ["Apply for graduate banking programs", "Pass aptitude tests and interviews", "Complete bank training programs"],
        growth: "Banking Officer → Branch Manager → Senior Manager → Executive Director",
        futureDemand: "Stable, though branch-based roles are shrinking as digital banking grows",
        automationRisk: "Moderate — routine transactions are increasingly automated or digital",
        verified: false
      },
      {
        title: "Investment Banker",
        tasks: ["Advise companies on raising capital or mergers", "Build financial models and valuations", "Manage deals from pitch to close"],
        skills: ["Advanced financial modelling", "High attention to detail under pressure", "Strong quantitative reasoning"],
        advantages: ["Among the highest-paying entry-level finance careers", "Fast-paced, intellectually demanding work"],
        disadvantages: ["Genuinely long hours, especially early in your career", "High-pressure, deadline-driven environment"],
        realityCheck: "This is one of the more demanding entry-level finance paths in terms of hours — it suits people who can handle sustained intensity, not just strong grades.",
        salary: { entry: "₦200k–400k/month", mid: "₦600k–1.2m/month", senior: "₦2m+/month" },
        remoteWork: "Low",
        companies: ["Investment banks", "Financial advisory firms"],
        steps: ["Complete a strong degree in Banking & Finance or related field", "Pursue relevant certifications (e.g. CFA)", "Apply for graduate analyst programs at investment banks"],
        growth: "Analyst → Associate → Vice President → Managing Director",
        futureDemand: "Strong, tied to capital markets activity",
        automationRisk: "Low to moderate",
        verified: false
      }
    ]
  },

  "Marketing": {
    description: "Marketing trains you in advertising, branding and market research — understanding what makes people buy, and how to reach them.",
    waecSubjects: ["Mathematics", "English Language", "Economics", "Commerce"],
    jambCombination: ["Mathematics", "Economics", "Commerce or Accounting"],
    jobs: [
      {
        title: "Marketing Executive",
        tasks: ["Develop and run marketing campaigns", "Analyze market and consumer trends", "Manage promotions and brand messaging"],
        skills: ["Creativity paired with analytical thinking", "Understanding of consumer behavior", "Comfort with data and campaign metrics"],
        advantages: ["Genuinely creative, varied work", "Opportunities across almost every industry"],
        disadvantages: ["Performance is often tied to hard targets and KPIs", "A competitive field, especially for the more creative-facing roles"],
        realityCheck: "A lot of marketing success comes down to testing and iterating on what actually works, not a single brilliant idea — patience with trial and error matters as much as creativity.",
        salary: { entry: "₦100k–200k/month", mid: "₦300k–600k/month", senior: "₦700k+/month" },
        remoteWork: "Moderate to high",
        companies: ["Corporates", "Startups", "Advertising agencies"],
        steps: ["Intern in a marketing or brand team", "Build a portfolio of campaigns or projects", "Apply for marketing executive roles"],
        growth: "Marketing Executive → Marketing Manager → Brand Director → Chief Marketing Officer",
        futureDemand: "Strong, especially digital marketing as more spend shifts online",
        automationRisk: "Moderate — routine ad management is increasingly automated, but strategy and creative direction stay human",
        verified: false
      },
      {
        title: "Digital Marketing Specialist",
        tasks: ["Manage social media and online ad campaigns", "Analyze digital performance metrics", "Optimize content for search and engagement"],
        skills: ["Social media and ad platform proficiency", "Basic data analysis (Google Analytics, etc.)", "Content and copywriting sense"],
        advantages: ["High remote-work potential", "Skills are in strong, growing demand"],
        disadvantages: ["Platforms and algorithms change constantly, requiring continuous learning", "Results can be unpredictable despite good strategy"],
        realityCheck: "This is a genuinely learnable, mostly self-teachable skill set — a lot of successful digital marketers built their skills through free resources and real campaigns rather than formal education alone.",
        salary: { entry: "₦90k–180k/month", mid: "₦250k–500k/month", senior: "₦600k+/month, more freelancing for international clients" },
        remoteWork: "Very high",
        companies: ["Digital agencies", "Startups", "Freelance/independent"],
        steps: ["Learn core platforms (Meta Ads, Google Ads, SEO basics)", "Run real campaigns, even small personal ones, to build a portfolio", "Apply for digital marketing roles or take on freelance clients"],
        growth: "Digital Marketing Associate → Digital Marketing Manager → Head of Growth",
        futureDemand: "Very high and still growing",
        automationRisk: "Moderate — AI tools handle more of the routine optimization work each year",
        verified: false
      }
    ]
  },

  "Insurance": {
    description: "Insurance trains you in risk management and underwriting — a stable, structured field focused on protecting people and businesses against financial loss.",
    waecSubjects: ["Mathematics", "English Language", "Economics", "Financial Accounting or Commerce"],
    jambCombination: ["Mathematics", "Economics", "Accounting or Commerce"],
    jobs: [
      {
        title: "Insurance Underwriter",
        tasks: ["Assess risk on insurance applications", "Determine policy terms and pricing", "Analyze claims data"],
        skills: ["Strong analytical and numerical skills", "Risk assessment", "Attention to detail"],
        advantages: ["Stable, well-established industry", "Clear path toward specialized, well-compensated expertise"],
        disadvantages: ["Can involve repetitive assessment work", "Moderate stress when handling large or contested claims"],
        realityCheck: "Professional certifications (like those from the Chartered Insurance Institute of Nigeria) make a real difference in pay and progression here — it's not a field where a degree alone carries you far.",
        salary: { entry: "₦100k–180k/month", mid: "₦250k–500k/month", senior: "₦600k+/month" },
        remoteWork: "Low to moderate",
        companies: ["Insurance companies", "Banks", "Consulting firms"],
        steps: ["Complete a degree in Insurance or a related field", "Pursue professional certification (CIIN)", "Apply for underwriting or analyst roles"],
        growth: "Underwriting Trainee → Senior Underwriter → Underwriting Manager",
        futureDemand: "Stable, tied to steady demand for risk protection",
        automationRisk: "Moderate — basic risk assessment is increasingly automated, but complex cases still need human judgment",
        verified: false
      }
    ]
  },

  "Public Administration": {
    description: "Public Administration trains you to manage government programs and public institutions — a path into structured, policy-adjacent civil service careers.",
    waecSubjects: ["English Language", "Government", "Any two other subjects"],
    jambCombination: ["Government", "Any two other Arts/Social Science subjects"],
    jobs: [
      {
        title: "Public Administrator",
        tasks: ["Implement and manage government programs", "Oversee public service delivery", "Prepare reports for policymakers"],
        skills: ["Organizational and planning skills", "Understanding of government systems", "Clear report writing"],
        advantages: ["Stable, structured government career", "Real, if indirect, influence on public policy"],
        disadvantages: ["Bureaucratic systems can move slowly, which can be frustrating", "Salaries tend to be modest relative to private-sector management roles"],
        realityCheck: "Progression in the civil service tends to be seniority- and process-driven rather than fast-tracked — this suits people who value stability over rapid advancement.",
        salary: { entry: "₦70k–150k/month", mid: "₦180k–350k/month", senior: "₦450k+/month at senior civil service ranks" },
        remoteWork: "Low",
        companies: ["Government agencies", "Public institutions", "NGOs"],
        steps: ["Complete a degree in Public Administration", "Intern with a government agency", "Apply for administrative roles through civil service recruitment"],
        growth: "Administrative Officer → Senior Administrator → Director → Permanent Secretary",
        futureDemand: "Stable, tied to the ongoing size of government and public institutions",
        automationRisk: "Low to moderate",
        verified: false
      }
    ]
  },

  "Industrial Relations & Personnel Management": {
    description: "This course trains you in human resources, labor relations and organizational culture — how companies manage and develop the people who work for them.",
    waecSubjects: ["English Language", "Mathematics", "Government or Economics", "Any other subject"],
    jambCombination: ["Government or Economics", "Any two other Arts/Social Science subjects"],
    jobs: [
      {
        title: "HR Officer",
        tasks: ["Manage recruitment and onboarding", "Handle employee relations and grievances", "Implement HR policies"],
        skills: ["Strong people and communication skills", "Conflict resolution", "Attention to labor law and compliance"],
        advantages: ["Central role in almost every organization", "Real, direct impact on employee experience"],
        disadvantages: ["Conflict and disciplinary situations can be genuinely stressful", "Sometimes caught between management and staff interests"],
        realityCheck: "HR is often misunderstood as an easy people-person job — in reality it involves real legal, financial and interpersonal complexity, especially around disputes and terminations.",
        salary: { entry: "₦90k–180k/month", mid: "₦250k–500k/month", senior: "₦600k+/month" },
        remoteWork: "Low to moderate",
        companies: ["Corporates", "NGOs", "Government"],
        steps: ["Intern in an HR department", "Gain experience in recruitment or employee relations", "Pursue HR certification (e.g. CIPM) for career growth"],
        growth: "HR Officer → HR Manager → HR Director → Chief HR Officer",
        futureDemand: "Steady, as organizations continue investing in people management",
        automationRisk: "Low to moderate — recruitment tools are automating some tasks, but relational HR work stays human",
        verified: false
      }
    ]
  },

  "Entrepreneurship": {
    description: "Entrepreneurship trains you to identify opportunities and build businesses from the ground up — less about a fixed job, more about a way of working.",
    waecSubjects: ["Mathematics", "English Language", "Economics or Commerce", "Any other subject"],
    jambCombination: ["Economics", "Mathematics", "Commerce or any other Social Science subject"],
    jobs: [
      {
        title: "Startup Founder / Business Owner",
        tasks: ["Identify and validate business opportunities", "Develop and execute business plans", "Manage finances, operations and (eventually) a team"],
        skills: ["Resilience and comfort with uncertainty", "Financial literacy", "Sales, negotiation and self-motivation"],
        advantages: ["Full ownership and control over your direction", "No earning ceiling if the business succeeds"],
        disadvantages: ["Income is genuinely unpredictable, especially in the first few years", "All the risk and responsibility rests on you"],
        realityCheck: "A meaningful number of businesses don't survive their first few years, and most that do take longer to become reliably profitable than founders expect going in — an Entrepreneurship degree teaches the frameworks, but doesn't remove that risk.",
        salary: { entry: "Highly variable — often ₦0 or a loss in year one", mid: "Highly variable depending on the business", senior: "Uncapped, but far from guaranteed" },
        remoteWork: "Depends entirely on the business model",
        companies: ["Self-owned businesses", "Startups"],
        steps: ["Identify a real problem worth solving", "Start small and validate demand before scaling", "Learn continuously from customers, mentors and mistakes"],
        growth: "There's no fixed ladder — growth here is measured by the business itself, not a job title",
        futureDemand: "Always relevant, though outcomes vary hugely by sector, timing and execution",
        automationRisk: "Not applicable in the traditional sense",
        verified: false
      }
    ]
  },

   "Mathematics": {
    description: "Mathematics trains you in numbers, logic and theoretical modelling — a foundation that quietly powers finance, tech, research and data-driven fields.",
    waecSubjects: ["Mathematics", "Further Mathematics", "Physics", "English Language"],
    jambCombination: ["Mathematics", "Physics", "Chemistry or Economics"],
    jobs: [
      {
        title: "Data Analyst / Statistician",
        tasks: ["Analyze data to find patterns and insights", "Build statistical models", "Prepare reports for decision-makers"],
        skills: ["Strong statistical reasoning", "Programming (Python/R) and Excel", "Clear communication of technical findings"],
        advantages: ["High demand across finance, tech, and research", "Skills transfer easily across industries"],
        disadvantages: ["Can involve long stretches of abstract, detail-heavy work", "Requires ongoing comfort with numbers most people find dense"],
        realityCheck: "A math degree alone signals strong reasoning ability, but most employers still want to see applied skills — a portfolio of real data projects matters as much as the degree itself.",
        salary: { entry: "₦120k–250k/month", mid: "₦350k–700k/month", senior: "₦900k+/month" },
        remoteWork: "High",
        companies: ["Tech companies", "Banks", "Research institutes"],
        steps: ["Learn a programming language for data (Python or R)", "Build a portfolio of data projects", "Apply for analyst or research roles"],
        growth: "Junior Analyst → Data Scientist → Quantitative Consultant",
        futureDemand: "High and growing across nearly every sector",
        automationRisk: "Low to moderate — analysis tools automate routine work, but interpretation stays human",
        verified: false
      },
      {
        title: "Actuary",
        tasks: ["Assess financial risk using statistical models", "Calculate insurance premiums and pension liabilities", "Advise organizations on risk management"],
        skills: ["Advanced statistics and probability", "Financial modelling", "Passing rigorous professional exams"],
        advantages: ["One of the highest-paying math-based careers", "Highly respected, specialized profession"],
        disadvantages: ["The professional exam track is genuinely long and difficult, often taking years", "A narrow field with relatively few employers"],
        realityCheck: "Becoming a fully qualified actuary can take 5-10 years of exams alongside work — this suits people with real staying power, not just strong grades.",
        salary: { entry: "₦150k–300k/month while studying for exams", mid: "₦500k–1m/month", senior: "₦1.5m+/month once fully qualified" },
        remoteWork: "Moderate",
        companies: ["Insurance companies", "Pension fund administrators", "Consulting firms"],
        steps: ["Complete a Mathematics or Actuarial Science degree", "Begin actuarial professional exams", "Gain experience at an insurance or consulting firm while completing exams"],
        growth: "Actuarial Trainee → Associate Actuary → Fellow Actuary → Chief Actuary",
        futureDemand: "Stable and strong, given the specialized nature of the role",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

   "Physics": {
    description: "Physics studies matter, energy and the fundamental laws of nature — training rigorous problem-solving that opens into research, engineering-adjacent work, and tech.",
    waecSubjects: ["Physics", "Mathematics", "Chemistry", "English Language"],
    jambCombination: ["Physics", "Mathematics", "Chemistry"],
    jobs: [
      {
        title: "Research Physicist",
        tasks: ["Design and conduct experiments", "Analyze experimental data", "Publish research findings"],
        skills: ["Deep analytical and mathematical ability", "Experimental design", "Scientific writing"],
        advantages: ["Intellectually rigorous, meaningful work", "Opportunities in both academia and industry (energy, telecoms, tech)"],
        disadvantages: ["Highly technical and theoretical, which isn't for everyone", "Academic research roles can be limited and competitive in Nigeria specifically"],
        realityCheck: "A first degree alone rarely leads to a full research career — most working physicists in research roles have at least a Master's, often a PhD, especially for academic or lab-based work.",
        salary: { entry: "₦100k–200k/month", mid: "₦300k–600k/month", senior: "₦800k+/month, particularly in industry or abroad" },
        remoteWork: "Low to moderate",
        companies: ["Universities", "Research institutes", "Energy and telecom companies"],
        steps: ["Complete a Physics degree", "Gain lab or research experience through internships", "Pursue postgraduate study for advanced research roles"],
        growth: "Research Assistant → Research Scientist → Lead Scientist → Lab Director",
        futureDemand: "Steady, with growing relevance in energy and tech sectors",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Chemistry": {
    description: "Chemistry studies matter, reactions and lab-based analysis — feeding into pharmaceuticals, manufacturing, food science, and quality control roles.",
    waecSubjects: ["Chemistry", "Physics", "Mathematics", "English Language"],
    jambCombination: ["Chemistry", "Physics", "Biology or Mathematics"],
    jobs: [
      {
        title: "Chemical/Laboratory Analyst",
        tasks: ["Conduct chemical experiments and tests", "Analyze compounds and materials", "Ensure quality control standards are met"],
        skills: ["Precise lab technique", "Attention to detail", "Understanding of chemical safety protocols"],
        advantages: ["Steady demand across pharmaceuticals, manufacturing, and food industries", "Practical, hands-on work"],
        disadvantages: ["Involves regular exposure to chemicals, requiring careful safety practice", "Can involve repetitive testing procedures"],
        realityCheck: "Quality control and lab work can be more routine day-to-day than the experimental research people imagine from a Chemistry degree — worth knowing before committing to this specific path.",
        salary: { entry: "₦90k–180k/month", mid: "₦250k–500k/month", senior: "₦600k+/month" },
        remoteWork: "None — lab presence is required",
        companies: ["Pharmaceutical firms", "Research labs", "Food & beverage companies"],
        steps: ["Complete a Chemistry degree", "Gain lab experience through internships", "Apply for lab analyst or quality control roles"],
        growth: "Lab Analyst → Senior Chemist → Lab Manager → Research Director",
        futureDemand: "Stable, tied to manufacturing and pharmaceutical growth",
        automationRisk: "Moderate — routine testing is increasingly automated",
        verified: false
      }
    ]
  },

  "Biochemistry": {
    description: "Biochemistry studies the chemical processes inside living organisms — a strong foundation for pharmaceutical research, biotech, and medical laboratory work.",
    waecSubjects: ["Biology", "Chemistry", "Mathematics", "English Language"],
    jambCombination: ["Chemistry", "Biology", "Mathematics or Physics"],
    jobs: [
      {
        title: "Biochemist / Research Scientist",
        tasks: ["Conduct experiments on biological samples", "Analyze biochemical processes and data", "Contribute to research on drugs or diagnostics"],
        skills: ["Lab technique", "Analytical and critical thinking", "Scientific writing"],
        advantages: ["Real pathway into pharma and biotech, growing fields", "Intellectually engaging research work"],
        disadvantages: ["Can involve long hours in research settings", "Entry-level lab work can be fairly routine before moving into more independent research"],
        realityCheck: "The most well-paying and research-driven roles in this field usually require postgraduate study — a bachelor's degree tends to lead to lab technician or entry research roles rather than leading research positions.",
        salary: { entry: "₦100k–200k/month", mid: "₦280k–550k/month", senior: "₦700k+/month, higher with postgraduate qualifications" },
        remoteWork: "Low — lab-based work",
        companies: ["Pharmaceutical companies", "Biotech firms", "Universities"],
        steps: ["Complete a Biochemistry degree", "Gain lab experience through internship or research assistantship", "Consider postgraduate study for advanced research roles"],
        growth: "Lab Assistant → Biochemist → Senior Researcher → Director of Research",
        futureDemand: "Growing, tied to pharmaceutical and biotech sector expansion",
        automationRisk: "Low to moderate",
        verified: false
      }
    ]
  },

  "Microbiology": {
    description: "Microbiology studies microorganisms — bacteria, viruses, fungi — with direct applications in medicine, food safety, and public health.",
    waecSubjects: ["Biology", "Chemistry", "Mathematics or Physics", "English Language"],
    jambCombination: ["Biology", "Chemistry", "Mathematics or Physics"],
    jobs: [
      {
        title: "Microbiologist / Medical Lab Scientist",
        tasks: ["Study bacteria, viruses and fungi", "Conduct diagnostic or research experiments", "Analyze and report lab results"],
        skills: ["Precise lab technique", "Attention to detail", "Understanding of infection control and safety protocols"],
        advantages: ["Directly relevant to healthcare and public health", "Steady demand in hospitals, food safety, and pharma"],
        disadvantages: ["Involves handling potentially infectious materials, requiring strict safety discipline", "Lab-intensive work with limited desk/remote flexibility"],
        realityCheck: "Working in medical microbiology specifically often requires additional certification (e.g. registration with the Medical Laboratory Science Council of Nigeria) beyond a general microbiology degree.",
        salary: { entry: "₦90k–180k/month", mid: "₦250k–500k/month", senior: "₦600k+/month" },
        remoteWork: "None",
        companies: ["Hospitals", "Research labs", "Food & pharmaceutical companies"],
        steps: ["Complete a Microbiology degree", "Gain lab experience through internship", "Pursue relevant certification for medical lab roles if applicable"],
        growth: "Lab Scientist → Senior Microbiologist → Lab Manager → Research Director",
        futureDemand: "Stable and growing, especially in public health and diagnostics",
        automationRisk: "Low to moderate",
        verified: false
      }
    ]
  },

  "Botany": {
    description: "Botany studies plants and ecosystems — feeding into environmental consulting, agriculture, and conservation work.",
    waecSubjects: ["Biology", "Chemistry", "Agricultural Science or Physics", "English Language"],
    jambCombination: ["Biology", "Chemistry", "Agricultural Science or Physics"],
    jobs: [
      {
        title: "Botanist / Environmental Consultant",
        tasks: ["Study plant species and ecosystems", "Conduct field research", "Advise on environmental and conservation projects"],
        skills: ["Fieldwork and plant identification", "Research and data analysis", "Report writing for stakeholders"],
        advantages: ["Genuinely outdoor, hands-on work for those who enjoy it", "Real relevance to growing environmental and conservation concerns"],
        disadvantages: ["Fieldwork can be physically demanding, sometimes in remote locations", "Funding for pure research roles can be limited outside major institutions"],
        realityCheck: "Many botanists build sustainable careers by combining fieldwork with consulting for agriculture, environmental impact assessments, or NGOs rather than staying purely in academic research.",
        salary: { entry: "₦80k–150k/month", mid: "₦200k–400k/month", senior: "₦500k+/month with established consulting experience" },
        remoteWork: "Low — fieldwork is central to the role",
        companies: ["Universities", "Environmental agencies", "NGOs"],
        steps: ["Complete a Botany degree", "Gain fieldwork experience through internships", "Apply for research or environmental consulting roles"],
        growth: "Field Researcher → Botanist → Project Lead → Environmental Consultant",
        futureDemand: "Growing, as environmental and sustainability concerns increase",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Zoology": {
    description: "Zoology studies animal life and behavior — leading into conservation, wildlife research, and veterinary-adjacent work.",
    waecSubjects: ["Biology", "Chemistry", "Agricultural Science or Physics", "English Language"],
    jambCombination: ["Biology", "Chemistry", "Agricultural Science or Physics"],
    jobs: [
      {
        title: "Zoologist / Wildlife Researcher",
        tasks: ["Observe and study animal behavior and populations", "Conduct field and lab research", "Prepare conservation and research reports"],
        skills: ["Fieldwork and observation skills", "Data analysis", "Scientific report writing"],
        advantages: ["Meaningful work in conservation and biodiversity protection", "Real fieldwork variety, not desk-bound"],
        disadvantages: ["Fieldwork can be physically demanding and sometimes in remote areas", "High-paying roles specifically in this field are relatively limited"],
        realityCheck: "Most well-paying opportunities in this space come through NGOs, government wildlife agencies, or international conservation organizations — self-employment options are limited compared to other science fields.",
        salary: { entry: "₦70k–140k/month", mid: "₦180k–350k/month", senior: "₦450k+/month, higher with international conservation organizations" },
        remoteWork: "Low — fieldwork is central",
        companies: ["Zoos", "Wildlife NGOs", "Universities"],
        steps: ["Complete a Zoology degree", "Gain fieldwork experience through internships with conservation programs", "Apply for research or conservation roles"],
        growth: "Field Researcher → Zoologist → Project Lead → Wildlife Consultant",
        futureDemand: "Modest, but growing with rising conservation awareness",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Geology": {
    description: "Geology studies the earth's structure, minerals and natural resources — a direct pathway into oil & gas, mining, and environmental consulting.",
    waecSubjects: ["Physics", "Chemistry", "Mathematics or Biology", "English Language"],
    jambCombination: ["Physics", "Chemistry", "Mathematics or Biology"],
    jobs: [
      {
        title: "Petroleum Geologist",
        tasks: ["Analyze rock formations and geological data", "Identify potential oil and gas reserves", "Advise on drilling and extraction sites"],
        skills: ["Geological survey and analysis", "Technical software (GIS, seismic interpretation)", "Fieldwork under sometimes tough conditions"],
        advantages: ["Among the higher-paying science-based careers in Nigeria", "Real, well-established industry demand"],
        disadvantages: ["Fieldwork can be hazardous and travel-intensive, often to remote sites", "Career is tied to the oil & gas industry's cycles, which can be volatile"],
        realityCheck: "Oil & gas hiring can be cyclical — strong in boom periods, tighter during downturns — so it's worth having transferable skills (mining, environmental consulting) as a backup.",
        salary: { entry: "₦200k–400k/month", mid: "₦600k–1.2m/month", senior: "₦1.5m+/month" },
        remoteWork: "Low — fieldwork and site presence are central",
        companies: ["Oil & gas firms", "Mining companies", "Research institutes"],
        steps: ["Complete a Geology degree", "Intern with an oil & gas or mining company", "Apply for junior geologist roles"],
        growth: "Junior Geologist → Senior Geologist → Project Manager → Chief Geologist",
        futureDemand: "Moderate to strong, though tied to global energy market shifts",
        automationRisk: "Low to moderate",
        verified: false
      },
      {
        title: "Environmental/Mining Geologist",
        tasks: ["Assess environmental impact of mining or construction projects", "Analyze soil and mineral samples", "Advise on sustainable resource extraction"],
        skills: ["Environmental assessment methods", "Geological sampling and analysis", "Regulatory knowledge"],
        advantages: ["Growing relevance as environmental regulation increases", "Slightly more stable than pure oil & gas work"],
        disadvantages: ["Still involves demanding fieldwork", "Pay can be lower than petroleum geology specifically"],
        realityCheck: "This path suits people who want the technical geology skillset without being as tightly tied to the volatility of the oil & gas sector specifically.",
        salary: { entry: "₦120k–250k/month", mid: "₦350k–650k/month", senior: "₦800k+/month" },
        remoteWork: "Low",
        companies: ["Mining companies", "Environmental consultancies", "Government agencies"],
        steps: ["Complete a Geology degree", "Gain fieldwork experience", "Apply for environmental or mining geology roles"],
        growth: "Field Geologist → Senior Geologist → Environmental Consultant",
        futureDemand: "Growing, tied to environmental regulation and mining sector development",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Statistics": {
    description: "Statistics trains you to collect, analyze and interpret data to inform real decisions — a foundation increasingly central to tech, finance, and research.",
    waecSubjects: ["Mathematics", "English Language", "Further Mathematics or Economics", "Physics or Economics"],
    jambCombination: ["Mathematics", "Economics", "Physics or Chemistry"],
    jobs: [
      {
        title: "Statistician / Data Analyst",
        tasks: ["Collect and analyze data", "Build statistical models and forecasts", "Prepare reports and recommendations for decision-makers"],
        skills: ["Strong statistical reasoning", "Programming (Python, R, or SQL)", "Clear communication of technical findings to non-technical audiences"],
        advantages: ["High and growing demand across nearly every sector", "Skills transfer easily between industries"],
        disadvantages: ["Can involve long, detail-heavy stretches of data cleaning", "Highly technical work that isn't for everyone"],
        realityCheck: "Employers increasingly want statisticians who can also code — pairing your statistics degree with practical programming skills makes a real difference in job prospects.",
        salary: { entry: "₦120k–250k/month", mid: "₦350k–700k/month", senior: "₦900k+/month" },
        remoteWork: "High",
        companies: ["Banks", "Research institutes", "Government agencies", "Tech companies"],
        steps: ["Complete a Statistics degree", "Learn a programming language for data analysis", "Build a portfolio of real data projects and apply for analyst roles"],
        growth: "Junior Analyst → Statistician → Data Scientist → Lead Consultant",
        futureDemand: "Very high, tied to the broader data-driven shift across industries",
        automationRisk: "Low to moderate",
        verified: false
      }
    ]
  },

  "Environmental Science": {
    description: "Environmental Science studies ecosystems, pollution and sustainability — training focused on assessing and managing human impact on the environment.",
    waecSubjects: ["Biology", "Chemistry", "Geography or Physics", "English Language"],
    jambCombination: ["Biology", "Chemistry", "Geography or Physics"],
    jobs: [
      {
        title: "Environmental Consultant",
        tasks: ["Assess environmental impact of projects", "Develop sustainability and compliance plans", "Advise organizations and government on environmental regulations"],
        skills: ["Environmental assessment methods", "Regulatory knowledge", "Clear technical report writing"],
        advantages: ["Growing field as environmental regulation and awareness increase", "Real opportunities across NGOs, government, and corporates"],
        disadvantages: ["Fieldwork can be physically demanding", "Government-linked funding for environmental projects can be inconsistent"],
        realityCheck: "This field is genuinely growing in Nigeria as environmental compliance becomes more enforced, but it's still less established than in some other countries — expect to build your own opportunities through networking and internships.",
        salary: { entry: "₦90k–180k/month", mid: "₦250k–500k/month", senior: "₦600k+/month" },
        remoteWork: "Low to moderate — fieldwork required, reporting can be remote",
        companies: ["NGOs", "Government agencies", "Environmental consultancies"],
        steps: ["Complete an Environmental Science degree", "Gain fieldwork and reporting experience through internships", "Apply for environmental analyst or consultant roles"],
        growth: "Environmental Analyst → Senior Consultant → Project Manager → Director",
        futureDemand: "Growing, tied to increasing environmental regulation and climate awareness",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Mechanical Engineering": {
    description: "Mechanical Engineering trains you to design, build and maintain machinery and mechanical systems — one of the broadest engineering disciplines, spanning manufacturing, energy, and automotive work.",
    waecSubjects: ["Mathematics", "Physics", "Chemistry", "English Language"],
    jambCombination: ["Mathematics", "Physics", "Chemistry"],
    jobs: [
      {
        title: "Mechanical Engineer",
        tasks: ["Design and analyze mechanical systems", "Oversee maintenance and repair of machinery", "Conduct testing to ensure safety and performance"],
        skills: ["CAD software proficiency", "Problem-solving under real technical constraints", "Understanding of materials and thermodynamics"],
        advantages: ["Diverse industry options — manufacturing, oil & gas, automotive, and more", "Consistently in-demand technical skillset"],
        disadvantages: ["Can involve shift work and hands-on site tasks, not just desk work", "Entry-level roles can be physically demanding"],
        realityCheck: "SIWES/industrial training placements matter a lot here — the practical, hands-on experience you build during internships often shapes your first real job more than classroom grades alone.",
        salary: { entry: "₦120k–250k/month", mid: "₦350k–700k/month", senior: "₦900k+/month, especially in oil & gas" },
        remoteWork: "Low — much of the work is site or factory-based",
        companies: ["Manufacturing firms", "Oil & gas companies", "Engineering consultancies"],
        steps: ["Complete a Mechanical Engineering degree", "Complete SIWES/industrial training", "Register with COREN"],
        growth: "Junior Engineer → Senior Engineer → Project Lead → Engineering Manager",
        futureDemand: "Stable, tied to manufacturing and energy sector activity",
        automationRisk: "Low to moderate — design work is increasingly software-assisted, but engineering judgment stays human",
        verified: false
      }
    ]
  },

  "Electrical/Electronics Engineering": {
    description: "Electrical/Electronics Engineering trains you to design and maintain electrical systems and electronic devices — spanning power infrastructure, telecoms, and consumer electronics.",
    waecSubjects: ["Mathematics", "Physics", "Chemistry", "English Language"],
    jambCombination: ["Mathematics", "Physics", "Chemistry"],
    jobs: [
      {
        title: "Electrical Power Engineer",
        tasks: ["Design and maintain power distribution systems", "Ensure electrical safety and compliance", "Troubleshoot power supply issues"],
        skills: ["Power systems knowledge", "Technical troubleshooting", "Understanding of safety regulations"],
        advantages: ["Consistent demand tied to Nigeria's ongoing power infrastructure needs", "Genuine, tangible impact on communities and industry"],
        disadvantages: ["Fieldwork can be demanding and sometimes carries real safety risk", "Power sector challenges in Nigeria can affect project stability"],
        realityCheck: "Nigeria's power sector has real, well-known infrastructure challenges — this can mean both real opportunity (fixing the problem) and real frustration (slow institutional change), depending on where you work.",
        salary: { entry: "₦120k–250k/month", mid: "₦350k–700k/month", senior: "₦900k+/month" },
        remoteWork: "Low",
        companies: ["Power companies", "Engineering consultancies", "Manufacturing firms"],
        steps: ["Complete an Electrical Engineering degree", "Complete SIWES/industrial training", "Register with COREN"],
        growth: "Junior Engineer → Senior Engineer → Project Lead → Technical Director",
        futureDemand: "Strong, tied to ongoing power infrastructure development",
        automationRisk: "Low",
        verified: false
      },
      {
        title: "Electronics/Telecom Engineer",
        tasks: ["Design and test electronic circuits and devices", "Maintain telecommunications infrastructure", "Troubleshoot hardware issues"],
        skills: ["Circuit design", "Telecommunications systems knowledge", "Technical problem-solving"],
        advantages: ["Growing tech and telecoms sector demand", "Opportunities to work with cutting-edge devices and systems"],
        disadvantages: ["Requires continuous learning as technology evolves quickly", "Can involve intensive troubleshooting under time pressure"],
        realityCheck: "This specialization increasingly overlaps with computer engineering and software — building some coding skills alongside your electronics training genuinely widens your opportunities.",
        salary: { entry: "₦130k–280k/month", mid: "₦400k–750k/month", senior: "₦1m+/month" },
        remoteWork: "Low to moderate",
        companies: ["Telecom companies", "Electronics manufacturers", "Tech firms"],
        steps: ["Complete an Electronics Engineering degree", "Gain experience through internship with a telecom or electronics firm", "Register with COREN"],
        growth: "Junior Engineer → Senior Engineer → Lead Engineer → Technical Director",
        futureDemand: "Strong, tied to telecoms and tech sector growth",
        automationRisk: "Low to moderate",
        verified: false
      }
    ]
  },

  "Computer Engineering": {
    description: "Computer Engineering blends hardware and software — training you to build the physical systems computing runs on, not just the code itself.",
    waecSubjects: ["Mathematics", "Physics", "Chemistry", "English Language"],
    jambCombination: ["Mathematics", "Physics", "Chemistry"],
    jobs: [
      {
        title: "Hardware/Systems Engineer",
        tasks: ["Design and test hardware components and systems", "Integrate hardware with software systems", "Troubleshoot performance issues"],
        skills: ["Hardware design and testing", "Understanding of both software and physical systems", "Problem-solving under technical constraints"],
        advantages: ["Strong tech industry demand", "Sits at a genuinely valuable intersection of hardware and software knowledge"],
        disadvantages: ["Requires continuous learning as hardware technology evolves", "Fewer local job openings for pure hardware work compared to software roles"],
        realityCheck: "In Nigeria specifically, many Computer Engineering graduates end up in software-heavy roles rather than pure hardware work, simply because that's where more of the local job market is — worth knowing if you're set on hardware specifically.",
        salary: { entry: "₦150k–300k/month", mid: "₦400k–800k/month", senior: "₦1m+/month" },
        remoteWork: "Moderate",
        companies: ["Tech firms", "Hardware manufacturers", "Startups"],
        steps: ["Complete a Computer Engineering degree", "Build hands-on projects combining hardware and software", "Apply for engineering roles at tech or hardware companies"],
        growth: "Junior Engineer → Senior Engineer → Technical Lead → CTO",
        futureDemand: "Strong, especially as IoT and embedded systems grow",
        automationRisk: "Low to moderate",
        verified: false
      }
    ]
  },

   "Nursing": {
    description: "Nursing trains you in direct patient care and clinical support — one of the most consistently in-demand healthcare careers, both locally and internationally.",
    waecSubjects: ["English Language", "Biology", "Chemistry", "Physics or Mathematics"],
    jambCombination: ["Biology", "Chemistry", "Physics"],
    jobs: [
      {
        title: "Registered Nurse",
        tasks: ["Monitor and care for patients", "Administer medication and treatments", "Assist doctors during procedures and support recovery"],
        skills: ["Clinical care skills", "Compassion combined with emotional resilience", "Physical stamina"],
        advantages: ["Consistently high demand, locally and internationally", "Deeply meaningful, direct patient impact"],
        disadvantages: ["Shift work, including nights and weekends, is standard", "Emotionally and physically demanding over time"],
        realityCheck: "Nigerian-trained nurses have real opportunities abroad (UK, US, Canada, Gulf states) through additional licensing exams — many nurses use local experience as a stepping stone to international careers, which is worth knowing early if that interests you.",
        salary: { entry: "₦100k–180k/month", mid: "₦200k–400k/month locally, significantly more abroad", senior: "₦500k+/month locally, much higher internationally" },
        remoteWork: "None — direct patient care",
        companies: ["Hospitals", "Clinics", "Healthcare centers"],
        steps: ["Complete a Nursing degree or diploma", "Pass licensing exams with the Nursing and Midwifery Council of Nigeria", "Complete NYSC and gain clinical experience"],
        growth: "Staff Nurse → Senior Nurse → Head Nurse → Nurse Manager",
        futureDemand: "Very high, both locally and internationally",
        automationRisk: "Very low — direct patient care is fundamentally human",
        verified: false
      }
    ]
  },

  "Pharmacy": {
    description: "Pharmacy trains you in drug formulation, dispensing and patient counseling — a respected, licensed healthcare profession with both clinical and business-facing paths.",
    waecSubjects: ["English Language", "Biology", "Chemistry", "Physics or Mathematics"],
    jambCombination: ["Biology", "Chemistry", "Physics"],
    jobs: [
      {
        title: "Pharmacist",
        tasks: ["Dispense medications accurately", "Advise patients on drug use and interactions", "Manage pharmacy inventory and compliance"],
        skills: ["Precise attention to detail", "Strong knowledge of pharmacology", "Clear patient communication"],
        advantages: ["Widely respected, stable profession", "Real flexibility — hospital, retail, or industry paths are all viable"],
        disadvantages: ["Retail pharmacy work can feel routine day-to-day", "Long hours are common, especially in community pharmacies"],
        realityCheck: "Owning a community pharmacy is a common long-term goal for many pharmacists, but it requires real business investment and licensing beyond the clinical training — it's a business as much as a healthcare role at that stage.",
        salary: { entry: "₦120k–220k/month", mid: "₦280k–500k/month", senior: "₦600k+/month, more as a pharmacy owner" },
        remoteWork: "Low",
        companies: ["Pharmacies", "Hospitals", "Drug manufacturers"],
        steps: ["Complete a Pharmacy degree (PharmD)", "Complete a mandatory internship year", "Register with the Pharmacists Council of Nigeria (PCN)"],
        growth: "Pharmacist → Senior Pharmacist → Pharmacy Manager → Pharmacy Owner/Consultant",
        futureDemand: "Stable, tied to consistent healthcare and pharmaceutical demand",
        automationRisk: "Low to moderate — dispensing automation exists, but patient counseling stays human",
        verified: false
      }
    ]
  },

   "Agriculture": {
    description: "Agriculture trains you in crop production, soil management and sustainable farming — a field with real growth potential given how much of Nigeria's economy depends on it.",
    waecSubjects: ["Biology", "Chemistry", "Agricultural Science", "English Language"],
    jambCombination: ["Biology", "Chemistry", "Agricultural Science or Physics"],
    jobs: [
      {
        title: "Agricultural Officer / Farm Manager",
        tasks: ["Manage farm operations and production", "Advise on crop management and yield improvement", "Implement sustainable farming practices"],
        skills: ["Knowledge of crop and soil management", "Practical farm management", "Basic business/financial planning"],
        advantages: ["High relevance to Nigeria's economy and food security needs", "Real government, NGO, and private-sector opportunities"],
        disadvantages: ["Outdoor work can be physically demanding and weather-dependent", "Income can be unpredictable if tied to actual farm output"],
        realityCheck: "Modern agriculture increasingly rewards people who combine farming knowledge with business and technology skills (agritech) — pure traditional farm management alone is a narrower path than it used to be.",
        salary: { entry: "₦70k–150k/month", mid: "₦200k–400k/month", senior: "₦500k+/month, higher for large commercial farm managers" },
        remoteWork: "Low — the work is inherently land-based",
        companies: ["Farms", "Agricultural NGOs", "Research institutes"],
        steps: ["Complete an Agriculture degree", "Gain hands-on experience through internship on farms or with agribusinesses", "Apply for agricultural officer or farm management roles"],
        growth: "Farm Supervisor → Agricultural Officer → Farm Manager → Agribusiness Consultant",
        futureDemand: "Strong and growing, especially with rising investment in agritech and food security",
        automationRisk: "Low to moderate — some processes are mechanizing, but management and advisory work stays human",
        verified: false
      }
    ]
  },

  "Animal Science": {
    description: "Animal Science studies livestock breeding, nutrition and management — a foundation for careers in farm management, agribusiness and animal production research.",
    waecSubjects: ["Biology", "Chemistry", "Agricultural Science", "English Language"],
    jambCombination: ["Biology", "Chemistry", "Agricultural Science"],
    jobs: [
      {
        title: "Animal Husbandry Officer",
        tasks: ["Manage livestock health and welfare", "Advise on feeding and breeding programs", "Monitor and improve production output"],
        skills: ["Practical livestock handling", "Knowledge of animal nutrition", "Basic farm business management"],
        advantages: ["Real relevance to Nigeria's growing livestock and agribusiness sector", "Hands-on work with clear, visible results"],
        disadvantages: ["Outdoor, physically demanding work in most roles", "Income can be tied closely to farm productivity and market prices"],
        realityCheck: "The most stable, better-paying roles in this field increasingly go to people who combine animal science know-how with basic business or agribusiness skills — pure technical knowledge alone limits your options.",
        salary: { entry: "₦70k–140k/month", mid: "₦180k–350k/month", senior: "₦450k+/month for large commercial farm managers" },
        remoteWork: "Low — the work is inherently hands-on",
        companies: ["Farms", "Research centers", "Agricultural consultancies"],
        steps: ["Complete an Animal Science degree", "Gain practical experience through internship on livestock farms", "Apply for animal husbandry or farm management roles"],
        growth: "Farm Assistant → Animal Husbandry Officer → Farm Manager → Agribusiness Consultant",
        futureDemand: "Growing, tied to rising demand for livestock products and agribusiness investment",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Veterinary Medicine": {
    description: "Veterinary Medicine trains you to diagnose, treat and prevent disease in animals — a licensed profession spanning pets, livestock, and wildlife care.",
    waecSubjects: ["Biology", "Chemistry", "Physics", "English Language"],
    jambCombination: ["Biology", "Chemistry", "Physics"],
    jobs: [
      {
        title: "Veterinarian",
        tasks: ["Diagnose and treat sick or injured animals", "Perform surgeries and medical procedures", "Advise owners or farms on animal health and prevention"],
        skills: ["Clinical diagnosis for animals", "Surgical precision", "Composure handling animals under stress"],
        advantages: ["Widely respected profession", "Real, direct impact on animal welfare and, through livestock, public health"],
        disadvantages: ["Physically demanding, sometimes with unpredictable or difficult animals", "Irregular hours, including emergency call-outs"],
        realityCheck: "Veterinary training is genuinely long — typically 6 years — and much like human medicine, most of the real clinical confidence comes after graduation through hands-on practice, not just coursework.",
        salary: { entry: "₦120k–220k/month", mid: "₦300k–600k/month", senior: "₦800k+/month in private practice" },
        remoteWork: "Very low — hands-on animal care is inherently in-person",
        companies: ["Veterinary clinics", "Zoos", "NGOs", "Livestock farms"],
        steps: ["Complete a Veterinary Medicine degree (DVM)", "Complete a mandatory internship year", "Register with the Veterinary Council of Nigeria"],
        growth: "Veterinary Intern → Veterinarian → Senior Vet → Veterinary Consultant/Practice Owner",
        futureDemand: "Stable, tied to both pet ownership growth and livestock/agricultural needs",
        automationRisk: "Very low",
        verified: false
      }
    ]
  },

  // --- Education ---
  "Education & Arts": {
    description: "Education & Arts prepares you to teach arts and humanities subjects at secondary level — combining subject expertise with teaching methodology.",
    waecSubjects: ["English Language", "Literature in English or Government", "Any two other Arts subjects"],
    jambCombination: ["Any two Arts subjects", "English Language"],
    jobs: [
      {
        title: "Secondary School Arts Teacher",
        tasks: ["Prepare and deliver lesson plans", "Teach and assess students in arts/humanities subjects", "Support student development beyond academics"],
        skills: ["Subject expertise", "Classroom management", "Patience and clear communication"],
        advantages: ["Genuine job stability, especially in public schools", "Deeply meaningful, generational impact on students"],
        disadvantages: ["Salaries, especially in public schools, tend to be modest relative to the responsibility", "Can involve significant administrative work beyond teaching itself"],
        realityCheck: "Private school teaching generally pays better than public school teaching in Nigeria, but public roles often come with more job security — worth weighing both paths.",
        salary: { entry: "₦60k–120k/month in public schools, more in private schools", mid: "₦150k–300k/month", senior: "₦350k+/month as a senior teacher or head of department" },
        remoteWork: "Low",
        companies: ["Secondary schools", "Colleges", "Private institutions"],
        steps: ["Complete an Education degree with an Arts specialization", "Obtain teaching certification (TRCN)", "Apply for teaching roles or complete NYSC as a teacher"],
        growth: "Teacher → Senior Teacher → Head of Department → Vice Principal",
        futureDemand: "Stable, tied to the ongoing size of the school system",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Education & Science": {
    description: "Education & Science prepares you to teach science subjects at secondary level, combining scientific knowledge with teaching methodology.",
    waecSubjects: ["English Language", "Mathematics", "Any two Science subjects"],
    jambCombination: ["Any two Science subjects", "English Language"],
    jobs: [
      {
        title: "Secondary School Science Teacher",
        tasks: ["Prepare and deliver science lessons", "Conduct practical experiments with students", "Assess and support student learning"],
        skills: ["Strong subject expertise", "Classroom and lab safety management", "Clear, engaging communication"],
        advantages: ["Consistent demand — science teachers are often in shorter supply than arts teachers", "Meaningful, generational impact on students"],
        disadvantages: ["Salaries in public schools tend to be modest relative to responsibility", "Practical/lab teaching requires extra preparation and safety diligence"],
        realityCheck: "Qualified science teachers are often genuinely in demand — private schools especially compete for them, which can mean real negotiating power on salary compared to some other teaching subjects.",
        salary: { entry: "₦70k–130k/month in public schools, more in private schools", mid: "₦160k–320k/month", senior: "₦380k+/month as head of department" },
        remoteWork: "Low",
        companies: ["Secondary schools", "Colleges", "Private institutions"],
        steps: ["Complete an Education degree with a Science specialization", "Obtain teaching certification (TRCN)", "Apply for teaching roles or complete NYSC as a teacher"],
        growth: "Teacher → Senior Teacher → Head of Department → Vice Principal",
        futureDemand: "Strong, given ongoing demand for qualified science teachers",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Educational Management": {
    description: "Educational Management trains you for leadership and administrative roles in schools and institutions — the path from teaching into running the system itself.",
    waecSubjects: ["English Language", "Mathematics", "Any two other subjects"],
    jambCombination: ["Any two Arts/Social Science subjects", "English Language"],
    jobs: [
      {
        title: "School Administrator / Principal",
        tasks: ["Manage overall school operations", "Develop and enforce academic and administrative policies", "Oversee and support teaching staff"],
        skills: ["Leadership and organizational ability", "Conflict resolution", "Budget and resource management"],
        advantages: ["Real leadership influence over a school's direction and culture", "Structured career path with clear progression"],
        disadvantages: ["High responsibility, especially when things go wrong", "Workload can be heavy, balancing academic, administrative and staff concerns"],
        realityCheck: "Most school administrators and principals start out as classroom teachers first — this is rarely an entry-level path, and prior teaching experience genuinely shapes how well you can lead a school.",
        salary: { entry: "₦90k–180k/month as an administrative officer", mid: "₦250k–450k/month", senior: "₦500k+/month as a principal or director" },
        remoteWork: "Low",
        companies: ["Schools", "Educational NGOs", "Colleges"],
        steps: ["Complete a degree in Educational Management (often after teaching experience)", "Gain experience in a teaching or administrative role", "Apply for administrative or leadership positions"],
        growth: "Administrative Officer → Vice Principal → Principal → Education Director",
        futureDemand: "Stable, tied to the ongoing size of the education sector",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "LL.B (Law)": {
    description: "Law trains you in legal reasoning, argument and the justice system — and branches into far more than courtroom litigation once you're qualified.",
    waecSubjects: ["English Language", "Literature in English", "Government", "Mathematics"],
    jambCombination: ["Literature in English", "Government", "Any other Arts subject"],
    jobs: [
      {
        title: "Litigation Lawyer",
        tasks: ["Advise clients on legal matters", "Draft legal documents and contracts", "Represent clients in court"],
        skills: ["Strong analytical and argumentative skills", "Public speaking and persuasion", "Meticulous attention to detail"],
        advantages: ["Widely respected profession", "Genuinely high earning potential at senior levels", "Intellectually demanding, varied work"],
        disadvantages: ["Long working hours, especially early in your career", "High-pressure, adversarial work by nature", "Court cases can drag on for years"],
        realityCheck: "Law school (LL.B) is only step one — you still need to attend the Nigerian Law School and pass the Bar exams before you can practice, and that path takes real discipline to get through.",
        salary: { entry: "₦80k–150k/month as a fresh call-to-bar associate", mid: "₦300k–700k/month", senior: "₦1m+/month as a Senior Advocate or Partner" },
        remoteWork: "Low — court appearances and client meetings are largely in-person",
        companies: ["Law firms", "Corporate legal departments", "Government legal service"],
        steps: ["Complete an LL.B (5 years)", "Attend the Nigerian Law School", "Pass the Bar exams and get called to the Bar", "Join a firm or start independent practice"],
        growth: "Associate → Senior Associate → Partner → Senior Advocate of Nigeria (SAN)",
        futureDemand: "Stable — legal services remain essential across every sector",
        automationRisk: "Low — legal judgment and courtroom advocacy are hard to automate",
        verified: false
      },
      {
        title: "Corporate/In-House Counsel",
        tasks: ["Review and draft contracts", "Advise a company on legal risk and compliance", "Manage regulatory matters"],
        skills: ["Contract law expertise", "Business awareness", "Negotiation"],
        advantages: ["More predictable hours than litigation", "Often better work-life balance", "Close involvement in business decisions"],
        disadvantages: ["Less courtroom variety — the work can feel more repetitive", "Career growth is somewhat tied to the company you're in"],
        realityCheck: "Most in-house roles want a few years of law firm experience first — it's rarely where lawyers start straight out of law school.",
        salary: { entry: "₦150k–300k/month", mid: "₦400k–800k/month", senior: "₦1m+/month as General Counsel" },
        remoteWork: "Moderate",
        companies: ["Banks", "Telecoms", "Multinational corporations", "Oil & gas companies"],
        steps: ["Complete LL.B and Law School", "Gain a few years' experience at a law firm", "Move into an in-house legal role"],
        growth: "Legal Associate → Senior Legal Officer → General Counsel",
        futureDemand: "Growing as more businesses formalize compliance and legal risk management",
        automationRisk: "Low to moderate — contract review tools are emerging but human oversight remains central",
        verified: false
      }
    ]
  },

  // --- Environmental & Design ---
  "Architecture": {
    description: "Architecture trains you to design buildings and spaces that are both functional and aesthetically considered — blending creativity with technical and regulatory knowledge.",
    waecSubjects: ["Mathematics", "Physics", "English Language", "Fine Art or Geography"],
    jambCombination: ["Mathematics", "Physics", "Fine Art or Geography"],
    jobs: [
      {
        title: "Architect",
        tasks: ["Design building plans and structures", "Supervise construction to ensure designs are followed", "Balance client needs with safety and regulatory requirements"],
        skills: ["Design and CAD/BIM software proficiency", "Creative and spatial thinking", "Client communication and negotiation"],
        advantages: ["Genuine creative fulfillment combined with tangible, lasting results", "Diverse opportunities across residential, commercial and public projects"],
        disadvantages: ["Real deadline pressure, especially near project milestones", "Client expectations can shift mid-project, requiring flexibility"],
        realityCheck: "Licensing takes real time — after a 5-year degree, you'll need supervised practice hours and to pass professional exams with the Architects Registration Council of Nigeria (ARCON) before you can practice independently.",
        salary: { entry: "₦100k–200k/month", mid: "₦350k–700k/month", senior: "₦1m+/month, more as a firm principal" },
        remoteWork: "Low to moderate — design work can be remote, site supervision can't",
        companies: ["Architecture firms", "Construction companies", "Government planning agencies"],
        steps: ["Complete a 5-year Architecture degree", "Complete supervised practical training", "Pass ARCON professional exams for licensing"],
        growth: "Architectural Assistant → Architect → Senior Architect → Principal/Design Director",
        futureDemand: "Stable, tied to ongoing construction and urban development",
        automationRisk: "Low to moderate — design software assists, but creative and regulatory judgment stays human",
        verified: false
      }
    ]
  },

  "Quantity Surveying": {
    description: "Quantity Surveying trains you to manage costs, contracts and resources in construction — the financial backbone of any building project.",
    waecSubjects: ["Mathematics", "Physics", "English Language", "Economics or Chemistry"],
    jambCombination: ["Mathematics", "Physics", "Economics or Chemistry"],
    jobs: [
      {
        title: "Quantity Surveyor",
        tasks: ["Prepare accurate cost estimates for construction projects", "Manage project budgets throughout the build", "Evaluate and negotiate construction contracts"],
        skills: ["Strong numerical and analytical skills", "Contract knowledge", "Attention to detail under real financial stakes"],
        advantages: ["High, steady demand tied to construction activity", "Clear structured career path with professional licensing"],
        disadvantages: ["Workload intensifies significantly around project deadlines", "Errors in cost estimation carry real financial consequences"],
        realityCheck: "Getting registered with the Nigerian Institute of Quantity Surveyors (NIQS) matters for career progression — it's worth planning for early rather than treating it as optional.",
        salary: { entry: "₦120k–220k/month", mid: "₦300k–600k/month", senior: "₦800k+/month" },
        remoteWork: "Low to moderate",
        companies: ["Construction firms", "Consultancies", "Government agencies"],
        steps: ["Complete a Quantity Surveying degree", "Complete industrial training on real construction projects", "Register with NIQS"],
        growth: "Assistant Surveyor → Quantity Surveyor → Senior Surveyor → Project Manager/Director",
        futureDemand: "Stable, tied closely to construction sector activity",
        automationRisk: "Moderate — estimation software handles routine calculations, but contract judgment stays human",
        verified: false
      }
    ]
  },

  "Urban & Regional Planning": {
    description: "Urban & Regional Planning trains you to design how cities and regions grow — land use, infrastructure, and sustainable development.",
    waecSubjects: ["Mathematics", "Geography", "English Language", "Economics or Physics"],
    jambCombination: ["Geography", "Mathematics", "Economics or Physics"],
    jobs: [
      {
        title: "Urban Planner",
        tasks: ["Develop land use and city development plans", "Assess the impact of proposed developments", "Coordinate with government bodies and communities"],
        skills: ["GIS and planning software", "Analytical and systems thinking", "Stakeholder communication"],
        advantages: ["Genuine, visible impact on how communities grow and function", "Opportunities across government, consultancy and NGOs"],
        disadvantages: ["High responsibility — poor planning decisions have long-lasting effects", "Navigating planning regulations and bureaucracy can be slow and complex"],
        realityCheck: "A lot of the real work in this field involves managing competing interests — residents, developers, government — patience with negotiation matters as much as technical planning skill.",
        salary: { entry: "₦100k–200k/month", mid: "₦300k–600k/month", senior: "₦700k+/month" },
        remoteWork: "Low to moderate",
        companies: ["Government agencies", "Consultancies", "NGOs"],
        steps: ["Complete an Urban & Regional Planning degree", "Gain experience through internship with a planning office", "Register with the relevant planning professional body"],
        growth: "Planning Assistant → Urban Planner → Senior Planner → Planning Director",
        futureDemand: "Growing, tied to rapid urbanization across Nigerian cities",
        automationRisk: "Low to moderate",
        verified: false
      }
    ]
  },

  "Landscape Architecture": {
    description: "Landscape Architecture trains you to design outdoor spaces — parks, gardens, and public areas — blending environmental awareness with design skill.",
    waecSubjects: ["Mathematics", "Biology or Geography", "English Language", "Fine Art or Physics"],
    jambCombination: ["Mathematics", "Geography or Biology", "Fine Art or Physics"],
    jobs: [
      {
        title: "Landscape Architect",
        tasks: ["Design parks, gardens and outdoor public spaces", "Supervise landscaping construction and installation", "Coordinate with clients and other design professionals"],
        skills: ["Design and CAD software", "Understanding of plants and environmental factors", "Client and project coordination"],
        advantages: ["Creative work with real outdoor and environmental engagement", "Opportunities across private, corporate and government projects"],
        disadvantages: ["Fieldwork and client site visits are a regular part of the job", "A relatively niche field with fewer specialized employers than architecture generally"],
        realityCheck: "This is a smaller, more specialized field in Nigeria compared to general architecture — building a strong portfolio and network matters even more here to stand out.",
        salary: { entry: "₦90k–180k/month", mid: "₦250k–500k/month", senior: "₦650k+/month" },
        remoteWork: "Low to moderate — design work can be remote, site work can't",
        companies: ["Architecture firms", "Government agencies", "Consultancies"],
        steps: ["Complete a Landscape Architecture degree", "Gain experience through internship on landscaping projects", "Build a portfolio and apply for design roles"],
        growth: "Junior Designer → Landscape Architect → Senior Designer → Studio Director",
        futureDemand: "Modest but growing, tied to urban green space and real estate development",
        automationRisk: "Low to moderate",
        verified: false
      }
    ]
  },

  // --- Newly Approved NUC Programmes (2025/2026) ---
  "Artificial Intelligence": {
    description: "A dedicated Artificial Intelligence degree focuses on machine learning, intelligent systems and AI development — a newer, fast-growing specialization branching off from computer science.",
    waecSubjects: ["Mathematics", "Physics", "English Language", "Further Mathematics or Chemistry"],
    jambCombination: ["Mathematics", "Physics", "Chemistry or Further Mathematics"],
    jobs: [
      {
        title: "Machine Learning Engineer",
        tasks: ["Design and train machine learning models", "Prepare and analyze large datasets", "Deploy AI solutions into real products or systems"],
        skills: ["Strong programming (Python especially)", "Mathematics and statistics", "Understanding of machine learning frameworks"],
        advantages: ["Very high global demand and salary potential", "Genuinely cutting-edge, fast-evolving field"],
        disadvantages: ["Requires constant learning as the field moves quickly", "Highly technical and competitive to break into at the top end"],
        realityCheck: "As a newly approved programme, this degree is still establishing itself in Nigeria — a strong personal project portfolio and demonstrated coding ability will matter as much as, or more than, the degree name itself when job-hunting.",
        salary: { entry: "₦200k–400k/month", mid: "₦600k–1.2m/month", senior: "₦1.5m+/month, often much higher remote for international companies" },
        remoteWork: "Very high",
        companies: ["Tech firms", "Startups", "Research labs", "Remote/international employers"],
        steps: ["Build a strong foundation in math, statistics and programming", "Build real machine learning projects for a portfolio", "Apply for junior ML/AI roles or internships"],
        growth: "Junior ML Engineer → ML Engineer → Senior ML Engineer → AI Lead/Research Director",
        futureDemand: "Very high and growing rapidly worldwide",
        automationRisk: "Low — this role exists specifically because of AI growth, not despite it",
        verified: false
      }
    ]
  },

  "B.Ed. Christian Education": {
    description: "B.Ed. Christian Education prepares you to teach religious and moral education while combining pedagogy with theological grounding — for schools, churches, and faith-based institutions.",
    waecSubjects: ["English Language", "CRS", "Government or Literature in English"],
    jambCombination: ["CRS", "Government or Literature in English", "Any other Arts subject"],
    jobs: [
      {
        title: "Christian Education Teacher / Chaplain",
        tasks: ["Teach religious and moral education subjects", "Organize spiritual and character development programs", "Mentor and counsel students"],
        skills: ["Deep subject and theological knowledge", "Classroom management", "Empathy and mentorship ability"],
        advantages: ["Meaningful, values-driven work with real impact on young people", "Opportunities across both schools and faith institutions"],
        disadvantages: ["Salaries tend to be modest, similar to general teaching roles", "Career growth outside education/ministry settings is limited"],
        realityCheck: "This path works best for people genuinely drawn to both teaching and faith-based mentorship — treating it purely as a stepping stone to something else tends not to be very fulfilling.",
        salary: { entry: "₦60k–120k/month", mid: "₦150k–280k/month", senior: "₦320k+/month as a senior educator or chaplain" },
        remoteWork: "Low",
        companies: ["Christian schools", "Churches", "NGOs"],
        steps: ["Complete a B.Ed. Christian Education degree", "Obtain teaching certification (TRCN)", "Apply for teaching or chaplaincy roles"],
        growth: "Teacher → Senior Teacher → Chaplain/Head of Department",
        futureDemand: "Stable, tied to faith-based school and institutional demand",
        automationRisk: "Very low",
        verified: false
      }
    ]
  },

  "B.Eng. Geomatics": {
    description: "Geomatics Engineering focuses on land surveying, mapping and geospatial data — the technical backbone behind construction, urban planning, and land administration.",
    waecSubjects: ["Mathematics", "Physics", "Geography", "English Language"],
    jambCombination: ["Mathematics", "Physics", "Geography"],
    jobs: [
      {
        title: "Geomatics Engineer / Surveyor",
        tasks: ["Conduct land and boundary surveys", "Analyze geospatial and mapping data (GIS)", "Prepare accurate maps and survey reports"],
        skills: ["Land surveying techniques", "GIS and mapping software", "Precision fieldwork"],
        advantages: ["Strong, consistent demand tied to construction and land administration", "Practical, technical skillset with clear licensing path"],
        disadvantages: ["Fieldwork-intensive, sometimes in remote or difficult terrain", "Equipment can be expensive, which matters for independent practice"],
        realityCheck: "Land disputes are common in Nigeria, and accurate surveying work carries real legal weight — precision and proper documentation matter more here than in many other technical fields.",
        salary: { entry: "₦110k–200k/month", mid: "₦280k–550k/month", senior: "₦700k+/month, more as an independent licensed surveyor" },
        remoteWork: "Low — fieldwork is central",
        companies: ["Construction firms", "Government agencies", "Consultancies"],
        steps: ["Complete a Geomatics Engineering degree", "Complete industrial training on real survey projects", "Register with the Surveyors Council of Nigeria (SURCON)"],
        growth: "Survey Assistant → Geomatics Engineer → Senior Surveyor → Consultant/Practice Owner",
        futureDemand: "Stable, tied to construction and land administration activity",
        automationRisk: "Moderate — GPS and drone survey tools are changing methods, but licensed judgment stays essential",
        verified: false
      }
    ]
  },

  "Human Kinetics (Sport Management)": {
    description: "Human Kinetics studies sports science, coaching and sport management — training for careers in athletics, fitness, and sports administration.",
    waecSubjects: ["English Language", "Biology", "Physical Education or Health Education", "Any other subject"],
    jambCombination: ["Biology", "Any two other subjects"],
    jobs: [
      {
        title: "Sports Coach / Fitness Manager",
        tasks: ["Train and develop athletes' skills and fitness", "Manage sports facilities or fitness programs", "Organize and oversee sporting events"],
        skills: ["Coaching and motivational skills", "Sports science knowledge", "Physical fitness"],
        advantages: ["Genuinely active, engaging work if you enjoy sport", "Growing opportunities as fitness and sports culture expands"],
        disadvantages: ["Physically demanding role over time", "Hours can be irregular around training schedules and events"],
        realityCheck: "Coaching income varies a lot depending on the level — school or community coaching pays modestly, while working with semi-professional or professional athletes/teams pays considerably more but is much harder to break into.",
        salary: { entry: "₦60k–130k/month", mid: "₦180k–350k/month", senior: "₦450k+/month, considerably more for professional-level coaching" },
        remoteWork: "Low — the work is inherently physical and in-person",
        companies: ["Sports clubs", "Schools", "Fitness centers"],
        steps: ["Complete a Human Kinetics/Sport Management degree", "Gain practical experience through internship with sports teams or facilities", "Apply for coaching or sports management roles"],
        growth: "Assistant Coach → Coach → Sports Manager → Director of Sports",
        futureDemand: "Growing, tied to increasing fitness and sports industry activity",
        automationRisk: "Very low",
        verified: false
      }
    ]
  },

   // --- Newly Approved NUC / Miscellaneous Programs ---
  "B.HLIS Community Health Science": {
    description: "Community Health Science trains you in public health service delivery — bridging clinical health knowledge with community-level education and intervention.",
    waecSubjects: ["English Language", "Biology", "Chemistry", "Mathematics or Physics"],
    jambCombination: ["Biology", "Chemistry", "Mathematics or Physics"],
    jobs: [
      {
        title: "Community Health Officer",
        tasks: ["Monitor and improve community health outcomes", "Plan and run public health programs", "Educate the public on disease prevention and health practices"],
        skills: ["Public health knowledge", "Strong interpersonal and communication skills", "Program planning and organization"],
        advantages: ["Meaningful, on-the-ground public health impact", "Growing demand as community health becomes a bigger policy focus"],
        disadvantages: ["Fieldwork can be logistically and physically demanding", "Often tied to government or NGO funding, which can affect job security"],
        realityCheck: "A lot of the real impact in this field happens in underserved or rural communities — this suits people genuinely motivated by grassroots public health work, not just office-based healthcare administration.",
        salary: { entry: "₦70k–140k/month", mid: "₦180k–350k/month", senior: "₦420k+/month" },
        remoteWork: "Low — fieldwork and community presence are central",
        companies: ["Public health agencies", "NGOs", "Hospitals"],
        steps: ["Complete a Community Health Science degree", "Gain fieldwork experience through internship with health programs", "Register with the relevant community health professional body"],
        growth: "Community Health Officer → Program Officer → Health Program Manager → Public Health Consultant",
        futureDemand: "Growing, tied to increased public health investment",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Intelligence & Security Studies": {
    description: "Intelligence & Security Studies trains you in national security, intelligence analysis and strategic operations — for careers in government security and private risk/security work.",
    waecSubjects: ["English Language", "Government", "Any two other subjects"],
    jambCombination: ["Government", "Any two other Arts/Social Science subjects"],
    jobs: [
      {
        title: "Intelligence Analyst / Security Officer",
        tasks: ["Gather and analyze security-related information", "Assess threats and risks", "Advise agencies or organizations on security strategy"],
        skills: ["Analytical and critical thinking", "Discretion and sound ethical judgment", "Clear, concise reporting"],
        advantages: ["Genuinely important work protecting people and institutions", "Opportunities across government, corporate, and private security sectors"],
        disadvantages: ["High responsibility, often in sensitive or high-stakes situations", "Government-track roles can require rigorous vetting and clearance processes"],
        realityCheck: "Government intelligence roles specifically are highly selective and often require connections or a formal recruitment process — many graduates in this field start in private-sector corporate security or risk analysis instead.",
        salary: { entry: "₦100k–200k/month", mid: "₦300k–600k/month", senior: "₦800k+/month, more in senior government or corporate security roles" },
        remoteWork: "Low to moderate",
        companies: ["Security agencies", "Government", "Private security and risk consultancies"],
        steps: ["Complete a degree in Intelligence & Security Studies", "Gain relevant experience through internship with a security or risk firm", "Apply for analyst or security officer roles"],
        growth: "Security Analyst → Senior Analyst → Chief Security Officer/Director",
        futureDemand: "Steady, tied to ongoing security and risk management needs",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Islamic Economics & Finance": {
    description: "Islamic Economics & Finance combines standard finance and economics training with Sharia-compliant banking principles — a growing niche within Nigeria's financial sector.",
    waecSubjects: ["Mathematics", "English Language", "Economics", "Islamic Studies or Commerce"],
    jambCombination: ["Economics", "Mathematics", "Islamic Studies or Commerce"],
    jobs: [
      {
        title: "Islamic Banking Officer / Finance Analyst",
        tasks: ["Manage Sharia-compliant financial products", "Advise clients on halal investment options", "Ensure regulatory and religious compliance in financial operations"],
        skills: ["Financial analysis", "Knowledge of Islamic finance principles", "Client advisory skills"],
        advantages: ["A growing, still-underserved niche within Nigeria's financial sector", "Specialized expertise that stands out in a competitive finance job market"],
        disadvantages: ["Job opportunities are concentrated in a smaller pool of Islamic financial institutions", "Less geographic and institutional flexibility than general banking/finance"],
        realityCheck: "This is a genuinely growing field in Nigeria as Islamic banking expands, but the number of dedicated employers is still smaller than conventional banking — worth being realistic about that when comparing to a general Banking & Finance path.",
        salary: { entry: "₦100k–200k/month", mid: "₦300k–600k/month", senior: "₦800k+/month" },
        remoteWork: "Low to moderate",
        companies: ["Islamic banks", "Financial consultancies", "NGOs"],
        steps: ["Complete an Islamic Economics & Finance degree", "Gain experience through internship at an Islamic bank or financial institution", "Apply for banking or finance analyst roles"],
        growth: "Banking Officer → Senior Officer → Branch Manager → Finance Director",
        futureDemand: "Growing, as Islamic banking expands in Nigeria",
        automationRisk: "Moderate",
        verified: false
      }
    ]
  },

  "Parasitology & Entomology": {
    description: "Parasitology & Entomology studies parasites and insects and their impact on humans, animals and agriculture — directly relevant to disease control and food security.",
    waecSubjects: ["Biology", "Chemistry", "Agricultural Science or Physics", "English Language"],
    jambCombination: ["Biology", "Chemistry", "Agricultural Science or Physics"],
    jobs: [
      {
        title: "Parasitologist / Entomologist",
        tasks: ["Conduct research on parasites and disease-carrying insects", "Study disease transmission and vector control methods", "Develop and evaluate control strategies"],
        skills: ["Lab and field research skills", "Data analysis", "Scientific writing"],
        advantages: ["Directly relevant to public health, especially malaria and other vector-borne disease control", "Meaningful research work with real health and agricultural impact"],
        disadvantages: ["A specialized, niche field with a smaller number of dedicated employers", "Fieldwork can involve exposure to disease vectors, requiring careful safety practice"],
        realityCheck: "Most stable, well-funded opportunities in this field come through research institutes, universities, or international health organizations focused on disease control (like malaria programs) — private-sector demand is limited.",
        salary: { entry: "₦80k–160k/month", mid: "₦200k–400k/month", senior: "₦500k+/month, higher with international research organizations" },
        remoteWork: "Low — fieldwork and lab work are central",
        companies: ["Research institutes", "Health agencies", "Universities"],
        steps: ["Complete a Parasitology & Entomology degree", "Gain research experience through internship or lab assistantship", "Apply for research roles at institutes or health organizations"],
        growth: "Research Assistant → Parasitologist/Entomologist → Senior Researcher → Consultant",
        futureDemand: "Steady, tied to ongoing disease control and food security research",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Telecommunication Science": {
    description: "Telecommunication Science focuses on communication networks, wireless systems, and digital transmission — the infrastructure behind phones, internet, and connectivity.",
    waecSubjects: ["Mathematics", "Physics", "English Language", "Chemistry or Further Mathematics"],
    jambCombination: ["Mathematics", "Physics", "Chemistry"],
    jobs: [
      {
        title: "Telecom Engineer / Network Analyst",
        tasks: ["Design and maintain communication network infrastructure", "Monitor and optimize network performance", "Troubleshoot connectivity issues"],
        skills: ["Network systems knowledge", "Technical troubleshooting", "Understanding of wireless and digital transmission technology"],
        advantages: ["High, consistent demand in Nigeria's large telecom sector", "Clear technical career path with strong earning potential"],
        disadvantages: ["Technology changes quickly, requiring continuous learning", "On-call or shift work is common for network maintenance roles"],
        realityCheck: "Nigeria's telecom sector is genuinely large and active, which means real job opportunities — but competition for roles at the major telecom companies is also strong, so a solid technical portfolio helps you stand out.",
        salary: { entry: "₦140k–280k/month", mid: "₦400k–750k/month", senior: "₦1m+/month" },
        remoteWork: "Low to moderate",
        companies: ["Telecom companies", "Tech firms", "Consultancies"],
        steps: ["Complete a Telecommunication Science degree", "Gain experience through internship with a telecom company", "Apply for network or engineering roles"],
        growth: "Junior Engineer → Network Analyst → Senior Engineer → Technical Director",
        futureDemand: "Strong, tied to continued telecom and internet infrastructure growth",
        automationRisk: "Low to moderate",
        verified: false
      }
    ]
  },

  "Water, Sanitation & Hygiene": {
    description: "Water, Sanitation & Hygiene (WASH) trains you in public health infrastructure — clean water access, sanitation systems, and hygiene education for communities.",
    waecSubjects: ["Biology", "Chemistry", "Geography or Physics", "English Language"],
    jambCombination: ["Biology", "Chemistry", "Geography or Physics"],
    jobs: [
      {
        title: "WASH Officer / Environmental Health Specialist",
        tasks: ["Design and implement sanitation and clean water programs", "Educate communities on hygiene practices", "Monitor water quality and sanitation infrastructure"],
        skills: ["Public health and environmental science knowledge", "Community engagement and education skills", "Program monitoring and reporting"],
        advantages: ["Genuinely high public health impact, especially in underserved communities", "Strong presence of NGO and international development funding in this space"],
        disadvantages: ["Fieldwork can be logistically demanding, often in remote or resource-limited areas", "Roles are frequently tied to donor/project funding cycles"],
        realityCheck: "A lot of WASH work happens through project-based NGO and donor funding rather than permanent institutional roles — building a network across multiple organizations helps with long-term career stability in this field.",
        salary: { entry: "₦80k–160k/month", mid: "₦200k–400k/month", senior: "₦500k+/month, higher with international NGOs" },
        remoteWork: "Low — fieldwork and community presence are central",
        companies: ["NGOs", "Government agencies", "Health organizations"],
        steps: ["Complete a WASH-related degree", "Gain fieldwork experience through internship with an NGO or health program", "Apply for WASH officer or program roles"],
        growth: "WASH Officer → Program Officer → Project Manager → WASH Consultant",
        futureDemand: "Steady, tied to ongoing public health and development funding priorities",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Cooperative Economics & Management": {
    description: "Cooperative Economics & Management trains you to run and grow cooperative organizations — a field with real relevance given how many Nigerians rely on cooperative societies for savings and credit.",
    waecSubjects: ["Mathematics", "English Language", "Economics", "Commerce or Government"],
    jambCombination: ["Economics", "Mathematics", "Commerce or Government"],
    jobs: [
      {
        title: "Cooperative Manager / Economic Analyst",
        tasks: ["Manage cooperative society operations and finances", "Analyze economic and financial data for members", "Develop growth and sustainability strategies"],
        skills: ["Financial and organizational management", "Understanding of cooperative principles and regulations", "Member relationship management"],
        advantages: ["Real leadership opportunities, often earlier in your career than in larger corporates", "Directly supports community-level economic empowerment"],
        disadvantages: ["Career options outside the cooperative sector specifically are narrower than general business degrees", "Smaller organizations may mean more limited resources and pay ceilings"],
        realityCheck: "This is a genuinely niche specialization — many graduates find it useful to pair with broader business, accounting or NGO experience to keep career options open beyond cooperative societies specifically.",
        salary: { entry: "₦70k–150k/month", mid: "₦200k–400k/month", senior: "₦450k+/month" },
        remoteWork: "Low to moderate",
        companies: ["Cooperative societies", "Financial institutions", "NGOs"],
        steps: ["Complete a Cooperative Economics & Management degree", "Gain experience through internship with a cooperative or financial institution", "Apply for cooperative management or analyst roles"],
        growth: "Officer → Cooperative Manager → Senior Manager → Director",
        futureDemand: "Steady, tied to the ongoing role of cooperatives in community finance",
        automationRisk: "Low to moderate",
        verified: false
      }
    ]
  },

  "Nuclear Science": {
    description: "Nuclear Science studies nuclear energy, radiation and related technologies — a highly specialized field with real but currently limited demand in Nigeria specifically.",
    waecSubjects: ["Physics", "Mathematics", "Chemistry", "English Language"],
    jambCombination: ["Physics", "Mathematics", "Chemistry"],
    jobs: [
      {
        title: "Nuclear Scientist / Radiation Analyst",
        tasks: ["Conduct research on nuclear and radiation processes", "Analyze radiation data for safety and application purposes", "Support nuclear-related energy or medical projects"],
        skills: ["Deep physics and mathematics ability", "Lab and radiation safety protocols", "Precise data analysis"],
        advantages: ["Highly specialized, intellectually demanding field", "Real applications beyond just energy — including medical radiography and research"],
        disadvantages: ["Nigeria's nuclear energy sector is still in early development, so dedicated nuclear-industry jobs are genuinely limited right now", "Radiation safety is a serious, ongoing responsibility in this line of work"],
        realityCheck: "It's worth being realistic here: Nigeria does not yet have an active commercial nuclear power industry, so most graduates in this field currently work in research institutions, medical physics/radiography (where radiation science overlaps), or pursue opportunities abroad rather than a large local nuclear energy job market.",
        salary: { entry: "₦100k–200k/month, often in research or academic settings", mid: "₦300k–600k/month", senior: "₦800k+/month, higher internationally" },
        remoteWork: "Low",
        companies: ["Research institutes", "Universities", "Medical radiography/radiotherapy centers"],
        steps: ["Complete a Nuclear Science degree", "Gain research or lab experience through internship", "Consider postgraduate study for specialized research roles, or explore medical physics as an adjacent path"],
        growth: "Research Assistant → Nuclear Scientist → Senior Researcher → Technical Director",
        futureDemand: "Currently limited within Nigeria, though it could grow if national nuclear energy plans advance",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "B.Eng. Nuclear Engineering": {
    description: "Nuclear Engineering trains you to design and manage nuclear reactors, power systems and safety protocols — a highly specialized field currently ahead of Nigeria's actual nuclear infrastructure.",
    waecSubjects: ["Physics", "Mathematics", "Chemistry", "English Language"],
    jambCombination: ["Physics", "Mathematics", "Chemistry"],
    jobs: [
      {
        title: "Nuclear Engineer",
        tasks: ["Design and evaluate nuclear reactor and power systems", "Develop and enforce safety protocols", "Conduct research and testing on nuclear technologies"],
        skills: ["Advanced physics and engineering analysis", "Rigorous safety-first thinking", "Technical research and documentation"],
        advantages: ["Highly specialized, prestigious engineering discipline globally", "Strong salary potential in countries with established nuclear industries"],
        disadvantages: ["Nigeria does not yet have an operating commercial nuclear power plant, so local industry roles are genuinely scarce right now", "Extremely safety-critical work with serious consequences for error"],
        realityCheck: "This is an honest gap worth knowing before choosing this path: as a newly approved programme, Nuclear Engineering graduates in Nigeria currently have very few local nuclear-industry employers to go to — most realistic opportunities are in adjacent fields (general power engineering, research institutions) or require pursuing further study and work abroad where nuclear industries are established.",
        salary: { entry: "₦150k–300k/month in adjacent power engineering roles locally", mid: "₦400k–800k/month", senior: "Significantly higher internationally in established nuclear industries" },
        remoteWork: "Low",
        companies: ["Energy companies", "Government research labs", "Consultancies (mostly adjacent power engineering roles locally)"],
        steps: ["Complete a Nuclear Engineering degree", "Gain experience in general power/energy engineering roles locally", "Consider postgraduate study and international opportunities for specialized nuclear work"],
        growth: "Graduate Engineer → Power/Energy Engineer → Specialized Nuclear Engineer (often requires international experience)",
        futureDemand: "Currently very limited within Nigeria, contingent on national nuclear energy development plans materializing",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  // --- Trades & Vocational ---
  "Electrical Installation & Maintenance Works": {
    description: "Electrical Installation & Maintenance trains you in wiring, installation and repair of electrical systems in homes, offices and industrial settings — one of the most consistently in-demand trade skills.",
    entryPathways: ["Technical college (NABTEB/NTC)", "Vocational training center", "Apprenticeship under a licensed electrician", "Industrial Training Fund (ITF) programs"],
    jobs: [
      {
        title: "Electrician",
        tasks: ["Install wiring and electrical systems", "Diagnose and repair electrical faults", "Read circuit diagrams", "Ensure safety compliance"],
        skills: ["Circuit reading", "Safety protocols", "Manual dexterity", "Problem-solving"],
        advantages: ["Consistent local demand", "Can start a business early", "Practical, hands-on work"],
        disadvantages: ["Real physical risk (electric shock, falls)", "Irregular income if self-employed early on"],
        realityCheck: "Steady income usually comes after building a client base or joining an established contractor — the first 1-2 years are often the hardest financially.",
        salary: { entry: "₦50k–100k/month", mid: "₦150k–300k/month", senior: "₦350k+/month as a business owner" },
        remoteWork: "None — on-site work only",
        companies: ["Construction firms", "Facility management companies", "Self-employed/contracting"],
        steps: ["Enroll in technical college or apprenticeship (1-3 years)", "Obtain NABTEB certificate or trade test certification", "Work under a licensed electrician", "Get licensed to operate independently"],
        growth: "Electrician → Site Supervisor → Contractor/Business Owner",
        futureDemand: "Strong and stable, tied to ongoing construction and housing growth",
        automationRisk: "Low — physical installation work is hard to automate",
        verified: false
      },
      {
        title: "Industrial Electrical Technician",
        tasks: ["Maintain factory electrical systems", "Troubleshoot machinery electrical faults", "Perform preventive maintenance"],
        skills: ["Industrial equipment knowledge", "Troubleshooting", "PLC basics in modern factories"],
        advantages: ["Higher pay than residential work", "Structured employment with benefits"],
        disadvantages: ["Shift work is common", "Requires ongoing technical upskilling"],
        realityCheck: "Factories increasingly want technicians familiar with automated/PLC-controlled systems, not just manual wiring — upskilling matters here.",
        salary: { entry: "₦80k–150k/month", mid: "₦200k–400k/month", senior: "₦450k+/month" },
        remoteWork: "None",
        companies: ["Manufacturing plants", "Oil & gas facilities", "Food processing companies"],
        steps: ["Technical college or NTC certification", "Industrial attachment/internship", "Apply to manufacturing or industrial firms"],
        growth: "Technician → Senior Technician → Maintenance Supervisor",
        futureDemand: "Growing, especially in industrial and manufacturing hubs",
        automationRisk: "Low to moderate — automation increases need for technicians who can maintain automated systems",
        verified: false
      }
    ]
  },

  "Automobile Technology (Mechatronics)": {
    description: "Automobile Technology trains you in diagnosing, repairing and maintaining vehicles — increasingly blending traditional mechanic skills with electronics as cars get more computerized.",
    entryPathways: ["Technical college (NABTEB/NTC)", "Vocational training center", "Apprenticeship under an experienced mechanic", "Manufacturer-specific training programs (e.g. from car dealerships)"],
    jobs: [
      {
        title: "Auto Mechanic",
        tasks: ["Diagnose and repair vehicle mechanical issues", "Perform routine maintenance (oil changes, brakes, etc.)", "Test-drive vehicles to confirm repairs"],
        skills: ["Mechanical troubleshooting", "Hands-on repair skills", "Increasingly, basic diagnostic computer tools"],
        advantages: ["Steady, consistent demand — vehicles always need maintenance", "Can build an independent workshop/business over time"],
        disadvantages: ["Physically demanding work", "Income can be inconsistent for independent mechanics early on"],
        realityCheck: "Modern vehicles rely heavily on onboard computers now — mechanics who only know traditional mechanical repair are increasingly limited; learning basic vehicle electronics genuinely widens your opportunities and pay.",
        salary: { entry: "₦50k–100k/month", mid: "₦150k–300k/month", senior: "₦350k+/month as a workshop owner" },
        remoteWork: "None",
        companies: ["Auto repair shops", "Car dealerships", "Self-employed/workshop owner"],
        steps: ["Enroll in technical college or apprenticeship", "Obtain trade test certification", "Work under an experienced mechanic to build skill", "Consider manufacturer-specific training for higher-paying dealership roles"],
        growth: "Apprentice Mechanic → Mechanic → Workshop Supervisor → Workshop Owner",
        futureDemand: "Stable, tied to the ever-growing number of vehicles on the road",
        automationRisk: "Low — physical vehicle repair is hard to automate, though diagnostic work is increasingly tech-assisted",
        verified: false
      },
      {
        title: "Auto Electrician",
        tasks: ["Diagnose and repair vehicle electrical and electronic systems", "Install and service vehicle electronics (alarms, entertainment systems)", "Work with onboard diagnostic computers"],
        skills: ["Vehicle electronics knowledge", "Diagnostic tool proficiency", "Circuit troubleshooting"],
        advantages: ["Higher pay than general mechanic work due to specialization", "Growing demand as vehicles become more electronic"],
        disadvantages: ["Requires continuous learning as vehicle technology evolves", "Specialized diagnostic equipment can be a real upfront cost"],
        realityCheck: "This specialization pays noticeably better than general mechanic work precisely because fewer people have these skills — it's a genuinely good niche to build toward within the auto trade.",
        salary: { entry: "₦70k–140k/month", mid: "₦200k–380k/month", senior: "₦450k+/month" },
        remoteWork: "None",
        companies: ["Auto repair shops", "Car dealerships", "Self-employed/specialist workshop"],
        steps: ["Complete general auto mechanic training first", "Specialize in vehicle electronics through further training or apprenticeship", "Invest in diagnostic tools as you build a client base"],
        growth: "Auto Electrician → Senior Specialist → Workshop Owner",
        futureDemand: "Growing, as vehicles become increasingly electronic",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Welding & Fabrication Engineering": {
    description: "Welding & Fabrication trains you to join and shape metal for construction, manufacturing and repair work — a hands-on trade with strong, steady demand.",
    entryPathways: ["Technical college (NABTEB/NTC)", "Vocational training center", "Apprenticeship under an experienced welder/fabricator", "Industrial Training Fund (ITF) programs"],
    jobs: [
      {
        title: "Welder",
        tasks: ["Join metal parts using various welding techniques", "Read technical drawings and specifications", "Inspect welds for quality and safety"],
        skills: ["Welding technique proficiency (arc, MIG, TIG)", "Attention to detail and precision", "Understanding of metal properties"],
        advantages: ["Consistent demand across construction and manufacturing", "Can become self-employed with the right equipment"],
        disadvantages: ["Real physical risk (burns, fumes, eye damage) requiring strict safety practice", "Physically demanding work, often in uncomfortable positions"],
        realityCheck: "Getting certified in specific welding techniques (like TIG for higher-precision work) genuinely increases your pay ceiling — general welding skills alone cap your earning potential more than people expect.",
        salary: { entry: "₦50k–110k/month", mid: "₦150k–320k/month", senior: "₦400k+/month with specialized certification or own business" },
        remoteWork: "None",
        companies: ["Construction firms", "Manufacturing companies", "Self-employed/fabrication workshop"],
        steps: ["Enroll in technical college or apprenticeship", "Obtain trade test or welding certification", "Work under an experienced welder to build skill", "Consider specialized certification (TIG, pipe welding) for higher pay"],
        growth: "Apprentice Welder → Welder → Certified/Specialized Welder → Workshop Owner",
        futureDemand: "Strong and stable, tied to construction and manufacturing activity",
        automationRisk: "Low to moderate — robotic welding exists in large manufacturing, but most Nigerian welding work remains manual",
        verified: false
      },
      {
        title: "Fabrication Technician",
        tasks: ["Design and construct metal structures and components", "Cut, shape and assemble metal parts", "Work from technical drawings to produce custom pieces"],
        skills: ["Metal cutting and shaping techniques", "Technical drawing interpretation", "Precision measurement"],
        advantages: ["Creative, hands-on problem-solving work", "Strong demand for custom fabrication (gates, structures, equipment)"],
        disadvantages: ["Physically demanding, often involving heavy materials", "Workshop overhead costs can be significant for independent fabricators"],
        realityCheck: "Many successful fabricators combine welding skill with basic design/CAD knowledge to take on more complex, better-paying custom projects — pure manual skill alone limits the type of work you can take on.",
        salary: { entry: "₦55k–120k/month", mid: "₦160k–350k/month", senior: "₦450k+/month as an established workshop owner" },
        remoteWork: "None",
        companies: ["Fabrication workshops", "Construction firms", "Self-employed"],
        steps: ["Enroll in technical college or apprenticeship", "Obtain trade certification", "Build a portfolio of fabrication work", "Consider learning basic CAD for design-focused projects"],
        growth: "Apprentice → Fabrication Technician → Senior Fabricator → Workshop Owner",
        futureDemand: "Strong, tied to ongoing construction and custom manufacturing demand",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Fashion Design & Garment Making": {
    description: "Fashion Design & Garment Making trains you to design, cut and sew clothing — a trade with real entrepreneurial potential in Nigeria's growing fashion industry.",
    entryPathways: ["Vocational/fashion training institute", "Apprenticeship under an established tailor/designer", "Self-taught with practice, increasingly common via online tutorials"],
    jobs: [
      {
        title: "Fashion Designer",
        tasks: ["Design original clothing and accessories", "Select fabrics and oversee garment production", "Build and market a personal fashion brand"],
        skills: ["Design and sketching ability", "Fabric and pattern knowledge", "Business and marketing sense for building a brand"],
        advantages: ["Genuine entrepreneurial upside — Nigeria's fashion industry has real growth momentum", "Full creative control over your own brand"],
        disadvantages: ["Income is inconsistent early on, tied to sales and commissions", "Highly competitive, with many designers competing for the same customers"],
        realityCheck: "Most successful fashion designers spend years building a client base and reputation before consistent income — the design skill alone isn't enough; marketing yourself and delivering reliably matters just as much.",
        salary: { entry: "Highly variable — often ₦0-80k/month while building a client base", mid: "₦150k–400k/month", senior: "₦500k+/month for established designers, far higher for recognized brands" },
        remoteWork: "Moderate — design and marketing can be remote, sewing/production isn't",
        companies: ["Self-employed/own brand", "Fashion houses", "Textile companies"],
        steps: ["Learn design and sewing fundamentals through training or apprenticeship", "Build a portfolio of original designs", "Start small, sell to a local network, and grow through social media and referrals"],
        growth: "Apprentice → Designer → Established Brand Owner",
        futureDemand: "Strong, tied to Nigeria's growing fashion and creative economy",
        automationRisk: "Low — original design and tailoring are inherently human skills",
        verified: false
      },
      {
        title: "Tailor / Seamstress",
        tasks: ["Sew and construct garments to measurements", "Alter and repair clothing", "Follow patterns and client specifications precisely"],
        skills: ["Precise sewing and measurement skills", "Pattern-making", "Attention to detail"],
        advantages: ["Consistent, steady local demand for clothing services", "Can work independently or within a larger fashion business"],
        disadvantages: ["Can involve long hours during busy seasons (weddings, holidays)", "Income depends heavily on volume and reputation"],
        realityCheck: "Building a reliable reputation for fit and delivering on time is what actually drives repeat business here — skill alone doesn't guarantee steady income without that reliability.",
        salary: { entry: "₦40k–90k/month", mid: "₦120k–280k/month", senior: "₦350k+/month with an established client base or shop" },
        remoteWork: "None",
        companies: ["Self-employed/tailoring shop", "Fashion houses", "Garment factories"],
        steps: ["Learn sewing through apprenticeship or vocational training", "Practice and build speed and precision", "Build a local client base through referrals"],
        growth: "Apprentice → Tailor/Seamstress → Master Tailor → Shop Owner",
        futureDemand: "Stable, tied to ongoing local demand for custom and altered clothing",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Catering & Hotel Management": {
    description: "Catering & Hotel Management trains you in food service and hospitality operations — spanning cooking, event catering, and hotel/restaurant management.",
    entryPathways: ["Vocational/culinary training institute", "Hotel/hospitality management diploma programs", "Apprenticeship under an experienced chef or hotel professional"],
    jobs: [
      {
        title: "Chef / Caterer",
        tasks: ["Prepare and cook meals for restaurants or events", "Plan menus and manage food costs", "Oversee kitchen staff and food safety standards"],
        skills: ["Cooking technique and speed", "Menu planning", "Kitchen management under pressure"],
        advantages: ["Real entrepreneurial potential through independent catering", "Growing demand tied to events, restaurants and food delivery"],
        disadvantages: ["Physically demanding, with long hours especially around events", "Income for independent caterers can be inconsistent, tied to bookings"],
        realityCheck: "Independent catering businesses often take real time to build a reliable client base — most successful caterers started by building a reputation through word of mouth at smaller events before scaling up.",
        salary: { entry: "₦50k–100k/month", mid: "₦150k–350k/month", senior: "₦400k+/month, higher for established catering businesses" },
        remoteWork: "None",
        companies: ["Restaurants", "Hotels", "Self-employed/catering business", "Event companies"],
        steps: ["Learn culinary fundamentals through training or apprenticeship", "Gain experience working in a kitchen", "Build a client base for independent catering, or pursue restaurant/hotel employment"],
        growth: "Apprentice Chef → Chef → Head Chef → Catering Business Owner",
        futureDemand: "Strong, tied to the growing events and hospitality sector",
        automationRisk: "Low — food preparation remains fundamentally hands-on",
        verified: false
      },
      {
        title: "Hotel/Hospitality Manager",
        tasks: ["Oversee daily hotel or restaurant operations", "Manage staff and ensure guest satisfaction", "Handle budgets and business planning"],
        skills: ["Leadership and staff management", "Customer service excellence", "Operational and financial planning"],
        advantages: ["Structured career path with real growth into senior management", "Opportunities across hotels, restaurants and event venues"],
        disadvantages: ["Hours are often irregular, including weekends and holidays when the hospitality industry is busiest", "High-pressure role, directly responsible for guest experience"],
        realityCheck: "Most hotel managers start in front-line roles (front desk, food service) before moving into management — the practical, ground-level experience shapes how well you can manage a team later.",
        salary: { entry: "₦80k–160k/month", mid: "₦200k–450k/month", senior: "₦550k+/month at larger hotels or resorts" },
        remoteWork: "Low — hospitality management is inherently on-site",
        companies: ["Hotels", "Resorts", "Restaurants", "Event venues"],
        steps: ["Complete a hospitality management program or gain front-line experience", "Work through front-line hospitality roles to build practical knowledge", "Move into supervisory and then management positions"],
        growth: "Front Desk/Service Staff → Supervisor → Hotel Manager → General Manager",
        futureDemand: "Growing, tied to Nigeria's expanding hospitality and tourism sector",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Plumbing": {
    description: "Plumbing trains you to install and repair water, drainage and gas systems — a consistently needed trade skill in both residential and commercial buildings.",
    entryPathways: ["Technical college (NABTEB/NTC)", "Vocational training center", "Apprenticeship under an experienced plumber"],
    jobs: [
      {
        title: "Plumber",
        tasks: ["Install and repair water supply and drainage systems", "Diagnose and fix leaks and blockages", "Read building plans for plumbing layouts"],
        skills: ["Pipefitting and installation techniques", "Problem diagnosis", "Physical stamina for tight or awkward workspaces"],
        advantages: ["Consistent demand — plumbing issues never fully go away", "Real potential to build an independent business"],
        disadvantages: ["Physically demanding, sometimes unpleasant working conditions", "Emergency call-outs can mean unpredictable hours"],
        realityCheck: "Reputation matters enormously in this trade — plumbers who deliver reliable, honest work tend to get consistent referral business, while those who don't struggle to build a client base regardless of technical skill.",
        salary: { entry: "₦45k–90k/month", mid: "₦130k–280k/month", senior: "₦350k+/month as an established independent plumber" },
        remoteWork: "None",
        companies: ["Construction firms", "Facility management companies", "Self-employed/contracting"],
        steps: ["Enroll in technical college or apprenticeship", "Obtain trade test certification", "Work under an experienced plumber to build skill and reputation", "Build an independent client base over time"],
        growth: "Apprentice Plumber → Plumber → Master Plumber → Contractor/Business Owner",
        futureDemand: "Strong and stable, tied to ongoing construction and housing needs",
        automationRisk: "Very low",
        verified: false
      }
    ]
  },

  "Carpentry": {
    description: "Carpentry trains you to construct and repair wooden structures and furniture — a versatile trade spanning construction sites and independent furniture-making.",
    entryPathways: ["Technical college (NABTEB/NTC)", "Vocational training center", "Apprenticeship under an experienced carpenter"],
    jobs: [
      {
        title: "Carpenter / Furniture Maker",
        tasks: ["Construct and install wooden structures or furniture", "Measure, cut and shape wood accurately", "Read designs and specifications for custom work"],
        skills: ["Precision measurement and cutting", "Tool proficiency (hand and power tools)", "Design sense for furniture work"],
        advantages: ["Genuine creative and hands-on satisfaction, especially in furniture making", "Real business potential — from construction carpentry to a custom furniture brand"],
        disadvantages: ["Physically demanding work, often standing for long hours", "Custom furniture work can mean inconsistent income tied to commissions"],
        realityCheck: "Construction-site carpentry tends to offer more consistent pay early on, while custom furniture-making offers higher ceiling income but takes longer to build a reputation and client base — worth knowing which path you're aiming for.",
        salary: { entry: "₦45k–90k/month", mid: "₦140k–300k/month", senior: "₦400k+/month for established furniture makers or contractors" },
        remoteWork: "None",
        companies: ["Construction firms", "Furniture workshops", "Self-employed"],
        steps: ["Enroll in technical college or apprenticeship", "Obtain trade certification", "Build practical skill under an experienced carpenter", "Decide between construction carpentry or specializing in furniture-making"],
        growth: "Apprentice → Carpenter → Master Carpenter → Workshop/Business Owner",
        futureDemand: "Stable, tied to ongoing construction and furniture demand",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Painting & Decorating": {
    description: "Painting & Decorating trains you in surface preparation, painting and interior finishing — a low-barrier-to-entry trade with steady demand tied to construction and renovation.",
    entryPathways: ["Vocational training center", "Apprenticeship under an experienced painter/decorator", "Self-taught with practice, common in this trade"],
    jobs: [
      {
        title: "Painter / Decorator",
        tasks: ["Prepare surfaces for painting", "Apply paint and finishes to buildings", "Advise clients on color and finish choices"],
        skills: ["Precision and neatness", "Color and finish knowledge", "Physical stamina for extended standing/reaching work"],
        advantages: ["Relatively low cost to enter compared to other trades", "Consistent demand tied to construction and renovation"],
        disadvantages: ["Exposure to paint fumes requires safety awareness", "Income can fluctuate with the construction/renovation cycle"],
        realityCheck: "This is one of the more accessible trades to start in, but standing out and earning well long-term usually means building genuine neatness and reliability that generates repeat referrals — not just being able to apply paint.",
        salary: { entry: "₦35k–80k/month", mid: "₦100k–220k/month", senior: "₦280k+/month as an established contractor with a team" },
        remoteWork: "None",
        companies: ["Construction firms", "Property management companies", "Self-employed"],
        steps: ["Learn through apprenticeship or self-directed practice", "Build a portfolio of completed work", "Build a client base through referrals and visible quality work"],
        growth: "Apprentice → Painter → Lead Painter → Contractor/Business Owner",
        futureDemand: "Stable, tied to construction and renovation activity",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Hairdressing/Cosmetology": {
    description: "Hairdressing/Cosmetology trains you in hair styling, treatment and beauty services — a trade with strong entrepreneurial potential and consistent local demand.",
    entryPathways: ["Vocational/beauty training institute", "Apprenticeship under an experienced hairdresser/stylist", "Self-taught with practice, increasingly common via online tutorials"],
    jobs: [
      {
        title: "Hairstylist / Cosmetologist",
        tasks: ["Style, cut and treat hair", "Provide beauty services (makeup, skincare, nails depending on specialization)", "Advise clients on hair and beauty care"],
        skills: ["Technical styling skill", "Creativity and trend awareness", "Client relationship and customer service"],
        advantages: ["Strong entrepreneurial potential — many stylists run their own salons", "Consistent, steady demand across all communities"],
        disadvantages: ["Physically demanding, involving long hours standing", "Highly competitive, especially in urban areas with many salons"],
        realityCheck: "Building a loyal client base is what actually drives income here — most successful stylists spend real time in the early years building trust and word-of-mouth reputation before earning consistently well.",
        salary: { entry: "₦40k–90k/month", mid: "₦120k–280k/month", senior: "₦350k+/month for an established salon owner" },
        remoteWork: "None — the work is inherently hands-on and in-person",
        companies: ["Salons", "Self-employed/own salon", "Beauty spas"],
        steps: ["Learn through training institute or apprenticeship", "Build technical skill and a personal style/specialty", "Build a client base and consider opening an independent salon over time"],
        growth: "Apprentice → Stylist → Senior Stylist → Salon Owner",
        futureDemand: "Strong and steady, tied to consistent local demand",
        automationRisk: "Very low",
        verified: false
      }
    ]
  },

  "Barbing": {
    description: "Barbing trains you in men's hair grooming and styling — a low-barrier trade with fast, consistent local demand and strong self-employment potential.",
    entryPathways: ["Vocational/barbing training academy", "Apprenticeship under an experienced barber", "Self-taught with practice"],
    jobs: [
      {
        title: "Barber",
        tasks: ["Cut and style men's hair", "Trim beards and provide grooming services", "Maintain a clean, professional shop environment"],
        skills: ["Precise cutting technique", "Speed combined with consistency", "Customer service and rapport-building"],
        advantages: ["Relatively fast to learn and start earning compared to many other trades", "Strong self-employment potential with relatively low startup costs"],
        disadvantages: ["Physically demanding, standing for long hours", "Highly saturated market in many urban areas, meaning real competition"],
        realityCheck: "This trade has a genuinely low barrier to entry, which means it's also genuinely competitive — building a distinct reputation (speed, precision, atmosphere) matters more here than in less saturated trades.",
        salary: { entry: "₦35k–80k/month", mid: "₦100k–220k/month", senior: "₦280k+/month for an established shop owner with multiple barbers" },
        remoteWork: "None",
        companies: ["Barbershops", "Self-employed/own shop"],
        steps: ["Learn through training academy or apprenticeship", "Practice consistently to build speed and precision", "Build a loyal client base, then consider opening your own shop"],
        growth: "Apprentice Barber → Barber → Senior Barber → Shop Owner",
        futureDemand: "Strong and consistent, tied to ongoing local demand",
        automationRisk: "Very low",
        verified: false
      }
    ]
  },

  "Baking & Confectionery": {
    description: "Baking & Confectionery trains you in bread, pastry and cake-making — a trade with genuine entrepreneurial upside, especially around events like weddings and parties.",
    entryPathways: ["Vocational/culinary training institute", "Apprenticeship under an experienced baker", "Self-taught with practice, common via online tutorials and short courses"],
    jobs: [
      {
        title: "Baker / Confectioner",
        tasks: ["Bake bread, pastries and cakes", "Design and decorate custom cakes for events", "Manage ingredient costs and production planning"],
        skills: ["Baking technique and consistency", "Cake decoration and design", "Basic business and order management"],
        advantages: ["Real entrepreneurial potential, especially with custom event cakes", "Can start small from home with relatively low startup cost"],
        disadvantages: ["Physically demanding, often involving early mornings or late nights around orders", "Income can be seasonal, spiking around holidays and event seasons"],
        realityCheck: "Custom cake decoration pays considerably more than everyday bread and pastry sales — many bakers build their real income around event cakes (weddings, birthdays) rather than daily bread sales alone.",
        salary: { entry: "₦40k–90k/month", mid: "₦120k–280k/month", senior: "₦350k+/month for an established bakery or in-demand cake designer" },
        remoteWork: "Low — production is hands-on, though marketing and orders can be managed remotely",
        companies: ["Bakeries", "Self-employed/home bakery", "Hotels and event catering companies"],
        steps: ["Learn through training institute or apprenticeship", "Practice and build a portfolio of baked goods, especially decorated cakes", "Build a client base through social media and word of mouth"],
        growth: "Apprentice → Baker → Specialist Cake Designer → Bakery Owner",
        futureDemand: "Strong, tied to ongoing demand for baked goods and celebration cakes",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Photography": {
    description: "Photography trains you in visual storytelling through the camera — spanning events, portraits, commercial work, and increasingly, social media content.",
    entryPathways: ["Vocational/photography training academy", "Apprenticeship/mentorship under an established photographer", "Self-taught through practice and online resources, common in this field"],
    jobs: [
      {
        title: "Photographer",
        tasks: ["Capture photos for events, portraits, or commercial clients", "Edit and retouch images", "Manage client bookings and deliverables"],
        skills: ["Technical camera and lighting knowledge", "Photo editing software (Lightroom, Photoshop)", "Creative eye and composition sense"],
        advantages: ["Genuine creative fulfillment combined with real entrepreneurial potential", "Growing demand tied to social media and event culture"],
        disadvantages: ["Highly competitive field with many self-taught entrants", "Equipment costs (cameras, lenses, editing software) are a real upfront investment"],
        realityCheck: "Technical skill alone doesn't guarantee income here — marketing yourself, building a strong portfolio, and delivering reliably on event days is what actually converts interest into paying clients.",
        salary: { entry: "Highly variable — often ₦0-80k/month while building a portfolio and clientele", mid: "₦150k–400k/month", senior: "₦500k+/month for established event or commercial photographers" },
        remoteWork: "Moderate — shooting is in-person, editing and business can be remote",
        companies: ["Self-employed/freelance", "Event companies", "Media/advertising agencies"],
        steps: ["Learn photography fundamentals through training, mentorship, or self-study", "Invest gradually in equipment as you build income", "Build a portfolio and client base through social media and referrals"],
        growth: "Assistant/Apprentice → Photographer → Specialist (events, commercial, etc.) → Studio Owner",
        futureDemand: "Strong, tied to growing event culture and social media content demand",
        automationRisk: "Low to moderate — AI editing tools assist, but original shooting and creative direction stay human",
        verified: false
      }
    ]
  },

  "Phone/Computer Repair": {
    description: "Phone/Computer Repair trains you to diagnose and fix hardware and software issues in mobile devices and computers — a practical tech trade with consistently growing demand.",
    entryPathways: ["Vocational/tech repair training center", "Apprenticeship under an experienced repair technician", "Self-taught through online tutorials and hands-on practice"],
    jobs: [
      {
        title: "Phone/Computer Repair Technician",
        tasks: ["Diagnose hardware and software issues", "Repair or replace faulty components", "Advise customers on device maintenance and issues"],
        skills: ["Hardware troubleshooting and repair", "Basic software/OS knowledge", "Precision handling of small components"],
        advantages: ["Consistently growing demand as device ownership increases", "Relatively low startup cost to begin independent repair work"],
        disadvantages: ["Requires continuous learning as devices and technology change quickly", "Counterfeit or low-quality replacement parts in the market can affect repair reliability and reputation"],
        realityCheck: "Building trust matters enormously in this trade — customers are often wary of repair shops after bad past experiences, so reliability and honesty about what can and can't be fixed genuinely drives repeat business.",
        salary: { entry: "₦40k–90k/month", mid: "₦120k–280k/month", senior: "₦350k+/month for an established shop with a strong reputation" },
        remoteWork: "Low — hands-on repair work, though some diagnostic consulting can be remote",
        companies: ["Repair shops", "Electronics retailers", "Self-employed/own shop"],
        steps: ["Learn through training center, apprenticeship, or self-study", "Practice on real devices to build diagnostic speed and accuracy", "Build a reputation for reliable, honest repair work"],
        growth: "Apprentice Technician → Repair Technician → Senior Technician → Shop Owner",
        futureDemand: "Strong and growing, tied to increasing device ownership",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Interior Decoration": {
    description: "Interior Decoration trains you to style and furnish living and working spaces — a creative trade with growing demand as more people invest in home and office aesthetics.",
    entryPathways: ["Vocational/interior design training institute", "Apprenticeship/mentorship under an established decorator", "Self-taught through practice and building a portfolio"],
    jobs: [
      {
        title: "Interior Decorator",
        tasks: ["Plan and style interior spaces for clients", "Select furniture, colors and decor elements", "Coordinate with vendors and contractors to execute designs"],
        skills: ["Design sense and spatial awareness", "Client communication and vision translation", "Vendor and budget coordination"],
        advantages: ["Genuine creative fulfillment with visible, satisfying results", "Growing demand as home and office aesthetics become more valued"],
        disadvantages: ["Income is often inconsistent, tied to project bookings", "Client taste and budget mismatches can create real friction"],
        realityCheck: "A strong portfolio of completed projects (even small ones done for family or friends initially) matters more for landing paying clients than certifications alone — this is a very portfolio-driven field.",
        salary: { entry: "Highly variable — often ₦0-80k/month while building a portfolio", mid: "₦150k–350k/month", senior: "₦450k+/month for established decorators with a strong client base" },
        remoteWork: "Moderate — planning and sourcing can be remote, installation isn't",
        companies: ["Self-employed/freelance", "Interior design firms", "Furniture and decor retailers"],
        steps: ["Learn through training institute or self-directed study", "Build a portfolio through small projects, even informal ones initially", "Market through social media and referrals to build a client base"],
        growth: "Assistant → Interior Decorator → Senior Decorator → Design Studio Owner",
        futureDemand: "Growing, tied to rising investment in home and office aesthetics",
        automationRisk: "Low",
        verified: false
      }
    ]
  },

  "Event Planning": {
    description: "Event Planning trains you to organize and coordinate events — weddings, parties, corporate functions — managing logistics so clients don't have to.",
    entryPathways: ["Vocational/event management training program", "Apprenticeship/internship under an established event planner", "Self-taught through practice, often starting with personal or family events"],
    jobs: [
      {
        title: "Event Planner",
        tasks: ["Coordinate all logistics for events (venue, vendors, timeline)", "Manage client budgets and expectations", "Oversee event execution on the day"],
        skills: ["Organization and multitasking under pressure", "Vendor negotiation and relationship management", "Calm problem-solving when things go wrong on the day"],
        advantages: ["Genuine entrepreneurial potential, especially in Nigeria's active wedding and events culture", "Varied, dynamic work — no two events are quite the same"],
        disadvantages: ["High-pressure work, especially on event days when things can go wrong", "Income is inconsistent, tied to bookings and often seasonal (wedding season, holidays)"],
        realityCheck: "Reliable vendor relationships are often what actually determine whether an event goes smoothly — new planners without an established vendor network typically face a steeper, more stressful learning curve in their first year or two.",
        salary: { entry: "Highly variable — often ₦0-80k/month while building a client base", mid: "₦150k–400k/month", senior: "₦500k+/month for established planners with a strong reputation" },
        remoteWork: "Moderate — planning and coordination can be remote, execution days aren't",
        companies: ["Self-employed/own event planning business", "Event companies", "Hotels and venues (in-house event roles)"],
        steps: ["Learn through training program or hands-on experience (even starting with family/friend events)", "Build a network of reliable vendors (caterers, decorators, venues)", "Build a portfolio and client base through successful events and referrals"],
        growth: "Assistant Planner → Event Planner → Senior Planner → Event Company Owner",
        futureDemand: "Strong, tied to Nigeria's active events and celebration culture",
        automationRisk: "Very low",
        verified: false
      }
    ]
  },

  // --- Uniformed & Public Services ---
  "Nigerian Armed Forces (Army/Navy/Air Force)": {
    description: "The Armed Forces offer structured, disciplined careers defending national security — with two very different entry tracks depending on your education level and goals.",
    entryPathways: ["Direct recruitment as a soldier/rating/airman after secondary school (SSCE)", "Nigerian Defence Academy (NDA) for officer cadre entry after secondary school", "Direct Short Service Commission for university graduates seeking officer rank"],
    jobs: [
      {
        title: "Soldier / Rating / Airman (Non-Commissioned)",
        tasks: ["Undergo military training and combat readiness drills", "Carry out assigned operational and support duties", "Maintain equipment and follow command structure"],
        skills: ["Physical fitness and discipline", "Ability to follow orders under pressure", "Teamwork in high-stress situations"],
        advantages: ["Genuine job security and structured career progression", "Access to further training, education, and benefits during service"],
        disadvantages: ["Real physical risk depending on deployment, including combat exposure", "Strict discipline and limited personal freedom, especially early in service"],
        realityCheck: "Recruitment is genuinely competitive and involves physical fitness tests, medical screening, and sometimes long waiting periods between application stages — patience through the process matters as much as fitness.",
        salary: { entry: "₦50k–100k/month at entry rank, plus allowances and benefits", mid: "₦120k–250k/month with rank progression", senior: "₦300k+/month at senior non-commissioned ranks" },
        remoteWork: "None",
        companies: ["Nigerian Army", "Nigerian Navy", "Nigerian Air Force"],
        steps: ["Meet age, education (SSCE) and physical fitness requirements", "Apply during official recruitment windows", "Pass screening, medical tests, and training"],
        growth: "Recruit → Private/Rating → Corporal/Leading Rating → Sergeant and above",
        futureDemand: "Stable, tied to ongoing national defense staffing needs",
        automationRisk: "Very low",
        verified: false
      },
      {
        title: "Commissioned Officer",
        tasks: ["Lead and command military personnel", "Plan and oversee operations or specialized units", "Manage strategic and administrative responsibilities"],
        skills: ["Leadership and command ability", "Strategic and tactical thinking", "Strong physical and mental resilience"],
        advantages: ["Higher rank, pay and responsibility than non-commissioned roles", "Real leadership development and structured career path"],
        disadvantages: ["Genuinely demanding training (especially at NDA), both physically and academically", "High responsibility for the safety of personnel under your command"],
        realityCheck: "NDA entry is highly competitive and academically rigorous, not just physically demanding — it functions much like a top university admission process combined with military training.",
        salary: { entry: "₦150k–300k/month as a junior officer, plus allowances", mid: "₦350k–700k/month", senior: "₦900k+/month at senior officer ranks" },
        remoteWork: "None",
        companies: ["Nigerian Army", "Nigerian Navy", "Nigerian Air Force"],
        steps: ["Apply to the Nigerian Defence Academy after secondary school, or apply for Direct Short Service Commission as a graduate", "Complete rigorous officer training", "Begin service as a junior officer and progress through ranks"],
        growth: "Second Lieutenant → Captain → Major → Colonel → General",
        futureDemand: "Stable, tied to ongoing national defense leadership needs",
        automationRisk: "Very low",
        verified: false
      }
    ]
  },

  "Nigeria Police Force": {
    description: "The Police Force trains you in law enforcement and public order — with entry routes for both secondary school leavers and university graduates.",
    entryPathways: ["Direct recruitment as a Police Constable after secondary school (SSCE)", "Nigeria Police Academy for degree-level officer cadre entry", "Cadet ASP entry for university graduates seeking officer rank"],
    jobs: [
      {
        title: "Police Constable",
        tasks: ["Patrol assigned areas to maintain public order", "Respond to incidents and emergencies", "Investigate minor crimes and support senior officers"],
        skills: ["Physical fitness", "Sound judgment under pressure", "Basic knowledge of law and procedure"],
        advantages: ["Stable government employment with defined progression", "Direct role in community safety"],
        disadvantages: ["Genuinely demanding and sometimes dangerous work", "Public perception of the police in Nigeria can add real reputational and morale challenges to the role"],
        realityCheck: "It's worth being honest that policing in Nigeria carries real public trust challenges — officers who take the work seriously often navigate both the job's inherent risks and public skepticism, which isn't an easy combination.",
        salary: { entry: "₦50k–90k/month plus allowances", mid: "₦110k–220k/month with rank progression", senior: "₦280k+/month at senior constabulary ranks" },
        remoteWork: "None",
        companies: ["Nigeria Police Force"],
        steps: ["Meet age, education (SSCE) and fitness requirements", "Apply during official recruitment windows", "Pass screening, medical tests, and training at a police college"],
        growth: "Recruit Constable → Constable → Corporal → Sergeant and above",
        futureDemand: "Stable, tied to ongoing public safety staffing needs",
        automationRisk: "Very low",
        verified: false
      },
      {
        title: "Police Officer (Commissioned, via degree entry)",
        tasks: ["Lead and supervise police personnel", "Manage investigations and operational strategy", "Oversee administrative and community policing initiatives"],
        skills: ["Leadership and management", "Investigative and analytical thinking", "Strong communication with both personnel and the public"],
        advantages: ["Higher rank, pay, and decision-making authority than constable roles", "Real opportunity to shape policing strategy and reform at a local level"],
        disadvantages: ["High responsibility, particularly around accountability for units under your command", "Navigating institutional and resource challenges within the force can be genuinely frustrating"],
        realityCheck: "Cadet ASP and Police Academy entry are competitive routes, and officers entering this way often face the added challenge of earning respect and authority within an institution that has its own established culture and hierarchy.",
        salary: { entry: "₦120k–220k/month as a junior officer, plus allowances", mid: "₦280k–550k/month", senior: "₦700k+/month at senior ranks" },
        remoteWork: "None",
        companies: ["Nigeria Police Force"],
        steps: ["Apply to the Nigeria Police Academy after secondary school, or apply for Cadet ASP entry as a graduate", "Complete officer training", "Begin service and progress through ranks"],
        growth: "Cadet ASP → DSP → ACP → Commissioner of Police",
        futureDemand: "Stable, tied to ongoing law enforcement leadership needs",
        automationRisk: "Very low",
        verified: false
      }
    ]
  },

  "Nigeria Customs Service": {
    description: "The Customs Service trains you in trade regulation, border control and revenue collection — a structured paramilitary career with real involvement in Nigeria's economy.",
    entryPathways: ["Direct recruitment for junior cadre after secondary school (SSCE)", "Superintendent cadre entry for university graduates through official recruitment exercises"],
    jobs: [
      {
        title: "Customs Officer",
        tasks: ["Inspect goods and enforce import/export regulations", "Collect duties and prevent smuggling", "Patrol borders and points of entry"],
        skills: ["Attention to detail", "Integrity under pressure — the role involves real temptation for corruption that must be resisted", "Knowledge of trade and customs law"],
        advantages: ["Stable government employment with structured progression", "Direct role in national trade regulation and revenue"],
        disadvantages: ["Can involve exposure to bribery attempts and corruption pressure, which requires real ethical discipline", "Postings can mean relocation to border areas away from home"],
        realityCheck: "This role carries genuine ethical weight — officers who maintain integrity despite bribery pressure build long, respected careers, while those who don't risk serious professional and legal consequences.",
        salary: { entry: "₦60k–110k/month plus allowances for junior cadre", mid: "₦150k–300k/month for superintendent cadre and above", senior: "₦400k+/month at senior ranks" },
        remoteWork: "None",
        companies: ["Nigeria Customs Service"],
        steps: ["Meet age, education and fitness requirements", "Apply during official recruitment exercises (junior cadre with SSCE, superintendent cadre with a degree)", "Pass screening, medical tests, and training"],
        growth: "Junior Officer → Customs Officer → Superintendent → Comptroller",
        futureDemand: "Stable, tied to ongoing trade and border control needs",
        automationRisk: "Low to moderate — some processes are digitizing, but enforcement work stays human",
        verified: false
      }
    ]
  },

  "Nigeria Immigration Service": {
    description: "The Immigration Service trains you in border control, passport administration and migration enforcement — a structured paramilitary career tied directly to Nigeria's borders and travel documentation.",
    entryPathways: ["Direct recruitment for junior cadre after secondary school (SSCE)", "Superintendent cadre entry for university graduates through official recruitment exercises"],
    jobs: [
      {
        title: "Immigration Officer",
        tasks: ["Process passports and travel documents", "Monitor and control border entry points", "Investigate immigration and visa violations"],
        skills: ["Attention to detail", "Knowledge of immigration law and procedure", "Composure when dealing with the public under pressure"],
        advantages: ["Stable government employment with structured progression", "Direct involvement in national security and international travel systems"],
        disadvantages: ["Postings can mean relocation to border areas or busy passport offices", "Dealing with frustrated members of the public (e.g. over passport delays) is a routine part of the job"],
        realityCheck: "Passport processing delays are a widely known public frustration in Nigeria — officers in this role often have to navigate public complaints about systemic backlogs that aren't fully within their individual control.",
        salary: { entry: "₦60k–110k/month plus allowances for junior cadre", mid: "₦150k–300k/month for superintendent cadre and above", senior: "₦400k+/month at senior ranks" },
        remoteWork: "None",
        companies: ["Nigeria Immigration Service"],
        steps: ["Meet age, education and fitness requirements", "Apply during official recruitment exercises (junior cadre with SSCE, superintendent cadre with a degree)", "Pass screening, medical tests, and training"],
        growth: "Junior Officer → Immigration Officer → Superintendent → Comptroller",
        futureDemand: "Stable, tied to ongoing border control and travel document administration needs",
        automationRisk: "Low to moderate — passport systems are digitizing, but enforcement and verification work stays human",
        verified: false
      }
    ]
  },

  "Nigeria Security and Civil Defence Corps (NSCDC)": {
    description: "The Civil Defence Corps trains you in internal security, infrastructure protection and disaster response — a paramilitary career focused on protecting critical infrastructure and civilians.",
    entryPathways: ["Direct recruitment for junior cadre after secondary school (SSCE)", "Assistant Superintendent cadre entry for university graduates through official recruitment exercises"],
    jobs: [
      {
        title: "Civil Defence Officer",
        tasks: ["Protect critical infrastructure (pipelines, power installations)", "Respond to civil emergencies and disasters", "Support community safety and crime prevention initiatives"],
        skills: ["Physical fitness and alertness", "Sound judgment during emergencies", "Basic knowledge of security and disaster response procedures"],
        advantages: ["Stable government employment with structured progression", "Meaningful role in protecting communities and national infrastructure"],
        disadvantages: ["Can involve real physical risk, especially in infrastructure protection roles (e.g. pipeline vandalism hotspots)", "Emergency response work means unpredictable hours"],
        realityCheck: "This is a newer paramilitary agency compared to the Police or Customs, which means its structure and public recognition are still maturing — worth going in with realistic expectations about institutional resources and support.",
        salary: { entry: "₦55k–100k/month plus allowances for junior cadre", mid: "₦130k–260k/month for officer cadre and above", senior: "₦350k+/month at senior ranks" },
        remoteWork: "None",
        companies: ["Nigeria Security and Civil Defence Corps"],
        steps: ["Meet age, education and fitness requirements", "Apply during official recruitment exercises (junior cadre with SSCE, ASC cadre with a degree)", "Pass screening, medical tests, and training"],
        growth: "Junior Officer → Civil Defence Officer → Assistant Superintendent → Commandant",
        futureDemand: "Growing, tied to increasing focus on infrastructure protection and community security",
        automationRisk: "Very low",
        verified: false
      }
    ]
  },

  // --- More Healthcare Specializations ---
  "Medical Laboratory Science": {
    description: "Medical Laboratory Science trains you to conduct diagnostic tests on blood, tissue and other samples — the behind-the-scenes work that makes most medical diagnoses possible.",
    waecSubjects: ["English Language", "Biology", "Chemistry", "Physics or Mathematics"],
    jambCombination: ["Biology", "Chemistry", "Physics"],
    jobs: [
      {
        title: "Medical Laboratory Scientist",
        tasks: ["Analyze blood, urine, and tissue samples", "Perform diagnostic tests (e.g. blood counts, cultures, biopsies)", "Ensure lab quality control and accurate reporting"],
        skills: ["Precise lab technique", "Attention to detail — results directly affect patient diagnosis and treatment", "Understanding of infection control protocols"],
        advantages: ["Essential, steady demand — every hospital and clinic needs lab services", "A specialized, licensed profession with real earning stability"],
        disadvantages: ["Involves handling potentially infectious samples, requiring strict safety discipline", "Can be repetitive, high-volume work in busy labs"],
        realityCheck: "This work happens almost entirely behind the scenes — if you're drawn to medicine specifically for direct patient interaction, this is a meaningfully different day-to-day from clinical roles like nursing or being a doctor.",
        salary: { entry: "₦100k–180k/month", mid: "₦220k–420k/month", senior: "₦500k+/month as a senior scientist or lab manager" },
        remoteWork: "None — lab presence is required",
        companies: ["Hospitals", "Diagnostic laboratories", "Research institutions"],
        steps: ["Complete a Medical Laboratory Science degree", "Complete a mandatory internship year", "Register with the Medical Laboratory Science Council of Nigeria (MLSCN)"],
        growth: "Lab Scientist → Senior Scientist → Chief Medical Laboratory Scientist → Lab Director",
        futureDemand: "Stable and essential, tied directly to overall healthcare demand",
        automationRisk: "Moderate — some testing is increasingly automated, but sample handling and quality oversight stay human",
        verified: false
      }
    ]
  },

  "Radiography": {
    description: "Radiography trains you to operate imaging technology (X-rays, CT, MRI) used to diagnose and monitor medical conditions — a specialized, technically demanding healthcare profession.",
    waecSubjects: ["English Language", "Biology", "Physics", "Chemistry or Mathematics"],
    jambCombination: ["Physics", "Chemistry", "Biology"],
    jobs: [
      {
        title: "Radiographer",
        tasks: ["Operate imaging equipment (X-ray, CT, MRI, ultrasound)", "Position patients correctly for accurate imaging", "Work with radiologists to ensure quality diagnostic images"],
        skills: ["Technical equipment operation", "Precision and attention to safety protocols (radiation exposure control)", "Clear communication with often anxious patients"],
        advantages: ["Specialized, well-respected role within healthcare", "Growing demand as diagnostic imaging becomes more central to modern medicine"],
        disadvantages: ["Requires strict, ongoing radiation safety discipline — a real occupational health consideration", "Equipment in some facilities may be older or less well-maintained than ideal"],
        realityCheck: "Radiation safety isn't just training-year theory — it's a genuine, career-long occupational consideration that radiographers manage through protective equipment and exposure monitoring throughout their working life.",
        salary: { entry: "₦110k–200k/month", mid: "₦250k–450k/month", senior: "₦550k+/month as a senior or specialist radiographer" },
        remoteWork: "None",
        companies: ["Hospitals", "Diagnostic imaging centers", "Private radiology clinics"],
        steps: ["Complete a Radiography degree", "Complete a mandatory internship year", "Register with the Radiographers Registration Board of Nigeria"],
        growth: "Radiographer → Senior Radiographer → Chief Radiographer → Imaging Department Head",
        futureDemand: "Growing, as diagnostic imaging technology and demand both expand",
        automationRisk: "Low to moderate — AI-assisted image analysis is emerging, but equipment operation and patient care stay human",
        verified: false
      }
    ]
  },

  "Physiotherapy": {
    description: "Physiotherapy trains you to help patients recover movement and manage pain through physical rehabilitation — a hands-on, patient-facing healthcare profession.",
    waecSubjects: ["English Language", "Biology", "Chemistry", "Physics"],
    jambCombination: ["Biology", "Chemistry", "Physics"],
    jobs: [
      {
        title: "Physiotherapist",
        tasks: ["Assess patients' physical function and mobility", "Design and guide rehabilitation exercise programs", "Treat injuries, post-surgical recovery, and chronic conditions"],
        skills: ["Hands-on treatment technique", "Patience and strong interpersonal skills — recovery is often slow and requires encouragement", "Understanding of anatomy and movement science"],
        advantages: ["Deeply meaningful work watching patients regain function over time", "Growing demand as awareness of rehabilitation medicine increases"],
        disadvantages: ["Physically demanding — a lot of the work involves hands-on physical assistance", "Progress with patients can be slow, requiring real patience and emotional resilience"],
        realityCheck: "Patient recovery timelines are often longer and less linear than people expect going in — physiotherapists who thrive in this field tend to find genuine satisfaction in incremental progress, not just dramatic recoveries.",
        salary: { entry: "₦100k–190k/month", mid: "₦230k–430k/month", senior: "₦500k+/month, more in private practice" },
        remoteWork: "Low — hands-on treatment is inherently in-person, though some consultation can be remote",
        companies: ["Hospitals", "Rehabilitation centers", "Private practice", "Sports clubs"],
        steps: ["Complete a Physiotherapy degree", "Complete a mandatory internship year", "Register with the Medical Rehabilitation Therapists Board of Nigeria"],
        growth: "Physiotherapist → Senior Physiotherapist → Clinical Lead → Private Practice Owner",
        futureDemand: "Growing, tied to increasing awareness of rehabilitation and sports medicine",
        automationRisk: "Very low — hands-on treatment is fundamentally human work",
        verified: false
      }
    ]
  },

  // --- Digital & Creative Economy ---
  "Digital Marketing": {
    description: "Digital Marketing trains you to promote products and brands online — SEO, paid ads, email, and content strategy — one of the most accessible entry points into the digital economy.",
    entryPathways: ["Online courses and certifications (Google, Meta, HubSpot are widely recognized)", "Self-taught through practice and free resources", "Bootcamps and short in-person training programs"],
    jobs: [
      {
        title: "Digital Marketer",
        tasks: ["Plan and run online advertising campaigns", "Optimize content for search engines (SEO)", "Analyze campaign performance data and adjust strategy"],
        skills: ["Understanding of ad platforms (Meta Ads, Google Ads)", "Basic data analysis", "Content and copywriting sense"],
        advantages: ["Low barrier to entry — genuinely learnable through free/low-cost resources", "High remote and freelance potential"],
        disadvantages: ["Crowded field with a lot of self-taught competition", "Platforms and algorithms change frequently, requiring continuous learning"],
        realityCheck: "A certificate alone rarely gets you hired or gets client work — what actually matters is a portfolio showing real campaign results, even from small personal or volunteer projects, since anyone can claim to \"know digital marketing.\"",
        salary: { entry: "₦80k–180k/month, or per-project as a freelancer", mid: "₦250k–500k/month", senior: "₦600k+/month, more running an agency or freelancing for international clients" },
        remoteWork: "Very high",
        companies: ["Marketing agencies", "Startups", "Corporates", "Self-employed/freelance"],
        steps: ["Learn through free resources or a recognized certification (Google, Meta)", "Practice on real or volunteer projects to build a portfolio", "Apply for junior roles or start freelancing"],
        growth: "Junior Marketer → Digital Marketing Specialist → Marketing Manager → Agency Owner",
        futureDemand: "Strong and growing, as more business shifts online",
        automationRisk: "Moderate — AI tools handle routine tasks, but strategy and creative judgment stay human",
        verified: false
      }
    ]
  },

  "Social Media Management": {
    description: "Social Media Management trains you to build and manage a brand's presence across platforms — content planning, community engagement, and growth strategy.",
    entryPathways: ["Self-taught through practice, often starting with personal accounts", "Online courses and certifications", "Internship or apprenticeship with a brand or agency"],
    jobs: [
      {
        title: "Social Media Manager",
        tasks: ["Plan and schedule content across platforms", "Engage with followers and manage community interactions", "Track engagement metrics and adjust strategy"],
        skills: ["Content planning and trend awareness", "Basic design/editing skills (Canva, CapCut)", "Writing that fits each platform's tone"],
        advantages: ["Genuinely accessible entry point — many people build a portfolio managing their own or friends' accounts first", "High remote and freelance potential, often managing multiple clients"],
        disadvantages: ["Platform algorithms and trends shift constantly, requiring ongoing adaptation", "Client expectations around \"going viral\" can be unrealistic and hard to manage"],
        realityCheck: "Growing an account takes real, sustained effort and rarely happens overnight — clients who expect fast viral growth without adequate content investment are a common frustration in this field, worth setting expectations on early.",
        salary: { entry: "₦60k–150k/month, or per-client as a freelancer", mid: "₦200k–450k/month", senior: "₦500k+/month managing multiple clients or an agency" },
        remoteWork: "Very high",
        companies: ["Brands", "Marketing agencies", "Self-employed/freelance"],
        steps: ["Build a portfolio managing a personal or volunteer account", "Learn basic content design and analytics tools", "Pitch to small businesses or apply to agencies"],
        growth: "Social Media Assistant → Social Media Manager → Head of Social/Content → Agency Owner",
        futureDemand: "Strong, tied to ongoing brand investment in social platforms",
        automationRisk: "Moderate — scheduling and basic content are increasingly automated, but strategy and community engagement stay human",
        verified: false
      }
    ]
  },

  "UI/UX Design": {
    description: "UI/UX Design trains you to design how digital products look and function — the interfaces people interact with on apps and websites, balancing visual design with usability.",
    entryPathways: ["Online courses and bootcamps (Google UX Certificate, design bootcamps)", "Self-taught through practice and design tools", "Design/portfolio-based apprenticeship with a studio or product team"],
    jobs: [
      {
        title: "UI/UX Designer",
        tasks: ["Design user interfaces for apps and websites", "Conduct user research to inform design decisions", "Create wireframes and prototypes for products"],
        skills: ["Design tools (Figma is the industry standard)", "Understanding of user psychology and usability principles", "Ability to justify design decisions with reasoning, not just aesthetics"],
        advantages: ["Strong tech industry demand, both locally and remote for international companies", "Genuinely learnable without a traditional degree, if you build real skill"],
        disadvantages: ["Increasingly competitive field, especially at entry level", "Portfolio quality matters enormously — weak portfolios struggle to get interviews regardless of course certificates"],
        realityCheck: "This field has become notably harder to break into over the past few years as more people self-taught into it — a genuinely strong portfolio with real (even self-initiated) projects matters far more than which course or bootcamp you completed.",
        salary: { entry: "₦150k–300k/month", mid: "₦400k–800k/month", senior: "₦1m+/month, often significantly more remote for international companies" },
        remoteWork: "Very high",
        companies: ["Tech companies", "Startups", "Design agencies", "Remote/international employers"],
        steps: ["Learn design fundamentals and tools (especially Figma)", "Build a portfolio with real or redesign projects", "Apply for junior roles, internships, or freelance work"],
        growth: "Junior Designer → UI/UX Designer → Senior Designer → Design Lead/Head of Design",
        futureDemand: "Strong, tied to ongoing digital product growth",
        automationRisk: "Moderate — AI design tools assist with generation, but user research and design judgment stay human",
        verified: false
      }
    ]
  },

  "Video Editing": {
    description: "Video Editing trains you to cut, assemble and polish video content — spanning social media content, YouTube, films, and corporate/marketing videos.",
    entryPathways: ["Self-taught through practice and online tutorials, very common in this field", "Online courses (Adobe Premiere, DaVinci Resolve, CapCut certifications)", "Apprenticeship or internship with a content creator or production team"],
    jobs: [
      {
        title: "Video Editor",
        tasks: ["Cut and assemble raw footage into finished videos", "Add effects, transitions, color grading and sound", "Work with clients or creators to match their vision and style"],
        skills: ["Video editing software proficiency (Premiere Pro, DaVinci Resolve, CapCut)", "Storytelling and pacing sense", "Attention to detail in sound and visual polish"],
        advantages: ["Genuinely accessible — many editors are fully self-taught", "Strong demand tied to the growth of content creation and short-form video"],
        disadvantages: ["Highly competitive, especially for lower-paying social media edit work", "Can involve tight deadlines and multiple revision rounds"],
        realityCheck: "Short-form social media editing pays considerably less per project than longer-form YouTube, corporate, or film editing — many editors start with cheaper social content work to build a portfolio before moving into better-paying niches.",
        salary: { entry: "₦40k–120k/month, or per-project as a freelancer", mid: "₦180k–400k/month", senior: "₦500k+/month for specialized or high-demand editors" },
        remoteWork: "Very high",
        companies: ["Content creators", "Production companies", "Marketing agencies", "Self-employed/freelance"],
        steps: ["Learn editing software through practice or tutorials", "Build a portfolio, even with self-initiated or spec projects", "Take on freelance work to build a client base and specialize over time"],
        growth: "Junior Editor → Video Editor → Senior/Specialist Editor → Creative Director",
        futureDemand: "Strong, tied to the ongoing growth of video content across platforms",
        automationRisk: "Moderate — AI editing tools handle routine cuts, but creative pacing and storytelling stay human",
        verified: false
      }
    ]
  },

  "Virtual Assistant": {
    description: "Virtual Assistant work trains you to provide remote administrative, technical, or creative support to businesses and entrepreneurs — a genuinely low-barrier entry into remote work.",
    entryPathways: ["Self-taught through practice and free resources", "Online courses and certifications (general VA training, niche skills like bookkeeping or social media)", "Freelance platforms (Upwork, Fiverr) as an initial entry point"],
    jobs: [
      {
        title: "Virtual Assistant",
        tasks: ["Manage emails, scheduling and administrative tasks remotely", "Handle basic customer service or data entry", "Support specific business functions depending on specialization (social media, bookkeeping, research)"],
        skills: ["Strong organization and time management", "Clear written communication", "Comfort with common digital tools (email, calendars, spreadsheets, project management apps)"],
        advantages: ["One of the most accessible entry points into remote work, including international clients", "Low startup cost — mainly needs a reliable computer and internet connection"],
        disadvantages: ["Entry-level rates, especially on freelance platforms, can be quite low initially", "Income can be inconsistent until you build repeat clients"],
        realityCheck: "The real income growth in this field comes from specializing (e.g. becoming a bookkeeping VA, a social media VA, or an executive VA) rather than staying a generalist — generalist VA work tends to have the most competition and lowest rates.",
        salary: { entry: "₦40k–100k/month, or low hourly rates on freelance platforms initially", mid: "₦150k–350k/month with specialization and repeat clients", senior: "₦400k+/month, especially working directly with international clients" },
        remoteWork: "Fully remote by nature",
        companies: ["Small businesses and entrepreneurs (often international)", "Freelance platforms (Upwork, Fiverr)", "Self-employed"],
        steps: ["Build core organizational and communication skills", "Create profiles on freelance platforms or reach out directly to small businesses", "Specialize in a niche over time to increase rates and reduce competition"],
        growth: "General VA → Specialized VA → VA with a team (agency model)",
        futureDemand: "Strong and growing, tied to the global rise of remote work",
        automationRisk: "Moderate — routine tasks are increasingly automated, but coordination and judgment-based support stay human",
        verified: false
      }
    ]
  }
  // Continue expanding same structured pattern
};
