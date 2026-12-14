export const pages = {
  home: [
    'Home',
    'We design|and build|digital products.',
    'We build websites, mobile apps and AI tools around the way your team works.',
    'Digital product studio',
  ],
  services: [
    'Services',
    'Design, code|and launch.',
    'Start with a prototype, fix a difficult step in an existing app or work with us through launch.',
  ],
  products: [
    'Products',
    'Four ideas|you can try.',
    'Draft a support reply, check team cover, find an appointment or review a release. Each demo uses sample data.',
  ],
  clients: [
    'Clients',
    'Meet the teams|we work with.',
    'We help founders test an idea, product teams fix a difficult feature and operations teams replace manual work.',
  ],
  about: [
    'About us',
    'The people|behind the work.',
    'From a calendar picker to a confirmation message, we work through the details that make a product easy to use.',
  ],
  careers: [
    'Careers',
    'Show us|your work.',
    'Pick a project you know well. We’d like to see what changed between your first draft and the version people used.',
  ],
  contact: [
    'Contact',
    'Tell us about|your idea.',
    'A few lines about who will use it and what they need to do are enough to start a brief.',
  ],
  cloud: [
    'Cloud security',
    'Plan for|downtime.',
    'If checkout stops working, who gets the alert? We help teams plan access, response and recovery.',
  ],
  privacy: [
    'Privacy',
    'What stays|in your browser.',
    'Where your draft is stored, what happens when you copy it and what your email app receives.',
  ],
  terms: [
    'Terms',
    'Using|this site.',
    'Product concepts are illustrative. Project scope, fees and timelines are agreed separately.',
  ],
}
export const concepts = [
  [
    'echo',
    'Echo',
    'AI support',
    'Help agents find answers in documentation and review replies before sending.',
    '#3574ff',
    'Search documents|Review sources|Approve reply',
  ],
  [
    'pulse',
    'Pulse',
    'People operations',
    'Compare days off with team availability before requesting leave.',
    '#ae69ff',
    'Request leave|Check coverage|Notify team',
  ],
  [
    'care',
    'Careline',
    'Clinic scheduling',
    'Coordinate appointment slots, check-ins and follow-up visits at one desk.',
    '#14bfb4',
    'Select a slot|Confirm visit|Schedule follow-up',
  ],
  [
    'orbit',
    'Orbit',
    'Project tracking',
    'See which release tasks are complete and what still needs an owner’s attention.',
    '#f46889',
    'Plan milestones|Assign owners|Track progress',
  ],
]

concepts.forEach(
  ([id, name, field, text]) =>
    (pages[id] = [
      name,
      {
        echo: 'Echo for|support teams.',
        pulse: 'Pulse for|team planning.',
        care: 'Careline for|clinic visits.',
        orbit: 'Orbit for|product launches.',
      }[id],
      text,
      'Product concept',
    ]),
)
export const services = [
  ['Product strategy', 'Prioritize features and test demand with a small prototype.'],
  ['Experience design', 'Map user journeys and turn rough ideas into accessible interfaces.'],
  ['Web & mobile', 'Build responsive websites, mobile apps and the APIs that connect them.'],
  ['Applied AI', 'Turn internal documents into searchable answers with source links.'],
  ['Analytics', 'Find where customers drop out of a journey and test improvements.'],
  ['Cloud operations', 'Plan deployments, monitoring and recovery before launch.'],
]
export const steps = [
  ['Research', 'We watch people use the tools they have today and identify where work slows down.'],
  ['Design', 'A clickable prototype lets users try the most important tasks before development starts.'],
  ['Build', 'We ship in small increments and share working versions for feedback.'],
  ['Launch', 'We roll out in stages and use customer feedback to guide the next release.'],
]

export const coreMembers = [
  { name: 'Vishu Awasthi', photo: 'media/vishu-awasthi.webp' },
  { name: 'Prabhnam Singh', photo: 'media/prabhnam-singh.webp' },
  { name: 'Yash Shukla', photo: 'media/yash-shukla.webp' },
]

