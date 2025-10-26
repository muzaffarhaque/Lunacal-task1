import React, {useState} from 'react';
import commonGetApi from '../server/Api';
import questionMark from '../assets/images/question-mark.png';
import draggerIcon from '../assets/images/dragger-icon.png';
import TabCompnent from '../components/TabCompnent';
import ImageSlider from '../components/ImageSlider';

export default function Home() {
    const [activeTab,
        setActiveTab] = useState("about");

    return (
        <section className='main-home-section'>
            <div className="container">
                <div className="section-frame">
                    <div className="left-box"></div>

                    <div className="right-box">
                        <div className="top-box daaggered-box">
                            <div className="first-cole">
                                <img className='question_mark' src={questionMark} alt="question mark"/>
                                <div className="dragger_ion">
                                    <img src={draggerIcon} alt="drag icon"/>
                                </div>
                            </div>
                            <TabCompnent/>
                        </div>
                        <div className="bottom-box daaggered-box">
                            <div className="top-box">
                                <div className="first-cole">
                                    <img className="question_mark" src={questionMark} alt="question mark"/>
                                    <div className="dragger_ion">
                                        <img src={draggerIcon} alt="drag icon"/>
                                    </div>
                                </div>
                                <ImageSlider/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
