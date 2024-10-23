const Template = require('./src/template');
const Options = require('./src/options');

const template = new Template(new Options('javascript', 'react'));
const customizedTemplate = template.customize('{{ language }} {{ framework }}');
console.log(customizedTemplate);