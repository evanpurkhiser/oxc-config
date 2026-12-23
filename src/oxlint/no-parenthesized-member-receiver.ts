import type {Rule} from '@oxlint/plugins';

const noParenthesizedMemberReceiver: Rule = {
  create(context) {
    const {sourceCode} = context;

    return {
      MemberExpression(node) {
        // The ESTree expression range excludes grouping parentheses.
        const opening = sourceCode.getTokenBefore(node.object);
        const closing = sourceCode.getTokenAfter(node.object);

        if (opening?.value !== '(' || closing?.value !== ')') {
          return;
        }

        context.report({
          loc: opening.loc,
          message:
            'Remove redundant parentheses or extract the receiver into a variable before accessing its property.',
        });
      },
    };
  },
};

export default noParenthesizedMemberReceiver;
