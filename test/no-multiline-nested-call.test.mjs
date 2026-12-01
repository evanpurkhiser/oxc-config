import {RuleTester} from 'oxlint/plugins-dev';

import {describe, it} from 'node:test';

import plugin from '../src/oxlint/plugin.mjs';

RuleTester.describe = describe;
RuleTester.it = it;

const ruleName = 'no-multiline-nested-call';
const tester = new RuleTester({languageOptions: {parserOptions: {lang: 'ts'}}});

tester.run(ruleName, plugin.rules[ruleName], {
  valid: [
    'send();',
    'send(\n  format(value),\n);',
    'send({\n  value,\n});',
    'items.map(item => {\n  return format(item);\n});',
    'send(topic, format({\n  value,\n}));',
    'send(...format({\n  value,\n}));',
    'send(format?.({\n  value,\n}).text);',
    'const message = format({\n  value,\n});\nsend(message);',
  ],
  invalid: [
    {
      code: 'await send(\n  helper.format({\n    value,\n  }),\n);',
      errors: [{messageId: 'extractCall', line: 2, column: 2, endLine: 4, endColumn: 4}],
    },
    {
      code: 'send(format<string>(\r\n  value,\r\n));',
      errors: [{messageId: 'extractCall'}],
    },
    {
      code: 'send?.(helper.format?.({\n  value,\n}));',
      errors: [{messageId: 'extractCall'}],
    },
  ],
});
