import{ useState } from "react"

export default function Player({Initialname, symbol, isActive, onChangeName}) {
    const [palyerName, setPlayerName] = useState(Initialname);
    const [isEditing, setIsEditing] = useState(false);

    function handleEditClick(){
        setIsEditing((editing)=> !editing);
        if(isEditing){
            onChangeName(symbol, palyerName)
        }
    
    }

    function handleChange(event){
        setPlayerName(event.target.value);
    }

    let editablePlayerName = <span className="player-name">{palyerName}</span>

    if(isEditing){ editablePlayerName= <input type="text" required value={palyerName} onChange={handleChange} />; }

  return (
    <li className={isActive ? 'active': undefined}>
      <span className="player">
        {editablePlayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}>{ isEditing ? 'Save' : 'Edit'}</button>
    </li>
  );
}
