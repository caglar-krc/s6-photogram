import { HandsClappingIcon } from "@phosphor-icons/react";
import PostComment from "./PostComment"

export default function Post({ item, onClap }) {
  return (
    <div className="post">
      <img src={item.imageUrl} />
      <div className="post-header">
        <span className="post-owner">{item.username}</span>
        <span>&middot;</span>
        <span className="post-date">{item.timestamp}</span>
        <button className="post-clap" onClick={function () {
          onClap(item.id)
        }}>
          <HandsClappingIcon />
          <span>{item.claps}</span>
        </button>
      </div>
      <div className="post-comments">
        {item.comments.map((comment) => (<PostComment key={comment.id} comment={comment} />))}
      </div>
    </div>
  );
}
