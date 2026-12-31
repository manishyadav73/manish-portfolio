# Portfolio content inventory

Baseline from main at `9f5064f`. Each row names the field in `src/data/site.js`. Repeated values are listed at each source field. Spaces inside paragraphs follow browser whitespace rules.

The original review accounts for all 266 baseline fields. The live-project update adds Campus Departures and both demo destinations, and updates the selected project count. Browser checks include visible copy, accessible labels, metadata and destinations. Internal record IDs and the intentionally empty email are identified separately.

## Assets and behavior

| Item | Baseline | Review |
| --- | --- | --- |
| Portrait | src/assets/manish.png | Present as src/assets/manish.webp (29,878 bytes) |
| Certificate | public/codevita-certificate.jpg | Present, original image verified |
| Crossfader | Visual equal-power demo, initial position 35, keyboard range 0–100. Deck percentages and accessible value text update with the slider. | Present, keyboard endpoints and gain readouts verified |
| Navigation | Skip to projects, desktop links, mobile menu, mobile social links, Back to top. | Present, anchors and keyboard menu verified |
| Clock | Live Chennai time, 24-hour format with seconds. | Present, ticking in Asia/Kolkata |
| Skill group counts | Computed from the items in each group. | Present, all seven boards |
| Email | Empty field. The Email channel appears only when configured. | Empty as requested |
| Technology marquee | Two decorative copies of the same eight items. Preserve the words in Skills. | Present, eight words on the static Skills strip |

## aboutBlocks

| Field | Content | Review |
| --- | --- | --- |
| `aboutBlocks.0.title` | What I build | Present |
| `aboutBlocks.0.text` | A hyperlocal marketplace, booking and waste-management systems, and a predictive maintenance model. I work across the React frontend, the Spring Boot APIs behind it, and the SQL underneath. | Present |
| `aboutBlocks.1.title` | How I work | Present |
| `aboutBlocks.1.text` | I care about flow: who the user is, what the record looks like, and what happens when something fails. I would rather ship a complete, understandable product than a pile of disconnected features. | Present |

## aboutCopy

| Field | Content | Review |
| --- | --- | --- |
| `aboutCopy.lead` | I like systems that have to work outside a demo: products with real users, real data, and a clear reason to exist. Most of my time sits between frontend, backend, databases and AI/ML, tracing an idea from interface to API to the query that holds it together. | Present |
| `aboutCopy.close` | I am looking for software engineering roles where I can learn, contribute and collaborate, and leave the codebase clearer than I found it. | Present |
| `aboutCopy.title` | Building with intent, not just syntax. | Present |
| `aboutCopy.focus` | Focus areas | Present |
| `aboutCopy.stack` | Core stack | Present |
| `aboutCopy.highlights` | Highlights | Present |
| `aboutCopy.label` | About | Present |

## aboutFocus

| Field | Content | Review |
| --- | --- | --- |
| `aboutFocus.0` | Problem Solving | Present |
| `aboutFocus.1` | Full-Stack Development | Present |
| `aboutFocus.2` | AI / ML | Present |
| `aboutFocus.3` | Continuous Learning | Present |

## aboutStats

| Field | Content | Review |
| --- | --- | --- |
| `aboutStats.0.value` | 6 | Present |
| `aboutStats.0.label` | Selected projects | Present |
| `aboutStats.0.note` | Marketplace, music software, operations tools and machine learning | Present |
| `aboutStats.1.value` | 8.3 | Present |
| `aboutStats.1.label` | B.Tech CGPA | Present |
| `aboutStats.1.note` | Computer Science Engineering, Vel Tech | Present |
| `aboutStats.2.value` | 5606 | Present |
| `aboutStats.2.label` | TCS CodeVita rank | Present |
| `aboutStats.2.note` | Season XIII, global ranking | Present |
| `aboutStats.3.value` | 2027 | Present |
| `aboutStats.3.label` | Graduating | Present |
| `aboutStats.3.note` | Open to software engineering roles | Present |

## appCopy

| Field | Content | Review |
| --- | --- | --- |
| `appCopy.skip` | Skip to projects | Present |

## awardCopy

