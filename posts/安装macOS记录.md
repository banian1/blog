## 我的配置

| 配置项 | 详情 |
| -------- | ------ |
| 处理器 | Intel(R) Xeon(R) CPU E5-2666 v3 @ 2.90GHz |
| 内存 | DDR3 32.00 GB |
| 显卡 | AMD Radeon RX 570 |
| 主板 | 科脑X99 D3M4 小板（B85魔改） |

## 准备EFI

先是使用rapidefi 工具生成 结果卡 acpicpu
于是去B站找了一个 一次成功
[x99 d3m4安装黑苹果](https://www.bilibili.com/video/BV1TgwAeDEmq/?share_source=copy_web&vd_source=188583913da4bb132f2ba242672be3af)

## post-install

### Booting without USB

使用[MountEFI](https://github.com/corpnewt/MountEFI)
将硬盘上的EFI分区挂载到系统 再复制U盘的EFI文件夹到此分区

## 问题

> ~~无法登入ID~~ <br>
> 打开自己的config.plist，找到DeviceProperties，点击PCI设备列表，添加Ethernet开头的有线网卡设备信息。<br>
> 添加built-in为01<br>
