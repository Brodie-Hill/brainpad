import * as VsCode from 'vscode';
import WebviewProvider from './bp-webview';
import * as Commands from "./bp-commands";

export default class BrainPadExtension implements VsCode.Disposable {

    public readonly context: VsCode.ExtensionContext;
    public readonly mainView: WebviewProvider;

    public constructor(context: VsCode.ExtensionContext) {

        this.context = context;

        this.registerCommands();

        this.mainView = new WebviewProvider(this.context);
        const disposable = VsCode.window.registerWebviewViewProvider(WebviewProvider.viewType, this.mainView);

        this.context.subscriptions.push(disposable);
    }

    public dispose() {
        // context.subscriptions handles most things
    }

    private registerCommands() {

        const extName = this.context.extension.packageJSON.name;

        Object.entries(Commands).forEach(([funcName, func]) => {

            const id = `${extName}.${funcName}`; console.log(extName);
            console.log(id)

            this.context.subscriptions.push(VsCode.commands.registerCommand(id, func));
        });
    }
}