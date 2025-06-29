import { useParams } from "react-router-dom";
import { useAppSelector } from "@/app/hooks";
import { Link } from "react-router-dom";
import { PostAuthor } from "@/features/posts/PostAuthor";
import { selectCurrentUsername } from "@/features/auth/authSlice";

export const SinglePostPage = () =>{
    const {postId} = useParams();

    //Find the post with the matching ID
    const post = useAppSelector((state) =>
        state.posts.find((post) => post.id === postId)
    );

    //If no post is found, return a message
    if (!post) {
        return (
            <section>
                <h2>Post not found</h2>
            </section>
        );
    }

    const currentUserId = useAppSelector(selectCurrentUsername);
    const canEdit = currentUserId === post.user;

    // If a post is found, render its details
    return (
        <section>
            <article className="post">
                <h2>{post.title}</h2>
                <p className="post-content">{post.content}</p>
                <p>
                    <i>Posted by <PostAuthor userId={post.user} /> on {post.date}</i>
                </p>
                {canEdit && (
                        <Link to={`/editPost/${post.id}`} className="button">
                        Edit Post
                        </Link>
                    )
                }

            </article>
        </section>  
    );
};