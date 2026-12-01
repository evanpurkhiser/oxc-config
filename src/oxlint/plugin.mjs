import comments from './comments.mjs';
import noMultilineNestedCall from './no-multiline-nested-call.mjs';

export default {
  rules: {
    ...comments.rules,
    'no-multiline-nested-call': noMultilineNestedCall,
  },
};
