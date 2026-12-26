const common = {
  requireModule: ['tsx/cjs'],
  require: ['src/**/*.ts'],
  format: ['pretty'],
};

module.exports = {
  default: { ...common, tags: 'not @wip' },
  smoke: { ...common, tags: '@smoke and not @wip' },
  ci: { ...common, tags: '@regression and not @wip', format: ['progress'] },
};
