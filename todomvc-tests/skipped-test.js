const { linkTest, label } = require('@testomatio/reporter');

Feature('Skipped LinkTest Example @S7e85bf99');

Scenario('Skipped LinkTest Example @skipped @T64f45a1f', async ({ I }) => {
    linkTest('@T6702cc41', '@Tfc49752c');

    label('Notes', 'qa-test');
    label('Severity', '❄️ Minor');
    label('version', '1.5');

  I.say('Importing test into Testomat'); 
});
