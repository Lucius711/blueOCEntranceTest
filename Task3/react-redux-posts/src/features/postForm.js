import { useState } from "react"
import { useDispatch } from "react-redux"
import { addPost } from "./postReducer"
import { useSelector } from "react-redux"

function PostForm() {
    const dispatch = useDispatch();
    const posts = useSelector(state => state.posts.posts)

    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [message, setMessage] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault();

        dispatch(addPost({
            id: posts.length + 1,
            title,
            body
        }))
        setTitle("")
        setBody("")
        setMessage("Add successfully! The data in the end of table")
    }

    return (
        <div>
            <table>
                <tbody>
                    <tr>
                        <td>Tittle:</td>
                        <td><input value={title} onChange={(e) => setTitle(e.target.value)} /></td>
                    </tr>
                    <tr>
                        <td>Body:</td>
                        <td>
                            <textarea value={body} onChange={(e) => setBody(e.target.value)} />
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <button onClick={handleSubmit}>Add</button>
                        </td>
                        <td>
                            {message && <p style={{ color: "green" }}>{message}</p>}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}
export default PostForm;