const vscode = require('vscode');
const { resolveConfigurationValue } = require('../../../src/providers/server/formatting');

// `user` holds the settings set by the user, by their full name
function mockSettings(user, hasCppExtension = true) {
    vscode.extensions.getExtension.mockReturnValue(hasCppExtension ? {} : undefined);
    vscode.workspace.getConfiguration = jest.fn(section => ({
        inspect: key => ({ globalValue: user[`${section}.${key}`] }),
        get: (key, defaultValue) => user[`${section}.${key}`] ?? defaultValue
    }));
}

const resolve = () => resolveConfigurationValue('OpenCL.server.formattingStyle', 'file');

describe('Formatting settings', () => {
    test('a value of this extension wins', () => {
        mockSettings({ 'OpenCL.server.formattingStyle': 'Google', 'C_Cpp.clang_format_style': 'LLVM' });
        expect(resolve()).toBe('Google');
    });

    test('a value of the C/C++ extension is used when ours is not set', () => {
        mockSettings({ 'C_Cpp.clang_format_style': 'LLVM' });
        expect(resolve()).toBe('LLVM');
    });

    test('settings of the C/C++ extension are ignored when it is not installed', () => {
        mockSettings({ 'C_Cpp.clang_format_style': 'LLVM' }, false);
        expect(resolve()).toBe('file');
    });

    test('other settings are passed through', () => {
        mockSettings({});
        expect(resolveConfigurationValue('OpenCL.server.deviceID', 7)).toBe(7);
    });
});
