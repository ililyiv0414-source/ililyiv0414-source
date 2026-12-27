---
layout: post
figure: /assets/papers/softmax.png
figure_alt: "Tesla V100 上三种 Softmax 实现的吞吐量对比"
figure_credit: "Online Softmax · Fig. 1"
paper: "https://arxiv.org/pdf/1805.02867#page=5"
title: "CUDA 笔记：Softmax 的归约与计时"
description: 梳理数值稳定的 Softmax、Warp 归约以及 GPU 内核计时的边界。
category: GPU 计算
tags: [CUDA, Softmax]
---
对一行输入计算 Softmax 时，先减去行最大值可以降低指数运算溢出的风险。实现通常需要求最大值、计算指数和求和，再进行归一化。

## 归约放在哪里

一个线程块处理一行时，可以使用共享内存完成归约。对于较短的行，也可以让一个 Warp 处理一行，利用 shuffle 指令交换线程寄存器中的部分结果。适合的方案取决于行宽和线程布局。

## 计时边界

GPU 内核启动是异步的。测量内核耗时可使用 CUDA Events，并先预热。完整调用还可能包含内存分配、数据传输和同步，应该单独记录这些开销。

## 正确性检查

用数值稳定的 CPU 参考实现检查不同形状和边界输入，结合 Compute Sanitizer 检查越界与数据竞争。性能对比时保留形状、精度、设备和计时方法。

相关实现见 [CUDA Softmax](https://github.com/ililyiv0414-source/softmax-kernel)。
