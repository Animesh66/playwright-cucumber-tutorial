const common = {
  requireModule: ['tsx/cjs'],
  require: ['src/**/*.ts'],
  format: ['pretty', 'html:reports/report.html', 'junit:reports/junit.xml'],
};

module.exports = {
  default: { ...common, tags: 'not @wip' },
  smoke: { ...common, tags: '@smoke and not @wip' },
  ci: { ...common, parallel: 3, tags: '@regression and not @wip', format: ['progress', 'html:reports/report.html', 'junit:reports/junit.xml'] },
};
