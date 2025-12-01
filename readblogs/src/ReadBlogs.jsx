import React from 'react'
import { useState } from 'react'
function ReadBlogs({ blogs }) {

    const [selectedBlog, setSelectedBlog] = useState(null);

    return (
        <div>
            <h1>Read Blogs</h1>
            <div>
                {blogs.map((blog) => (
                    <p key={blog.title} 
                        onClick={() => setSelectedBlog(blog)}
                        style={{ cursor: 'pointer', color: 'rgba(40, 80, 167, 1)' }}>
                        {blog.title}
                    </p>
                ))}
            </div>
            { !selectedBlog ? (<p>"Select a blog to read"</p>)
            :  (<div>
                <h2>{selectedBlog.title}</h2>
                <p>{selectedBlog.content}</p>                 
            </div>)}
        </div>
    )
}

export default ReadBlogs