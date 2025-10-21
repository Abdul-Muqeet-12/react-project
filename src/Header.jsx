function Header() {
  return (
    <>
      <div className="header-section pb-[128px] ">
        <div className="txt-pic flex mt-20 px-12 sm:flex-col sm:text-center small:flex-col small:text-center 2small:flex-col 2small:text-center md:text-start md:flex-row">
          <div className="text mt-5">
            <div>
              <h1 className="hd-1 font-bold uppercase xl:text-2xl lg:text-2xl md:text-[16px] 2small:text-[14px]">
                Best destinations around the world
              </h1>
            </div>
            <div>
              <h1 className="hd-2 font-extrabold xl:text-8xl lg:text-5xl md:text-5xl sm:text-6xl sm:mt-3 small:text-6xl small:mt-3 2small:text-[2.5rem] 2small:mt-3">
                Travel, <span>enjoy</span> <br /> and live a new <br /> and full
                life
              </h1>
            </div>
            <p className="hd-3 my-7">
              Built Wicket longer admire do barton vanity itself do in it.
              Preferred to sportsmen it engrossed listening. Park gate sell they
              west hard for the.
            </p>
            <div className="link flex items-center mt-6 sm:justify-center sm:flex-col sm:gap-5 small:justify-center small:flex-col small:gap-5 2small:justify-center 2small:flex-col 2small:gap-5 md:justify-start md:flex-row">
              <a href="#" className="link-1 px-5 py-2 rounded-[8px]">
                Find out more
              </a>
              <a
                href="#"
                className="link-2 flex items-center justify-center px-3"
              >
                <i className="fa-solid fa-circle-play"></i>
                <div>Play Demo</div>
              </a>
            </div>
          </div>
          <div className="img">
            <img
              className="2xl:w-[60rem] xl:w-[60rem] lg:w-[60rem] md:w-[40rem] sm:pt-4 small:pt-4"
              src="/images/woman-planes.png"
              alt=""
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
