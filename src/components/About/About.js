import React from "react";
import './About.css';
import cart_img from '../../assets/about.png';
import play_icon from '../../assets/play-icon.png';

const Cart =() => {
    return(
        <div className="cart">
            <div className="cart-left">
                <img src={cart_img} alt="" className="cart-img"/>
                 <img src={play_icon} alt="" className="play-icon"/>
            </div>
            <div className="cart-right">
                <h3>ABOUT SNOWELL PAYMENT AND PACKAGING</h3>
                <h2>Providing tools to bulid nations</h2>
                <p>We at SNOWELL electrics use  M-Pesa GlobalPay virtual Visa card </p>
                    <p>An M-Pesa card is a M-Pesa GlobalPay virtual Visa card that
                         connects to your M-Pesa wallet, allowing you to make online payments to international merchants..
                This will give all user automactic receipts that can be retrieved from you M-PESA wallet. </p>
                <p>The service allows for secure, cashless payments to over 100 million merchants worldwide 
                    through Visa's global network.</p> 
                <p> Snowell electrics will only receives payment through M-pesa GlobalPay.</p>
            </div>
        </div>
    )

}
export default Cart