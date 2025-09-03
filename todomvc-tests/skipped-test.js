const { linkTest, label } = require('@testomatio/reporter');

Feature('Skipped LinkTest Example');

Scenario('Skipped LinkTest Example @skipped', async ({ I }) => {
    linkTest('@T6702cc41', '@Tfc49752c');

    label('Notes', 'qa-test');
    label('Severity', '❄️ Minor');
    label('version', '1.5');

  I.say('Importing test into Testomat'); 
});
