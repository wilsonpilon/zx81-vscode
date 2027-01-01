// goBaDig migration notice: this extension is retired in favor of the
// single, Python-free "BASIC for MSX, ZX-81, ZX-Spectrum" extension.
const vscode = require('vscode');

const NOTICE_SHOWN_KEY = 'gobadigMigrationNoticeShown';
const MARKETPLACE_URL =
	'https://marketplace.visualstudio.com/items?itemName=WilsonPilon.gobadig-editor';
const GITHUB_URL = 'https://github.com/wilsonpilon/goBaDig';

function activate(context) {
	if (context.globalState.get(NOTICE_SHOWN_KEY)) {
		return;
	}
	context.globalState.update(NOTICE_SHOWN_KEY, true);

	vscode.window
		.showInformationMessage(
			'This extension is retired: ZX-81 BASIC support moved to goBaDig, a single-binary, Python-free successor (search "BASIC for MSX, ZX-81, ZX-Spectrum" in the Marketplace).',
			'Open Marketplace page',
			'Open goBaDig on GitHub'
		)
		.then((choice) => {
			if (choice === 'Open Marketplace page') {
				vscode.env.openExternal(vscode.Uri.parse(MARKETPLACE_URL));
			} else if (choice === 'Open goBaDig on GitHub') {
				vscode.env.openExternal(vscode.Uri.parse(GITHUB_URL));
			}
		});
}

function deactivate() {}

module.exports = { activate, deactivate };
