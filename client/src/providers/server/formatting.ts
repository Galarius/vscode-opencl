'use strict';

import * as vscode from 'vscode';

const cppExtensionId = 'ms-vscode.cpptools';

// Settings of this extension and their counterparts of the C/C++ extension
const formattingSettings = {
    formattingStyle: { cppKey: 'clang_format_style', defaultValue: 'file' },
    formattingFallbackStyle: { cppKey: 'clang_format_fallbackStyle', defaultValue: 'Visual Studio' }
};

type FormattingKey = keyof typeof formattingSettings;

// Whether the user has set the value, as opposed to it being the default
function isSet(configuration: vscode.WorkspaceConfiguration, key: string): boolean {
    const info = configuration.inspect(key);
    return [
        info?.globalValue, 
        info?.workspaceValue, 
        info?.workspaceFolderValue
    ].some(value => value !== undefined);
}

/**
 * A value of `OpenCL.server.*` set by the user wins, then the one of `C_Cpp.*`
 * if the C/C++ extension is installed, then the default.
 */
function getFormattingSetting(key: FormattingKey): string {
    const { cppKey, defaultValue } = formattingSettings[key];
    const configuration = vscode.workspace.getConfiguration('OpenCL.server', null);
    if (!isSet(configuration, key) && vscode.extensions.getExtension(cppExtensionId)) {
        const cppConfiguration = vscode.workspace.getConfiguration('C_Cpp', null);
        if (isSet(cppConfiguration, cppKey)) {
            return cppConfiguration.get(cppKey, defaultValue);
        }
    }
    return configuration.get(key, defaultValue);
}

/**
 * The value of a setting requested by the server with `workspace/configuration`,
 * `value` is what VS Code has for the requested section.
 */
function resolveConfigurationValue(section: string | undefined, value: any): any {
    const key = (Object.keys(formattingSettings) as FormattingKey[])
        .find(key => section === `OpenCL.server.${key}`);
    return key ? getFormattingSetting(key) : value;
}

export { getFormattingSetting, resolveConfigurationValue }
