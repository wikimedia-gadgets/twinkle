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
			form.previewButton = document.createElement('button');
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
			expect(form.previewButton.hidden).toBe(true);
			expect(form.template.value).toBe('');

			selectPreset('uw-vblock');
			expect(templateOptionsCheckbox.checked).toBe(true);
			expect(form.field_template_options.style.display).not.toBe('none');
			expect(form.template.value).toBe('uw-vblock');
			expect(form.previewButton.hidden).toBe(false);
		});
	});

	describe('preview', () => {
		let form;

		beforeEach(() => {
			document.body.innerHTML = '<form></form>';
			form = document.querySelector('form');
			// The "Block user from sending email" option (noemail) is not shown
			// for temporary accounts and IPs, so leave it out here too.
			['article', 'area', 'block_reason', 'dstopic', 'disabletalk', 'nocreate', 'autoblock', 'hardblock'].forEach((name) => {
				form[name] = document.createElement('input');
				form[name].type = 'checkbox';
				form[name].value = '';
			});
			form.template = { value: 'uw-tablock' };
			form.expiry = { value: '31 hours' };
			form.previewer = { beginRender: jest.fn() };
			jest.spyOn(Twinkle.block.callback, 'getBlockNoticeWikitext').mockReturnValue('{{subst:uw-tablock}}');
		});

		afterEach(() => {
			jest.restoreAllMocks();
			document.body.innerHTML = '';
		});

		// https://github.com/wikimedia-gadgets/twinkle/issues/2397
		test('regression test: renders the preview when there is no email block option', () => {
			Twinkle.block.callback.preview(form);

			expect(Twinkle.block.callback.getBlockNoticeWikitext).toHaveBeenCalledWith(expect.objectContaining({ noemail: false }));
			expect(form.previewer.beginRender).toHaveBeenCalledWith('{{subst:uw-tablock}}', expect.any(String));
		});

		test('uses the email option from the template options when there is no email block option', () => {
			form.noemail_template = { checked: true }; // eslint-disable-line camelcase

			Twinkle.block.callback.preview(form);

			expect(Twinkle.block.callback.getBlockNoticeWikitext).toHaveBeenCalledWith(expect.objectContaining({ noemail: true }));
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
