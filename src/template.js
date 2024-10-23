class Template {
    constructor(options) {
        this.options = options;
    }

    customize(template) {
        let customizedTemplate = template;

        if (this.options.language) {
            customizedTemplate = customizedTemplate.replace(/{{ language }}/, this.options.language);
        }

        if (this.options.framework) {
            customizedTemplate = customizedTemplate.replace(/{{ framework }}/, this.options.framework);
        }

        return customizedTemplate;
    }
}

module.exports = Template;