| Field | Content | Review |
| --- | --- | --- |
| `awardCopy.text` | Secured a global rank in TCS CodeVita Season XIII, demonstrating competitive programming and problem-solving skills. | Present |
| `awardCopy.description` | Competitive programming and problem solving beyond academic coursework. | Present |
| `awardCopy.alt` | TCS CodeVita Season XIII rank certificate | Present |
| `awardCopy.event` | TCS CodeVita, Season XIII | Present |
| `awardCopy.image` | /codevita-certificate.jpg | Present |
| `awardCopy.competitive` | Competitive Programming | Present |
| `awardCopy.problem` | Problem Solving | Present |
| `awardCopy.title` | Proof of work. | Present |
| `awardCopy.label` | Achievements | Present |
| `awardCopy.rankLabel` | global rank | Present |
| `awardCopy.algorithms` | Algorithms | Present |
| `awardCopy.rank` | 5606 | Present |

## contactCopy

| Field | Content | Review |
| --- | --- | --- |
| `contactCopy.note` | I'm open to software development opportunities, internships, collaborations, and interesting technical projects. | Present |
| `contactCopy.title` | Let's build something useful. | Present |
| `contactCopy.projects` | View my projects | Present |
| `contactCopy.connect` | Connect with me | Present |
| `contactCopy.instagram` | Instagram | Present |
| `contactCopy.follow` | Follow me | Present |
| `contactCopy.linkedin` | LinkedIn | Present |
| `contactCopy.github` | GitHub | Present |
| `contactCopy.email` | Email | Conditional, empty email |

## education

| Field | Content | Review |
| --- | --- | --- |
| `education.0.id` | btech | Source ID |
| `education.0.period` | 2023 — 2027 | Present |
| `education.0.status` | Current | Present |
| `education.0.title` | B.Tech Computer Science Engineering | Present |
| `education.0.place` | Vel Tech Rangarajan Dr. Sagunthala R & D Institute of Science & Technology | Present |
| `education.0.location` | Avadi, Chennai | Present |
| `education.0.metricLabel` | CGPA | Present |
| `education.0.metric` | 8.3 | Present |
| `education.1.id` | xii | Source ID |
| `education.1.period` | 2023 | Present |
| `education.1.title` | Class XII — PCM | Present |
| `education.1.place` | Daudnagar College, Daudnagar, Bihar | Present |
| `education.1.metricLabel` | Score | Present |
| `education.1.metric` | 83% | Present |
| `education.2.id` | x | Source ID |
| `education.2.period` | 2021 | Present |
| `education.2.title` | Class X | Present |
| `education.2.place` | Patel High School, Daudnagar, Bihar | Present |
| `education.2.metricLabel` | Score | Present |
| `education.2.metric` | 91% | Present |

## educationCopy

| Field | Content | Review |
| --- | --- | --- |
| `educationCopy.title` | From Daudnagar to Vel Tech. | Present |
| `educationCopy.degree` | Bachelor of Technology | Present |
| `educationCopy.label` | Education | Present |

## experience

| Field | Content | Review |
| --- | --- | --- |
| `experience.org` | Infosys Springboard | Present |
| `experience.role` | Software Development Intern | Present |
| `experience.kind` | Internship | Present |
| `experience.summary` | Working on PrognosAI, an AI/ML-based predictive maintenance system that analyzes equipment sensor data to estimate Remaining Useful Life (RUL). | Present |
| `experience.points.0` | Applied programming concepts to practical development tasks. | Present |
| `experience.points.1` | Strengthened problem-solving and software development fundamentals. | Present |
| `experience.points.2` | Worked with technologies and workflows relevant to modern software development. | Present |
| `experience.focus.0` | LSTM & GRU-based time-series modeling | Present |
| `experience.focus.1` | Sensor data processing and feature engineering | Present |
| `experience.focus.2` | Remaining Useful Life (RUL) prediction | Present |
| `experience.focus.3` | Streamlit-based predictive maintenance dashboard | Present |

## experienceCopy

| Field | Content | Review |
| --- | --- | --- |
| `experienceCopy.focus` | Focus areas | Present |
| `experienceCopy.label` | Experience | Present |
| `experienceCopy.did` | What I did | Present |

## ferrywala

