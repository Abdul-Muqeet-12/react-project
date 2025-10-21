import { useState } from "react";
import { Link } from "react-router";
function Navbar() {
  let [open, setOpen] = useState(false);

  return (
    <>
      <div className="header-section pb-[90px] ">
        <div className="shadow-md w-full fixed top-0 left-0 z-12">
          <div className="md:flex items-center justify-between bg-white py-4 md:px-10 px-7">
            <div className="font-bold lg:text-3xl md:text-2xl text-3xl cursor-pointer">
              <span className="m-1">
                <Link to={"/"}>Jadoo</Link>
              </span>
            </div>
            <div
              onClick={() => setOpen(!open)}
              className="text-2xl absolute right-8 top-6 cursor-pointer md:hidden"
            >
              {open ? (
                <i class="fa-solid fa-xmark"></i>
              ) : (
                <i class="fa-solid fa-bars"></i>
              )}
            </div>
            <ul
              className={`lg:text-[16px] md:text-[14px] md:flex md:items-center gap-10 md:pb-0 pb-12 absolute md:static bg-white md:z-auto z-[-1] left-0 w-full 
                md:w-auto md:pl-0 pl-9 transition-all duration-500 ease-in ${
                  open ? "top-20 opacity-100" : "top-[-490px]"
                } md:opacity-100 opacity-0 `}
            >
              <li>
                <Link to={"/destination"}>Destinations</Link>
              </li>
              <li>
                <Link to={"/testinomial"}>Hotels</Link>
              </li>
              <li>
                <Link to={"/category"}>Flights</Link>
              </li>
              <li>
                <Link to={"/booktrip"}>Bookings</Link>
              </li>
              <li>
                <Link to={"/subscribe"}>Logins</Link>
              </li>
              <li>
                <Link to={"/subscribe"}>Sign Up</Link>
              </li>
              <li>
                <Link to={"/"}>EN</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
