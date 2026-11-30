'use strict';

describe('modules/twinkleblock', () => {
	describe('change_preset', () => {
		let form, templateOptionsCheckbox;

		beforeEach(() => {
			document.body.innerHTML = `
				<form>
					<input type="checkbox" name="actiontype" value="block" checked>
					<input type="checkbox" name="actiontype" value="template" checked>
					<select name="preset">
						<option value="uw-block">Block</option>
						<option value="lta">Long-term abuse</option>
						<option value="uw-vblock">Vandalism</option>
					</select>
					<fieldset name="field_template_options">
						<select name="template">
							<option value="uw-block">Block</option>
							<option value="uw-vblock">Vandalism</option>
						</select>
						<div><input name="article"></div>
						<div><input name="area"></div>
						<div><input name="block_reason"></div>
						<div><input name="blank_duration" type="checkbox"></div>
					</fieldset>
					<div><input name="dstopic"></div>
				</form>`;
			form = document.querySelector('form');
			templateOptionsCheckbox = form.querySelector('[name=actiontype][value=template]');
			// jsdom does not expose named form controls as properties.
			['preset', 'template', 'field_template_options', 'dstopic', 'article', 'area', 'block_reason', 'blank_duration'].forEach((name) => {
				form[name] = form.querySelector('[name="' + name + '"]');
			});
			form.root = form;
			form.previewer = { closePreview: jest.fn() };
			jest.spyOn(Twinkle.block.callback, 'update_form').mockImplementation(() => {});
		});

		afterEach(() => {
			jest.restoreAllMocks();
			document.body.innerHTML = '';
		});

		function selectPreset(value) {
			form.preset.value = value;
			Twinkle.block.callback.change_preset({ target: form.preset });
		}

		test('restores the template options fieldset after changing the presets dropdown from a preset without one to a preset with one', () => {
			templateOptionsCheckbox.checked = true;

			selectPreset('uw-block');
			expect(templateOptionsCheckbox.checked).toBe(true);
			expect(form.field_template_options.style.display).not.toBe('none');
			expect(form.template.value).toBe('uw-block');

			selectPreset('lta');
			expect(templateOptionsCheckbox.checked).toBe(false);
			expect(form.field_template_options.style.display).toBe('none');
			expect(form.template.value).toBe('');

			selectPreset('uw-vblock');
			expect(templateOptionsCheckbox.checked).toBe(true);
			expect(form.field_template_options.style.display).not.toBe('none');
			expect(form.template.value).toBe('uw-vblock');
		});
	});

	describe('combineFormDataAndFieldTemplateOptions', () => {
		// https://github.com/wikimedia-gadgets/twinkle/issues/2106
		test('regression test: merging true and undefined should return true', () => {
			const formData = {disabletalk: true};
			const messageData = undefined;
			const reason = undefined;
			const disabletalk = undefined;
			const noemail = undefined;
			const nocreate = undefined;
			const expected = {disabletalk: true};
			expect(Twinkle.block.combineFormDataAndFieldTemplateOptions(formData, messageData, reason, disabletalk, noemail, nocreate)).toStrictEqual(expected);
		});
	});
});
