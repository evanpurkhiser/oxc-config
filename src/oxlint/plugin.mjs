import noMultilineNestedCall from './no-multiline-nested-call.mjs';
import noParenthesizedMemberReceiver from './no-parenthesized-member-receiver.mjs';
import noSingleLineJsdoc from './no-single-line-jsdoc.mjs';

export default {
  rules: {
    'no-multiline-nested-call': noMultilineNestedCall,
    'no-parenthesized-member-receiver': noParenthesizedMemberReceiver,
    'no-single-line-jsdoc': noSingleLineJsdoc,
  },
};
