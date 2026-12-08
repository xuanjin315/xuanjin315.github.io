/** Editorial copy and visibility for the homepage bands. */
export const homepage = {
  eyebrow: 'New York University · Undergraduate Researcher',
  actions: {
    email: 'Email',
    github: 'GitHub',
    experience: 'Experience',
    publications: 'Publications',
  },
  research: {
    /** Show the research focus cards on the homepage. */
    enabled: true,
    index: '01',
    heading: 'Research',
    topics: [
      {
        title: 'Mechanistic Interpretability',
        summary:
          'Tracing how information moves through transformer layers and which circuits shape a model’s answer.',
      },
      {
        title: 'Factuality & Knowledge Conflicts',
        summary:
          'Examining when a language model follows evidence in a prompt and when it relies on what it learned during training.',
      },
      {
        title: 'Causal Steering',
        summary:
          'Testing how a targeted change to a single activation can guide a model’s response without retraining it.',
      },
    ],
  },
  experience: {
    /** Show a preview of the first education and research entries. */
    enabled: true,
    index: '02',
    heading: 'Experience',
    link: 'View full experience',
  },
  updates: { index: '03', heading: 'Updates', posts: 'Latest posts' },
  publications: { index: '04', heading: 'Publications' },
} as const;
