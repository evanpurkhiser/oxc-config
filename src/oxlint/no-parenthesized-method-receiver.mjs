export default {
  create(context) {
    const {sourceCode} = context;

    function checkReceiver(node) {
      let receiver = node.callee;

      while (true) {
        if (
          receiver.type === 'ChainExpression' ||
          receiver.type === 'TSNonNullExpression' ||
          receiver.type === 'TSInstantiationExpression'
        ) {
          receiver = receiver.expression;
          continue;
        }

        if (receiver.type !== 'MemberExpression') {
          return;
        }

        receiver = receiver.object;

        // The ESTree expression range excludes grouping parentheses.
        const opening = sourceCode.getTokenBefore(receiver);
        const closing = sourceCode.getTokenAfter(receiver);

        if (opening?.value !== '(' || closing?.value !== ')') {
          continue;
        }

        context.report({
          loc: opening.loc,
          message:
            'Remove redundant parentheses or extract the method receiver into a variable.',
        });
        return;
      }
    }

    return {
      CallExpression: checkReceiver,
      NewExpression: checkReceiver,
    };
  },
};
