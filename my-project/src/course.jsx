import { useState } from "react";
import ReactLogo from "./assets/B.jpg";
import PropTypes from "prop-types";
function Course(props){
    //let purchased=false;
   const [purchased,setPurchased] = useState(false);
    function BuyCourse(discount){
        console.log(props.name,"purchased with ",discount,"%discount")
        setPurchased(true);
        console.log(purchased);
    }
    
        return(
       <div className="car">
            <img src={props.image} alt=""/>
            <h3>HTML</h3>
            <h3>{props.name}</h3>
            <p>price:{props.price}</p>
            <button onClick={()=>{BuyCourse(20)}} >Discount</button>
            <button onClick={()=>props.delete(props.id)}>Delete</button>
            <p>{purchased? "already purchased":"Get Now"}</p>
        </div>
    );
}
Course.propTypes = {
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string
};

Course.defaultProps = {
    image: ReactLogo
};


export default Course