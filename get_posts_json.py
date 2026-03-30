#!/usr/bin/python3
import json
import os
import time

def get_posts_json():
    posts = []
    for filename in os.listdir('posts'):
        if filename.endswith('.md') or filename.endswith('.html'):
           # get the post creation time and update time
            post_path = os.path.join('posts', filename)
            creation_time = os.path.getctime(post_path)
            update_time = os.path.getmtime(post_path)
            
            # time format: 2024-06-01 12:00:00
            creation_time = time.strftime('%Y-%m-%d %H:%M:%S', time.localtime(creation_time))
            update_time = time.strftime('%Y-%m-%d %H:%M:%S', time.localtime(update_time))
            posts.append({ 
                'title': filename.replace('.md', '').replace('.html', ''),
                'filename': filename,
                'creation_time': creation_time,
                'update_time': update_time
            })
    # sort posts by update time in descending order
    posts.sort(key=lambda x: x['update_time'], reverse=True)

    with open('./posts/posts.json', 'w') as f:
        json.dump(posts, f, indent=4)   

if __name__ == '__main__':
    get_posts_json()