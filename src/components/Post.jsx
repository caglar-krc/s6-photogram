import { HandsClappingIcon } from "@phosphor-icons/react";
import PostComment from "./PostComment"

/* PostList componentı bu componenta props olarak ne gönderiyor, incele ve kodun geri kalanını buna göre düzenle. */
export default function Post({ item, onClap }) {
  return (
    <div className="post">
      <img src={item.imageUrl} />
      <div className="post-header">
        <span className="post-owner">{item.username}</span>
        <span>&middot;</span>
        <span className="post-date">{item.timestamp}</span>
        {/* buttona onClick ver, burada onClap'i post'un id'sini vererek kullan. */}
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
