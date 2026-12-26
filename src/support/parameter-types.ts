import { defineParameterType } from '@cucumber/cucumber';

defineParameterType({
  name: 'price',
  regexp: /\$(\d+)/,
  transformer: (digits: string) => Number(digits),
});

defineParameterType({
  name: 'should',
  regexp: /should not|should/,
  transformer: (text: string) => text === 'should',
});
