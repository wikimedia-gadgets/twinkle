'use strict';

const fs = require('fs').promises;
const path = require('path');

module.exports = async function getGadgetDefinition(apiUrl) {
	const definition = (await fs.readFile(path.join(__dirname, '../gadget.txt'), 'utf8')).replace(/\r\n/g, '\n');
	return new URL(apiUrl).hostname === 'test.wikipedia.org' ?
		definition.replace(' |rights=autoconfirmed', '') :
		definition;
};
