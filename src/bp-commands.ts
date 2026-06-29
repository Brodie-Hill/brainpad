import * as VsCode from 'vscode';
import Extension from './extension'

export function clearNotes() {
    Extension().mainView.clear();
}
