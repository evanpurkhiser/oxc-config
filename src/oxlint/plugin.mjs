import noMultilineNestedCall from './no-multiline-nested-call.mjs';
import noParenthesizedMethodReceiver from './no-parenthesized-method-receiver.mjs';
import noSingleLineJsdoc from './no-single-line-jsdoc.mjs';

export default {
  rules: {
    'no-multiline-nested-call': noMultilineNestedCall,
    'no-parenthesized-method-receiver': noParenthesizedMethodReceiver,
    'no-single-line-jsdoc': noSingleLineJsdoc,
  },
};
