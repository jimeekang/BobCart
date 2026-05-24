import { controlStyles } from './global-controls';
import { featureStyles } from './global-feature';
import { foundationStyles } from './global-foundation';
import { bobCartTokens as tokens } from './tokens';

export const globalStyles = {
  ...foundationStyles,
  ...controlStyles,
  ...featureStyles,
};

export { tokens as bobCartTokens };
