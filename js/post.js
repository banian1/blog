import { marked } from "https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js";

const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get('id');



document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('post-detail');

    // 1. 从 URL 中获取文章 ID
    const params = new URLSearchParams(window.location.search);
    const postName = params.get('filename');

    if (!postName) {
        container.innerHTML = '<h2>文章不存在</h2><a href="index.html">返回首页</a>';
        return;
    }

    // 2. 获取数据并查找匹配文章
    fetch('posts/posts.json')
        .then(res => res.json())
        .then(posts => {
            const post = posts.find(p => p.filename == postName);

            if (post) {
                // 3. 渲染文章内容
                document.title = `${post.title} - 我的博客`;
                if (post.filename.endsWith('.md')) {
                    fetch("posts/" + post.filename)
                        .then(res => res.text())
                        .then(md => {
                            const html = marked.parse(md);
                            container.innerHTML = `
                                <h1>${post.title}</h1>
                                <p class="meta">更新于：${post.update_time}</p>
                                <div class="post-content">${html}</div>
                            `;
                            document.querySelectorAll('code[class*="language-"]').forEach((el) => {
                                el.classList.add('hljs');
                            });
                            hljs.highlightAll();
                        });
                } else if (post.filename.endsWith('.html')) {
                    fetch("posts/" + post.filename)
                        .then(res => res.text())
                        .then(html => {
                            container.innerHTML = `
                            <h1>${post.title}</h1>
                            <p class="meta">更新于：${post.update_time}</p>
                            <div class="post-content">${html}</div>

                        `;
                            document.querySelectorAll('code[class*="language-"]').forEach((el) => {
                                el.classList.add('hljs');
                            });
                            hljs.highlightAll();
                        });
                }

            } else {
                container.innerHTML = '<h2>未找到该文章</h2>';
            }
        })
        .catch(err => {
            container.innerHTML = '<h2>加载出错</h2>';
            console.error(err);
        });
});
