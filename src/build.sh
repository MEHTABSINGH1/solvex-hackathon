#!/bin/sh
# Makes the scrambled script.js from src/site.js and src/guard.js. Run it from the main folder after any change.
set -e
cat src/site.js src/guard.js > /tmp/solvex-all.js
npx --yes javascript-obfuscator@5.12.4 /tmp/solvex-all.js --output script.js --compact true \
  --string-array true --string-array-encoding rc4 --string-array-threshold 1 --string-array-rotate true --string-array-shuffle true \
  --split-strings true --split-strings-chunk-length 8 --identifier-names-generator hexadecimal \
  --control-flow-flattening true --control-flow-flattening-threshold 0.5 --dead-code-injection true --dead-code-injection-threshold 0.2 \
  --numbers-to-expressions true --transform-object-keys true --unicode-escape-sequence false
v=$(cksum script.js | cut -d' ' -f1)
sed -i.bak "s|script.js[^\"]*\"|script.js?v=$v\"|" index.html
v=$(cksum style.css | cut -d' ' -f1)
sed -i.bak "s|style.css[^\"]*\"|style.css?v=$v\"|" index.html && rm -f index.html.bak
