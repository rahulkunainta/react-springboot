import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
// import "./footer.css";

import styles from "./footer.module.css";
import styled from "styled-components";
import EasyButton from '../EasyButton';
 
 


const H1 = styled.h1`
    text-align: center;
    color: #5B21B6;
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  margin: 20px 0;
`;

export default function Footer() {

    const isActive = Math.random() > 0.5;
    // const FooterStyle = {
    //     textAlign: 'center',
    //     color:isActive ? "#5B21B6":  "#9c2424" 
    // };
 

return (
    <>  
         {/* <ButtonContainer>
            <EasyButton $primary>Submit</EasyButton>
         </ButtonContainer>
        <H1>Demo of Styled Components from Footer</H1> */}

        

        {/* <h1 className={`${styles["home-title"]} ${isActive ? styles["primary-color"]:styles["secondary-color"]}`} >Demo of Global CSS Scope from Footer</h1> */}
        {/* <h1 style={FooterStyle}>Demo of Global CSS Scope from Footer</h1> */}
        {/* <h1 className="footer-title">Demo of Global CSS Scope from Footer</h1> */}
        <footer className={styles.footer}>
            
            Built with
            <FontAwesomeIcon icon={faHeart} className={styles['footer-icon']} aria-hidden="true" />
            by
            <a href="https://rahulkunainta.pages.dev/" target="_blank" rel="noreferrer">Rahul Kunainta</a>

        </footer>

    </>


)
}