export const heroStyle = {
  home: ['Explore services', 'products/gallery', 'Try our demos', 'light'],
  services: ['Browse services', 'contact', 'Discuss a project', 'light'],
  products: ['Open gallery', 'echo/demo', 'Try Echo', 'light'],
  clients: ['Find your team', 'services', 'Explore services', 'light'],
  about: ['Meet the studio', 'careers', 'Join us', 'light'],
  careers: ['Portfolio guide', 'about', 'Our studio', 'light'],
  contact: ['Write a brief', 'services', 'Our services', 'light'],
  cloud: ['View the plan', 'contact/operations', 'Talk to us', 'light'],
  privacy: ['Read details', 'terms', 'Site terms', 'light'],
  terms: ['Read terms', 'privacy', 'Privacy', 'light'],
  echo: ['Ask Echo', 'products', 'All concepts', 'light'],
  pulse: ['Pick a day', 'products', 'All concepts', 'light'],
  care: ['Choose a slot', 'products', 'All concepts', 'light'],
  orbit: ['Try the checklist', 'products', 'All concepts', 'light'],
}

export const disciplines = ['strategy', 'design', 'development', 'ai', 'analytics', 'operations']
export const teams = ['founders', 'product', 'operations']
export const pageGroups = [
  ['Explore', ['home', 'services', 'products', 'clients', 'cloud']],
  ['Try a demo', ['echo', 'pulse', 'care', 'orbit']],
  ['Studio', ['about', 'careers', 'contact']],
]

export const capabilities = [
  ['Opportunity map', 'Feature priorities', 'Prototype plan'],
  ['User journeys', 'Interactive prototype', 'Design system'],
  ['Responsive interfaces', 'Mobile apps', 'API integration'],
  ['Document search', 'Source citations', 'Human review'],
  ['Event tracking', 'Conversion funnels', 'Experiment design'],
  ['Deployment automation', 'Uptime alerts', 'Recovery runbook'],
]
export const serviceExamples = [
  'For a booking app, we might test whether people can find a suitable time before investing in payments and reminders.',
  'For a long sign-up form, we can prototype a shorter version and watch where new users still hesitate.',
  'A field app could save inspection notes offline and sync them when the connection returns.',
  'A support assistant could show the paragraph behind a suggested reply so an agent can check it before sending.',
  'If customers leave during checkout, we can compare the steps they reach on phones and desktops.',
  'For an online store, we can map who responds when checkout stops working and how the team confirms recovery.',
]
export const demoTasks = {
  echo: 'Choose “Invite a teammate”, then “Notifications”. Compare the two replies and check which guide each one cites.',
  pulse: 'Pick the 3rd, then the 5th. Check who’s away and which day has cover before you request time off.',
  care: 'Choose a first visit at 09:30, then switch to a follow-up. Check the new duration and choose a time from the updated list.',
  orbit:
    'Check Development and Testing, then reopen Development. See how the next task changes even when Testing stays complete.',
}
export const partnerships = [
  [
    'Founders',
    'What should we build first?',
    'Before building a support assistant, watch an agent handle one ticket. Can they check a suggested answer against the handbook while the customer waits?',
    'A clickable prototype and a shortlist of what to build.',
    'echo',
  ],
  [
    'Product teams',
    'What’s holding up a release?',
    'A feature is ready for review, but the team is still waiting for test results. We map the handoffs and put each outstanding task next to the person who can move it forward.',
    'A release checklist with owners and a clear next step.',
    'orbit',
  ],
  [
    'Operations teams',
    'What can we take off your plate?',
    'A leave request arrives by email. To approve it, a manager checks two calendars and a spreadsheet. We bring those checks together so the manager can see who will cover the shift.',
    'A small automation with a clear approval step.',
    'pulse',
  ],
]

