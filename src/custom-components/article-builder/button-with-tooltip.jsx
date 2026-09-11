import { useState } from "react";
import { faCircleQuestion } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export const Button_With_Tooltip = ({text, JSX_element, onClick}) => {
    const [isHovering, SetIsHovered] = useState(false);

    const Hovering = () => {
        SetIsHovered(true);
    }

    const NotHovering = () => {
        SetIsHovered(false);
    }

    return (
        <>
            <div onClick={onClick} style={{ width:"fit-content"}}>
                <span onMouseEnter={Hovering} onMouseLeave={NotHovering} style={{cursor:'pointer'}}>
                    <b>
                        {JSX_element}
                        {isHovering && (
                            <div style={{background:"#fcf4f4", position:"absolute", color:'black', width:'fit-content', fontWeight:'normal', marginTop:"10px"}}>
                                <p>{text}</p>
                            </div>
                        )}
                    </b>
                </span>
            </div>
        </>
    );
}