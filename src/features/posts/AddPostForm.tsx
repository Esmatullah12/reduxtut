import { useState } from "react";
import { useDispatch } from "react-redux";
import { nanoid } from "@reduxjs/toolkit";
import { addPosts } from "./postsSlice";

 

const AddPostForm = () => {
    const dispatch = useDispatch();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const onTitleChanged = (e: any) => setTitle(e.target.value);
    const onContentChanged = (e : any) => setContent(e.target.value);


    const onSavePostClicked = (e:any) => {
        e.preventDefault(); 
        if (title && content) {
            dispatch(
                addPosts ({
                    id: nanoid(),
                    title,
                    content
                })
            )
            setTitle('');
            setContent('');
        }
    }

    return (
        <section>
            <h2>Add a New Post</h2>
            <form>
                <label htmlFor="postTitle">Post Title:</label>
                <input type="text" id="postTitle" name="postTitle" value={title} onChange={onTitleChanged} />
                <label htmlFor="postContent">Content:</label>
                <textarea id="postContent" name="postContent" value={content} onChange={onContentChanged} />
                <button onClick={onSavePostClicked } type="submit">Save Post</button>
            </form>
        </section>
    )
}

export default AddPostForm;