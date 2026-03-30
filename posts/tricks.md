## change termux shell to fish
```bash
chsh -s fish
```

# vim tricks
## map ESC to jj
edit ~/.vimrc
add inoremap jj <Esc>
## jump to line head or end (general)
head : Fn+<-
tail : Fn+->
## directory nav nerdTree

install nerdTree
1. mkdir -p ~/.vim/pack/plugins/start
2. git clone https://github.com/preservim/nerdtree.git ~/.vim/pack/plugins/start/nerdtree
config nerdTree
edit ~/.vimrc

## 当页面显示异常或需要获取最新内容时，可绕过本地缓存：
Windows：Ctrl + Shift + R 或 Ctrl + F5
