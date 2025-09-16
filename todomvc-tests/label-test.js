const { label } = require('@testomatio/reporter');

Feature('Label Test @S5035e711');

Scenario('Check label replacement @T2b920433', async ({ TodosPage }) => {

label('Type', ['Functional', 'Smoke']);

  console.log('Navigated to Todos page (mocked)');
  console.log('Entered todo: Initial Todo (mocked)');
  console.log('Edited todo #1 to: boom (mocked)');
  console.log('Checked todo #1 equals: boom (mocked)');

  for (let i = 5; i <= 20; i++) {
    console.log(`Step ${i} (mocked)`);
  }
});
