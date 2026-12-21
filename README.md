# ilily 

GPU computing and LLM inference systems.

[Personal homepage](https://ililyiv0414-source.github.io/ililyiv0414-source/)

## Selected work

### [mini_sglang](https://github.com/ililyiv0414-source/mini_sglang)
A single-GPU Qwen3 inference engine with paged KV cache, Triton attention and batched decoding. Includes an [interactive demo](https://ililyiv0414-source.github.io/mini_sglang/demo/) and A800 benchmark data.

### [nano-vllm](https://github.com/ililyiv0414-source/nano-vllm)
An inference optimization lab exploring KV cache diagnostics, CPU/CUDA profiling and an opt-in greedy sampling fast path. Built on nano-vLLM.

### [CUDA Softmax](https://github.com/ililyiv0414-source/softmax-kernel)
C++17/CUDA Softmax kernels with reusable workspaces and PyTorch integration. Includes correctness tests, sanitizer checks and reproducible A10 benchmarks.

### [Triton LayerNorm Backward](https://github.com/ililyiv0414-source/layernorm-backward-triton)
A BF16 backward prototype for wide features, with tiled reductions and measurements of compilation time and runtime on A800.

## Other projects

- **FFT & CMA blind equalization** — Verilog RTL, MATLAB fixed-point modeling and Vivado simulation.
- **Line-following robot** — MSPM0 firmware, encoder feedback and two-loop control.

## Tools

C++ · CUDA · Python · PyTorch · Triton · Verilog
