export const onboardingSteps = [
  [
    'What is your weekly budget?',
    'You can change this every time you generate a plan.',
    ['A$30', 'A$50', 'A$70', 'A$100'],
    1,
  ],
  [
    'How many meals and people?',
    'Keep it simple. BabCart will build the list around this.',
    ['3 meals', '5 meals', '7 meals', '10 meals'],
    1,
  ],
  [
    'Where do you usually shop?',
    'Pick the stores you are willing to visit this week.',
    ['Coles', 'Woolworths', 'ALDI', 'Asian grocer'],
    3,
  ],
  [
    'What flavors do you like?',
    'Choose cuisines and meal preferences.',
    ['Korean', 'Japanese', 'Thai', 'Chinese', 'Spicy', 'High protein'],
    4,
  ],
  [
    'Any dietary needs or allergies?',
    'BabCart is not medical advice, but it will avoid flagged ingredients.',
    ['No pork', 'No beef', 'No seafood', 'No egg', 'No dairy', 'No alcohol'],
    4,
  ],
  [
    'What can you cook with?',
    'We avoid recipes that need equipment you do not have.',
    ['Microwave only', 'One pan', 'Air fryer', 'Full kitchen'],
    2,
  ],
  [
    'Find nearby store specials',
    'Use your location to match deals by store region. You can search manually instead.',
    ['Allow location', 'Search suburb or postcode'],
    1,
  ],
  [
    'Search your suburb or postcode',
    'Choose the region where you normally shop.',
    ['Sydney NSW 2000', 'Surry Hills NSW 2010', 'Haymarket NSW 2000'],
    0,
  ],
  [
    'Confirm store regions',
    'Deals can vary by area. Pick the closest useful store set.',
    [
      'Coles World Square',
      'Woolworths Town Hall',
      'ALDI Broadway',
      'Asian grocer Haymarket',
    ],
    3,
  ],
  [
    'Which deals should we show?',
    'Control how aggressive BabCart should be with savings badges.',
    [
      'Half-price only',
      'Include specials',
      'ALDI Special Buys',
      'Similar product matches',
    ],
    3,
  ],
  [
    'Ready to build your first plan',
    'Review your setup before we generate.',
    [],
    0,
  ],
] as const;
