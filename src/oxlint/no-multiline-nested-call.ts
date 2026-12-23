import type {Rule} from '@oxlint/plugins';

const noMultilineNestedCall: Rule = {
  meta: {
    messages: {
      extractCall: 'Assign the multiline call result to a variable before passing it.',
    },
  },
  create(context) {
    return {
      CallExpression(node) {
        if (node.arguments.length !== 1) {
          return;
        }

        const [argument] = node.arguments;
        const expression =
          argument.type === 'ChainExpression' ? argument.expression : argument;

        if (
          expression.type !== 'CallExpression' ||
          argument.loc.start.line === argument.loc.end.line
        ) {
          return;
        }

        context.report({node: argument, messageId: 'extractCall'});
      },
    };
  },
};

export default noMultilineNestedCall;
