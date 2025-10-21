import Header from "./Header";

function Subscribe() {
  return (
    <>
    {/* <Header/> */}
      <div className="subscribe-section">
        <div className="px-5">
          <div className="my-15">
            <div className="subscribe-pane">
              <img src="/images/send-now.png" alt="" className="icon-send small:w-auto 2small:w-[50px]" />
              <img
                src="/images/plus-graphics.svg"
                alt=""
                className="plus-gfx small:block 2small:hidden"
              />
              <div className="py-15">
                <div className="mb-10">
                  <h1
                    className="text-center font-medium small:text-2xl 2small:text-[18px]"
                    style={{ color: "#5e6282" }}
                  >
                    Subscribe to get information, <br /> latest news and other
                    interesting <br /> offers about Cobham
                  </h1>
                </div>
                <div className="form">
                  <form action="#">
                    <div className="form-txt text-center small:flex small:flex-row items-center justify-center 2small:flex 2small:flex-col 2small:gap-4">
                      <img
                        src="/images/icon-inbox.svg"
                        alt=""
                        className="lg:absolute lg:left-2/6 lg:top-52 sm:absolute sm:left-2/8 sm:top-52 small:absolute small:left-2/9 small:top-52 small:block 2small:hidden"
                      />
                      <input
                        type="email"
                        className="email bg-white rounded p-3 lg:w-[25%] md:w-[40%] small:w-[40%] 2small:w-[90%]"
                      />

                      <input
                        type="submit"
                        value={"Subscribe"}
                        className="btn py-3 small:px-8 2small:px-[35%] border rounded-[10px] small:ml-5 text-white font-medium cursor-pointer"
                      />
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Subscribe;
