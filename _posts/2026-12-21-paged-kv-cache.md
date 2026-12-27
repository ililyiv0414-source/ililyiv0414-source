---
layout: post
figure: /assets/papers/pagedattention.png
figure_alt: "vLLM 通过块表将逻辑 KV 块映射到物理块"
figure_credit: "vLLM · Fig. 6"
paper: "https://arxiv.org/pdf/2309.06180#page=6"
title: "推理笔记：分页 KV Cache 在解决什么问题"
description: 从连续显存分配的局限出发，理解逻辑块、物理块与页表映射。
category: 推理系统
tags: [KV Cache, Inference]
---
自回归生成会反复使用历史 token 的 Key 和 Value。缓存这些张量可以避免重复投影，但不同请求的长度持续变化，显存分配也随之变得复杂。

## 从连续分配到分页

如果提前为每个请求预留一整段连续空间，短请求可能浪费大量容量。分页方案把缓存划分为固定大小的块，为请求维护逻辑块到物理块的映射，按需申请并在请求结束后回收。

## 读取时发生什么

Attention 内核根据请求的块表定位历史 K/V。直接按页读取可以减少额外的收集与拷贝，同时需要处理尾块、索引和内存访问模式。

## 怎样验证

可以分别记录显存预算、可接纳请求数、decode 延迟和输出 token 一致性。比较方案时应固定模型、输入长度和请求到达方式，避免把批处理收益混入分页收益。

相关实现见 [mini_sglang](https://github.com/ililyiv0414-source/mini_sglang)。