export const helpTopics = [
  [
    'Getting started',
    'Where is the setup guide?',
    'Open Settings and choose Getting started. The guide walks you through the first workspace setup.',
    'Workspace handbook · Setup',
  ],
  [
    'Invite a teammate',
    'How do I add a teammate?',
    'Go to Team settings, select Invite and enter their work email. Review their role before sending.',
    'Team handbook · Members',
  ],
  [
    'Notifications',
    'Can I turn off email updates?',
    'Open Preferences, choose Notifications and switch off the email updates you no longer need.',
    'Account guide · Notifications',
  ],
]
export const visits = [
  ['First visit', '30 min', ['09:30', '11:00', '14:30']],
  ['Follow-up', '15 min', ['10:00', '13:15', '16:00']],
  ['Check-in', '10 min', ['10:45', '12:15', '15:30']],
]

export const goals = [
  [
    'Website',
    'website',
    'a website',
    'Choose one visitor journey and sketch the pages from arrival to enquiry.',
    'Page map',
    'Mobile prototype',
  ],
  [
    'Mobile app',
    'mobile',
    'a mobile app',
    'Test the main task on a phone, including what happens when the connection drops.',
    'Screen flow',
    'Interactive prototype',
  ],
  [
    'AI assistant',
    'ai',
    'an AI assistant',
    'Try a small set of real questions with sample documents and check the sources behind each answer.',
    'Example queries',
    'Review workflow',
  ],
  [
    'Team tool',
    'internal',
    'an internal tool',
    'Follow a request across the team and identify who needs to approve each handoff.',
    'Workflow map',
    'Dashboard prototype',
  ],
]
export const stages = [
  [
    'New idea',
    'I’m starting with an idea.',
    'Identify the riskiest assumption before committing to a build.',
    'strategy',
  ],
  ['Early prototype', 'I have a prototype.', 'Observe a first-time user trying the existing flow.', 'design'],
  [
    'Live product',
    'I want to improve a live product.',
    'Compare the current experience with a revised flow and decide what to measure.',
    'analytics',
  ],
]

export function planText(goal, stage) {
  return `I’m planning ${goal[2]}. ${stage[1]}\n\nSuggested first steps\n${stage[2]} ${goal[3]}\n\nDeliverables to discuss\n${goal[4]} and ${goal[5].toLowerCase()}.`
}

export const studioEmail = 'hr.digenttech@gmail.com'
export const conceptBriefs = {
  echo: [
    'ai',
    'Our support team spends time searching several guides for each reply. We’d like to test an assistant that cites the relevant entry so an agent can review each answer.',
  ],
  pulse: [
    'internal',
    'We check several calendars to approve time off. We’d like to show who is away and flag shifts that need cover before a manager approves a request.',
  ],
  care: [
    'website',
    'Our reception team books different appointment lengths. We’d like a scheduling tool that shows available times for each visit type and confirms the selection.',
  ],
  orbit: [
    'internal',
    'Our team tracks release decisions in separate conversations. We’d like a shared checklist that shows the next open task and who owns it.',
  ],
}

export const topics = [
  ['Website', 'website'],
  ['Mobile app', 'mobile'],
  ['AI tools', 'ai'],
  ['Strategy', 'strategy'],
  ['Design', 'design'],
  ['Analytics', 'analytics'],
  ['Cloud', 'operations'],
  ['Portfolio', 'portfolio'],
  ['Team tool', 'internal'],
  ['Other', 'other'],
]

export function emailDraftURI({ subject, body }) {
  return (
    'mailto:' +
    studioEmail +
    '?subject=' +
    encodeURIComponent('DIGENTTECH · ' + subject) +
    '&body=' +
    encodeURIComponent(body)
  )
}

