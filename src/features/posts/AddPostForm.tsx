import React from 'react';
import { nanoid } from '@reduxjs/toolkit'
import { useAppDispatch,useAppSelector } from '@/app/hooks'

import type { AddPostFromElements } from './interface';
import { postAdded } from './postsSlice';
import { selectCurrentUsername } from '../auth/authSlice';

export const AddPostForm = () =>{
      // Get the `dispatch` method from the store
    const dispatch = useAppDispatch()
    const currentUserId = useAppSelector(selectCurrentUsername);
    
    const handleSubmit = (e: React.FormEvent<AddPostFromElements>) => {
        // Prevent server submission, which would cause a page reload
        e.preventDefault();
        const form = e.currentTarget;
        const title = form.elements.postTitle.value;
        const content = form.elements.postContent.value;
     

        console.log('New Post:', { title, content, currentUserId });
        // Create the post object and dispatch the `postAdded` action
        dispatch(postAdded( title, content, currentUserId? currentUserId : 'Anonymous' ));

        e.currentTarget.reset();
    };

    
    return (
        <section className="add-post-form">
            <h2>Add a New Post</h2>
            <form
                onSubmit={handleSubmit}
            >
                <div className="form-group">
                    <label htmlFor="postTitle">Post Title:</label>
                    <input type="text" id="postTitle" name="postTitle" required />
                </div>
                <div className="form-group">
                    <label htmlFor="postContent">Content:</label>
                    <textarea id="postContent" name="postContent" required></textarea>
                </div>
                <button type="submit">Save Post</button>
            </form>
        </section>
    );
};
