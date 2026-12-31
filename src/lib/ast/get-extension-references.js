import nunjucks from 'nunjucks';


export function getExtensionReferences(nodes) {
    return nodes.findAll(nunjucks.nodes.CallExtension).map(({extName}) => extName);
}