export const projectRows = [
  [
    'A new idea',
    'Start with one customer and one task. For a booking tool, the first test might be whether a caller can find a suitable time while still on the phone.',
  ],
  [
    'A product people already use',
    'Bring a feature that feels slow or confusing. We look at where users drop out and prototype a shorter route.',
  ],
  [
    'A manual operation',
    'Walk us through the handoffs between inboxes and spreadsheets. We identify the repeatable parts and keep exceptions visible to your team.',
  ],
]
export const exampleBriefs = [
  [
    'New website',
    'Visitors struggle to compare our services. We want them to find the right one and send a brief from their phone.',
  ],
  [
    'Mobile app',
    'Our field team records visits on paper. We want them to save notes offline and sync when they reconnect.',
  ],
  [
    'AI support',
    'Our agents search several guides for each answer. We want a suggested reply with a source they can check.',
  ],
]
export const portfolioExamples = [
  [
    'Project',
    'I worked on [project name] for [audience]. See the work at [link].',
    'Start with a link and one sentence about who used the project.',
  ],
  [
    'My role',
    'I was responsible for [contribution]. One constraint I faced was [constraint].',
    'Describe your part in the work and one constraint that shaped it.',
  ],
  [
    'What changed',
    'After [observation], I changed [decision]. The result was [outcome].',
    'Show how feedback changed your first version and what happened next.',
  ],
]

export const stories = {
  echo: [
    'Support inbox',
    'Where do I invite a teammate?',
    'A customer wants to bring a colleague into their workspace. They can sign in, but they cannot find the invitation screen.',
    'The agent checks the Members section of the handbook, then explains where to enter the email address and review the role.',
    [
      [
        'Start where the customer is',
        'They already have an account. Skip the sign-up instructions and start with Team settings.',
      ],
      ['Check the source', 'Read the matching guide and confirm that the directions apply to this version.'],
      [
        'Check the wording',
        'Read the suggestion as the customer would. Can they find the Invite button, choose a role and tell what happens next?',
      ],
    ],
    'Does Echo search my files?',
    'No. Each example question returns a prepared reply. A live implementation would need an agreed set of sources and a review process.',
  ],
  pulse: [
    'Team calendar',
    'Can Sam take Wednesday off?',
    'Alex is already away. Sam covers the same support queue and wants to take Wednesday off too.',
    'With both requests in view, the manager can find someone to cover the queue or offer Sam another day.',
    [
      ['Choose a day', 'Select the 3rd in the sample calendar. The note tells you Alex is away.'],
      [
        'Review team coverage',
        'Compare it with the 5th. The team has cover that day, so the same request needs less coordination.',
      ],
      [
        'Confirm the decision',
        'In a live workflow, the manager would agree on a date with Sam before updating the shared calendar.',
      ],
    ],
    'Does selecting a date notify anyone?',
    'No. This is a sample month. The selection stays in the demo and has no connection to a leave balance or calendar.',
  ],
  care: [
    'Front desk',
    'Could we do a shorter visit?',
    'The caller first asks for a 30-minute appointment at 09:30, then explains that they only need a follow-up.',
    'Careline clears the old time and offers 15-minute slots. The receptionist can read back the new time before confirming.',
    [
      [
        'Scan the schedule',
        'Start with the visit type. A first visit takes 30 minutes and a follow-up takes 15.',
      ],
      [
        'Choose a time',
        'Select a slot and compare the highlighted time with the text below. Changing the visit type clears both.',
      ],
      [
        'Confirm the visit',
        'A real scheduling tool would verify availability again before saving a booking.',
      ],
    ],
    'Is this a live appointment service?',
    'No. The times are illustrative, and selecting one creates no appointment. The demo needs no patient information.',
  ],
  orbit: [
    'Release desk',
    'Is the release ready?',
    'Testing is signed off when an engineer spots a problem on the settings page. The project lead reopens Development.',
    'The progress count drops, and Development becomes the next task again. The lead can now ask which tests need repeating.',
    [
      [
        'Define milestones',
        'Design is approved when the demo opens. Mark Development and Testing complete to see Launch move to the front of the queue.',
      ],
      [
        'Review progress',
        'Reopen Development. The checklist keeps the previous test result visible so the team can decide whether it still applies.',
      ],
      [
        'Make the release decision',
        'Use the list as a starting point for a conversation with the people responsible for launch.',
      ],
    ],
    'Does checking Launch publish anything?',
    'No. It updates the task count and shows the next open item. Once every box is checked, the example is ready for review.',
  ],
}
