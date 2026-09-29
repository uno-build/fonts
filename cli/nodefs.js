const fs = require("fs");

// Emscripten 3.1.51 uses the newer fs.readSync/writeSync options-object form.
// The positional overload works on Node 8 and current Node versions alike.
module.exports = function useCompatibleNodeFS(Module) {
  for (const operation of ["read", "write"]) {
    Module.NODEFS.stream_ops[operation] = function (stream, buffer, offset, length, position) {
      if (length === 0) return 0;
      try {
        const bytes = Buffer.from(buffer.buffer, buffer.byteOffset + offset, length);
        return fs[`${operation}Sync`](stream.nfd, bytes, 0, length, position);
      } catch (error) {
        throw new Module.FS.ErrnoError(Module.NODEFS.convertNodeCode(error));
      }
    };
  }
};
