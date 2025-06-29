import { createSlice, nanoid, PayloadAction } from "@reduxjs/toolkit";
import { sub } from 'date-fns'
// Import the Post type from the types file
import type { Post, ReactionName, Reactions } from "./interface";
import type { RootState } from '@/app/store'
import { userLoggedOut } from '@/features/auth/authSlice'

//1. Create an initial state value for the reducer, with that type
const initialPostsState: Post[] = [
    {
        id: '1', title: 'First Post!', content: 'Hello!',
        date: sub(new Date(), { minutes: 10 }).toISOString(),
        user: "1",
        
         reactions: {
            thumbsUp: 1,
            tada: 1,
            heart: 1,
            rocket: 1,
            eyes: 1
        },
    },
    {
        id: '2', title: 'Second Post', content: 'More text',
        date: sub(new Date(), { minutes: 5 }).toISOString(),
        user: "2",
        reactions: {
            thumbsUp: 2,
            tada: 1,
            heart: 3,
            rocket: 2,
            eyes: 1
        },
    }
]

const initialReactions: Reactions = {
  thumbsUp: 0,
  tada: 0,
  heart: 0,
  rocket: 0,
  eyes: 0
}


type PostUpdate = Pick<Post, 'id' | 'title' | 'content'>

// Create the slice and pass in the initial state
const postsSlice = createSlice({
    name: 'posts',
    initialState: initialPostsState,
    reducers: {
        // 2. Declare the "case reducers" that will handle actions
        // Declare a "case reducer" named `postAdded`.
        // The type of `action.payload` will be a `Post` object.
        postAdded: {
            reducer(state, action: PayloadAction<Post>) {
                state.push(action.payload)
            },
            // The `prepare` callback allows us to create the action payload
            // with a unique ID and a timestamp.
            // This is useful for creating new posts.
            // This prop must be the same as the Post type defined in the interface file.
            prepare(title: string, content: string, user: string) {
                return {
                    payload: { id: nanoid(), title, content, user, date: new Date().toISOString(), reactions: initialReactions } as Post
                }
            }
        },
        postUpdated(state, action: PayloadAction<Post>) {
            // Find the post with the matching ID
            const { id, title, content, user } = action.payload;
            const existingPost = state.find(post => post.id === id);
            // If a post is found, update its properties
            if (existingPost) {
                existingPost.title = title;
                existingPost.content = content;
                existingPost.user = user;
            }
        },
        // Declare a "case reducer" named `reactionAdded`.
        // The type of `action.payload` will be an object with `postId` and `reaction` properties.
        // Here, reaction can only be one of the keys of the Reactions type, In this case, it's equivalent to:
        // 'thumbsUp' | 'tada' | 'heart' | 'rocket' | 'eyes'
        reactionAdded( state, action: PayloadAction<{ postId: string; reaction: ReactionName }>) {
            const { postId, reaction } = action.payload;
            // Find the post with the matching ID
            const existingPost = state.find(post => post.id === postId);
            // If a post is found, update its reactions
            if (existingPost) {
                // Increment the reaction count for the specified reaction type
                existingPost.reactions[reaction] += 1;
            }
        }

    },
    extraReducers: (builder) => {
    // Pass the action creator to `builder.addCase()`
    builder.addCase(userLoggedOut, (state) => {
      // Clear out the list of posts whenever the user logs out
      return []
    })
  },
});

//3. Export the auto-generated action creator with the same name
export const { postAdded,postUpdated,reactionAdded } = postsSlice.actions

// 0. Export the generated reducer function
export default postsSlice.reducer;

//4. Export the selector function to get the posts from the state
export const selectAllPosts = (state: RootState) => state.posts
// This selector function can be used in components to get the posts from the state
// For example, in a component, you can use it like this:
// const posts = useAppSelector(selectAllPosts);    
// 5. Export the selector function to get a post by ID
export const selectPostById = ( state: RootState, postId: string) => state.posts.find( post => post.id ===postId )