import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchPosts } from "./postReducer"

function PostList() {
    const dispatch = useDispatch();
    const posts = useSelector(state => state.posts.posts)

    useEffect(() => {
        dispatch(fetchPosts())
    }, [dispatch])

    return (
        <div>
            <h2>Post List</h2>
            <table>
                <thead>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Body</th>
                </thead>
                <tbody>
                    {posts.map(post => (
                        <tr key={post.id}>
                            <td>{post.id}</td>
                            <td>{post.title}</td>
                            <td>{post.body}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default PostList;