function Footer() {
  return (
    <>
      <div className="footer-section my-12">
        <div className="footer pt-10 px-12">
          <div className="sm:grid lg:grid-cols-5 lg:gap-0 md:grid-cols-4 md:gap-5 sm:grid-cols-2 sm:gap-5 2small:flex 2small:flex-col 2small:items-center 2small:gap-5">
            {/* Column # 1 */}
            <div className="cl-1 pr-5 sm:text-start 2small:text-center">
              <div className="heading-1 mb-10">
                <h1 className="text-5xl font-medium">Jadoo</h1>
              </div>
              <p className="text-[14px]">
                Book your trip in minute, get full <br /> control for much
                longer.
              </p>
            </div>
            {/* Column # 2 */}
            <div className="cl-2 sm:text-start 2small:text-center">
              <div className="heading-2 mb-10">
                <h1 className="text-[20px] font-bold">Company</h1>
              </div>
              <div
                className="footer-nav-links flex flex-col gap-3 font-medium"
                style={{ color: "#5e6282" }}
              >
                <a href="#" className="footer-links mr-6">
                  About
                </a>
                <a href="#" className="footer-links mr-6">
                  Careers
                </a>
                <a href="#" className="footer-links mr-6">
                  Mobile
                </a>
              </div>
            </div>
            {/* Column # 3 */}
            <div className="cl-3 sm:text-start 2small:text-center">
              <div className="heading-3 mb-10">
                <h1 className="text-[20px] font-bold">Contact</h1>
              </div>
              <div
                className="footer-nav-links flex flex-col gap-3 font-medium"
                style={{ color: "#5e6282" }}
              >
                <a href="#" className="footer-links mr-6">
                  Help/FAQ
                </a>
                <a href="#" className="footer-links mr-6">
                  Press
                </a>
                <a href="#" className="footer-links mr-6">
                  Affilates
                </a>
              </div>
            </div>
            {/* Column # 4 */}
            <div className="cl-4 sm:text-start 2small:text-center">
              <div className="heading-2 mb-10">
                <h1 className="text-[20px] font-bold">More</h1>
              </div>
              <div
                className="footer-nav-links flex flex-col gap-3 font-medium"
                style={{ color: "#5e6282" }}
              >
                <a href="#" className="footer-links mr-6">
                  Airline fees
                </a>
                <a href="#" className="footer-links mr-6">
                  Airline
                </a>
                <a href="#" className="footer-links mr-6">
                  Low fare tips
                </a>
              </div>
            </div>
            {/* Column # 5 */}
            <div className="cl-5 sm:text-start 2small:text-center">
              <div className="social-links flex justify-around items-center mt-5">
                <a href="#">
                  <img src="/images/social-facebook.svg" alt="" />
                </a>
                <a href="#">
                  <img src="/images/social-instagram.png" alt="" />
                </a>
                <a href="#">
                  <img src="/images/social-twitter.svg" alt="" />
                </a>
              </div>
              <div className="para my-4">
                <p className="text-center">Discover our app</p>
              </div>
              <div className="flex items-center justify-evenly">
                <img src="/images/Google-Play.svg" alt="" />
                <img src="/images/Play-Store.svg" alt="" />
              </div>
            </div>
          </div>
          <div className="py-10">
            <div
              className="text-center text-[14px] pt-5"
              style={{ color: "#5e6282" }}
            >
              All rights reserved@jadoo.co
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
