# OpenCL for Visual Studio Code Change Log

## Version 0.11.0: December 26, 2026

Kernel formatting moved to [opencl-language-server](https://github.com/Galarius/opencl-language-server/releases/tag/0.9.0) 0.9.0.  
The server update also fixes wrong positions on lines with non-ASCII text and OpenCL headers that sometimes failed to open.

- **Format Selection** is now supported ([#18](https://github.com/Galarius/vscode-opencl/issues/18))
- A separate `clang-format` utility and the `ms-vscode.cpptools` extension are no longer required
- Replaced the `OpenCL.formatting.name` setting with `OpenCL.server.formattingStyle` and `OpenCL.server.formattingFallbackStyle`
- The `C_Cpp.clang_format_style` and `C_Cpp.clang_format_fallbackStyle` settings are still used when the C/C++ extension is installed and the settings above are not set
- Formatting requires the language server to be enabled
- The `Visual Studio` style now follows the C/C++ extension more closely, which changes how C++ namespaces and access modifiers are formatted

Security:

- Updated `tar`, which unpacks the downloaded language server, to 8.2.1 to address path traversal and denial of service vulnerabilities
- Removed `child-process-promise`, which depended on a vulnerable version of `cross-spawn`
- Updated `semver` to address a regular expression denial of service vulnerability
- Removed unused packages

## Version 0.10.2: November 17, 2026

Dependencies have been updated to address potential vulnerabilities.

## Version 0.10.1: September 28, 2026

This release includes a fix for a bug that prevented custom or bundled `clang-format` executables from being launched by the OpenCL formatter.

Dependencies have been updated to address potential vulnerabilities.

## Version 0.10.0: July 5, 2026

Enhanced code navigation by upgrading to [opencl-language-server](https://github.com/Galarius/opencl-language-server/releases/tag/0.8.0) 0.8.0.  
This adds support for:

  - **Go to Definition** - [`textDocument/definition`](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#textDocument_definition)
  - **Go to Type Definition** - [`textDocument/typeDefinition`](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#textDocument_typeDefinition)
  - **Go to Declaration** - [`textDocument/declaration`](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.18/specification/#textDocument_declaration)

Dependencies have been updated to address potential vulnerabilities.

## Version 0.9.0: June 17, 2026

- Language server is now downloaded automatically on first use (platform/architecture-specific) and updated automatically within the current minor version. See [TROUBLESHOOTING.md - 9. Manual Installation](https://github.com/Galarius/vscode-opencl/blob/master/TROUBLESHOOTING.md#9-manual-installation) for offline/network-isolated setups.
- Icon for OpenCL kernel files.
- `Code Completion` is now powered by [opencl-language-server 0.7.1](https://github.com/Galarius/opencl-language-server/releases/tag/0.7.1) and `LLVM 20.1.0`.
- Auto-injection of `-cl-std` build option when not explicitly specified.
- Prebuilt binaries now available for Windows ARM.
- New Linux runtime requirements: `glibc >= 2.35` (x86_64), `glibc >= 2.39` (aarch64).
- Partial Apple Enhanced Security enablement on macOS.

## Version 0.8.8: June 1, 2026

This release includes a fix for the OpenCL language server not stopping upon deactivation.

Dependencies have been updated to address potential vulnerabilities.

## Version 0.8.7: October 3, 2025

This release includes a fix for an issue that occurred when the 'OpenCL: Select' command was activated while the 'OpenCL Devices' view was hidden.

## Version 0.8.6: June 14, 2025

This release includes a fix for the issue that occurs when the path to the extension contains spaces.

Dependencies have been updated to address potential vulnerabilities.

## Version 0.8.5: August 15, 2024

This release resolves the issue in the 'OpenCL Devices' explorer view where an invalid JSON error would occur.

`opencl-language-server` version: [0.6.3](https://github.com/Galarius/opencl-language-server/releases/tag/0.6.3)

## Version 0.8.4: August 13, 2024

This release improves the logging system.

Dependencies have been updated to address potential vulnerabilities.

## Version 0.8.3: February 25, 2024

This release introduces a language server for Linux ARM64 (AArch64).

Dependencies have been updated to address potential vulnerabilities.

## Version 0.8.2: August 26, 2023

This release adopts `opencl-language-server` version [0.6.0](https://github.com/Galarius/opencl-language-server/releases/tag/0.6.0). 
It offers performance enhancements and resolves various bugs.

Dependencies have been updated to address potential vulnerabilities.

## Version 0.8.1: May 3, 2023

The language server for linux has been recompiled on Ubuntu-20.04 and is bundled with this update.
This ensures compatibility with older systems for which GLIBC_2.32 is not available.

## Version 0.8.0: April 30, 2023

This version introduces an explorer view extension to display information about available OpenCL devices.

![](https://raw.githubusercontent.com/Galarius/vscode-opencl/master/images/vscode-opencl-explorer-view.png)

### New commands

|  |  |
| ------- | ----------- |
| `OpenCL: Select` | Select the OpenCL device for kernel diagnostics |
| `OpenCL: Toggle View` | Toggle the explorer view (display localized or raw properties) |

### New settings

|  |  |
| ------- | ------------ |
| `OpenCL.server.deviceID` | Device ID or 0 (automatic selection) of the OpenCL device to be used for diagnostics. Use the `OpenCL: Select` command or the `OpenCL Devices` explorer actions to specify the identifier. |
| `OpenCL.explorer.localizedProperties` | Show localized properties of OpenCL devices in the explorer view (uncheck to show raw OpenCL properties). |

### Other changes

* Distribution of the `clinfo` and `oclinfo` binary utilities has been discontinued in favor of `opencl-language-server/0.4`.

* The `OpenCL: Info` command now displays non-localized information about OpenCL devices in JSON format and corresponds to content displayed in the explorer view.

* Fixed code formatting with `clang-format` supplied with the `ms-vscode.cpptools` extension on macOS.

* Security updates.

---

## Version 0.7.4: May 5, 2022

* Security updates

## Version 0.7.3: Mar 13, 2022

* Updated [opencl-language-server](https://github.com/Galarius/opencl-language-server) version to [0.3](https://github.com/Galarius/opencl-language-server/releases/tag/0.3).

## Version 0.7.2: Oct 05, 2021

* Task provider error messages will only be visible in the developer console
* Security updates

## Version 0.7.1: Aug 08, 2021

Built-in OpenCL API reference was extended with:

* Async Copy and Prefetch Functions
* Atomic Functions
* Common Functions
* Event Functions
* Geometric Functions
* Image Functions
* Integer Functions
* Math Functions
* Misc. Vector Functions
* Relational Functions
* Sync Functions
* Vector Data Load and Store Functions
* Work-Item Functions
* Pipe Functions

## Version 0.7.0: Aug 04, 2021

* Added language server to provide diagnostics for an OpenCL kernel
* Security updates

## Version 0.6.6: Jun 14, 2020

* Updated task provider to support `ioc` compiler shipped with [Intel® SDK for OpenCL™ 2019](https://software.intel.com/content/www/us/en/develop/tools/opencl-sdk/choose-download.html)
* Security updates

## Version 0.6.5: Feb 29, 2020

* Security updates
* Discontinued support for formatters other than `clang-format`
* Formatter changes the document without automatic saving
* Unsaved changes are kept when formatting
* Removed configuration `opencl.formatting.options`

## Version 0.6.1: Nov 2, 2019

* Fixed highlighting issues
* Fixed security vulnerabilities

## Version 0.6.0: May 12, 2019

* Updated: `clang-format` (bundled with `ms-vscode.cpptools`) is a default formatting utility now.
* Updated: Configuration `opencl.formatting.args` was renamed to `opencl.formatting.options`.
* Updated: Command `OpenCL: Info` will not create `oclinfo.txt` file in the project's root. Instead it will just open a new VS Code tab with command's result without saving it to a file.
* Added: Neither `OpenCL: Info` command nor `Format Document` action do not require an open workspace anymore.

## Version 0.5.2: February 16, 2019

* Fixed OpenCL Offline Compiler tasks for the VS Code ^1.31.0.

## Version 0.5.1: December 23, 2018

* Fixed OpenCL tasks for the latest VS Code

* `$ioc` and `$openclc` problem matchers replaced with `$opencl.common` and `$opencl.openclc`

* Optimized task list generation

## Version 0.5.0: September 19, 2018

### Offline OpenCL Kernel Compilation

The extension provides predefined set of VS Code tasks for kernel compilation using `ioc32/ioc64` or `openclc` (on macOS).

### Run Predefined Task

1. Press `Tasks > Run Task...`

2. Press `Run Task...` and select one of the predefined `opencl` tasks for file `kernel.cl`. The set of tasks (fig. 1) is generated for each kernel file that was found in the current workspace.

    ![fig 1](https://raw.githubusercontent.com/Galarius/vscode-opencl/master/images/vscode-opencl-clc-2.png)

    *Figure 1. Predefined Tasks for `ioc64` compiler.*

### Customize Build Task

Press `Tasks > Configure Tasks...`. Select one of the predefined `opencl` tasks. File `tasks.json` will be created (or extended) with configuration of the selected task.

You can override `command` and `args` fields to use another compiler. Field `label` is a displayed task name, `problemMatcher` should be overriten to match a compiler's errors and warnings so messages could be displayed in `Problems` view.

An example of modified `tasks.json` configuration file for using [AMD Mali](https://developer.arm.com/products/software-development-tools/graphics-development-tools/mali-offline-compiler) as OpenCL offline compiler:

```json
{
    "version": "2.0.0",
    "tasks": [
        {
            "type": "shell",
            "label": "opencl: malisc compile",
            "task": "compile",
            "command": "malisc",
            "args": [
                "--name kernelName",
                "kernel.cl"
            ],
            "problemMatcher": [
                {
                    "owner": "opencl",
                    "fileLocation": ["relative", "${workspaceFolder}"],
                    "pattern": {
                        "regexp": "^(ERROR|WARNING): <(.*)>:(\\d+):(\\d+): (error|warning): (.*)$",
                        "file": 2,
                        "line": 3,
                        "column": 4,
                        "severity": 1,
                        "message": 6
                    }
                }
            ],
            "group": {
                "kind": "build",
                "isDefault": true
            }
        }
    ]
}
```

## Version 0.4.0: August 22, 2018

* Added auto closing pairs (brackets and quotes)

* Added [clinfo](https://github.com/Oblomov/clinfo) binary supporting `OpenCL: Info` command on Linux (*Requirements: OpenCL drivers and runtime libraries*)

* `node-sshpk ` and `url-parse` dependencies were updated due to potential security vulnerability in older versions.

## Version 0.3.0: July 07, 2018

* Added: Support for external formatters (e.g. [AStyle](http://astyle.sourceforge.net))

![vscode-opencl-formatting](https://raw.githubusercontent.com/Galarius/vscode-opencl/master/images/vscode-opencl-formatting.gif)

## Version 0.2.1: April 28, 2018

* `Hoek` dependency was updated due to potential security vulnerability in older version.

## Version 0.2.0: March 11, 2018

* Added: Hover tooltip for OpenCL Runtime.
    
    ![vscode-opencl-cmd-oclinfo](https://raw.githubusercontent.com/Galarius/vscode-opencl/master/images/vscode-opencl-hover.gif)

* Added: New icon with transparent background.

## Version 0.1.5: January 13, 2018

* Fixed: Types `ushort`, `uint`, `size_t`, `intptr_t`, `uintptr_t` were not highlighted.

## Version 0.1.4: January 2, 2018

* Fixed: Unsigned types and types with `_t` at the end were not highlighted for some color themes;
* Fixed: `Toggle Line Comment` and `Toggle Block Comment` commands did not work in `*.cl` files.

## Version 0.1.3: October 29, 2017

Added command `OpenCL: Info` to show OpenCL platforms/devices info.

*Only Win32 and macOS are supported.*

*Requirements: OpenCL drivers and runtime libraries.*

## Version 0.1.2: October 3, 2017

* Added Code Snippets for host OpenCL functions;
* Added Code Snippets for device OpenCL functions.

## Version 0.1.1: September 30, 2017

* Added Auto-Completion (Words from the document).

## Version 0.1.0: September 27, 2017

* Added Auto-Completion (Built-in OpenCL functions, data types and macros).

## Version 0.0.2: September 27, 2017

* Improving the highlighting of OpenCL data types (In accordance with the built-in rules for C and C++ syntax highlighting).

## Version 0.0.1: September 23, 2017

* `.cl` and `.ocl` file extensions support
* OpenCL C keywords
* OpenCL C++ datatypes
