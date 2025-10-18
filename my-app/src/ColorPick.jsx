import { useState } from "react"
function ColorPick(){

    const [color, setColor] = useState("");
    function handleColor(e){
        setColor(e.target.value)
    }
return (
    <div className="colorPick">
        <h1>ColorPicker</h1>
        <div className="color-display" style={{backgroundColor: color}}>
            <p>selected : {color}</p>
        </div>
        <label>select a color:</label>
        <input type="color" value={color}  onChange={handleColor}/>
    </div>
)
}

export default ColorPick