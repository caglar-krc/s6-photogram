import { useState } from "react";
import sampleData from "./sampleData";
import PostList from "./components/PostList";
import "./App.css";

function App() {
  const [sampledata, setSampledata] = useState(sampleData)

  function handleClap(postId) {
    const copyState = [...sampledata];
    const clappedItem = copyState.filter((item) => item.id === postId)[0];
    clappedItem.claps = clappedItem.claps + 1;
    setSampledata(copyState);
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>photogram.</h1>
      </div>
      <PostList items={sampledata} clapAction={handleClap} />
    </div>
  );
}

export default App;
