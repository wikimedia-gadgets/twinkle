'use strict';

const getGadgetDefinition = require('../scripts/gadget-definition');

test('Only testwiki omits the autoconfirmed requirement', async () => {
	const standard = await getGadgetDefinition('https://en.wikipedia.org/w/api.php');
	expect(standard).toContain('|rights=autoconfirmed');
	expect(await getGadgetDefinition('https://test.wikipedia.org/w/api.php'))
		.toBe(standard.replace(' |rights=autoconfirmed', ''));
	expect(await getGadgetDefinition('https://example.org/w/api.php')).toBe(standard);
});

test('Twinkle initializes when the gadget is loaded for an unconfirmed user', () => {
	mw.config.set('wgUserGroups', ['*', 'user']);
	delete window.Twinkle;
	jest.isolateModules(() => {
		require('../src/twinkle.js');
	});
	expect(window.Twinkle).toBeDefined();
});
