// Entry point of the application
const { Command } = require('commander');

const program = new Command();
program.version('1.0.0');
program.option('--help');
program.parse(process.argv);