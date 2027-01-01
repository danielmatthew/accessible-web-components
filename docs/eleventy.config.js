import { HtmlBasePlugin } from '@11ty/eleventy';
import syntaxHighlight from '@11ty/eleventy-plugin-syntaxhighlight';
import { build } from 'esbuild';
import { readFileSync } from 'node:fs';
import { getComponents } from './lib/components.js';

const OUTPUT = 'docs/dist';

const { homepage } = JSON.parse(readFileSync('package.json', 'utf8'));

const escapeHtml = text =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/** @param { import('@11ty/eleventy').UserConfig } eleventyConfig */
export default async function config(eleventyConfig) {
  const components = await getComponents();

  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.addPlugin(syntaxHighlight, {
    // Long lines scroll, so keyboard users need to be able to focus them
    preAttributes: { tabindex: 0 },
  });

  eleventyConfig.addGlobalData('repository', homepage.replace(/#.*$/, ''));
  eleventyConfig.addPassthroughCopy({ 'docs/assets': 'assets' });

  // Each component's docs live in its own folder, so add them as pages here
  components.forEach(component => {
    eleventyConfig.addTemplate(`components/${component.name}.md`, component.page, {
      component,
      layout: 'component.njk',
      tags: 'component',
    });
  });

  eleventyConfig.addCollection('componentsByTitle', api =>
    api.getFilteredByTag('component').sort((a, b) => a.data.title.localeCompare(b.data.title)),
  );

  eleventyConfig.addFilter('exampleSource', (file, component) => {
    const source = component.examples[file];

    if (!source) {
      throw new Error(`${component.directory}/docs/examples/${file} doesn't exist`);
    }

    return source;
  });

  // Descriptions come from JSDoc, where backticks are the only formatting in use
  eleventyConfig.addFilter('inlineCode', text =>
    escapeHtml(text).replace(/`([^`]+)`/g, '<code>$1</code>'),
  );

  // Bundles each component separately; shared code, such as Lit, is split into its own file
  eleventyConfig.on('eleventy.before', () =>
    build({
      entryPoints: Object.fromEntries(components.map(({ name, entry }) => [name, entry])),
      outdir: `${OUTPUT}/assets/components`,
      bundle: true,
      format: 'esm',
      minify: true,
      splitting: true,
    }),
  );

  // These files are read above, so the config has to run again when they change
  eleventyConfig.addWatchTarget('./components/*/{docs,src}/**/*', { resetConfig: true });
  eleventyConfig.addWatchTarget('./components/*/*.{js,json}', { resetConfig: true });

  return {
    dir: { input: 'docs', output: OUTPUT },
    // Leaves `{{ }}` in component docs alone
    markdownTemplateEngine: false,
  };
}
