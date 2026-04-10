import React, { use } from 'react';

const Post = ({postPromise}) => {
    const post = use(postPromise)
    return (
        <div>
            <h1>post length: {post.length}</h1>
        </div>
    );
};

export default Post;