| Field | Content | Review |
| --- | --- | --- |
| `ferrywala.index` | 01 | Present |
| `ferrywala.name` | FerryWala | Present |
| `ferrywala.kind` | Full-stack | Present |
| `ferrywala.summary` | A hyperlocal marketplace connecting customers with nearby vendors. | Present |
| `ferrywala.description` | A vegetable seller can pass a street full of customers without either side knowing. FerryWala lets residents find nearby vendors and order from their carts. | Present |
| `ferrywala.detail` | Vendors manage stock and accept orders in their dashboard. Spring Boot sends order updates over WebSocket so customers can follow the order without refreshing. | Present |
| `ferrywala.features.0` | JWT Authentication | Present |
| `ferrywala.features.1` | Role-Based Access | Present |
| `ferrywala.features.2` | RESTful APIs | Present |
| `ferrywala.features.3` | Real-Time Updates | Present |
| `ferrywala.features.4` | Product Management | Present |
| `ferrywala.features.5` | Order Tracking | Present |
| `ferrywala.tech.0` | Java | Present |
| `ferrywala.tech.1` | Spring Boot | Present |
| `ferrywala.tech.2` | React.js | Present |
| `ferrywala.tech.3` | MySQL | Present |
| `ferrywala.tech.4` | REST API | Present |
| `ferrywala.tech.5` | WebSocket | Present |
| `ferrywala.github` | https://github.com/manishyadav73/FerryWalaProduction | Present |
| `ferrywala.live` | https://ferrywalla.vercel.app/ | Present |
| `ferrywala.nodes.0.title` | Vendor | Present |
| `ferrywala.nodes.0.note` | Products & Orders | Present |
| `ferrywala.nodes.1.title` | Spring Boot | Present |
| `ferrywala.nodes.1.note` | REST APIs | Present |
| `ferrywala.nodes.2.title` | Customer | Present |
| `ferrywala.nodes.2.note` | Browse & Order | Present |

## footerCopy

| Field | Content | Review |
| --- | --- | --- |
| `footerCopy.built` | Built with React, Tailwind CSS and Framer Motion | Present |
| `footerCopy.copyright` | © 2026 Manish Kumar | Present |
| `footerCopy.top` | Back to top | Present |

## heroCopy

| Field | Content | Review |
| --- | --- | --- |
| `heroCopy.eyebrow` | Full-stack developer · Chennai | Present |
| `heroCopy.connect` | Let's connect | Present |
| `heroCopy.technologies` | Main technologies | Present |
| `heroCopy.work` | Explore my work | Present |
| `heroCopy.selected` | Selected work | Present |
| `heroCopy.stop` | . | Present |

## heroStack

| Field | Content | Review |
| --- | --- | --- |
| `heroStack.0` | React | Present |
| `heroStack.1` | Java | Present |
| `heroStack.2` | Spring Boot | Present |
| `heroStack.3` | MySQL | Present |
| `heroStack.4` | JavaScript | Present |
| `heroStack.5` | Git | Present |

## marqueeItems

| Field | Content | Review |
| --- | --- | --- |
| `marqueeItems.0` | React | Present |
| `marqueeItems.1` | Java | Present |
| `marqueeItems.2` | Spring Boot | Present |
| `marqueeItems.3` | MySQL | Present |
| `marqueeItems.4` | JavaScript | Present |
| `marqueeItems.5` | Git | Present |
| `marqueeItems.6` | REST APIs | Present |
| `marqueeItems.7` | Python | Present |

## mixCopy

| Field | Content | Review |
| --- | --- | --- |
| `mixCopy.description` | I’m building an autonomous DJ that hands off between tracks. When a transition calls for a clean fade, one deck eases out as the next comes in. | Present |
| `mixCopy.hint` | Move the fader to see each deck’s gain change. | Present |
| `mixCopy.kicker` | Music software · In development | Present |
| `mixCopy.techLabel` | DJ-NOVA technologies | Present |
| `mixCopy.preview` | Transition preview | Present |
| `mixCopy.spring` | Spring Boot | Present |
| `mixCopy.demo` | Visual demo | Present |
| `mixCopy.postgres` | PostgreSQL | Present |
| `mixCopy.crossfader` | Crossfader | Present |
| `mixCopy.gainA` | % deck A,  | Accessible fader value |
| `mixCopy.gainB` | % deck B | Accessible fader value |
| `mixCopy.percent` | % | Present |
| `mixCopy.name` | DJ–NOVA | Present |
| `mixCopy.api` | FastAPI | Present |
| `mixCopy.react` | React | Present |
| `mixCopy.deck` | Deck | Present |
| `mixCopy.disc` | ◉ | Present |
| `mixCopy.a` | A | Present |
| `mixCopy.b` | B | Present |

## navCopy

