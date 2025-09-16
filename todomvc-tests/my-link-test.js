const { label, linkJira, linkTest } = require('@testomatio/reporter');

Feature('My Link Test @Sa02c6836');

Scenario('my-link-test @T174c152c', async ({ TodosPage }) => {

  linkTest('@Td9405a96', '@T9e5894ce');
  linkJira('KAN-7');
  label('Type', 'Smoke');
  label('Type', 'Regression');
  label('number', '5', '6');
  label('string', 'qa');
  label('Automatable'); 


  console.log('Navigated to Todos page (mocked)');
  console.log('Entered todo: Initial Todo (mocked)');
  console.log('Edited todo #1 to: boom (mocked)');
  console.log('Checked todo #1 equals: boom (mocked)');

  for (let i = 5; i <= 20; i++) {
    console.log(`Step ${i} (mocked)`);
  }
});
