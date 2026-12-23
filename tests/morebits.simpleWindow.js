'use strict';

describe('Morebits.SimpleWindow', () => {
	let dialog;

	beforeEach(() => {
		dialog = new Morebits.SimpleWindow(600, 400);
		dialog.setTitle('Test dialog');
	});

	afterEach(() => {
		dialog.close();
	});

	test('footer actions are independent of form submission and reset with the content', () => {
		const submit = jest.fn((event) => event.preventDefault());
		const preview = jest.fn();
		const form = new Morebits.QuickForm(submit);
		form.append({ type: 'submit', label: 'Save', className: 'test-submit' });
		dialog.setContent(form.render());
		const button = dialog.addFooterButton('Preview', preview);
		dialog.display();

		button.click();
		expect(preview).toHaveBeenCalledTimes(1);
		expect(submit).not.toHaveBeenCalled();
		const save = dialog.$dialog.find('button.test-submit')[0];
		expect(save.textContent).toBe('Save');
		save.click();
		expect(submit).toHaveBeenCalledTimes(1);
		Morebits.SimpleWindow.setButtonsEnabled(false);
		expect(button.disabled).toBe(true);
		expect(save.disabled).toBe(true);

		dialog.setContent(document.createElement('div'));
		expect(dialog.$dialog.find('.morebits-dialog-buttons button')).toHaveLength(0);
	});

	test('adding content only creates buttons for new submit controls', () => {
		const first = document.createElement('input');
		first.type = 'submit';
		first.value = 'Save';
		dialog.setContent(first);
		const second = document.createElement('button');
		second.type = 'submit';
		second.textContent = 'Cancel';
		dialog.addContent(second);
		expect(dialog.buttons.map((button) => button.textContent)).toEqual(['Save', 'Cancel']);
	});

	test('keyboard help can be dismissed without closing the dialog or toggling a checkbox', () => {
		const form = new Morebits.QuickForm();
		form.append({ type: 'checkbox', name: 'choice', list: [
			{ label: 'Example', value: 'a', tooltip: 'Additional information' }
		] });
		dialog.setContent(form.render());
		dialog.display();
		const help = dialog.content.querySelector('.morebits-tooltipButton');
		help.focus();
		const tooltip = document.getElementById(help.getAttribute('aria-describedby'));
		expect(tooltip.textContent).toBe('Additional information');
		expect(tooltip.classList.contains('visible')).toBe(true);
		help.click();
		expect(dialog.content.querySelector('input').checked).toBe(false);
		help.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
		expect(tooltip.classList.contains('visible')).toBe(false);
		expect(dialog.content.isConnected).toBe(true);
	});
});
