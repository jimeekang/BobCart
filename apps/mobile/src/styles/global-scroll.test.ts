import { describe, expect, it, vi } from 'vitest';

vi.mock('react-native', () => ({
  StyleSheet: {
    create: <TStyles extends Record<string, unknown>>(styles: TStyles) =>
      styles,
  },
}));

describe('global scroll styles', () => {
  it('lets scroll content grow beyond the viewport', async () => {
    const { globalStyles } = await import('./global');

    expect(globalStyles.content).toMatchObject({ flexGrow: 1 });
    expect(globalStyles.content).not.toMatchObject({ flex: 1 });
  });

  it('provides a fixed action bar for form save buttons', async () => {
    const { globalStyles } = await import('./global');

    expect(globalStyles.actionBar).toMatchObject({
      borderTopWidth: 1,
      paddingBottom: expect.any(Number),
    });
  });
});
