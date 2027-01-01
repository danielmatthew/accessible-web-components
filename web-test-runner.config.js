import { playwrightLauncher } from '@web/test-runner-playwright';

const packages = ['alert', 'disclosure', 'tabs'];

export default {
  nodeResolve: true,
  // Run a single package with `pnpm test --group tabs`
  groups: packages.map(name => ({
    name,
    files: `components/${name}/test/**/*.test.js`,
  })),
  browsers: ['chromium', 'firefox', 'webkit'].map(product => playwrightLauncher({ product })),
};
