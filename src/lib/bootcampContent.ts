export const bootcampFormat = {
  delivery: 'Always in person',
  typicalDuration: 'Five consecutive days',
  durationRange: 'One to five days',
  scopeNote: 'The duration depends on the complexity of your process, data and use case. We agree the scope, preparation and duration with you in advance.',
  consecutiveDaysNote: 'Bootcamps spanning multiple days run on consecutive days.',
} as const;

export const bootcampDescription =
  `iBOM Bootcamps last from ${bootcampFormat.durationRange.toLowerCase()}, depending on complexity. Always in person, typically over ${bootcampFormat.typicalDuration.toLowerCase()}.`;
