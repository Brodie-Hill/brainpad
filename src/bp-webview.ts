import * as VsCode from 'vscode';
import { loadFromUri, saveToUri } from './fileops'

export default class WebviewProvider implements VsCode.WebviewViewProvider, VsCode.Disposable {

    public static readonly viewType = 'brainpad.view';

    private context: VsCode.ExtensionContext;
    private view?: VsCode.WebviewView;

    constructor(context: VsCode.ExtensionContext) {
        this.context = context; console.log("Console Here");
    }

    public resolveWebviewView(webviewView: VsCode.WebviewView, context: VsCode.WebviewViewResolveContext, token: VsCode.CancellationToken): Thenable<void> | void {
        this.view = webviewView;

        webviewView.webview.onDidReceiveMessage(this.onMessageReceive.bind(this));

        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [this.context.extensionUri]
        };

        this.getHtml().then((v) => {
            webviewView.webview.html = v;
        });


    }
    public dispose() {
        console.log("Disposed");
    }

    private async getHtml(): Promise<string> {

        const uri = this.context.extensionUri;
        const htmlUri = VsCode.Uri.joinPath(uri, 'src', 'webview-brainpad.html');
        const result = await loadFromUri(htmlUri);

        return result ?? '';
    }

    private async loadNotes() {
        console.log("Loading Notes...");
        const uri = this.context.storageUri;
        if (!uri) return;

        const result = await loadFromUri(uri);

        this.view?.webview.postMessage(
            {
                command: "load",
                text: result
            }
        )
        return true;
    }

    private async saveNotes(content: string) {
        console.log("Saving Notes...");
        const uri = this.context.storageUri;
        if (!uri) return;
        const result = await saveToUri(uri, content);
        console.log("Saved Notes!");
        return result;
    }
    public async clear() {
        // clear backend state and then load it to front end
        await this.saveNotes("");
        await this.loadNotes();
    }

    private async onMessageReceive(msg: any) {
        switch (msg.command) {
            case "webviewready":
                await this.loadNotes();
                break;
            case "save":
                await this.saveNotes(msg.text ?? "");
                break;
        }
        console.log(msg);
    }
}