import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";
function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    AOS.refresh();
  }, []);
  return (
    <>
      <nav className="flex items-center justify-between px-6 md:px-20 py-4 bg-white shadow-2xl sticky top-0 z-50">
        <img
          src="https://framerusercontent.com/images/WqI3UYiTd2qMFxPSa0gRIFcv4U.png?scale-down-to=512"
          alt=""
          className="w-35"
        />
        <ul className="hidden md:flex gap-8 text-gray-600 font-medium">
          <li className=" text-black cursor-pointer">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-black cursor-pointer">
            <Link to="/features">Features</Link>
          </li>{" "}
          <li className="hover:text-black cursor-pointer">
            <Link to="/pricing">Pricing</Link>
          </li>{" "}
          <button className="bg-blue-600 text-white px-6 h-7 border-0 rounded-full cursor-pointer hover:bg-blue-500 transition-all ease-in-out duration-300">
            <Link to="/contact">Get Started</Link>
          </button>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-700 text-3xl focus:outline-none"
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`fixed top-0 right-0 h-full w-full bg-white shadow-lg z-40 transform transition-transform duration-500 ease-in-out ${
          isMenuOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0"
        }`}
      >
        <div className="flex flex-col px-5 mt-30 space-y-5 text-gray-600 font-medium text-4xl">
          <li
            onClick={() => setIsMenuOpen(false)}
            className="list-none  text-black cursor-pointer"
          >
            <Link to="/">Home</Link>
          </li>
          <li
            onClick={() => setIsMenuOpen(false)}
            className="list-none hover:text-black cursor-pointer"
          >
            <Link to="/features">Features</Link>
          </li>
          <li
            onClick={() => setIsMenuOpen(false)}
            className="list-none hover:text-black cursor-pointer"
          >
            <Link to="/pricing">Pricing</Link>
          </li>
        </div>
        <button className="bg-blue-600 text-white py-2 px-5 border-0 rounded-full text-lg mt-15 ml-5 cursor-pointer  hover:bg-blue-500 transition-all ease-in-out duration-300">
          <Link to="/contact">Get Started</Link>
        </button>
      </div>

      {/* Overlay when menu is open */}
      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 transition-opacity duration-500"
        ></div>
      )}

      {/**Hero Section */}

      <section className="min-h-screen flex justify-around flex-wrap md:py-10 md:px-25 gap-20">
        <div className="xl:flex-1 md:mt-20 mt-5 md:p-0 p-5" data-aos="fade-up">
          <h1 className="xl:leading-20 lg:leading-23 md:leading-20 leading-12  text-gray-800 xl:text-[5rem] lg:text-[5rem] md:text-[4rem] text-[2.5rem] font-medium text-wrap md:text-left text-center">
            Effortless payroll in Crypto
          </h1>
          <br />
          <p className="text-gray-500 text-lg text-wrap md:text-left text-center font-medium">
            Simplify payroll and boost security with crypto payments.
          </p>
          <br />
          <button className="font-medium bg-blue-600 text-white h-12 xl:w-40  lg:w-full md:w-full w-full border-0 rounded-full text-lg cursor-pointer  hover:bg-purple-600 transition-all ease-in-out duration-300">
            <Link to="/contact">Join waitlist</Link>
          </button>
        </div>
        <div className="bg-linear-to-t from-[#3b82f6]/70 to-[#e6d7ff]/40 md:flex-1 p-10 md:rounded-3xl">
          <div className="relative">
            <img
              src="https://framerusercontent.com/images/ewCNNnQSVMa0dhUvxDh3Imtc3l8.png?scale-down-to=1024"
              alt=""
              className="xl:w-[400px] object-cover bg-fixed"
              data-aos="fade-up"
            />
            <img
              src="https://framerusercontent.com/images/lqEg2oZro4LTrDpI7Ml1JVCEM4.png?scale-down-to=512"
              alt=""
              className="md:w-40 w-30 absolute xl:top-0 xl:-left-30 lg:top-0 lg:left-30 md:top-0 md:left-15 -top-5 left-0 xl:block hidden"
            />
            <img
              src="https://framerusercontent.com/images/aLYEt7UekBqgEF6eR31JQlG3Rjw.png?scale-down-to=512"
              alt=""
              className="md:w-45 w-30 absolute xl:top-40 xl:left-100 lg:top-80 lg:left-120 md:top-60 md:left-90 top-40 left-40 xl:block hidden"
            />
            <img
              src="https://framerusercontent.com/images/mVXCHRyTzuLMG8avaAeYeu88XVw.png?scale-down-to=512"
              alt=""
              className="md:w-40 w-30 absolute xl:top-130 xl:-left-35 lg:top-180 lg:left-0 md:top-150 md-left-30 top-85 -left-10 xl:block hidden"
            />
          </div>
        </div>
      </section>
      {/**MARQUEE 1*/}
      <div className="mt-10 marquee-wrapper text-[2.5rem] text-gray-500 font-medium">
        <div className="marquee">
          {/* FIRST COPY */}
          <span>Amsterdam •</span>
          <span>Nairobi •</span>
          <span>Springfield •</span>
          <span>Hamilton •</span>
          <span>Kansas •</span>
          <span>Delaware •</span>
          <span>Colorado •</span>

          {/* SECOND COPY (needed for perfect loop) */}
          <span>Amsterdam •</span>
          <span>Nairobi •</span>
          <span>Springfield •</span>
          <span>Hamilton •</span>
          <span>Kansas •</span>
          <span>Delaware •</span>
          <span>Colorado •</span>
        </div>
      </div>
      {/**Features Section */}

      <section className="min-h-screen bg-[#cdddf8]/50 mt-10 py-10 px-6 md:px-16 rounded-t-4xl">
        <div className="mt-10 text-center flex justify-center">
          <h1 className="text-md text-blue-600 font-medium bg-white w-30 rounded-full">
            FEATURES
          </h1>
        </div>
        <h1 className="xl:text-[5rem] lg:text-[5rem] md:text-[4rem] text-[2rem] text-blue-600 mt-6 leading-tight font-montserrat text-center font-medium tracking-tight">
          Easy Crypto Payments <br />
          For Your Team
        </h1>
        <div className="flex flex-wrap-reverse justify-around gap-10 md:py-30 py-15 items-center">
          <div className="xl:flex-1" data-aos="fade-up">
            <h1 className="xl:leading-20 lg:leading-23 md:leading-20 leading-12  text-gray-800 xl:text-[4rem] lg:text-[4rem] md:text-[3.5rem] text-[2rem] font-medium text-wrap xl:text-left lg:text-center md:text-center text-center">
              Streamlined Crypto Payroll
            </h1>
            <br />
            <p className="text-gray-500 text-md text-wrap md:text-left text-center font-medium">
              Automate payments effortlessly with our intuitive system. Reduce
              manual tasks and focus on growth.
            </p>
            <br />
            <button className="font-medium bg-blue-600 text-white h-12 xl:w-40  lg:w-full md:w-full w-full border-0 rounded-full text-lg cursor-pointer hover:bg-purple-600 transition-all ease-in-out duration-300">
              <Link to="/features">Explore Features</Link>
            </button>
          </div>
          <div className="xl:flex-1">
            <img
              src="https://framerusercontent.com/images/avaRNJzRjnM9vG1OVwLKdMPNU0.png"
              alt=""
              className="w-150"
            />
          </div>
        </div>
        <div className="flex flex-wrap justify-around md:gap-25 gap-10 md:py-15 py-5 items-center">
          <div className="xl:flex-1">
            <img
              src="https://framerusercontent.com/images/3MUbL6L3K0VWwjEU0SADn1Jre64.png"
              alt=""
              className="w-150"
            />
          </div>
          <div className="xl:flex-1" data-aos="fade-up">
            <h1 className="xl:leading-20 lg:leading-23 md:leading-20 leading-12  text-gray-800 xl:text-[4rem] lg:text-[4rem] md:text-[3rem] text-[2rem] font-medium text-wrap xl:text-left lg:text-center md:text-center text-center">
              Reliable Payment Processes
            </h1>
            <br />
            <p className="text-gray-500 text-md text-wrap md:text-left text-center font-medium">
              Ensure timely and accurate payroll management, supported by a
              robust, user-friendly platform.
            </p>
            <br />
            <button className="font-medium bg-blue-600 text-white h-12 xl:w-40  lg:w-full md:w-full w-full border-0 rounded-full text-lg cursor-pointer hover:bg-purple-600 transition-all ease-in-out duration-300">
              <Link to="/contact">Get Started</Link>
            </button>
          </div>
        </div>
        <div className="flex flex-wrap-reverse justify-around gap-20 md:py-20 py-15 items-center">
          <div className="xl:flex-1" data-aos="fade-up">
            <h1 className="xl:leading-20 lg:leading-23 md:leading-20 leading-12  text-gray-800 xl:text-[4rem] lg:text-[4rem] md:text-[3.5rem] text-[2rem] font-medium text-wrap xl:text-left lg:text-center md:text-center text-center">
              Intuitive Dashboard
            </h1>
            <br />
            <p className="text-gray-500 text-md text-wrap md:text-left text-center font-medium">
              Navigate and manage payroll with ease. Our dashboard simplifies
              processes and provides insights at a glance.
            </p>
            <br />
            <button className="font-medium bg-blue-600 text-white h-12 xl:w-40  lg:w-full md:w-full w-full border-0 rounded-full text-lg cursor-pointer hover:bg-purple-600 transition-all ease-in-out duration-300">
              <Link to="/contact">Contact Us</Link>
            </button>
          </div>
          <div className="xl:flex-1">
            <img
              src="https://framerusercontent.com/images/PPNoRsmfDmzbb8EcPbqGmenSYk.png"
              alt=""
              className="w-150"
            />
          </div>
        </div>
      </section>
      {/**Innovation Section */}
      <section className="min-h-screen mt-10 py-10 px-6 md:px-16 rounded-t-4xl">
        <div className="mt-10 text-center flex justify-center">
          <h1 className="text-md text-gray-700 font-medium bg-[#cdddf8]/50 w-30 rounded-full">
            INNOVATE
          </h1>
        </div>
        <h1 className="xl:text-[5rem] lg:text-[5rem] md:text-[4rem] text-[2rem] text-blue-600 mt-6 leading-tight font-montserrat text-center font-medium tracking-tight">
          Unlock the Future <br />
          of Payroll
        </h1>
        <div className="flex justify-around flex-wrap gap-6 py-15">
          <div className="bg-blue-900 rounded-3xl md:p-10 p-5 xl:w-fit lg:w-full md:w-full w-full">
            <h1 className="text-white font-bold  md:text-[3.5rem] text-[2rem] text-center ">
              Quick Integration
            </h1>
            <br />
            <p className="text-white font-medium text-center text-lg">
              Seamlessly integrate with your current HR systems in <br /> just a
              few clicks. No downtime, no hassle.
            </p>
            <br />
            <div className="flex justify-center">
              <img
                src="https://framerusercontent.com/images/8tvdHB3Y6Yok3TCKyyMtL0pF5pQ.png?scale-down-to=512"
                alt=""
                className="md:w-100 w-60"
              />
            </div>
          </div>
          <div className="bg-blue-600 rounded-3xl md:p-10 p-5 xl:w-fit lg:w-full md:w-full w-full">
            <h1 className="text-white font-bold  md:text-[3.5rem] text-[2rem] text-center ">
              Your Pay, Your Say
            </h1>
            <br />
            <p className="text-white font-medium text-center text-lg">
              Employees can ‘dictate’ how they get paid in crypto or <br />
              traditional currency, the choice is theirs.
            </p>
            <br />
            <div className="flex justify-center">
              <img
                src="https://framerusercontent.com/images/ox8Ie7rz59fqrp7PwINUWhjqCyc.png?scale-down-to=512"
                alt=""
                className="md:w-100 w-60"
              />
            </div>
          </div>
          <div className="bg-blue-400 rounded-3xl md:p-10 p-5 w-full">
            <h1 className="text-white  font-bold  md:text-[3.5rem] text-[2rem] text-center ">
              Efficiency and Performance
            </h1>
            <br />
            <p className="text-white font-medium text-center text-lg">
              Full power, always on. Keep your transactions running smoothly
              with <br />
              optimal efficiency.
            </p>
            <br />
            <div className="flex justify-center">
              <img
                src="https://framerusercontent.com/images/0EY86FpFGUCJMbJ0GsZFcmgoDw.png?scale-down-to=512"
                alt=""
                className="md:w-100 w-60"
              />
            </div>
          </div>
        </div>
      </section>

      {/**Pricing Section */}
      <section className="min-h-screen bg-[#cdddf8]/50 mt-10 py-10 px-6 md:px-16 rounded-t-4xl">
        <div className="mt-10 text-center flex justify-center">
          <h1 className="text-md text-blue-600 font-medium bg-white w-30 rounded-full">
            PRICING
          </h1>
        </div>
        <h1 className="xl:text-[5rem] lg:text-[5rem] md:text-[4rem] text-[2rem] text-blue-600 mt-6 leading-tight font-montserrat text-center font-medium tracking-tight">
          Plans for <br />
          everybody
        </h1>
        <br />
        <p className="text-center text-md text-blue-900 font-medium">
          Start with any plan, it’s free and always will be.
        </p>
        <div className="flex justify-center flex-wrap gap-7 py-10">
          <div className="bg-white p-7 rounded-2xl md:h-160">
            <h1 className="text-black xl:text-[2.5rem] lg:text-[2.5rem] md:text-[2rem] text-[1.5rem] font-medium">
              Essential
            </h1>
            <br />
            <p className="text-gray-500 font-medium text-md">
              Designed for large enterprises. Get <br />
              advanced analytics, priority <br />
              support, and full customization.
            </p>
            <br />
            <hr className="w-full text-gray-300" />
            <h1 className="mt-15 text-black xl:text-[4rem] lg:text-[4rem] md:text-[3.5rem] text-[2.5rem] font-medium">
              Free
            </h1>
            <br />
            <li className="list-disc text-gray-500 font-medium text-lg">
              Sales volume up to $5k/mo
            </li>
            <button className="mt-30 font-medium bg-blue-600 text-white h-12 xl:w-40  lg:w-full md:w-full w-full border-0 rounded-full text-lg cursor-pointer hover:bg-purple-600 transition-all ease-in-out duration-300">
              <Link to="/contact">Join waitlist</Link>
            </button>
          </div>
          <div className="bg-blue-600 p-7 rounded-2xl md:h-160">
            <h1 className="text-white xl:text-[2.5rem] lg:text-[2.5rem] md:text-[2rem] text-[1.5rem] font-medium">
              Intermediate
            </h1>
            <br />
            <p className="text-white font-medium text-md">
              Best for growing companies, with <br />
              multi-currency payroll options and <br />
              customer support.
            </p>
            <br />
            <hr className="w-full text-gray-300" />
            <h1 className="mt-15 text-white xl:text-[4rem] lg:text-[4rem] md:text-[3.5rem] text-[2.5rem] font-medium">
              $29 /mo
            </h1>
            <br />
            <li className="list-disc text-white font-medium text-lg">
              Sales volume up to $5k/mo
            </li>
            <li className="list-disc text-white font-medium text-lg">
              Return customer rate more than <br />
              2,5%
            </li>
            <button className="mt-16 font-medium bg-white text-blue-600 h-12 xl:w-40  lg:w-full md:w-full w-full border-0 rounded-full text-lg cursor-pointer hover:bg-white/80 transition-all ease-in-out duration-300">
              <Link to="/contact">Join waitlist</Link>
            </button>
          </div>
          <div className="bg-white p-7 rounded-2xl md:h-160">
            <h1 className="text-black xl:text-[2.5rem] lg:text-[2.5rem] md:text-[2rem] text-[1.5rem] font-medium">
              Expert
            </h1>
            <br />
            <p className="text-gray-500 font-medium text-md">
              Designed for large enterprises. Get <br />
              advanced analytics, priority <br />
              support, and full customization.
            </p>
            <br />
            <hr className="w-full text-gray-300" />
            <h1 className="mt-15 text-black xl:text-[4rem] lg:text-[4rem] md:text-[3.5rem] text-[2.5rem] font-medium">
              $49 /mo
            </h1>
            <br />
            <li className="list-disc text-gray-500 font-medium text-lg">
              Sales volume up to $5k/mo
            </li>
            <li className="list-disc text-gray-500 font-medium text-lg">
              Return customer rate more than <br />
              2,5%
            </li>
            <li className="list-disc text-gray-500 font-medium text-lg">
              24/7 Customer support
            </li>
            <button className="mt-10 font-medium bg-blue-600 text-white h-12 xl:w-40  lg:w-full md:w-full w-full border-0 rounded-full text-lg cursor-pointer hover:bg-purple-600 transition-all ease-in-out duration-300">
              <Link to="/contact">Join waitlist</Link>
            </button>
          </div>
        </div>
      </section>
      {/**MARQUEE 2 */}
      <div className="mt-10 marquee-wrapper text-[2.5rem] text-blue-600 font-medium">
        <div className="marquee">
          {/* FIRST COPY */}
          <span>Simplifying payroll,securing your future.</span>
          <span>Simplifying payroll,securing your future.</span>
          {/* SECOND COPY (needed for perfect loop) */}
          <span>Simplifying payroll,securing your future.</span>
          <span>Simplifying payroll,securing your future.</span>
        </div>
      </div>
      {/**FAQ */}
      <section className="bg-white xl:h-200 lg:h-230 md:h-230 h-200 py-10 relative">
        <div className="bg-blue-600 rounded-4xl md:p-20 p-5 xl:w-280 w-full absolute left-1/2 -translate-x-1/2 ">
          <div className="mt-10 text-center flex justify-center">
            <h1 className="text-md text-gray-600 font-medium bg-white/80 w-20 rounded-full">
              FAQ
            </h1>
          </div>
          <h1 className="xl:text-[5rem] lg:text-[5rem] md:text-[4rem] text-[2.5rem] text-white mt-6 leading-tight font-montserrat text-center font-medium tracking-tight">
            We've all the answers
          </h1>
          <div className="py-15">
            <details>
              <summary className="text-white text-xl font-medium">
                Can I pay international employees in different currencies?
              </summary>
              <br />
              <p className="text-white text-xl font-extralight">
                Yes, our platform allows you to pay employees across the globe
                in various cryptocurrencies or in their local fiat currency. We
                support multiple currencies and provide real-time conversion
                rates for seamless payments.
              </p>
            </details>
            <br />
            <hr className="text-white w-full" />
            <br />
            <details>
              <summary className="text-white text-xl font-medium">
                Is crypto payroll compliant with current regulations?
              </summary>
              <br />
              <p className="text-white text-xl font-extralight">
                Absolutely. We stay up-to-date with the latest legal
                requirements for cryptocurrency transactions. Our platform
                ensures compliance with international labor and tax regulations,
                offering transparent reporting for your accounting needs.
              </p>
            </details>
            <br />
            <hr className="text-white w-full" />
            <br />
            <details>
              <summary className="text-white text-xl font-medium">
                How secure is crypto payroll compared to traditional methods?
              </summary>
              <br />
              <p className="text-white text-xl font-extralight">
                Crypto payroll is highly secure due to the decentralized nature
                of blockchain technology. Each transaction is encrypted and
                verified, reducing the risk of fraud. We also implement advanced
                security measures like two-factor authentication (2FA) and
                multi-signature wallets for added protection.
              </p>
            </details>
            <br />
            <hr className="text-white w-full" />
            <br />
            <details>
              <summary className="text-white text-xl font-medium">
                Can my employees choose between crypto and fiat currency?
              </summary>
              <br />
              <p className="text-white text-xl font-extralight">
                Yes, our platform gives employees the flexibility to receive
                their salary in cryptocurrencies or traditional currencies. They
                can easily switch their preference in the employee dashboard at
                any time.
              </p>
            </details>
            <br />
            <hr className="text-white w-full" />
          </div>
        </div>
      </section>
      {/** Waitlist */}
      <section className="bg-linear-to-t from-[#3b82f6] to-[#e6d7ff]/40">
        <div className="relative xl:block hidden">
          <div className="absolute top-60 left-60">
            <img
              src="https://framerusercontent.com/images/aLYEt7UekBqgEF6eR31JQlG3Rjw.png?scale-down-to=512"
              alt=""
              className="w-40"
            />
          </div>
          <div className="absolute top-60 left-210">
            <img
              src="https://framerusercontent.com/images/mVXCHRyTzuLMG8avaAeYeu88XVw.png?scale-down-to=512"
              alt=""
              className="w-40"
            />
          </div>
          <div className="absolute top-150 left-50">
            <img
              src="https://framerusercontent.com/images/GAroemKRPWWEegVfrXKzA7t2qU.png?scale-down-to=1024"
              alt=""
              className="w-40"
            />
          </div>
          <div className="absolute top-150 left-230">
            <img
              src="https://framerusercontent.com/images/95w1yJEV6pOeoJhT3s7HcwR0SE.png?scale-down-to=512"
              alt=""
              className="w-40"
            />
          </div>
        </div>
        <div className="flex justify-around flex-wrap py-25 xl:mt-30 items-center md:px-30">
          <div className="xl:mt-20" data-aos="fade-in">
            <h1 className="xl:leading-20 lg:leading-23 md:leading-20 leading-12  text-blue-600 xl:text-[4rem] lg:text-[4rem] md:text-[3.5rem] text-[2.5rem] font-medium text-wrap xl:text-left lg:text-center md:text-center text-center">
              Join the Future of Payroll
            </h1>
            <br />
            <div className="flex justify-center">
              <p className="text-blue-800 text-md text-wrap  text-center font-medium">
                Get early access to crypto-powered payroll. <br />
                Sign up for our waiting list today.
              </p>
            </div>
            <br />
            <div className="flex justify-center">
              <button className="font-medium bg-blue-600 text-white h-12 xl:w-40  lg:w-full md:w-full w-full border-0 rounded-full text-lg cursor-pointer hover:bg-blue-600/80 transition-all ease-in-out duration-300">
                <Link to="/contact">Join waitlist</Link>
              </button>
            </div>
          </div>
          <div className="mt-20" data-aos="slide-up">
            <img
              src="https://framerusercontent.com/images/X3uOVnyfEjZFh9f0rV1LUqdG9fk.png"
              alt=""
              className="w-100"
            />
          </div>
        </div>
      </section>
      {/**Footer */}
      <footer className="h-fit">
        <div className="flex flex-wrap items-center justify-between px-6 md:px-20 py-4 bg-white">
          <img
            src="https://framerusercontent.com/images/WqI3UYiTd2qMFxPSa0gRIFcv4U.png?scale-down-to=512"
            alt=""
            className="w-35"
          />
          <ul className="flex flex-wrap gap-8 text-gray-600 font-medium md:py-0 py-5">
            <li className="text-black cursor-pointer">Home</li>
            <li className="hover:text-black cursor-pointer">Features</li>
            <li className="hover:text-black cursor-pointer">Pricing</li>
            <li className="hover:text-black cursor-pointer">Contact</li>
          </ul>
        </div>

        <hr className="w-full text-gray-300" />
        <br />

        <div className="flex flex-wrap items-center justify-between px-6 md:px-20 py-4 bg-white">
          <h1 className="text-black text-xl font-medium">©2024 – Made by NJ</h1>

          <ul className="flex flex-wrap gap-8 text-gray-600 font-medium md:py-0 py-5">
            {/* X / Twitter */}
            <li className="cursor-pointer hover:text-black">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M18.244 2h3.308l-7.227 8.26L24 22h-6.828l-5.365-7.01L5.7 22H2.39l7.73-8.839L0 2h6.828l4.88 6.479L18.244 2zm-1.161 18h1.833L7.084 4h-1.97l11.97 16z" />
              </svg>
            </li>

            {/* Instagram */}
            <li className="cursor-pointer hover:text-black">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M7.5 2A5.5 5.5 0 002 7.5v9A5.5 5.5 0 007.5 22h9a5.5 5.5 0 005.5-5.5v-9A5.5 5.5 0 0016.5 2h-9zm0 2h9A3.5 3.5 0 0120 7.5v9a3.5 3.5 0 01-3.5 3.5h-9A3.5 3.5 0 014 16.5v-9A3.5 3.5 0 017.5 4zm9.75 1a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
              </svg>
            </li>

            {/* LinkedIn */}
            <li className="cursor-pointer hover:text-black">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M4.98 3.5A2.5 2.5 0 112.5 6a2.5 2.5 0 012.48-2.5zM2 8.98h6v14H2v-14zM14.75 8.5c-2.43 0-3.5 1.34-4.09 2.28v-1.8H6.75v14h4v-7.8c0-1.89.9-3.72 3.07-3.72 2.12 0 2.18 2.13 2.18 3.84V23h4v-8.39c0-4.44-2.37-6.11-5.25-6.11z" />
              </svg>
            </li>

            {/* Discord */}
            <li className="cursor-pointer hover:text-black">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20.317 4.369a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.429 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037 19.736 19.736 0 00-4.885 1.515.07.07 0 00-.032.027C.533 9.045-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 006.001 3.037.078.078 0 00.084-.027c.464-.63.879-1.295 1.241-1.994a.076.076 0 00-.041-.105 13.123 13.123 0 01-1.872-.892.077.077 0 01-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 01.077-.01c3.927 1.793 8.18 1.793 12.062 0a.073.073 0 01.078.01c.12.099.246.198.372.291a.077.077 0 01-.007.128 12.4 12.4 0 01-1.873.892.076.076 0 00-.04.106c.372.698.787 1.363 1.24 1.993a.077.077 0 00.085.028 19.83 19.83 0 006-3.037.077.077 0 00.031-.055c.5-5.177-.838-9.673-3.548-13.662a.061.061 0 00-.03-.03zM8.02 15.334c-1.183 0-2.157-1.093-2.157-2.436 0-1.344.955-2.437 2.157-2.437 1.21 0 2.176 1.102 2.157 2.437 0 1.343-.955 2.436-2.157 2.436zm7.974 0c-1.183 0-2.157-1.093-2.157-2.436 0-1.344.955-2.437 2.157-2.437 1.21 0 2.176 1.102 2.157 2.437 0 1.343-.947 2.436-2.157 2.436z" />
              </svg>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}

export default Home;