| Field | Content | Review |
| --- | --- | --- |
| `navCopy.closeMenu` | Close menu | Present |
| `navCopy.openMenu` | Open menu | Verified menu closed |
| `navCopy.linkedin` | LinkedIn | Present |
| `navCopy.primary` | Primary | Present |
| `navCopy.brand` | MANISH | Present |
| `navCopy.github` | GitHub | Present |
| `navCopy.close` | Close | Present |
| `navCopy.suffix` | .DEV | Present |
| `navCopy.menu` | Menu | Verified menu closed |

## navLinks

| Field | Content | Review |
| --- | --- | --- |
| `navLinks.0.href` | #projects | Present |
| `navLinks.0.label` | Work | Present |
| `navLinks.1.href` | #about | Present |
| `navLinks.1.label` | About | Present |
| `navLinks.2.href` | #education | Present |
| `navLinks.2.label` | Education | Present |
| `navLinks.3.href` | #experience | Present |
| `navLinks.3.label` | Experience | Present |
| `navLinks.4.href` | #skills | Present |
| `navLinks.4.label` | Skills | Present |
| `navLinks.5.href` | #contact | Present |
| `navLinks.5.label` | Contact | Present |

## pageMeta

| Field | Content | Review |
| --- | --- | --- |
| `pageMeta.title` | Manish Kumar \| Full-Stack Developer Portfolio | Present |
| `pageMeta.description` | Explore Manish Kumar’s full-stack work in Chennai, from FerryWala’s real-time vendor marketplace to DJ-NOVA and predictive maintenance with PrognosAI. | Present |

## portraitCopy

| Field | Content | Review |
| --- | --- | --- |
| `portraitCopy.alt` | Manish Kumar, final year Computer Science Engineering student | Present |
| `portraitCopy.year` | Class of 2027 | Present |
| `portraitCopy.scoreLabel` | B.Tech CGPA | Present |
| `portraitCopy.current` | Currently | Present |
| `portraitCopy.zone` | IST | Present |
| `portraitCopy.score` | 8.3 | Present |

## profile

| Field | Content | Review |
| --- | --- | --- |
| `profile.name` | MANISH KUMAR | Present |
| `profile.firstName` | MANISH | Present |
| `profile.lastName` | KUMAR | Present |
| `profile.role` | Final Year CSE Student | Present |
| `profile.tagline` | I build software for the street, the engine room and the DJ booth. My tools are Java, Spring Boot and React. | Present |
| `profile.email` | *(empty)* | Empty by request |
| `profile.location` | Chennai, India | Present |
| `profile.github` | https://github.com/manishyadav73 | Present |
| `profile.linkedin` | https://www.linkedin.com/in/manish-kumar-a47057354/ | Present |
| `profile.instagram` | https://www.instagram.com/m1nish_yadav/ | Present |

## prognosai

| Field | Content | Review |
| --- | --- | --- |
| `prognosai.live` | https://prognosai-prw7.onrender.com/ | Present |
| `prognosai.github` | https://github.com/manishyadav73/PrognosAi_Infosys-SpringBoard | Present |
| `prognosai.index` | 04 | Present |
| `prognosai.name` | PrognosAI | Present |
| `prognosai.kind` | AI / ML | Present |
| `prognosai.summary` | Predictive maintenance system for estimating the Remaining Useful Life of equipment from sensor data. | Present |
| `prognosai.description` | PrognosAI uses sequence-based deep learning models to analyze equipment sensor data and estimate Remaining Useful Life. | Present |
| `prognosai.detail` | The project combines time-series feature engineering with LSTM and GRU models and presents predictive maintenance insights through a Streamlit dashboard. | Present |
| `prognosai.tech.0` | Python | Present |
| `prognosai.tech.1` | LSTM | Present |
| `prognosai.tech.2` | GRU | Present |
| `prognosai.tech.3` | Time-Series | Present |
| `prognosai.tech.4` | Feature Engineering | Present |
| `prognosai.tech.5` | Streamlit | Present |
| `prognosai.models.0.0` | LSTM | Present |
| `prognosai.models.0.1` | Sequence model | Present |
| `prognosai.models.0.2` | Long short-term memory | Present |
| `prognosai.models.1.0` | GRU | Present |
| `prognosai.models.1.1` | Sequence model | Present |
| `prognosai.models.1.2` | Gated recurrent unit | Present |

## projectCopy

