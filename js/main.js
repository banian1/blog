//箭头函数（=>）：
//ES6 的简洁函数写法

document.addEventListener('DOMContentLoaded', () => {
    const postList = document.getElementById('post-list');

    // 1. 发起请求获取 JSON 数据
    fetch('posts/posts.json')
        //.then() 和 .catch() 都是方法调用，它们返回的仍然是 Promise 对象
        //(参数) => { 函数体 }
        .then(response => {
            //在 JavaScript 中，Promise 链中的每个 .then() 回调函数，都会自动接收前一个 Promise 的结果作为参数。
            if (!response.ok) throw new Error('网络请求错误');
            return response.json(); // 解析为 JS 对象
        })
        .then(data => {
            // 2. 清空现有的占位内容
            postList.innerHTML = '';
            
            // 3. 遍历数据并生成 HTML
            data.forEach(post => {
                const article = document.createElement('article');
                article.className = 'post-card';
                
                article.innerHTML = `
                    <h2>${post.title}</h2>
                    <p class="meta">更新于：${post.update_time}</p>

                    <a href="post.html?filename=${post.filename}" class="read-more">阅读全文</a>
                `;
                
                postList.appendChild(article);
            });
        })
        .catch(error => console.error('加载失败:', error));
});