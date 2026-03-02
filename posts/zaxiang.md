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
