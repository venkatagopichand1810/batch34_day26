import { useState } from "react";

function App() {

    const [likes, setLikes] = useState(0); //to increase the likes
    const [liked, setLiked] = useState(false); //to show liked or unliked

    // const handleLikes = () => {

    // }

    function handleLikes() {
        if (!liked) {
            setLikes(likes + 1)
            setLiked(true)
        } else {
            setLikes(likes - 1)
            setLiked(false)
        }
    }

    return (
        <div>
            <h1>Likes: {likes} </h1>
            <button onClick={handleLikes}>
                {liked ? "Unlike" : "Like"}
            </button>
        </div>
    )

}

export default App