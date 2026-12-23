---
title: "Windows10配置vscode编译运行C/C++环境"
date: "2018-08-18T20:22:34+08:00"
updated: "2018-08-22T20:42:11.733+08:00"
permalink: "2018/08/18/vscode/"
categories: ["学习"]
tags: ["教程"]
---

本文默认读者已经预装好了[Visual Studio Code](https://code.visualstudio.com/)

<!-- more -->

# 下载安装[MinGW-w64](https://sourceforge.net/projects/mingw-w64/files/)

![图1](/images/vscode/1.png)
64位系统选项
![图2](/images/vscode/2.png)
复制安装目录下的”bin”文件夹地址
![图3](/images/vscode/3.png)
右键”此电脑”——“属性”——“高级系统设置”
![图4](/images/vscode/4.png)
——“环境变量”
![图5](/images/vscode/5.png)
选中Path，点击编辑
![图6](/images/vscode/6.png)
点击新建选项
![图7](/images/vscode/7.png)
把复制的地址粘贴进框后确定
![图8](/images/vscode/8.png)

# 所需vscode插件

> - [C/C++](https://marketplace.visualstudio.com/items?itemName=ms-vscode.cpptools)
> - [Code Runner](https://marketplace.visualstudio.com/items?itemName=formulahendry.code-runner)

# 更改用户设置

打开vscode，点击左下角齿轮图标——“设置”
![图9](/images/vscode/9.png)
把以下代码复制进右边的框内

```
{
    "code-runner.runInTerminal": true, //在内置终端运行
    "code-runner.saveFileBeforeRun": true, //运行前保存
    "code-runner.clearPreviousOutput": true, //运行前清除之前输出
    "code-runner.preserveFocus": false, //运行时焦点不会跳回编辑器
    "code-runner.ignoreSelection": true,//忽略选择部分运行 
}
```

![图10](/images/vscode/10.png)

# 完成测试

写好代码，点击右上角三角形编译运行
![图11](/images/vscode/11.png)
运行成功
![图12](/images/vscode/12.png)
