# Compiles land.c into js/kernel_*.js. Needs: pip install ziglang, and Node (binaryen is fetched by npx).
set -e; cd "$(dirname "$0")"; T=$(mktemp -d); J=../../js
F="-O3 -ffast-math -fno-exceptions -Wl,--no-entry -mexec-model=reactor -Wl,--strip-all -Wl,-z,stack-size=262144"
python3 -m ziglang cc --target=wasm32-wasi -msimd128 -mbulk-memory $F land.c -o $T/simd.wasm
python3 -m ziglang cc --target=wasm32-wasi -mcpu=mvp $F land.c -o $T/plain.wasm
npx -y -p binaryen@134.0.0 wasm2js $T/plain.wasm -O2 -o $J/kernel_asm.js
for k in simd plain; do echo "// compiled from tools/kernel/land.c
export default '$(base64 -w0 $T/$k.wasm)';" > $J/kernel_$k.js; done
