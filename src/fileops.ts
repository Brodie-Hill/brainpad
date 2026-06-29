import * as VsCode from 'vscode';

export async function loadFromUri(uri: VsCode.Uri): Promise<string | null> {
    try {
        const file = await VsCode.workspace.fs.readFile(uri);
        return Buffer.from(file).toString('utf8');
    }
    catch {
        return null;
    }
}

export async function saveToUri(uri: VsCode.Uri, contents: string): Promise<boolean> {
    const file = Buffer.from(contents, 'utf8');
    await VsCode.workspace.fs.writeFile(uri, file);
    return true;
}