| Field | Content | Review |
| --- | --- | --- |
| `projectCopy.description` | Find a street vendor, mix two tracks or explore how sensor readings become a maintenance forecast. | Present |
| `projectCopy.updates` | WebSocket order updates | Present |
| `projectCopy.operations` | Operations tool | Present |
| `projectCopy.github` | View on GitHub | Present |
| `projectCopy.title` | Selected work. | Present |
| `projectCopy.booking` | Booking system | Present |
| `projectCopy.tech` | Technologies | Present |
| `projectCopy.live` | Live Demo | Present |
| `projectCopy.label` | Projects | Present |
| `projectCopy.db` | MySQL | Present |

## skillGroups

| Field | Content | Review |
| --- | --- | --- |
| `skillGroups.0.title` | Languages | Present |
| `skillGroups.0.skills.0` | Java | Present |
| `skillGroups.0.skills.1` | Python | Present |
| `skillGroups.0.skills.2` | C | Present |
| `skillGroups.0.skills.3` | SQL | Present |
| `skillGroups.1.title` | Frontend | Present |
| `skillGroups.1.skills.0` | HTML | Present |
| `skillGroups.1.skills.1` | CSS | Present |
| `skillGroups.1.skills.2` | JavaScript | Present |
| `skillGroups.1.skills.3` | React.js | Present |
| `skillGroups.2.title` | Backend | Present |
| `skillGroups.2.skills.0` | Spring Boot | Present |
| `skillGroups.2.skills.1` | REST APIs | Present |
| `skillGroups.3.title` | Database | Present |
| `skillGroups.3.skills.0` | MySQL | Present |
| `skillGroups.4.title` | Core CS | Present |
| `skillGroups.4.skills.0` | DSA | Present |
| `skillGroups.4.skills.1` | OOPs | Present |
| `skillGroups.4.skills.2` | DBMS | Present |
| `skillGroups.4.skills.3` | Operating Systems | Present |
| `skillGroups.4.skills.4` | Computer Networks | Present |
| `skillGroups.5.title` | AI / ML | Present |
| `skillGroups.5.skills.0` | LSTM | Present |
| `skillGroups.5.skills.1` | GRU | Present |
| `skillGroups.5.skills.2` | Streamlit | Present |
| `skillGroups.6.title` | Tools | Present |
| `skillGroups.6.skills.0` | Git | Present |
| `skillGroups.6.skills.1` | GitHub | Present |
| `skillGroups.6.skills.2` | VS Code | Present |
| `skillGroups.6.skills.3` | IntelliJ IDEA | Present |

## skillsCopy

| Field | Content | Review |
| --- | --- | --- |
| `skillsCopy.note` | I focus on understanding the fundamentals behind the tools I use, while expanding my technical skill set through projects and problem solving. | Present |
| `skillsCopy.title` | The tools I build with. | Present |
| `skillsCopy.label` | Skills | Present |

## supportingProjects

| Field | Content | Review |
| --- | --- | --- |
| `supportingProjects.0.index` | 02 | Present |
| `supportingProjects.0.name` | E-Waste / Plastic Management System | Present |
| `supportingProjects.0.summary` | An application for recording and managing electronic and plastic waste handling — from intake and classification to tracking disposal records. | Present |
| `supportingProjects.0.focus.0` | Intake records | Present |
| `supportingProjects.0.focus.1` | Classification | Present |
| `supportingProjects.0.focus.2` | Admin tracking | Present |
| `supportingProjects.1.index` | 03 | Present |
| `supportingProjects.1.name` | Hotel Room Booking Management System | Present |
| `supportingProjects.1.summary` | A room booking system covering availability, reservations, and guest records so the booking flow stays organized from enquiry to confirmation. | Present |
| `supportingProjects.1.focus.0` | Availability | Present |
| `supportingProjects.1.focus.1` | Reservations | Present |
| `supportingProjects.1.focus.2` | Guest records | Present |

## campusDepartures

| Field | Content | Review |
| --- | --- | --- |
| `campusDepartures.index` | 05 | Present |
| `campusDepartures.name` | Campus Departures | Present |
| `campusDepartures.kind` | Event management | Present |
| `campusDepartures.summary` | A campus event portal where students browse events, reserve a place and collect a QR pass. | Present |
| `campusDepartures.description` | Organizers manage events and attendee lists. The booking API checks capacity and prevents duplicate registrations. | Present |
| `campusDepartures.tech.0` | React | Present |
| `campusDepartures.tech.1` | Spring Boot | Present |
| `campusDepartures.tech.2` | PostgreSQL | Present |
| `campusDepartures.live` | https://campus-departures.vercel.app/ | Present |
| `campusDepartures.github` | https://github.com/manishyadav73/campus-Event | Present |
