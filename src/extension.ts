import * as VsCode from 'vscode';
import BrainPadExtension from "./bp-extension"

let instance: BrainPadExtension;

export default function getInstance(): BrainPadExtension { return instance; }

export function activate(context: VsCode.ExtensionContext) {

	instance = new BrainPadExtension(context);
}

export function deactivate() {
	instance.dispose();
}