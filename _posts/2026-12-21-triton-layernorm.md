---
layout: post
figure: /assets/papers/layernorm.png
figure_alt: "Liger 与 Hugging Face 的 LayerNorm 内核耗时对比"
figure_credit: "Liger Kernel · Fig. 2(e)"
paper: "https://arxiv.org/pdf/2410.10989#page=9"
title: "Triton 笔记：宽特征 LayerNorm 的反向计算"
description: 记录分块归约如何影响寄存器压力、编译时间与运行时开销。
category: GPU 计算
tags: [Triton, LayerNorm]
---
LayerNorm 的反向计算既要得到输入梯度，也要累积权重和偏置梯度。特征维度很宽时，单个程序实例需要处理的数据量会增加。

## 分块思路

一种做法是先按列分块计算部分和，再合并得到每行所需的统计量。随后重新读取各块，计算输入梯度。参数梯度也可以先分组累积，再做最终归约。

## 需要观察什么

分块会增加内核启动次数和部分数据读取。评估时可以同时记录编译时间、寄存器使用、运行时间和数值误差，并分别测试普通调用与 CUDA Graph。

相关实验与适用范围见 [Triton LayerNorm Backward](https://github.com/ililyiv0414-source/layernorm-backward-triton)。
