export function Die (props){
    
    return(
        <button 
            style={{backgroundColor:props.isHeld ?"#00ff37ff":"white"}}
            onClick={props.hold}
        >
            {props.value}
        </button>
    )
}