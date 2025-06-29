import { useAppSelector } from "@/app/hooks";
import { Fragment } from "react/jsx-runtime";

import { Link } from "react-router-dom";
import { selectAllPosts } from "@/features/posts/postsSlice";
// Import the PostAuthor component to display the author of each post
import { PostAuthor } from "@/features/posts/PostAuthor";
import { ReactionButtons } from "@/features/posts/ReactionButtons";

export const PostsList = () => {
    // Select the `state.posts` value from the store into the component
    const posts = useAppSelector( selectAllPosts );
    const orderedPosts = posts.slice().sort((a, b) => b.date.localeCompare(a.date))
    // Render the list of posts
    const renderedPosts = orderedPosts.map((post) => (
        <Fragment key={post.id}>
            <article className="post">
                <h3>
                    <Link to={`/posts/${post.id}`}>{post.title}</Link>
                </h3>
                <p>{post.content.substring(0, 100)}</p>
                <p className="post-content">
                    <i>Posted by <PostAuthor userId={post.user} /> on {post.date}</i>
                </p>
                <ReactionButtons post={post} />
            </article>
            <hr />
        </Fragment>

    ));

    return (
        <section>
            <h2>Posts</h2>
            {renderedPosts}
        </section>
    );
}