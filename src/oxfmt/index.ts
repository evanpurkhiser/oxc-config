import type {FormatConfig} from 'oxfmt';

export interface CustomizationOptions {
  sortImports?: {
    projectInternal?: string[];
  };
}

function createConfig({sortImports}: CustomizationOptions = {}) {
  const projectInternal = sortImports?.projectInternal ?? [];

  return {
    bracketSpacing: false,
    printWidth: 90,
    singleQuote: true,
    arrowParens: 'avoid',
    sortImports: {
      sortSideEffects: true,
      customGroups: [
        {
          groupName: 'react-libs',
          selector: 'external',
          elementNamePattern: ['react', 'react-**'],
        },
        {
          groupName: 'project-internal',
          selector: 'import',
          elementNamePattern: ['src', 'src/**', 'app', 'app/**', ...projectInternal],
        },
      ],
      groups: [
        'side_effect',
        'react-libs',
        'external',
        'builtin',
        'project-internal',
        'parent',
        ['sibling', 'index'],
        'unknown',
      ],
    },
  } satisfies FormatConfig;
}

export const oxfmt = {...createConfig(), customize: createConfig};

Object.defineProperty(oxfmt, 'customize', {enumerable: false});
