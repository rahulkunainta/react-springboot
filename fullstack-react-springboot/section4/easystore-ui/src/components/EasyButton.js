import styled from "styled-components";

const EasyButton = styled.button`
background-color:${(props)=>(props.$primary ? "#5b21b6" : "lightgray")};
color:white;
padding:10px 20px;
border:none;
border-radius:5px;
cursor:pointer;
margin:0 auto ;
&:hover{
    background-color:#7c3aed;
}

$:focus{
outline: none;
border:2px solid #c10b0b;

}



`;

export default EasyButton;