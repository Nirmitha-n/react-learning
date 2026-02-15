import React, { useEffect, useState } from 'react'

function PostList() {
    const apiUrl = "https://jsonplaceholder.typicode.com/posts"
    const [posts, setPosts] = useState([])
    function handleDelete(){
        alert("Do you really want to delete?");
    }
    useEffect(() => {
        fetch(apiUrl)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Network issue");
                }
                else{
                    console.log("fetch successful");
                    
                }
                return response.json();
            })
            .then((data) => {
                setPosts(data);
            })
            .catch((err) => {
                alert("oops! there is some issue with the url");
            })
    }, [])

    return (
        <>
        <div className='container'>
            <h1 className='display-1'>Posts</h1>
            <table className='table table-striped '>
                <thead className='table table-danger'>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Body</th>
                    <th>Delete</th>
                </thead>
                <tbody>
                    { posts.map((post) => {
                        return(
                            <tr key={post.id}>
                                <td>{post.id}</td>
                                <td>{post.title}</td>
                                <td>{post.body}</td>
                                <td><button type='submit' className='btn btn-danger' onClick={handleDelete}>Delete</button></td>

                            </tr>
                        );
                        })
                    }

                </tbody>
            </table>
            </div>
        </>
    )
}

export default PostList