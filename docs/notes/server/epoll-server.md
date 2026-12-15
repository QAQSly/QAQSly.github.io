---
title: Epoll 服务器
---

# Epoll 服务器

一个简单的 Linux `epoll` TCP 服务器思路：

1. `socket()` + `bind()` + `listen()`
2. `epoll_create1()` 创建 epoll 实例
3. `epoll_ctl()` 注册监听 fd（`EPOLLIN`）
4. `epoll_wait()` 循环等待事件
5. 对可读事件：`accept()` 新连接，或 `read()` 已有连接；可写事件配合非阻塞发送
6. 连接关闭时 `epoll_ctl(EPOLL_CTL_DEL)` + `close()`

## 要点

- 所有 socket 设为非阻塞（`O_NONBLOCK`）。
- 用 **边缘触发（EPOLLET）** 时，读写必须循环到 `EAGAIN`。
- `EPOLLIN | EPOLLRDHUP` 可以及时感知对端关闭。

## Git 备忘

```bash
git checkout -b 新分支
git checkout 分支名
git branch -d 分支名
git merge 分支名
git merge --abort
```
