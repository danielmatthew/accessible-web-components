import { cli as analyze } from '@custom-elements-manifest/analyzer/cli.js';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { basename, dirname } from 'node:path';

const read = path => readFileSync(path, 'utf8');
const readIfExists = path => (existsSync(path) ? read(path) : undefined);

const isPublic = ({ name, privacy, static: isStatic }) =>
  !isStatic && !name.startsWith('_') && (privacy ?? 'public') === 'public';

/**
 * Describes an element's API, using its source and JSDoc comments
 */
const getElement = ({ tagName, description, members = [], ...declaration }) => {
  const fields = members.filter(member => member.kind === 'field' && isPublic(member));
  const undocumented = [{ name: 'class', description }, ...fields].filter(
    item => !item.description,
  );

  if (undocumented.length > 0) {
    const names = undocumented.map(({ name }) => name).join(', ');
    throw new Error(`<${tagName}> needs a JSDoc description for: ${names}`);
  }

  return {
    tagName,
    description,
    properties: fields.sort((a, b) => a.name.localeCompare(b.name)),
    // Methods are only part of the public API once they've been described
    methods: members.filter(
      member => member.kind === 'method' && isPublic(member) && member.description,
    ),
    slots: declaration.slots ?? [],
    events: declaration.events ?? [],
    cssParts: declaration.cssParts ?? [],
    cssProperties: declaration.cssProperties ?? [],
  };
};

/**
 * @param { string } entry The module that defines the component's elements
 * @returns { Array } The API of each element, in the order they're defined
 */
const getElements = (entry, modules) => {
  const definitions = modules
    .find(({ path }) => path === entry)
    .exports.filter(({ kind }) => kind === 'custom-element-definition');

  return definitions.map(({ name, declaration }) => {
    const source = modules.find(({ path }) => path === declaration.module.replace(/^\//, ''));
    const element = source.declarations.find(item => item.name === declaration.name);

    return getElement({ ...element, tagName: name });
  });
};

/**
 * Finds every package in `components/`, along with its docs and API
 */
export const getComponents = async () => {
  const { modules } = await analyze({
    argv: [
      'analyze',
      '--litelement',
      '--quiet',
      '--globs',
      'components/*/src/**/*.js',
      'components/*/awc-*.js',
    ],
    cwd: process.cwd(),
    noWrite: true,
  });

  return globSync('components/*/package.json')
    .sort()
    .map(packagePath => {
      const directory = dirname(packagePath);
      const name = basename(directory);
      const entry = `${directory}/awc-${name}.js`;
      const pagePath = `${directory}/docs/index.md`;

      [entry, pagePath].forEach(path => {
        if (!existsSync(path)) {
          throw new Error(`${path} is missing: the docs site needs it to document ${name}`);
        }
      });

      const { name: packageName, version } = JSON.parse(read(packagePath));

      return {
        name,
        directory,
        entry,
        packageName,
        version,
        page: read(pagePath),
        examples: Object.fromEntries(
          globSync(`${directory}/docs/examples/*.html`).map(path => [basename(path), read(path)]),
        ),
        exampleStyles: readIfExists(`${directory}/docs/examples/styles.css`),
        elements: getElements(entry, modules),
      };
    });
};
