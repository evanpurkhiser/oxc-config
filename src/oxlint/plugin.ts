import noMultilineNestedCall from './no-multiline-nested-call.ts';
import noParenthesizedMemberReceiver from './no-parenthesized-member-receiver.ts';
import noSingleLineJsdoc from './no-single-line-jsdoc.ts';

export default {
  rules: {
    'no-multiline-nested-call': noMultilineNestedCall,
    'no-parenthesized-member-receiver': noParenthesizedMemberReceiver,
    'no-single-line-jsdoc': noSingleLineJsdoc,
  },
};
