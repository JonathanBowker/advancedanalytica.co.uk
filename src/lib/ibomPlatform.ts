export const ibomPlatformComponents = [
  {
    role: 'Prepare',
    title: 'Data Foundry',
    line: 'Prepare business data for AI',
    summary: 'Turn data from your business systems into structured knowledge, with the context and rules AI needs to use it.',
    bullets: [
      'Use open-source connectors that we check and improve before they touch your data.',
      'Build pipelines to collect, clean and structure records, documents and policies.',
      'Keep business context and rules attached, so the knowledge retains its meaning.',
    ],
    result: 'Structured knowledge, ready for a Data Store you control.',
  },
  {
    role: 'Govern',
    title: 'Data Store',
    line: 'Keep knowledge governed and traceable',
    summary: 'Keep your prepared business knowledge in one governed place, with ownership, sources and permissions attached.',
    bullets: [
      'Store structured records and documents together.',
      'Keep ownership, provenance and access permissions with the data.',
      'Make approved knowledge available to people and agents within their permissions.',
    ],
    result: 'Approved knowledge with clear ownership, sources and permissions.',
  },
  {
    role: 'Serve',
    title: 'API Gateway',
    line: 'Control access for every request',
    summary: 'Give applications, reports and AI tools one governed route to your Data Store, with access checked for every request.',
    bullets: [
      'Identify the person or agent behind each request.',
      'Apply their role and permissions to determine which data is returned.',
      'Use the same access rules across applications, reports and AI tools.',
    ],
    result: 'The information each role is permitted to see.',
  },
  {
    role: 'Use',
    title: 'MCP Gateway',
    line: 'Connect AI to approved knowledge',
    summary: 'Connect your AI tools and agents to governed business knowledge, so people can ask questions, explore evidence and support decisions.',
    bullets: [
      'Give the AI tools you already use a shared connection to approved knowledge.',
      'Ask questions in plain language and examine the supporting sources.',
      'Keep every interaction within your access rules and approval requirements.',
    ],
    result: 'Give AI the tools to work with your data and carry out tasks within your business rules.',
  },
] as const;

// Static illustration only. These examples are never fetched from a live service.
const tidewayInvoice = { supplier: 'Tideway Supplies', amount: 3150 };
export const exampleInvoiceRows = {
  'Paul Smith': [
    { supplier: 'Harbour Marine', amount: 12400 },
    tidewayInvoice,
    { supplier: 'Keel and Co', amount: 780 },
  ],
  'David Jones': [tidewayInvoice],
} as const;
