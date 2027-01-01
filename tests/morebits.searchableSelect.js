'use strict';

describe('Morebits.searchableSelect', () => {
	let select, input;

	function setup(options = {}, multiple = false) {
		document.body.innerHTML = '<form><label for="choices">Choices</label><select id="choices" name="choices"></select></form>';
		select = document.querySelector('select');
		select.multiple = multiple;
		input = Morebits.searchableSelect(select, options);
		input.focus();
	}

	function search(term) {
		input.value = term;
		input.dispatchEvent(new Event('input', { bubbles: true }));
	}

	function key(name) {
		const event = new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true });
		input.dispatchEvent(event);
		return event;
	}

	function results() {
		return Array.from(document.querySelectorAll('[role=option]'), (row) => row.textContent);
	}

	afterEach(() => {
		input.blur();
		document.body.textContent = '';
		jest.useRealTimers();
	});

	test('matches entire warning groups and dispatches native changes on the original select', () => {
		setup({ matchGroups: true });
		select.innerHTML = `
			<optgroup label="Common warnings">
				<option value="one">First</option>
				<option value="two">Second</option>
				<option disabled>Disabled</option>
			</optgroup>
			<optgroup label="Other"><option>Third</option></optgroup>`;
		$(select).trigger('change');
		const change = jest.fn();
		select.addEventListener('change', change);
		expect(input.value).toBe('First');
		expect(input.labels[0].textContent).toBe('Choices');
		search('COMMON');
		expect(results()).toEqual(['First', 'Second']);
		expect(document.querySelector('strong mark').textContent).toBe('Common');
		key('ArrowDown');
		expect(document.getElementById(input.getAttribute('aria-activedescendant')).textContent).toBe('Second');
		expect(key('Enter').defaultPrevented).toBe(true);
		expect(change).toHaveBeenCalledTimes(1);
		expect(Morebits.QuickForm.getInputData(select.form)).toEqual({ choices: 'two' });
		expect(input.value).toBe('Second');
		expect(input.getAttribute('aria-expanded')).toBe('false');
	});

	test('Escape cancels the search before closing the dialog and blur restores the current selection', () => {
		setup();
		select.add(new Option('Selected'));
		select.add(new Option('Other'));
		const handler = jest.fn();
		select.form.addEventListener('keydown', handler);
		search('other');
		key('Escape');
		expect(handler).not.toHaveBeenCalled();
		expect(input.value).toBe('Selected');
		key('Escape');
		expect(handler).toHaveBeenCalledTimes(1);
		key('ArrowDown');
		expect(results()).toHaveLength(2);
		search('other');
		input.blur();
		expect(input.value).toBe('Selected');
		expect(input.hasAttribute('aria-activedescendant')).toBe(false);
	});

	test('refreshes a pending delsort search and renders accented and literal text safely', () => {
		setup({ getUrl: (value) => '/wiki/' + value }, true);
		search('e [');
		expect(results()).toEqual([]);
		select.add(new Option('Café [<b>]', 'Cafe'));
		select.add(new Option('Coffee'));
		$(select).trigger('change');
		expect(results()).toEqual(['Café [<b>]']);
		expect(document.querySelector('mark').textContent).toBe('é [');
		document.querySelector('[role=option]').click();
		expect(document.querySelector('a').getAttribute('href')).toBe('/wiki/Cafe');
		expect(document.querySelector('a').target).toBe('_blank');
		expect(document.querySelector('b')).toBeNull();
		expect($(select).val()).toEqual(['Cafe']);
		document.querySelector('button').click();
		expect($(select).val()).toEqual([]);
	});

	test('namespace matches start at a word boundary and stay in sync with preset changes', () => {
		setup({ wordBeginning: true, placeholder: 'Namespaces' }, true);
		select.add(new Option('(Article)', '0'));
		select.add(new Option('User', '2'));
		select.add(new Option('User talk', '3'));
		search('alk');
		expect(results()).toEqual([]);
		search('ta');
		expect(results()).toEqual(['User talk']);
		key('Enter');
		expect(Morebits.QuickForm.getInputData(select.form)).toEqual({ choices: ['3'] });
		$(select).val(['0', '2']).trigger('change');
		expect(document.querySelectorAll('button')).toHaveLength(2);
		key('Backspace');
		expect($(select).val()).toEqual(['0']);
		expect(input.value).toBe('User');
		key('Escape');
		$(select).val(null).trigger('change');
		expect(document.querySelector('button')).toBeNull();
		expect(input.placeholder).toBe('Namespaces');
	});

	test('Enter preserves a selected restriction while Ctrl+Space toggles it', () => {
		setup({}, true);
		select.add(new Option('Talk', '1', true, true));
		input.click();
		key('Enter');
		expect($(select).val()).toEqual(['1']);
		input.click();
		input.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', ctrlKey: true }));
		expect($(select).val()).toEqual([]);
	});

	test('debounces page searches and ignores stale responses, including after closing', async () => {
		jest.useFakeTimers();
		const requests = {};
		const lookup = jest.fn((term) => new Promise((resolve) => {
			requests[term] = resolve;
		}));
		setup({ search: lookup }, true);
		input.click();
		jest.advanceTimersByTime(100);
		expect(lookup).not.toHaveBeenCalled();
		search('A');
		search('Ab');
		jest.advanceTimersByTime(100);
		search('Abc');
		jest.advanceTimersByTime(100);
		expect(lookup).toHaveBeenCalledTimes(2);
		requests.Abc(['Abc']);
		await Promise.resolve();
		requests.Ab(['Ab']);
		await Promise.resolve();
		expect(results()).toEqual(['Abc']);
		search('Next');
		expect(input.getAttribute('aria-expanded')).toBe('false');
		expect(document.querySelector('[role=status]').textContent).toBe('');
		jest.advanceTimersByTime(100);
		expect(key('Escape').defaultPrevented).toBe(true);
		requests.Next(['Next']);
		await Promise.resolve();
		expect(results()).toEqual([]);
		expect(input.getAttribute('aria-expanded')).toBe('false');
	});

	test('allows choosing a filtered page while waiting and after a failed refresh', async () => {
		jest.useFakeTimers();
		const lookup = jest.fn().mockResolvedValueOnce(['Car', 'Cat']).mockRejectedValueOnce(new Error());
		setup({ search: lookup }, true);
		search('Ca');
		await jest.advanceTimersByTimeAsync(100);
		search('Cat');
		expect(results()).toEqual(['Cat']);
		await jest.advanceTimersByTimeAsync(100);
		expect(results()).toEqual(['Cat']);
		search('Car');
		key('Enter');
		await jest.advanceTimersByTimeAsync(100);
		expect(lookup).toHaveBeenCalledTimes(2);
		expect($(select).val()).toEqual(['Car']);
	});

	test('handles failed page searches, reuses existing options and enforces the page limit', async () => {
		jest.useFakeTimers();
		const lookup = jest.fn().mockRejectedValueOnce(new Error()).mockResolvedValue(['User:Example']);
		setup({ search: lookup, limit: 10 }, true);
		select.add(new Option('User:Example', 'User:Example'));
		for (let i = 1; i < 10; i++) {
			select.add(new Option('Page ' + i, String(i), true, true));
		}
		search('[');
		await jest.advanceTimersByTimeAsync(100);
		expect(document.querySelector('[role=status]').textContent).toMatch(/invalid/);
		search('User:Ex');
		await jest.advanceTimersByTimeAsync(100);
		key('Enter');
		expect(select.options).toHaveLength(10);
		expect(select.selectedOptions).toHaveLength(10);
		search('More');
		await jest.advanceTimersByTimeAsync(100);
		expect(lookup).toHaveBeenCalledTimes(2);
		expect(document.querySelector('[role=status]').textContent).toMatch(/10 pages/);
	});
});
