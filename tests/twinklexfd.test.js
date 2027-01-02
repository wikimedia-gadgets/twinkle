'use strict';

describe('modules/twinklexfd', () => {
	describe('insertRMTR', () => {
		test('0 rows, 1 line breaks', () => {
			const pageWikitext =
`<!-- Insert the following code below, filling in page names and reason: {{subst:RMassist| current page title | new title | reason = reason for move}} and enter on a new line, at the bottom of the existing list; do not add spare lines between entries; do not add a bullet point; if you do not wish the request to be converted into an RM if contested, then add |discuss=no -->
==== Requests to revert undiscussed moves ====`;
			const wikitextToInsert = '* {{RMassist/core}}';
			const expected =
`<!-- Insert the following code below, filling in page names and reason: {{subst:RMassist| current page title | new title | reason = reason for move}} and enter on a new line, at the bottom of the existing list; do not add spare lines between entries; do not add a bullet point; if you do not wish the request to be converted into an RM if contested, then add |discuss=no -->
* {{RMassist/core}}

==== Requests to revert undiscussed moves ====`;
			expect(Twinkle.xfd.insertRMTR(pageWikitext, wikitextToInsert)).toBe(expected);
		});

		test('0 rows, 1 line breaks', () => {
			const pageWikitext =
`<!-- Insert the following code below, filling in page names and reason: {{subst:RMassist| current page title | new title | reason = reason for move}} and enter on a new line, at the bottom of the existing list; do not add spare lines between entries; do not add a bullet point; if you do not wish the request to be converted into an RM if contested, then add |discuss=no -->

==== Requests to revert undiscussed moves ====`;
			const wikitextToInsert = '* {{RMassist/core}}';
			const expected =
`<!-- Insert the following code below, filling in page names and reason: {{subst:RMassist| current page title | new title | reason = reason for move}} and enter on a new line, at the bottom of the existing list; do not add spare lines between entries; do not add a bullet point; if you do not wish the request to be converted into an RM if contested, then add |discuss=no -->
* {{RMassist/core}}

==== Requests to revert undiscussed moves ====`;
			expect(Twinkle.xfd.insertRMTR(pageWikitext, wikitextToInsert)).toBe(expected);
		});

		test('0 rows, 2 line breaks', () => {
			const pageWikitext =
`<!-- Insert the following code below, filling in page names and reason: {{subst:RMassist| current page title | new title | reason = reason for move}} and enter on a new line, at the bottom of the existing list; do not add spare lines between entries; do not add a bullet point; if you do not wish the request to be converted into an RM if contested, then add |discuss=no -->


==== Requests to revert undiscussed moves ====`;
			const wikitextToInsert = '* {{RMassist/core}}';
			const expected =
`<!-- Insert the following code below, filling in page names and reason: {{subst:RMassist| current page title | new title | reason = reason for move}} and enter on a new line, at the bottom of the existing list; do not add spare lines between entries; do not add a bullet point; if you do not wish the request to be converted into an RM if contested, then add |discuss=no -->
* {{RMassist/core}}

==== Requests to revert undiscussed moves ====`;
			expect(Twinkle.xfd.insertRMTR(pageWikitext, wikitextToInsert)).toBe(expected);
		});

		test('1 rows, 0 line breaks', () => {
			const pageWikitext =
`<!-- Insert the following code below, filling in page names and reason: {{subst:RMassist| current page title | new title | reason = reason for move}} and enter on a new line, at the bottom of the existing list; do not add spare lines between entries; do not add a bullet point; if you do not wish the request to be converted into an RM if contested, then add |discuss=no -->
* {{RMassist/core2}}
==== Requests to revert undiscussed moves ====`;
			const wikitextToInsert = '* {{RMassist/core}}';
			const expected =
`<!-- Insert the following code below, filling in page names and reason: {{subst:RMassist| current page title | new title | reason = reason for move}} and enter on a new line, at the bottom of the existing list; do not add spare lines between entries; do not add a bullet point; if you do not wish the request to be converted into an RM if contested, then add |discuss=no -->
* {{RMassist/core2}}
* {{RMassist/core}}

==== Requests to revert undiscussed moves ====`;
			expect(Twinkle.xfd.insertRMTR(pageWikitext, wikitextToInsert)).toBe(expected);
		});

		test('2 rows, 0 line breaks', () => {
			const pageWikitext =
`<!-- Insert the following code below, filling in page names and reason: {{subst:RMassist| current page title | new title | reason = reason for move}} and enter on a new line, at the bottom of the existing list; do not add spare lines between entries; do not add a bullet point; if you do not wish the request to be converted into an RM if contested, then add |discuss=no -->
* {{RMassist/core2}}
* {{RMassist/core3}}
==== Requests to revert undiscussed moves ====`;
			const wikitextToInsert = '* {{RMassist/core}}';
			const expected =
`<!-- Insert the following code below, filling in page names and reason: {{subst:RMassist| current page title | new title | reason = reason for move}} and enter on a new line, at the bottom of the existing list; do not add spare lines between entries; do not add a bullet point; if you do not wish the request to be converted into an RM if contested, then add |discuss=no -->
* {{RMassist/core2}}
* {{RMassist/core3}}
* {{RMassist/core}}

==== Requests to revert undiscussed moves ====`;
			expect(Twinkle.xfd.insertRMTR(pageWikitext, wikitextToInsert)).toBe(expected);
		});

		test('1 rows, 1 line breaks', () => {
			const pageWikitext =
`<!-- Insert the following code below, filling in page names and reason: {{subst:RMassist| current page title | new title | reason = reason for move}} and enter on a new line, at the bottom of the existing list; do not add spare lines between entries; do not add a bullet point; if you do not wish the request to be converted into an RM if contested, then add |discuss=no -->
* {{RMassist/core2}}

==== Requests to revert undiscussed moves ====`;
			const wikitextToInsert = '* {{RMassist/core}}';
			const expected =
`<!-- Insert the following code below, filling in page names and reason: {{subst:RMassist| current page title | new title | reason = reason for move}} and enter on a new line, at the bottom of the existing list; do not add spare lines between entries; do not add a bullet point; if you do not wish the request to be converted into an RM if contested, then add |discuss=no -->
* {{RMassist/core2}}
* {{RMassist/core}}

==== Requests to revert undiscussed moves ====`;
			expect(Twinkle.xfd.insertRMTR(pageWikitext, wikitextToInsert)).toBe(expected);
		});

		test('1 rows, 2 line breaks', () => {
			const pageWikitext =
`<!-- Insert the following code below, filling in page names and reason: {{subst:RMassist| current page title | new title | reason = reason for move}} and enter on a new line, at the bottom of the existing list; do not add spare lines between entries; do not add a bullet point; if you do not wish the request to be converted into an RM if contested, then add |discuss=no -->
* {{RMassist/core2}}


==== Requests to revert undiscussed moves ====`;
			const wikitextToInsert = '* {{RMassist/core}}';
			const expected =
`<!-- Insert the following code below, filling in page names and reason: {{subst:RMassist| current page title | new title | reason = reason for move}} and enter on a new line, at the bottom of the existing list; do not add spare lines between entries; do not add a bullet point; if you do not wish the request to be converted into an RM if contested, then add |discuss=no -->
* {{RMassist/core2}}
* {{RMassist/core}}

==== Requests to revert undiscussed moves ====`;
			expect(Twinkle.xfd.insertRMTR(pageWikitext, wikitextToInsert)).toBe(expected);
		});
	});

	describe('generateArticleTagWikitext', () => {
		test('deletion, 1st nomination', () => {
			const noinclude = false;
			const outcome = 'deletion';
			const afdtarget = '';
			const number = '';
			const expected = '{{subst:afd|help=off}}\n';
			expect(Twinkle.xfd.callbacks.afd.generateArticleTagWikitext(noinclude, outcome, afdtarget, number)).toBe(expected);
		});
		test('deletion, 1st nomination, noinclude', () => {
			const noinclude = true;
			const outcome = 'deletion';
			const afdtarget = '';
			const number = '';
			const expected = '<noinclude>{{subst:afd|help=off}}</noinclude>\n';
			expect(Twinkle.xfd.callbacks.afd.generateArticleTagWikitext(noinclude, outcome, afdtarget, number)).toBe(expected);
		});
		test('deletion, nth nomination', () => {
			const noinclude = false;
			const outcome = 'deletion';
			const afdtarget = '';
			const number = '24th';
			const expected = '{{subst:afdx|24th|help=off}}\n';
			expect(Twinkle.xfd.callbacks.afd.generateArticleTagWikitext(noinclude, outcome, afdtarget, number)).toBe(expected);
		});
		test('merging, 1st nomination, blank target', () => {
			const noinclude = false;
			const outcome = 'merging';
			const afdtarget = '';
			const number = '';
			const expected = '{{subst:afd|help=off|outcome=merging}}\n';
			expect(Twinkle.xfd.callbacks.afd.generateArticleTagWikitext(noinclude, outcome, afdtarget, number)).toBe(expected);
		});
		test('merging, 1st nomination, target specified', () => {
			const noinclude = false;
			const outcome = 'merging';
			const afdtarget = 'TargetPage';
			const number = '';
			const expected = '{{subst:afd|help=off|outcome=merging|target=TargetPage}}\n';
			expect(Twinkle.xfd.callbacks.afd.generateArticleTagWikitext(noinclude, outcome, afdtarget, number)).toBe(expected);
		});
		test('merging, nth nomination, target specified', () => {
			const noinclude = false;
			const outcome = 'merging';
			const afdtarget = 'TargetPage';
			const number = '4th';
			const expected = '{{subst:afdx|4th|help=off|outcome=merging|target=TargetPage}}\n';
			expect(Twinkle.xfd.callbacks.afd.generateArticleTagWikitext(noinclude, outcome, afdtarget, number)).toBe(expected);
		});
		test('redirect, 1st nomination, blank target', () => {
			const noinclude = false;
			const outcome = 'redirecting';
			const afdtarget = '';
			const number = '';
			const expected = '{{subst:afd|help=off|outcome=redirecting}}\n';
			expect(Twinkle.xfd.callbacks.afd.generateArticleTagWikitext(noinclude, outcome, afdtarget, number)).toBe(expected);
		});
		test('redirect, 1st nomination, target specified', () => {
			const noinclude = false;
			const outcome = 'redirecting';
			const afdtarget = 'TargetPage';
			const number = '';
			const expected = '{{subst:afd|help=off|outcome=redirecting|target=TargetPage}}\n';
			expect(Twinkle.xfd.callbacks.afd.generateArticleTagWikitext(noinclude, outcome, afdtarget, number)).toBe(expected);
		});
		test('draftify, 1st nomination', () => {
			const noinclude = false;
			const outcome = 'draftification';
			const afdtarget = '';
			const number = '';
			const expected = '{{subst:afd|help=off|outcome=draftification}}\n';
			expect(Twinkle.xfd.callbacks.afd.generateArticleTagWikitext(noinclude, outcome, afdtarget, number)).toBe(expected);
		});
	});

	describe('generateUserTalkNoticeWikitext', () => {
		test('afd, deletion, 1st nomination', () => {
			const params = {
				venue: 'afd',
				outcome: 'deletion',
				afdtarget: '',
				numbering: ''
			};
			mw.config.set('wgNamespaceNumber', 0);
			Morebits.pageNameNorm = 'NovemTest110';
			const expected = '\n{{subst:afd notice|page=NovemTest110|action=delete|nom=NovemTest110}} ~~~~';
			expect(Twinkle.xfd.callbacks.generateUserTalkNoticeWikitext(params)).toBe(expected);
		});
		test('afd, deletion, nth nomination', () => {
			const params = {
				venue: 'afd',
				outcome: 'deletion',
				afdtarget: '',
				numbering: ' (4th nomination)'
			};
			mw.config.set('wgNamespaceNumber', 0);
			Morebits.pageNameNorm = 'NovemTest110';
			const expected = '\n{{subst:afd notice|page=NovemTest110|action=delete|nom=NovemTest110 (4th nomination)}} ~~~~';
			expect(Twinkle.xfd.callbacks.generateUserTalkNoticeWikitext(params)).toBe(expected);
		});
		test('afd, merging, 1st nomination, blank target', () => {
			const params = {
				venue: 'afd',
				outcome: 'merging',
				afdtarget: '',
				numbering: ''
			};
			mw.config.set('wgNamespaceNumber', 0);
			Morebits.pageNameNorm = 'NovemTest110';
			const expected = '\n{{subst:afd notice|page=NovemTest110|action=merge|nom=NovemTest110}} ~~~~';
			expect(Twinkle.xfd.callbacks.generateUserTalkNoticeWikitext(params)).toBe(expected);
		});
		test('afd, merging, 1st nomination, with target', () => {
			const params = {
				venue: 'afd',
				outcome: 'merging',
				afdtarget: 'Testing 123',
				numbering: ''
			};
			mw.config.set('wgNamespaceNumber', 0);
			Morebits.pageNameNorm = 'NovemTest110';
			const expected = '\n{{subst:afd notice|page=NovemTest110|action=merge|1=Testing 123|nom=NovemTest110}} ~~~~';
			expect(Twinkle.xfd.callbacks.generateUserTalkNoticeWikitext(params)).toBe(expected);
		});
		test('afd, redirecting, 1st nomination, blank target', () => {
			const params = {
				venue: 'afd',
				outcome: 'redirecting',
				afdtarget: '',
				numbering: ''
			};
			mw.config.set('wgNamespaceNumber', 0);
			Morebits.pageNameNorm = 'NovemTest110';
			const expected = '\n{{subst:afd notice|page=NovemTest110|action=redirect|nom=NovemTest110}} ~~~~';
			expect(Twinkle.xfd.callbacks.generateUserTalkNoticeWikitext(params)).toBe(expected);
		});
		test('afd, redirecting, 1st nomination, with target', () => {
			const params = {
				venue: 'afd',
				outcome: 'redirecting',
				afdtarget: 'Testing 123',
				numbering: ''
			};
			mw.config.set('wgNamespaceNumber', 0);
			Morebits.pageNameNorm = 'NovemTest110';
			const expected = '\n{{subst:afd notice|page=NovemTest110|action=redirect|1=Testing 123|nom=NovemTest110}} ~~~~';
			expect(Twinkle.xfd.callbacks.generateUserTalkNoticeWikitext(params)).toBe(expected);
		});
		test('afd, draftification, 1st nomination', () => {
			const params = {
				venue: 'afd',
				outcome: 'draftification',
				afdtarget: '',
				numbering: ''
			};
			mw.config.set('wgNamespaceNumber', 0);
			Morebits.pageNameNorm = 'NovemTest110';
			const expected = '\n{{subst:afd notice|page=NovemTest110|action=draft|nom=NovemTest110}} ~~~~';
			expect(Twinkle.xfd.callbacks.generateUserTalkNoticeWikitext(params)).toBe(expected);
		});
		test('afd, merging, nth nomination, target with an equals sign', () => {
			const params = {
				venue: 'afd',
				outcome: 'merging',
				afdtarget: 'E=mc2',
				numbering: ' (2nd nomination)'
			};
			mw.config.set('wgNamespaceNumber', 0);
			Morebits.pageNameNorm = 'NovemTest110';
			const expected = '\n{{subst:afd notice|page=NovemTest110|action=merge|1=E=mc2|nom=NovemTest110 (2nd nomination)}} ~~~~';
			expect(Twinkle.xfd.callbacks.generateUserTalkNoticeWikitext(params)).toBe(expected);
		});
		test('mfd, nth nomination', () => {
			const params = {
				venue: 'mfd',
				numbering: ' (2nd nomination)'
			};
			mw.config.set('wgNamespaceNumber', 4);
			Morebits.pageNameNorm = 'Wikipedia:NovemTest110';
			const expected = '\n{{subst:mfd notice|order=&#32; (2nd nomination)|1=Wikipedia:NovemTest110}} ~~~~';
			expect(Twinkle.xfd.callbacks.generateUserTalkNoticeWikitext(params)).toBe(expected);
		});
		// TODO: add tests for tfd, cfd, ffd, rfd
	});

	describe('changeAfdTarget', () => {
		afterEach(() => {
			document.body.innerHTML = '';
		});

		test('merging uses "into"', () => {
			document.body.innerHTML = `
				<input name="outcome" value="merging">
				<input name="afdtarget" value="Foo">
				<textarea name="reason">I propose '''merging''' because </textarea>`;
			const expected = "I propose '''merging''' into [[Foo]] because ";
			Twinkle.xfd.callbacks.changeAfdTarget();
			expect(document.querySelector('[name="reason"]').value).toBe(expected);
		});

		test('redirecting uses "to"', () => {
			document.body.innerHTML = `
				<input name="outcome" value="redirecting">
				<input name="afdtarget" value="Foo">
				<textarea name="reason">I propose '''redirecting''' because </textarea>`;
			const expected = "I propose '''redirecting''' to [[Foo]] because ";
			Twinkle.xfd.callbacks.changeAfdTarget();
			expect(document.querySelector('[name="reason"]').value).toBe(expected);
		});
	});

	describe('addToLog', () => {
		let logSpy;

		beforeEach(() => {
			logSpy = jest.spyOn(Morebits, 'UserspaceLogger').mockImplementation(function () {
				this.log = jest.fn();
			});
			jest.spyOn(Twinkle, 'getPref').mockImplementation((name) => name === 'noLogOnXfdNomination' ? [] : true);
			mw.config.set('wgNamespaceNumber', 14);
			Morebits.pageNameNorm = 'Category:Foo';
		});

		afterEach(() => {
			jest.restoreAllMocks();
		});

		test('cfm uses "into"', () => {
			const params = { venue: 'cfd', xfdcat: 'cfm', action: 'merging', cfdtarget: 'Bar' };
			Twinkle.xfd.callbacks.addToLog(params, null);
			expect(logSpy.mock.instances[0].log.mock.calls[0][0]).toContain('; merging into [[:Category:Bar]]');
		});

		test('cfr uses "to"', () => {
			const params = { venue: 'cfd', xfdcat: 'cfr', action: 'renaming', cfdtarget: 'Bar' };
			Twinkle.xfd.callbacks.addToLog(params, null);
			expect(logSpy.mock.instances[0].log.mock.calls[0][0]).toContain('; renaming to [[:Category:Bar]]');
		});
	});
});
