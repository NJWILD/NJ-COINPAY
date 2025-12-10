import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";

function Features() {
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
      <section className=" xl:h-screen h-fit bg-linear-to-t from-[#3b82f6]/40 to-[#e6d7ff]/80  py-10 px-6 md:px-16">
        <div className="mt-10 text-center flex justify-center">
          <h1 className="text-md text-blue-600 font-medium bg-white w-30 rounded-full">
            FEATURES
          </h1>
        </div>
        <h1
          data-aos="fade-in"
          className="xl:text-[5rem] lg:text-[5rem] md:text-[4rem] text-[2.2rem] text-blue-600 mt-6 leading-tight  text-center font-medium tracking-tight"
        >
          Efficient Crypto <br />
          Payroll Solutions
        </h1>
        <br />
        <p
          data-aos="fade-in"
          className="text-center text-md text-blue-900 font-medium"
        >
          Simplify your payroll process and enhance your team's experience with{" "}
          <br />
          seamless crypto transactions.
        </p>
      </section>
      <div className="flex flex-wrap-reverse justify-around gap-10 md:py-30 py-15 items-center px-10">
        <div className="xl:flex-1" data-aos="fade-up">
          <h1 className="xl:leading-20 lg:leading-23 md:leading-20 leading-12  text-gray-800 xl:text-[4rem] lg:text-[4rem] md:text-[3.5rem] text-[2rem] font-medium text-wrap xl:text-left lg:text-center md:text-center text-center">
            Automated Payroll
          </h1>
          <br />
          <p className="text-gray-500 text-md text-wrap md:text-left text-center font-medium">
            Automatically process payroll in various cryptocurrencies. Fast,
            secure, and without the need for manual input.
          </p>
          <br />
          <button className="font-medium bg-blue-600 text-white h-12 xl:w-40  lg:w-full md:w-full w-full border-0 rounded-full text-lg cursor-pointer hover:bg-purple-600 transition-all ease-in-out duration-300">
            <Link to="/contact">Join waitlist</Link>
          </button>
        </div>
        <div className="xl:flex-1 bg-linear-to-t from-[#3b82f6] to-[#e6d7ff]  md:rounded-3xl px-0 relative">
          <img
            src="https://framerusercontent.com/images/iG04pliWj2lmBe1dgV5sVnXPJE.png?scale-down-to=1024"
            alt=""
            className="w-fit md:px-30 px-15"
          />
          <img
            src="https://framerusercontent.com/images/8tvdHB3Y6Yok3TCKyyMtL0pF5pQ.png?scale-down-to=512"
            alt=""
            className="md:w-40 w-30 absolute xl:top-0 xl:-left-20 lg:top-0 lg:left-30 md:top-0 md:left-15 -top-5 left-0 xl:block hidden"
          />
          <img
            src="https://framerusercontent.com/images/jjnMhCSg2IGRHNkqnfmkun49sOo.png?scale-down-to=512"
            alt=""
            className="md:w-40 w-30 absolute xl:top-110 xl:left-100 lg:top-80 lg:left-120 md:top-60 md:left-90 top-40 left-40 xl:block hidden"
          />
        </div>
      </div>
      <div className="flex flex-wrap justify-around gap-10 md:py-20 py-15 items-center px-10">
        <div className="relative xl:flex-1 bg-linear-to-t from-[#3b82f6] to-[#e6d7ff]  md:rounded-3xl px-0">
          <img
            src="https://framerusercontent.com/images/H6FetZhyCsK0OItcHYcLZ5I7yk.png?scale-down-to=1024"
            alt=""
            className="w-fit md:px-30 px-15"
          />
          <img
            src="https://framerusercontent.com/images/HOU7Onzq5CYJoAkO0aASWguzgo.png?scale-down-to=512"
            alt=""
            className="md:w-40 w-30 absolute xl:-top-10 xl:-left-10 lg:top-0 lg:left-30 md:top-0 md:left-15 -top-5 left-0 xl:block hidden"
          />
          <img
            src="https://framerusercontent.com/images/95w1yJEV6pOeoJhT3s7HcwR0SE.png?scale-down-to=512"
            alt=""
            className="md:w-40 w-30 absolute xl:top-110 xl:left-115 lg:top-80 lg:left-120 md:top-60 md:left-90 top-40 left-40 xl:block hidden"
          />
        </div>
        <div className="xl:flex-1" data-aos="fade-up">
          <h1 className="xl:leading-20 lg:leading-23 md:leading-20 leading-12  text-gray-800 xl:text-[4rem] lg:text-[4rem] md:text-[3.5rem] text-[2rem] font-medium text-wrap xl:text-left lg:text-center md:text-center text-center">
            Advanced Security
          </h1>
          <br />
          <p className="text-gray-500 text-md text-wrap md:text-left text-center font-medium">
            Keep your transactions safe with top-tier encryption and fraud
            prevention technology.
          </p>
          <br />
          <button className="font-medium bg-blue-600 text-white h-12 xl:w-40  lg:w-full md:w-full w-full border-0 rounded-full text-lg cursor-pointer hover:bg-purple-600 transition-all ease-in-out duration-300">
            <Link to="/contact">Join waitlist</Link>
          </button>
        </div>
      </div>
      <div className="flex flex-wrap-reverse justify-around gap-10 md:py-20 py-15 items-center px-10">
        <div className="xl:flex-1" data-aos="fade-up">
          <h1 className="xl:leading-20 lg:leading-23 md:leading-20 leading-12  text-gray-800 xl:text-[4rem] lg:text-[4rem] md:text-[3.5rem] text-[2rem] font-medium text-wrap xl:text-left lg:text-center md:text-center text-center">
            Multi-Currency Options
          </h1>
          <br />
          <p className="text-gray-500 text-md text-wrap md:text-left text-center font-medium">
            Flexible solutions in both crypto and traditional currency
          </p>
          <br />
          <button className="font-medium bg-blue-600 text-white h-12 xl:w-40  lg:w-full md:w-full w-full border-0 rounded-full text-lg cursor-pointer hover:bg-purple-600 transition-all ease-in-out duration-300">
            <Link to="/contact">Join waitlist</Link>
          </button>
        </div>
        <div className="relative xl:flex-1 bg-linear-to-t from-[#3b82f6] to-[#e6d7ff]  md:rounded-3xl px-0">
          <img
            src="https://framerusercontent.com/images/ewCNNnQSVMa0dhUvxDh3Imtc3l8.png?scale-down-to=1024"
            alt=""
            className="w-fit md:px-30 px-15"
          />
          <img
            src="https://framerusercontent.com/images/HYsPbQD4gRWmnqWLoc47QJ2ezo.png?scale-down-to=512"
            alt=""
            className="md:w-50 w-30 absolute xl:top-0 xl:-left-20 lg:top-0 lg:left-30 md:top-0 md:left-15 -top-5 left-0 xl:block hidden"
          />
          <img
            src="https://framerusercontent.com/images/mVXCHRyTzuLMG8avaAeYeu88XVw.png?scale-down-to=512"
            alt=""
            className="md:w-50 w-30 absolute xl:top-100 xl:left-100 lg:top-80 lg:left-120 md:top-60 md:left-90 top-40 left-40 xl:block hidden"
          />
        </div>
      </div>
      <section className=" py-10 px-6 md:px-16">
        <div className="mt-10 text-center flex justify-center">
          <h1 className="text-md text-blue-600 font-medium bg-[#e6d7ff]/30 w-30 rounded-full">
            INCLUDED
          </h1>
        </div>
        <h1
          data-aos="fade-in"
          className="xl:text-[4rem] lg:text-[4rem] md:text-[3.5rem] text-[2rem] text-black mt-6 leading-tight  text-center font-medium tracking-tight"
        >
          Features Tailored for Your Business
        </h1>
        <br />
        <p className="text-center text-md text-gray-800 font-medium">
          Achieve better results with solutions designed to streamline your
          payroll workflow.
        </p>
        <div className="flex flex-wrap gap-7 justify-around py-10">
          <div className="bg-blue-100/60 md:p-10 p-5  xl:w-fit w-full rounded-2xl hover:scale-105 transition-all ease-in-out duration-300">
            <div className="flex justify-center">
              <div className="bg-blue-600 rounded-full w-fit p-2">
                <span
                  className="material-icons  text-white"
                  style={{ fontSize: "30px" }}
                >
                  insert_drive_file
                </span>
              </div>
            </div>
            <h1 className="text-gray-900 font-medium text-2xl text-center py-2">
              Automated Scheduling
            </h1>
            <p className="text-gray-700 text-md font-medium text-center py-1">
              Set payments and let our system <br />
              handle the rest.
            </p>
          </div>
          <div className="bg-blue-100/60 md:p-10 p-5 rounded-2xl xl:w-fit w-full hover:scale-105 transition-all ease-in-out duration-300">
            <div className="flex justify-center">
              <div className="bg-blue-600 rounded-full w-fit p-2">
                <span
                  className="material-icons  text-white"
                  style={{ fontSize: "30px" }}
                >
                  query_stats
                </span>
              </div>
            </div>
            <h1 className="text-gray-900 font-medium text-2xl text-center py-2">
              Performance Analytics
            </h1>
            <p className="text-gray-700 text-md font-medium text-center py-1">
              Track and optimize your payroll <br />
              strategy with detailed insights.
            </p>
          </div>
          <div className="bg-blue-100/60 md:p-10 p-5 rounded-2xl xl:w-fit w-full hover:scale-105 transition-all ease-in-out duration-300">
            <div className="flex justify-center">
              <div className="bg-blue-600 rounded-full w-fit p-2">
                <span
                  className="material-icons  text-white"
                  style={{ fontSize: "30px" }}
                >
                  currency_exchange
                </span>
              </div>
            </div>
            <h1 className="text-gray-900 font-medium text-2xl text-center py-2">
              Multi-Currency Options
            </h1>
            <p className="text-gray-700 text-md font-medium text-center py-1">
              Flexible solutions in both crypto and <br />
              traditional currency
            </p>
          </div>
          <div className="bg-blue-100/60 md:p-10 p-5 rounded-2xl xl:w-fit w-full hover:scale-105 transition-all ease-in-out duration-300">
            <div className="flex justify-center">
              <div className="bg-blue-600 rounded-full w-fit p-2">
                <span
                  className="material-icons  text-white"
                  style={{ fontSize: "30px" }}
                >
                  badge
                </span>
              </div>
            </div>
            <h1 className="text-gray-900 font-medium text-2xl text-center py-2">
              Employee Self-Service
            </h1>
            <p className="text-gray-700 text-md font-medium text-center py-1">
              Empower your team to manage their <br />
              payment preferences super easily.
            </p>
          </div>
          <div className="bg-blue-100/60 md:p-10 p-5 rounded-2xl xl:w-fit w-full hover:scale-105 transition-all ease-in-out duration-300">
            <div className="flex justify-center">
              <div className="bg-blue-600 rounded-full w-fit p-2">
                <span
                  className="material-icons  text-white"
                  style={{ fontSize: "30px" }}
                >
                  autorenew
                </span>
              </div>
            </div>
            <h1 className="text-gray-900 font-medium text-2xl text-center py-2">
              Customizable Cycles
            </h1>
            <p className="text-gray-700 text-md font-medium text-center py-1">
              Flexible payroll schedules to suit your <br />
              business needs, weekly, or monthly.
            </p>
          </div>
          <div className="bg-blue-100/60 md:p-10 p-5 rounded-2xl xl:w-fit w-full hover:scale-105 transition-all ease-in-out duration-300">
            <div className="flex justify-center">
              <div className="bg-blue-600 rounded-full w-fit p-2">
                <span
                  className="material-icons  text-white"
                  style={{ fontSize: "30px" }}
                >
                  schedule
                </span>
              </div>
            </div>
            <h1 className="text-gray-900 font-medium text-2xl text-center py-2">
              Real-Time Tracking
            </h1>
            <p className="text-gray-700 text-md font-medium text-center py-1">
              Monitor each transaction in real time, <br />
              ensuring transparency and accuracy.
            </p>
          </div>
        </div>
      </section>
      {/**MARQUEE 2 */}
      <div className="mt-0 marquee-wrapper text-[2.5rem] text-blue-600 font-medium">
        <div className="marquee">
          {/* FIRST COPY */}
          <span>Simplifying payroll,securing your future.</span>
          <span>Simplifying payroll,securing your future.</span>
          {/* SECOND COPY (needed for perfect loop) */}
          <span>Simplifying payroll,securing your future.</span>
          <span>Simplifying payroll,securing your future.</span>
        </div>
      </div>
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
        <div className="flex justify-around flex-wrap py-20 md:mt-20 mt-10 items-center md:px-30">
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

export default Features;
