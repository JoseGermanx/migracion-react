import Header from "../Header";
import AnotherPostSection from "../sections/AnotherPostSection";
import Aside from "../sections/Aside";
import Main from "../../components/sections/Main"
import Footer from "../../components/Footer"

import "./Container.css"



const Container = () => {

    return (
        <div className="container">
            <Header clase={"header"} titulo={"Cristian"} />
            <Main />
            <Aside />
            <AnotherPostSection />
            <Footer />
        </div>

    )
};

export default Container;