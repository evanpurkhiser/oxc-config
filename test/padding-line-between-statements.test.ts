import stylistic from '@stylistic/eslint-plugin';
import {RuleTester} from 'oxlint/plugins-dev';

import {describe, it} from 'node:test';

import {common} from '../src/common.ts';

RuleTester.describe = describe;
RuleTester.it = it;

const tester = new RuleTester({languageOptions: {parserOptions: {lang: 'ts'}}});
const rule = 'padding-line-between-statements';
const [, ...options] = common.rules[`@stylistic/${rule}`];

const groups = [
  ['interface Request {\n  id: string;\n}'],
  ['export type Optional<T> = {\n  [Key in keyof T]?: T[Key];\n}; // trailing comment'],
  ['/** The request ID. */\nexport type Id = string;', 'interface Marker {}'],
  ['export default interface Response {\n  status: number;\n}'],
  ['export const status = 200;'],
];

// @ts-expect-error Stylistic declares ESLint rules, which Oxlint accepts through its compatibility layer.
tester.run(rule, stylistic.rules[rule], {
  valid: [
    'type Id = string;\ninterface Marker {}',
    'type Id = string;\n\ninterface Marker {}',
    'namespace Store {\n  const id = "one";\n  interface Item {\n    id: string;\n  }\n}',
    'function setup() {\n  const initial = {\n    value: 1,\n  };\n  return initial;\n}',
  ].map(code => ({code, options})),
  invalid: [
    {
      code: groups.flat().join('\n'),
      output: groups.map(group => group.join('\n')).join('\n\n'),
      options,
      errors: 4,
    },
    {
      name: 'pads module declarations and keeps overloads together',
      code: [
        'export const version = 1;',
        'export const defaults = {\n  name: "track",\n};',
        'export function read(\n  filename: string,\n): string;',
        'export function read(filename: string) {\n  return filename;\n}',
        'export class Reader {\n  version = version;\n}',
        'export enum State {\n  Ready,\n}',
        'export const name = defaults.name;',
        'export const state = State.Ready;',
      ].join('\n'),
      output: [
        'export const version = 1;',
        'export const defaults = {\n  name: "track",\n};',
        'export function read(\n  filename: string,\n): string;\nexport function read(filename: string) {\n  return filename;\n}',
        'export class Reader {\n  version = version;\n}',
        'export enum State {\n  Ready,\n}',
        'export const name = defaults.name;\nexport const state = State.Ready;',
      ].join('\n\n'),
      options,
      errors: 5,
    },
    {
      name: 'pads adjacent types inside a namespace',
      code: 'namespace Store {\n  export interface Item {\n    id: string;\n  }\n  export type Id = string;\n}',
      output:
        'namespace Store {\n  export interface Item {\n    id: string;\n  }\n\n  export type Id = string;\n}',
      options,
      errors: 1,
    },
  ],
});
