/* Course content is versioned here. Planned modules are intentionally not marked as lessons. */
window.COURSE = {
  modules: [
    { id: 'programming', n: '01', title: 'Programming foundations', area: 'Foundations', icon: '{ }', hours: '40–60', description: 'Read, reason about, and debug the code you own.', topics: ['Python references & mutability', 'Functions, classes & exceptions', 'TypeScript & types', 'Testing, Git & debugging'], prerequisite: 'Start here; use short exercises to identify gaps.' },
    { id: 'dsa', n: '02', title: 'Data structures & algorithms', area: 'Foundations', icon: '[ ]', hours: '100–150', description: 'Choose the right structure. Explain the cost.', topics: ['Time & space complexity', 'Arrays, strings & hash maps', 'Stacks, queues, trees & graphs', 'Searching, sorting & problem patterns'], prerequisite: 'Basic Python; practice throughout the path.' },
    { id: 'systems', n: '03', title: 'Computer systems', area: 'Foundations', icon: '⌁', hours: '25–40', description: 'Understand what happens underneath your application.', topics: ['CPU, memory & I/O', 'Processes & threads', 'Stack, heap & references', 'Concurrency & parallelism'], prerequisite: 'Programming foundations.' },
    { id: 'networking', n: '04', title: 'Networking & the web', area: 'Foundations', icon: '↔', hours: '30–45', description: 'Follow a request from a browser to a service.', topics: ['IP addresses, ports & DNS', 'TCP, HTTP & TLS', 'Proxies & load balancers', 'Timeouts & connection behavior'], prerequisite: 'Learn alongside introductory system design.' },
    { id: 'databases', n: '05', title: 'Databases & backend', area: 'Engineering', icon: '≡', hours: '70–100', description: 'Model data and build dependable interfaces.', topics: ['SQL, joins & data modeling', 'Indexes & query plans', 'Transactions, isolation & locks', 'APIs, migrations & connection pools'], prerequisite: 'Programming and basic HTTP.' },
    { id: 'design', n: '06', title: 'System design', area: 'Engineering', icon: '◇', hours: '100–150', description: 'Turn requirements into explicit engineering trade-offs.', topics: ['Requirements & capacity', 'Caching, queues & scaling', 'Replication & partitioning', 'Consistency & failure handling'], prerequisite: 'Start with a single service; add database and network depth as needed.' },
    { id: 'linux', n: '07', title: 'Linux essentials', area: 'Operations', icon: '>_', hours: '25–40', description: 'Be comfortable inside the machine running your code.', topics: ['Files, permissions & shell', 'Pipes & environment variables', 'Processes, signals & logs', 'Network troubleshooting'], prerequisite: 'Basic application execution and computer systems.' },
    { id: 'devops', n: '08', title: 'DevOps & cloud', area: 'Operations', icon: '↑', hours: '70–110', description: 'Build, deploy, and roll back with confidence.', topics: ['Docker images & registries', 'CI/CD & infrastructure as code', 'IBM Code Engine', 'Configuration, secrets & releases'], prerequisite: 'Linux, networking, and a working backend.' },
    { id: 'reliability', n: '09', title: 'Security & reliability', area: 'Operations', icon: '◎', hours: '40–60', description: 'Know who can access it, and what happens when it fails.', topics: ['Authentication & authorization', 'Logs, metrics & traces', 'Retries & idempotency', 'Backups, recovery & incident analysis'], prerequisite: 'Apply basics from the first backend; deepen after deployment.' },
    { id: 'ml', n: '10', title: 'Math & ML foundations', area: 'AI', icon: '∑', hours: '60–90', description: 'Understand the representations behind the tools.', topics: ['Vectors, matrices & dot products', 'Probability & statistics', 'Loss, training & generalization', 'Datasets, baselines & evaluation'], prerequisite: 'Python; mathematics is introduced through examples.' },
    { id: 'ai', n: '11', title: 'LLMs & AI engineering', area: 'AI', icon: '✳', hours: '120–180', description: 'Build AI features you can measure and explain.', topics: ['Tokens, embeddings & transformers', 'Chunking, retrieval & vector indexes', 'RAG, hybrid search & reranking', 'Tool use, agents, evaluation & limitations'], prerequisite: 'Math/ML basics, backend engineering, and databases.' },
    { id: 'product', n: '12', title: 'Product & FDE practice', area: 'Engineering', icon: '↗', hours: '60–90', description: 'Own the problem, the delivery, and the outcome.', topics: ['Discovery, scope & success metrics', 'Frontend & usable workflows', 'Integrations & design documents', 'Demonstrations & interview practice'], prerequisite: 'Practice discovery from day one; integrate all areas in a capstone.' }
  ],
  lessons: [
    {
      id: 'dsa-001', module: 'dsa', title: 'How expensive is your code?', subtitle: 'Time and space complexity', duration: '35–50 min', level: 'Foundation',
      objective: 'Explain how work and extra memory grow as the input grows, and compare two solutions without relying on a stopwatch.',
      sections: [
        { title: 'Start by counting work', text: 'Let n be the number of items in a list. Looking at every item once takes work proportional to n: O(n). Reading one item by index takes O(1). Big O describes an asymptotic upper bound; in introductory analysis we usually report a tight bound on the worst-case growth. It is not an exact time in seconds.' },
        { title: 'Two loops do not always mean quadratic', text: 'Two consecutive scans do roughly 2n work, which is O(n). A scan inside another scan can do n × n work, which is O(n²). Inspect the actual iteration counts: a loop that repeatedly halves its search range takes O(log n) steps.' },
        { title: 'A duplicate detector', text: 'This version compares every pair until it finds a duplicate. On an input with no duplicates, it performs n(n−1)/2 comparisons: O(n²) time and O(1) auxiliary space.', code: 'def has_duplicate(values):\n    for i in range(len(values)):\n        for j in range(i + 1, len(values)):\n            if values[i] == values[j]:\n                return True\n    return False' },
        { title: 'Trade memory for less repeated work', text: 'For hashable values such as integers, a set records what we have already seen. Membership and insertion are average O(1), giving average O(n) time and O(n) auxiliary space. Hash operations can degrade under collisions; this is not a guaranteed worst-case linear algorithm. Returning early also makes the best case O(1).', code: 'def has_duplicate(values):\n    seen = set()\n    for value in values:\n        if value in seen:\n            return True\n        seen.add(value)\n    return False' },
        { title: 'Space means more than the input', text: 'State whether you mean total space or auxiliary space. Here we count extra memory beyond the input. A growing set uses O(n) extra space. A few counters use O(1). Recursive calls also consume stack space. Python integer arithmetic can get more expensive as numbers grow; our examples assume fixed-size values.' },
        { title: 'When complexity is not enough', text: 'Input size, constants, I/O, database queries, and memory limits still matter. First use complexity to compare growth; then measure the real workload. O(n) does not automatically mean faster for every small input.' }
      ],
      exercises: [
        'Without running code: compare the work for 1,000 and 10,000 items for an O(n) scan and an O(n²) pairwise comparison.',
        'Implement a function that returns the first repeated integer encountered from left to right. Return None if none repeats. Explain time and auxiliary space.',
        'Check [], [4], [4, 4], [2, 1, 2], and [0, -1, 0]. Decide what first repeated means for [2, 1, 1, 2].',
        'Explain why replacing a set with a list for membership checks can make the algorithm O(n²).'
      ],
      checks: [
        { question: 'Two consecutive loops each visit all n items. What is their combined growth?', options: ['O(n)', 'O(n²)', 'O(log n)'], answer: 0, explanation: 'n + n = 2n. A constant factor does not change linear growth.' },
        { question: 'What is the extra-space cost of storing up to n distinct values in a set?', options: ['O(1)', 'O(n)', 'O(n²)'], answer: 1, explanation: 'The set can grow proportionally to the number of input values.' }
      ],
      explain: 'Explain both duplicate detectors, their best and worst behavior, and why the faster typical solution uses more memory.'
    },
    {
      id: 'sd-001', module: 'design', title: 'Follow one request', subtitle: 'Your first system design', duration: '40–60 min', level: 'Foundation',
      objective: 'Trace a request through a small application and identify responsibilities, state, and failure points.',
      sections: [
        { title: 'Begin with a user need', text: 'Imagine an internal tool where employees submit requests and check their status. Before choosing technology, ask who uses it, which actions they need, who may see each request, expected traffic, and acceptable downtime. Separate functional requirements (create and view requests) from quality requirements (authorization, response time, durability).' },
        { title: 'The smallest useful architecture', text: 'Start with Browser → HTTPS endpoint → Express application → PostgreSQL. The application validates input, checks permissions, applies business rules, and queries the database. PostgreSQL stores durable records. A cloud platform can handle incoming HTTPS traffic and run the application container. We will inspect IBM Code Engine’s specific behavior when we reach deployment.' },
        { title: 'Trace a write', text: 'The browser sends POST /requests with a JSON body. The service authenticates the caller, validates the body, checks authorization, and inserts a row with a parameterized query. After a successful commit it returns 201 Created and the new identifier. Errors should have useful status codes without exposing secrets or internal details.', code: 'POST /requests\nContent-Type: application/json\n\n{"title": "Need access to reporting"}\n\n→ 201 Created\n{"id": "req_123", "status": "open"}' },
        { title: 'Find the state', text: 'Request records belong in the database. A variable inside one application process is temporary and is not automatically shared with other instances. If the container restarts, in-memory state disappears. This distinction becomes crucial when scaling to multiple instances.' },
        { title: 'Trace the failures', text: 'The network may time out, the application may crash, or the database may reject a query. A timeout does not prove a write failed: the database could commit before the response is lost. Retrying can create duplicates. Later we will address this with idempotency keys, uniqueness constraints, and explicit retry policies.' },
        { title: 'Add complexity for a reason', text: 'A cache can reduce repeated reads but introduces stale-data and invalidation questions. A queue can move slow work out of a request but introduces delayed processing and retry behavior. Begin with a simple service and database; add a component when a requirement or measurement justifies its operational cost.' }
      ],
      exercises: [
        'Draw the browser, endpoint, application, and database. Label each arrow with the information it carries.',
        'Define three functional requirements and three measurable quality requirements. Treat any proposed numbers as assumptions to validate.',
        'Design a requests table: identifier, requester, title, status, created_at. Explain which fields need constraints.',
        'Describe what happens if the database commits but the browser never receives the response. What could go wrong with a retry?',
        'Explain why hiding an administrator button in the frontend does not enforce authorization.'
      ],
      checks: [
        { question: 'Where should request records live so an application restart does not erase them?', options: ['A process variable', 'PostgreSQL', 'A browser button'], answer: 1, explanation: 'Durable application records belong in persistent storage with appropriate backup and recovery.' },
        { question: 'A write request times out. What can the client conclude?', options: ['The write definitely failed', 'The write definitely succeeded', 'The outcome may be unknown'], answer: 2, explanation: 'The commit could have succeeded before the response was lost. Retry behavior must account for this uncertainty.' }
      ],
      explain: 'Walk through creating a request, explain where state lives, and describe one failure whose outcome is uncertain.'
    }
  ],
  resources: [
    { area: 'Python', title: 'The Python Tutorial', description: 'Official explanations of core language behavior.', url: 'https://docs.python.org/3/tutorial/' },
    { area: 'DSA', title: 'Open Data Structures', description: 'A free text on data structures and their analysis; examples use other languages.', url: 'https://opendatastructures.org/' },
    { area: 'Web', title: 'MDN: Overview of HTTP', description: 'Build the request/response model before adding infrastructure.', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview' },
    { area: 'Databases', title: 'PostgreSQL Tutorial', description: 'SQL and relational database foundations from the official manual.', url: 'https://www.postgresql.org/docs/current/tutorial.html' },
    { area: 'Linux', title: 'The Linux Command Line', description: 'A free book covering the shell and everyday Linux tools.', url: 'https://linuxcommand.org/tlcl.php' },
    { area: 'DevOps', title: 'Docker: Get started', description: 'Images, containers, and the workflow for running applications.', url: 'https://docs.docker.com/get-started/' },
    { area: 'Cloud', title: 'IBM Code Engine documentation', description: 'Connect deployment concepts to your current platform.', url: 'https://cloud.ibm.com/docs/codeengine' },
    { area: 'AI', title: 'An Introduction to Information Retrieval', description: 'Free textbook on retrieval, ranking, and vector-space models.', url: 'https://nlp.stanford.edu/IR-book/' },
    { area: 'Reliability', title: 'Google SRE books', description: 'Read selected chapters as operational questions arise.', url: 'https://sre.google/books/' }
  ]
};
