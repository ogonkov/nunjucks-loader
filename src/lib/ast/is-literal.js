import nunjucks from 'nunjucks';

export function isLiteral(node) {
    return node instanceof nunjucks.nodes.Literal;
}
