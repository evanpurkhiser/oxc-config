import {RuleTester} from 'oxlint/plugins-dev';

import {describe, it} from 'node:test';

import plugin from '../src/oxlint/plugin.mjs';

RuleTester.describe = describe;
RuleTester.it = it;

const ruleName = 'no-parenthesized-member-receiver';
const tester = new RuleTester({languageOptions: {parserOptions: {lang: 'ts'}}});

tester.run(ruleName, plugin.rules[ruleName], {
  valid: [
    'const items = (input ?? []); items.map(fn);',
    'getItems().map(fn);',
    'obj?.method?.();',
    '(obj.method)();',
    '(obj.property);',
    'obj.nested.property;',
    'obj?.nested?.[key];',
    'use((obj.property));',
    'obj.nested.method();',
    'new namespace.nested.Constructor();',
    'new (input ?? Fallback)();',
    'use(obj.method());',
  ],
  invalid: [
    '(whatever).anything;',
    '(input ?? []).length;',
    '(input ?? []).nested.length;',
    '(obj)[key];',
    '(obj)?.property;',
    '(obj)?.[key];',
    '(obj).property = value;',
    '(obj).method();',
    '(ready ? items : []).map(fn);',
    '((input ?? [])).map(fn);',
    '(await getItems()).map(fn);',
    '(input as Item[]).map<Result>(fn);',
    '(input /* comment */)?.[method]?.();',
    '(obj).method!();',
    '(input ?? []).nested.method();',
    '(input ?? fallback)?.nested[method]?.();',
    '(input ?? fallback).nested!.method();',
    '(input ?? fallback).method().otherMethod();',
    'new (input ?? Fallback).Constructor();',
    'new (input ?? Fallback).nested.Constructor();',
  ].map(code => ({code, errors: 1})),
});
