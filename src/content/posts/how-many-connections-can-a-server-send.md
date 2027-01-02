---
title: "一台服务器可以发起多少个连接"
slug: "how-many-connections-can-a-server-send"
date: "2019-04-19T16:22"
tags: ["tcp"]
description: "最近好多同学纠结这个问题，拿出以前分享的ppt发个博客。总结来说，发起多少连接不受源端口限制，只要保证TCP四元组唯一，那么就可以继续建立连接。"
---

最近好多同学纠结这个问题，拿出以前分享的ppt发个博客。  
总结来说，发起多少连接不受源端口限制，只要保证TCP四元组唯一，那么就可以继续建立连接。

<object data="./1.pdf" type="application/pdf" width="100%" height="877px">
  <p>当前浏览器不支持内嵌预览 PDF，请<a href="./1.pdf">直接打开或下载该 PDF 幻灯片</a>。</p>
</object>

<p class="muted"><a href="./1.pdf">打开或下载 PDF 幻灯片</a></p>
