import { useState } from "react"

function App() {

    const [dark, setDark] = useState(false);

    return (
        <>
            <div style={{
                background: dark ? "black" : "white",
                color: dark? "white" : "black",
                padding: "50px"
            }}>

                <button onClick={() => setDark(!dark)}>Theme</button>

            </div>


        </>
    )

}

export default App