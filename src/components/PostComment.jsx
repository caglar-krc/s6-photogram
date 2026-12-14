export default function PostComment({ comment }) {

  return (
    <p className="post-comment">
      <span>{comment.username}</span>
      <span className="sep">&middot;</span>
      {comment.text}
    </p>
  );
}
