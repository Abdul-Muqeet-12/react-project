import Header from "./Header";

function Destination() {
  return (
    <>
      {/* <Header /> */}
      <div className="section-destination mt-40 mb-20">
        <div className="imp-text">
          <div
            className="text-center text-[20px] font-medium mb-4"
            style={{ color: "#5e6282" }}
          >
            Top Selling
          </div>
          <div>
            <h1 className="serv-txt sm:text-6xl 2small:text-3xl mb-12 font-bold text-center">
              Top Destinations
            </h1>
          </div>
        </div>
        <div className="grid lg:grid-cols-3 md:grid-cols-1 pl-10 gap-5">
          {/* Image # 1 */}
          <div className="img-1 max-w-[350px] rounded-2xl mr-5">
            <a href="#">
              <img
                src="/images/ballon.jpeg"
                alt=""
                className="rounded-2xl pb-10"
              />
              <div className="card-info p-5">
                <div className="card-location flex justify-between p-2">
                  <div
                    className="card-text font-bold text-[18px]"
                    style={{ color: "#5e6282" }}
                  >
                    Rome, Italy
                  </div>
                  <div
                    className="card-text font-bold text-[18px]"
                    style={{ color: "#5e6282" }}
                  >
                    $5200
                  </div>
                </div>
                <div className="flex mt-2 items-center">
                  <div>
                    <img src="/images/location-mark.svg" alt="" />
                  </div>
                  <div className="text-[18px]" style={{ color: "#5e6282" }}>
                    10 days trip
                  </div>
                </div>
              </div>
            </a>
          </div>
          {/* Image # 2 */}
          <div className="img-2 max-w-[350px] rounded-2xl mr-5">
            <a href="#">
              <img
                src="/images/camera.jpg"
                alt=""
                className="rounded-2xl pb-10"
              />
              <div className="card-info p-5">
                <div className="card-location flex justify-between p-2">
                  <div
                    className="card-text font-bold text-[18px]"
                    style={{ color: "#5e6282" }}
                  >
                    London, UK
                  </div>
                  <div
                    className="card-text font-bold text-[18px]"
                    style={{ color: "#5e6282" }}
                  >
                    $4200
                  </div>
                </div>
                <div className="flex mt-2 items-center">
                  <div>
                    <img src="/images/location-mark.svg" alt="" />
                  </div>
                  <div className="text-[18px]" style={{ color: "#5e6282" }}>
                    12 days trip
                  </div>
                </div>
              </div>
            </a>
          </div>
          {/* Image # 3 */}
          <div className="img-3 max-w-[350px] rounded-2xl mr-5">
            <a href="#">
              <img
                src="/images/view.jpeg"
                alt=""
                className="rounded-2xl pb-10"
              />
              <div className="card-info p-5">
                <div className="card-location flex justify-between p-2">
                  <div
                    className="card-text font-bold text-[18px]"
                    style={{ color: "#5e6282" }}
                  >
                    Macedonia
                  </div>
                  <div
                    className="card-text font-bold text-[18px]"
                    style={{ color: "#5e6282" }}
                  >
                    $15000
                  </div>
                </div>
                <div className="flex mt-2 items-center">
                  <div>
                    <img src="/images/location-mark.svg" alt="" />
                  </div>
                  <div className="text-[18px]" style={{ color: "#5e6282" }}>
                    28 days trip
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Destination;
