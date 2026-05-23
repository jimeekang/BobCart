export const contextLayers = [
  'domain',
  'application',
  'ports',
  'infrastructure',
  'presentation',
] as const;

export type ContextLayer = (typeof contextLayers)[number];

export type BoundedContext = {
  readonly displayName: string;
  readonly layers: typeof contextLayers;
  readonly name: string;
};

export const boundedContexts = [
  { displayName: 'Auth', layers: contextLayers, name: 'auth' },
  { displayName: 'Onboarding', layers: contextLayers, name: 'onboarding' },
  { displayName: 'Location', layers: contextLayers, name: 'location' },
  { displayName: 'Deals', layers: contextLayers, name: 'deals' },
  {
    displayName: 'Meal planning',
    layers: contextLayers,
    name: 'meal-planning',
  },
  {
    displayName: 'Shopping list',
    layers: contextLayers,
    name: 'shopping-list',
  },
  { displayName: 'Billing', layers: contextLayers, name: 'billing' },
  {
    displayName: 'Notifications',
    layers: contextLayers,
    name: 'notifications',
  },
  { displayName: 'Feedback', layers: contextLayers, name: 'feedback' },
  { displayName: 'Analytics', layers: contextLayers, name: 'analytics' },
  {
    displayName: 'Substitution',
    layers: contextLayers,
    name: 'substitution',
  },
] as const satisfies readonly BoundedContext[];

export type BoundedContextName = (typeof boundedContexts)[number]['name'];

export function getBoundedContext(
  name: string,
): (typeof boundedContexts)[number] | undefined {
  return boundedContexts.find((context) => context.name === name);
}
