import React, { useRef } from "react";
import './Testimonials.css';
import next_icon from '../../assets/next-icon.png';
import back_icon from '../../assets/back-icon.png';
import user_1 from '../../assets/user-1.png';
import user_2 from '../../assets/user-2.png';
import user_3 from '../../assets/user-3.png';
import user_4 from '../../assets/user-4.png';

const Testimonials = () => {
    const slider = useRef();
    let tx = 0;

const slideForward =()=>{
    if(tx>-50){
        tx -=25;
    }
    slider.current.style.transform =`translatex(${tx}%)`;
 }
const slideBackward =()=>{
    if(tx< 0){
        tx +=25;
    }
    slider.current.style.transform =`translatex(${tx}%)`;

}

    return(
        <div className="testimonials">
            <img src={next_icon} alt="" className="next-btn" onClick=
            {slideForward}/>
            <img src={back_icon} alt="" className="back-btn" onClick=
            {slideBackward} />
            <div className="slider">
                <ul ref={slider}>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_1} alt="" />
                                <div>
                                    <h3>Njeri Mbugua</h3>
                                    <span>Dayliff, Kenya</span>
                                </div>
                            </div>
                            <p>I have been an electrical engineer and Site Manager 
                                for the last 20 years and to have a website that i can order
                                 my materials with proper receipts is great.</p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_2} alt="" />
                                <div>
                                    <h3>Kelvin Otieno</h3>
                                    <span>Freelance, Kenya</span>
                                </div>
                            </div>
                            <p>As a freelance technician, Snowell has provided products to me 
                                from home (great delivary). As a freelancer who acquires their
                                own tools the deals on this website are affordable for a one man
                                 business.The variety and flexibility is amazing..</p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_3} alt="" />
                                <div>
                                    <h3>Koome Mutwiri</h3>
                                    <span>Technician, Kenya</span>
                                </div>
                            </div>
                            <p>I have been an electrical engineer and Site Manager 
                                for the last 20 years and to have a website that i can order
                                 my materials with proper receipts is great.</p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_4} alt="" />
                                <div>
                                    <h3>Juma Salam</h3>
                                    <span>Dayliff, Kenya</span>
                                </div>
                            </div>
                            <p>The services are amazing. I heard a problem
                                with a drill input and the customer service 
                                team was quick to react and replace it.</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>

    )
}
export default Testimonials