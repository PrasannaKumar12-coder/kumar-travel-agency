import BookingSection from "../BookingSection/BookingSection"
import CarRentalSection from "../CarRentalSection/CarRentalSection"
import Footer from "../Footer/Footer"
import Home from "../Home/Home"
import HowItWorks from "../HowItWorks/HowItWorks"
import InsuranceSection from "../InsuranceSection/InsuranceSection"
import Navbar from "../Navbar/Navbar"
import ServicesSection from "../ServicesSection/ServicesSection"
import WhyChooseUs from "../WhyChooseUs/WhyChooseUs"

import './RenderHome.css'

const RenderHome=()=>{
    return(
        <>
            <Navbar/>
            <section id="Home"><Home/></section>
            <section><BookingSection/></section>
            <section><ServicesSection/></section>
            <section><HowItWorks/></section>
            <section><WhyChooseUs/></section>
            <section><InsuranceSection/></section>
            <section><CarRentalSection/></section>
            <section id='contact'><Footer/></section>
        </>
    )
}
export default RenderHome