import React, { Suspense } from 'react';
import Post from '../components/Post';

const Posts = () => {
    const postPromise = fetch('https://jsonplaceholder.typicode.com/posts').then(res=>res.json())
    return (
        <div>
            <Suspense fallback={<h2>loading....</h2>}>
                <Post postPromise={postPromise}></Post>
            </Suspense>
        </div>
    );
};

export default Posts;