const testomat = require('@testomatio/reporter');

Feature('Testomat functions @Sc235261f');

Scenario('Upload file @T74537396', async () => {
  testomat.artifact('artifacts/artifact-test-text.txt');
});

Scenario('Upload image @T30fd50a4', async () => {
  testomat.artifact({
    path: 'artifacts/artifact-test-image.png',
  });
});

Scenario('Add Step to report @Td42105cf', async () => {
  testomat.step('This is step message');
});

Scenario('Add log message to report @T04371c2c', async () => {
  testomat.log('This is log message');
  testomat.log`This is log message with template literal`;
});
