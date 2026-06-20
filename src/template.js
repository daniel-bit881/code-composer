const path = require('path');
const fs = require('fs');
const templateEngine = {}

templateEngine.render = (template, data) => {
    // Use cross-platform path separator
    const filePath = path.join(__dirname, '..', 'templates', template);
    const fileContent = fs.readFileSync(filePath, 'utf8');
    // ... rest of the rendering logic ...
};

module.exports = templateEngine;