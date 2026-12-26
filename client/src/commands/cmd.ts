'use strict';

import * as vscode from 'vscode';
import * as cp from 'child_process';

export function execute(command: string): Promise<Buffer> {
    console.log(`[OpenCL] Executing command: ${command}`);
    return new Promise((resolve) => {
        cp.exec(command, (error, stdout, stderr) => {
            if (error) {
                console.error(error);
                vscode.window.showErrorMessage(`[Error: ${error.code}] ${stderr}`);
                resolve(error as any);
                return;
            }
            resolve(stdout as any);
        });
    });
}
