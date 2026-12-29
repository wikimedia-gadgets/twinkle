'use strict';

describe('Morebits.autocomplete', () => {
	let get;

	beforeEach(() => {
		jest.useFakeTimers();
		get = jest.spyOn(mw.Api.prototype, 'get');
	});

	afterEach(() => {
		document.activeElement.blur();
		document.body.textContent = '';
		get.mockRestore();
		jest.useRealTimers();
	});

	function setup(autocomplete, options = {}) {
		const form = new Morebits.QuickForm();
		form.append({ type: 'input', label: 'Target', name: 'target', autocomplete, ...options });
		return document.body.appendChild(form.render()).querySelector('input');
	}

	async function type(input, term) {
		input.focus();
		input.value = term;
		input.dispatchEvent(new Event('input', { bubbles: true }));
		await jest.advanceTimersByTimeAsync(100);
	}

	function key(input, name) {
		const event = new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true });
		input.dispatchEvent(event);
		return event.defaultPrevented;
	}

	test('keeps typed values until an explicit selection and fires the native input handler once', async () => {
		get.mockResolvedValue({ query: { prefixsearch: [{ title: 'Talk:Example' }] } });
		const event = jest.fn();
		const input = setup('page', { required: true, value: 'Prefilled', event });
		expect(input.value).toBe('Prefilled');
		expect(input.labels[0].textContent).toBe('Target');
		await type(input, 'Talk:Ex');
		expect(get).toHaveBeenCalledWith(expect.objectContaining({ list: 'prefixsearch', psnamespace: 1, pssearch: 'Ex' }));
		expect(key(input, 'Enter')).toBe(false);
		expect(key(input, 'Escape')).toBe(true);
		expect(input.value).toBe('Talk:Ex');
		await type(input, '[[Talk:Ex|link]]');
		event.mockClear();
		key(input, 'ArrowDown');
		expect(key(input, 'Enter')).toBe(true);
		expect(event).toHaveBeenCalledTimes(1);
		expect(input.getAttribute('aria-expanded')).toBe('false');
		expect(Morebits.QuickForm.getInputData(input.form)).toEqual({ target: 'Talk:Example' });
		await type(input, '');
		expect(input.validity.valueMissing).toBe(true);
		expect(get).toHaveBeenCalledTimes(2);
	});

	test('filters the last response immediately and keeps the highlighted choice after reordering', async () => {
		let finish;
		get.mockResolvedValueOnce({ query: { allusers: [{ name: 'Ann' }, { name: 'Alex' }, { name: 'Alice' }] } })
			.mockReturnValueOnce(new Promise((resolve) => {
				finish = resolve;
			}));
		const input = setup('user');
		await type(input, 'A');
		input.value = 'User:al';
		input.dispatchEvent(new Event('input'));
		expect(get).toHaveBeenCalledTimes(1);
		expect(document.querySelector('[role=status]').textContent).toBe('');
		const names = () => Array.from(document.querySelectorAll('[role=option]'), (row) => row.textContent);
		expect(names()).toEqual(['Alex', 'Alice']);
		expect(document.querySelector('mark').textContent).toBe('Al');
		await jest.advanceTimersByTimeAsync(100);
		expect(names()).toEqual(['Alex', 'Alice']);
		key(input, 'ArrowDown');
		finish({ query: { allusers: [{ name: 'Al' }, { name: 'Alex' }] } });
		await jest.advanceTimersByTimeAsync(0);
		expect(names()).toEqual(['Al', 'Alex']);
		key(input, 'Enter');
		expect(input.value).toBe('Alex');
	});

	test('uses a fixed namespace and can omit it from the selected value', async () => {
		get.mockResolvedValue({ query: { prefixsearch: [{ title: 'Template:Example' }] } });
		const input = setup({ namespace: 10, omitNamespace: true });
		await type(input, 'Ex');
		expect(get).toHaveBeenCalledWith(expect.objectContaining({ psnamespace: 10, pssearch: 'Ex' }));
		const row = document.querySelector('[role=option]');
		expect(row.textContent).toBe('Template:Example');
		row.click();
		expect(input.value).toBe('Example');
		await type(input, 'Category:Ex');
		expect(get).toHaveBeenCalledTimes(1);
	});

	test('reconfigures a field without stale results or duplicate handlers', async () => {
		let resolvePage;
		get.mockReturnValueOnce(new Promise((resolve) => {
			resolvePage = resolve;
		})).mockResolvedValue({ query: { allusers: [{ name: 'Example User' }] } });
		const input = setup('page');
		await type(input, 'Ex');
		Morebits.autocomplete(input, 'user');
		await type(input, 'User:example_u');
		expect(get).toHaveBeenLastCalledWith(expect.objectContaining({ list: 'allusers', auprefix: 'Example u' }));
		resolvePage({ query: { prefixsearch: [{ title: 'Example' }] } });
		await jest.advanceTimersByTimeAsync(0);
		expect(document.querySelectorAll('[role=listbox]')).toHaveLength(1);
		document.querySelector('[role=option]').click();
		expect(input.value).toBe('Example User');
		Morebits.autocomplete(input, false);
		await type(input, 'Free text');
		expect(input.hasAttribute('role')).toBe(false);
		expect(document.querySelector('[role=listbox]')).toBeNull();
		expect(get).toHaveBeenCalledTimes(2);
	});

	test('keeps arbitrary usernames, IPs and missing pages on blur, no matches or API failure', async () => {
		get.mockResolvedValueOnce({ query: { allusers: [] } }).mockRejectedValueOnce(new Error());
		const input = setup('user');
		await type(input, '192.0.2.1');
		expect(input.getAttribute('aria-expanded')).toBe('false');
		input.blur();
		expect(input.value).toBe('192.0.2.1');
		Morebits.autocomplete(input, 'page');
		await type(input, 'Missing article');
		expect(input.value).toBe('Missing article');
		expect(input.getAttribute('aria-expanded')).toBe('false');
	});

	test('enhances new dyninput rows independently and serializes them normally', async () => {
		get.mockResolvedValue({ query: { allusers: [{ name: 'Example' }] } });
		const first = setup('user', { type: 'dyninput' });
		first.value = 'Original';
		const form = first.form;
		form.querySelector('input[type=button]').click();
		const second = form.querySelectorAll('input[type=text]')[1];
		expect(second.getAttribute('aria-controls')).not.toBe(first.getAttribute('aria-controls'));
		await type(second, 'Ex');
		document.querySelector('[role=option]').click();
		expect(Morebits.QuickForm.getInputData(form)).toEqual({ target: ['Original', 'Example'] });
	});
});
