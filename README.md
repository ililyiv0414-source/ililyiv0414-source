<a href="https://ililyiv0414-source.github.io/ililyiv0414-source/"><img src="assets/profile-lake.svg" width="100%" alt="ilily · 千载相逢犹旦暮 · 进入我的博客"></a>

<p align="center">
  <a href="https://ililyiv0414-source.github.io/ililyiv0414-source/"><b>博客首页</b></a>　 · 　<a href="https://ililyiv0414-source.github.io/ililyiv0414-source/archive/">文章归档</a>　 · 　<a href="https://ililyiv0414-source.github.io/ililyiv0414-source/projects/">项目</a>　 · 　<a href="https://ililyiv0414-source.github.io/ililyiv0414-source/guestbook/">留言墙</a>
</p>

### Hi, I'm Jiali Li

I'm a Communication Engineering undergraduate at Sun Yat-sen University. I work on GPU computing and LLM inference systems. My [blog](https://ililyiv0414-source.github.io/ililyiv0414-source/) is where I write about what I learn from profiling kernels and tracing how inference engines use memory.

## <img src="assets/profile-sprig.svg" width="25" alt=""> Inference systems

**[mini_sglang](https://github.com/ililyiv0414-source/mini_sglang)**　[Interactive demo ↗](https://ililyiv0414-source.github.io/ililyiv0414-source/mini_sglang/demo/)  
A single-GPU Qwen3 inference engine with paged KV cache, Triton attention and batched decoding. Includes A800 benchmarks.  
[推理笔记 · 分页 KV Cache 在解决什么问题](https://ililyiv0414-source.github.io/ililyiv0414-source/%E6%8E%A8%E7%90%86%E7%B3%BB%E7%BB%9F/2026/12/21/paged-kv-cache.html)

**[nano-vllm](https://github.com/ililyiv0414-source/nano-vllm)**　[Project page ↗](https://ililyiv0414-source.github.io/ililyiv0414-source/nano-vllm/)  
An inference lab built on nano-vLLM. I use CPU and CUDA profiles to study KV cache behavior and measure an optional fast path for greedy sampling.

## <img src="assets/profile-sprig.svg" width="25" alt=""> GPU kernels

**[CUDA Softmax](https://github.com/ililyiv0414-source/softmax-kernel)**  
C++17 and CUDA kernels with reusable workspaces and PyTorch integration. Includes correctness tests, sanitizer checks and reproducible A10 benchmarks.  
[CUDA 笔记 · Softmax 的归约与计时](https://ililyiv0414-source.github.io/ililyiv0414-source/gpu%20%E8%AE%A1%E7%AE%97/2026/12/21/cuda-softmax.html)

**[Triton LayerNorm Backward](https://github.com/ililyiv0414-source/layernorm-backward-triton)**  
A BF16 prototype for wide features. I use tiled reductions to explore how block size affects compilation time and runtime on A800.  
[Triton 笔记 · 宽特征 LayerNorm 的反向计算](https://ililyiv0414-source.github.io/ililyiv0414-source/gpu%20%E8%AE%A1%E7%AE%97/2026/12/21/triton-layernorm.html)

## <img src="assets/profile-sprig.svg" width="25" alt=""> Other projects

- **[心语 · Multimodal emotion analysis](https://ililyiv0414-source.github.io/ililyiv0414-source/posts/multimodal-emotion-analysis/)** — A local web app that presents text, voice and facial expression scores separately and exports PDF reports.
- **FFT & CMA blind equalization** — Verilog RTL, MATLAB fixed-point modeling and Vivado simulation.
- **Line-following robot** — MSPM0 firmware, encoder feedback and two-loop control.

<p align="center"><samp>C++ · CUDA · Python · PyTorch · Triton · Verilog</samp></p>
