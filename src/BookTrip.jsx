import Header from "./Header";
function BookTrip() {
  return (
    <>
      {/* <Header /> */}
      <div className="section-book-trip py-10">
        <div className="p-10">
          <div className="m-auto w-[100%]">
            <div className="lg:grid lg:grid-cols-2">
              <div className="book-trip-info">
                <div className="main-txt sm:text-start 2small:text-center">
                  <div className="content">
                    <div
                      className="pre-text text-[18px] font-medium pb-3"
                      style={{ color: "#5e6282" }}
                    >
                      Easy and Fast
                    </div>
                    <h1 className="section-title sm:text-5xl small:text-4xl 2small:text-[27px] font-bold pb-6">
                      Book your Next Trip <br /> in 3 Easy steps
                    </h1>
                  </div>
                </div>
                {/* Description # 1 */}
                <div className="discription sm:flex sm:flex-row sm:text-start 2small:flex 2small:flex-col 2small:items-center 2small:text-center pb-8 ">
                  <div className="img">
                    <img src="/images/1.svg" alt="" />
                  </div>
                  <div className="disc-txt px-6">
                    <h1 className="font-bold" style={{ color: "#5e6282" }}>
                      Choose Destination
                    </h1>
                    <p
                      style={{ color: "#5e6282" }}
                      className="sm:text-start 2small:text-center"
                    >
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Urna, tortor tempus.
                    </p>
                  </div>
                </div>
                {/* Description # 2 */}
                <div className="discription sm:flex sm:flex-row sm:text-start 2small:flex 2small:flex-col 2small:items-center 2small:text-center pb-8">
                  <div className="img">
                    <img src="/images/2.svg" alt="" />
                  </div>
                  <div className="disc-txt px-6">
                    <h1 className="font-bold" style={{ color: "#5e6282" }}>
                      Choose Destination
                    </h1>
                    <p
                      style={{ color: "#5e6282" }}
                      className="sm:text-start 2small:text-center"
                    >
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Urna, tortor tempus.
                    </p>
                  </div>
                </div>
                {/* Description # 3 */}
                <div className="discription sm:flex sm:flex-row sm:text-start 2small:flex 2small:flex-col 2small:items-center 2small:text-center pb-8">
                  <div className="img">
                    <img src="/images/3.svg" alt="" />
                  </div>
                  <div className="disc-txt px-6">
                    <h1 className="font-bold" style={{ color: "#5e6282" }}>
                      Choose Destination
                    </h1>
                    <p
                      style={{ color: "#5e6282" }}
                      className="sm:text-start 2small:text-center"
                    >
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Urna, tortor tempus.
                    </p>
                  </div>
                </div>
              </div>
              <div className="img-section">
                <div className="trip-image-rome">
                  <img
                    src="/images/trip-to-rome.png"
                    alt=""
                    className="rome-img"
                  />
                </div>
                <div className="trip-image-greece">
                  <img
                    src="/images/trip-to-greece.png"
                    alt=""
                    className="greece-img"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BookTrip;
