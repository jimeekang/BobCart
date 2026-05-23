import type { RecipeSeed } from '../contracts/recipe';
import { activeHalfPrice } from './deals';

export const extraRecipes: RecipeSeed[] = [
  {
    id: 'rcp_57704592dc0a',
    name: '15MIN Noodle Stir Fry',
    shortName: 'Noodle stir fry',
    cuisine: 'Chinese / Asian vegan',
    timeMinutes: 15,
    servings: 2,
    difficulty: 'easy',
    sourceNeedsVerification: true,
    tags: [
      'chinese',
      'vegan',
      'contains_soy',
      'contains_sesame',
      'contains_gluten',
    ],
    ingredients: [
      {
        key: 'noodles',
        name: 'Wheat noodles',
        quantity: '400g',
        category: 'carbs',
        store: 'asian_grocer',
        estimatedPriceCents: 250,
      },
      {
        key: 'soy-sauce',
        name: 'Soy sauce 250ml',
        quantity: '1 tbsp',
        category: 'sauces',
        store: 'coles',
        estimatedPriceCents: 450,
        dealBadge: activeHalfPrice,
      },
      {
        key: 'broccoli',
        name: 'Broccoli',
        quantity: '1 head',
        category: 'vegetables',
        store: 'coles',
        estimatedPriceCents: 290,
      },
    ],
  },
];
