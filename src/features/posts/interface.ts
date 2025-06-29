

export interface Post{
    id: string;
    title: string;
    content: string;
    date: string;
    user: string;
    reactions: Reactions;
}

// TS types for the input fields
// See: https://epicreact.dev/how-to-type-a-react-form-on-submit-handler/
export interface AddPostFromFields extends HTMLFormControlsCollection{
    postTitle: HTMLInputElement;
    postContent: HTMLInputElement;
}

export interface AddPostFromElements extends HTMLFormElement{
    readonly elements: AddPostFromFields;
}

export interface EditPostFromFields extends HTMLFormControlsCollection{
    postId: HTMLInputElement;
    postTitle: HTMLInputElement;
    postContent: HTMLInputElement;
    postUser: HTMLInputElement;
}
export interface EditPostFromElements extends HTMLFormElement{
    readonly elements: EditPostFromFields;
}

export interface Reactions {
  thumbsUp: number
  tada: number
  heart: number
  rocket: number
  eyes: number
}

//keyof Reactions is a TypeScript utility type.
//It means: "the union of all keys of the Reactions type".
//In this case, it's equivalent to:
//'thumbsUp' | 'tada' | 'heart' | 'rocket' | 'eyes'
export type ReactionName = keyof Reactions