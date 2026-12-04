import template from './templates/message.njk';

const preview = document.getElementById('preview');

function render() {
    preview.innerHTML = template({ name: 'Nunjucks' });
}

render();

if (import.meta.webpackHot) {
    import.meta.webpackHot.accept('./templates/message.njk', render);
}
