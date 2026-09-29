# Third-party notices

The project's own code is licensed under the MIT license in `LICENSE`.
The JavaScript loader and WebAssembly binary also contain third-party code
whose notices and license texts are distributed in `licenses/`.

These notices correspond to the dependency versions pinned in
`scripts/versions.sh`. Update the notices and copied license texts when those
versions or the components included in the build change.

| Component | Version / revision | License text |
| --- | --- | --- |
| msdf-atlas-gen | `6148900d59423059bafde2f51a0cb303184404bd` | [MIT](licenses/msdf-atlas-gen.txt) |
| msdfgen | `84f183a6c8137c42abc5728b29ed274bab3edeb0` | [MIT](licenses/msdfgen.txt) |
| Artery Font Format | `af79386abe0857fe1c30be97eec760dbd84022c5` | [MIT](licenses/artery-font-format.txt) |
| Skia (including skcms) | `a004a27085d7dcc4efc3766c9abe92df03654c7c` | [BSD-style](licenses/skia.txt) |
| FreeType | 2.13.3 | [FreeType License](licenses/freetype.txt), [additional notices](licenses/freetype-additional-notices.txt) |
| libpng | 1.6.39 | [PNG Reference Library License](licenses/libpng.txt) |
| zlib | 1.2.13 | [zlib license](licenses/zlib.txt) |
| Emscripten runtime | 3.1.51 | [License and Node.js-derived code notice](licenses/emscripten.txt), [authors](licenses/emscripten-authors.txt) |
| musl libc | As shipped with Emscripten 3.1.51 | [Copyright and licenses](licenses/musl.txt) |
| LLVM libc++, libc++abi, compiler-rt and libunwind runtime components | As shipped with Emscripten 3.1.51 | [libc++](licenses/libcxx.txt), [libc++abi](licenses/libcxxabi.txt), [compiler-rt](licenses/compiler-rt.txt), [libunwind](licenses/libunwind.txt) |

This software is based in part on the work of the FreeType Team.
Portions of this software are copyright © 2024 The FreeType Project
(https://www.freetype.org). All rights reserved.
FreeType is used under the FreeType License (FTL) option; its upstream
[license selection document](licenses/freetype-license-selection.txt) is
included for reference. Notices for separately licensed portions of FreeType
are also retained.

The msdf-atlas-gen sources are adapted for this WebAssembly build using
`wasm/upstream.patch` and the local WASM bindings. The Node CLI also adds
project-specific behavior, including `mtsdfx` and Unicode JSON conversion.
This package is not an unmodified upstream release.

The `pngjs` Node.js dependency is installed separately by npm and carries its
own license in that dependency's package. Development tools and test fonts
are not included in this npm package.
