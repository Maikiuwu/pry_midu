import { useState} from "react"

function Card({userName = 'unNow ',initialIsFollowing=false }) {

    const [isFollowing, setIsFollowing] = useState(initialIsFollowing)
    
    const text = isFollowing ? 'Dejar de seguir' : "seguir"
    const styles = {backgroundColor: isFollowing ? 'red' : "green", color: 'white'}

    const handleClick = () => {
        setIsFollowing(!isFollowing)
    }

    return (
        <>
            <h1>Hello {userName}</h1>
            <button style={styles} onClick={handleClick}>
                {text}
            </button>
        </>
    )
}

export default Card