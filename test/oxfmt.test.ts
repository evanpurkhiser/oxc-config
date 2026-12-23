import {format} from 'oxfmt';

import assert from 'node:assert/strict';
import {it} from 'node:test';

import {oxfmt} from '../src/oxfmt.ts';

it('exposes the default config when spread', () => {
  assert.deepEqual({...oxfmt}, oxfmt.customize());
});

it('groups workspace packages with project aliases only in the customized config', async () => {
  const config = oxfmt.customize({sortImports: {projectInternal: ['@places/**']}});
  const source = `import {place} from '@places/common/place';
import {query} from 'library';

import {app} from 'app';
import {map} from 'src/map';

import {local} from './local';
`;

  const customized = await format('index.ts', source, config);

  assert.equal(
    customized.code,
    `import {query} from 'library';

import {place} from '@places/common/place';
import {app} from 'app';
import {map} from 'src/map';

import {local} from './local';
`,
  );

  const defaults = await format('index.ts', source, oxfmt);

  assert.equal(defaults.code, source);
});
