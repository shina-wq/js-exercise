import React from "react";
import Header from "../../components/Header/Header";
import Hero from "../../components/Hero/Hero";
import Categories from "../../components/Categories/Categories";
import Courses from "../../components/Courses/Courses";
import About from "../../components/About/About";
import WhyChooseUs from "../../components/WhyChooseUs/WhyChooseUs";
import Testimonials from "../../components/Testimonials/Testimonials";
import Instructors from "../../components/Instructors/Instructors";
import ChooseCareer from "../../components/ChooseCareer/ChooseCareer";
import Blog from "../../components/Blog/Blog";
import Footer from "../../components/Footer/Footer";

const Home = () => {
  return (
    <div className="page-wrapper">
      <Header />
      <main>
        <Hero />
        <Categories />
        <Courses />
        <About />
        <WhyChooseUs />
        <Testimonials />
        <Instructors />
        <ChooseCareer />
        <Blog />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
