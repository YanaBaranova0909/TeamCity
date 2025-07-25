const testomat = require('@testomatio/reporter');

Feature('Testomat functions @Sc235261f');

Scenario('Upload file @Tae1352ce', async () => {
  testomat.artifact('artifacts/artifact-test-text.txt');
});

Scenario('Upload image @T00a84b5f', async () => {
  testomat.artifact({
    path: 'artifacts/artifact-test-image.png',
  });
});

Scenario('Add Step to report @T45fb1ca1', async () => {
  testomat.step('This is step message');
});

Scenario('Add log message to report @Tbb9ae606', async () => {
  testomat.log('This is log message');
  testomat.log`This is log message with template literal`;
});
