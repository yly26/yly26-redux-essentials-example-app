import React from 'react';
import { useAppDispatch,useAppSelector } from '@/app/hooks';

// Import the useParams hook to access URL parameters
import { useNavigate, useParams } from 'react-router-dom';

// Import the necessary action and types 
import { postUpdated,selectPostById } from './postsSlice';
import type { Post } from './interface';

// import the current auth user
import { selectCurrentUsername } from '@/features/auth/authSlice'

// import the interface for the form elements
import type { EditPostFromElements, EditPostFromFields } from './interface';
import { ReactionButtons } from './ReactionButtons';

// Create the EditPostForm component
export const EditPostForm = (  ) => {
    const { postId} = useParams();
    // Get the post to be edited from the storage
    const post = useAppSelector( state => selectPostById( state ,postId!) );

    // If no post is found, return a message
    if (!post) {
        return (
            <section>
                <h2>Post not found</h2>
            </section>
        );
    }

    // Get the `dispatch` method from the store
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const currentUserId = useAppSelector(selectCurrentUsername);
    const canEdit = currentUserId === post.user;

    // Call back function to handle form submission
    const onSavePostClicked = (e: React.FormEvent<EditPostFromElements>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const title = form.elements.postTitle.value;
        const content = form.elements.postContent.value;

        if (title && content ){
            // Create the post object and dispatch the `postUpdated` action
            const updatedPost: Post = {
                id: post.id,
                title,
                content,
                date: new Date().toISOString(),
                user:post.user, // Keep the original user
                reactions: post.reactions
            };
            dispatch(postUpdated(updatedPost));
            // Navigate back to the post details page
            navigate(`/posts/${post.id}`);
        }

    };

    // Render the edit post form
    return (
        <section className="edit-post-form">
            <h2>Edit Post</h2>
            <form onSubmit={onSavePostClicked}>
                <div className="form-group">
                    <label htmlFor="postTitle">Post Title:</label>
                    <input
                        type="text"
                        id="postTitle"
                        name="postTitle"
                        defaultValue={post.title}
                        required
                    />
                     <input
                        type="hidden"
                        id="postId"
                        name="postId"
                        defaultValue={post.id}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="postContent">Content:</label>
                    <textarea
                        id="postContent"
                        name="postContent"
                        defaultValue={post.content}
                        required
                    ></textarea>
                </div>
      
                <div className="form-group">
                     <ReactionButtons post={post} />
                </div>
                { canEdit &&(
                    <button type="submit">Save Post</button>
                    )
                }
                
            </form>
        </section>
    );
};


