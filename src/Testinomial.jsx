import Header from "./Header";

function Testinomial() {
  return (
    <>
    {/* <Header/> */}
      <div className="section-testinomial 2small:mt-80 lg:mt-0">
        <div className="px-6">
          <div className="py-15">
            <div className="grid lg:grid-cols-2 2small:grid-cols-1 gap-15">
              <div className="testinomial-text">
                <div
                  className="font-bold text-2xl pb-3"
                  style={{ color: "#5e6282" }}
                >
                  Testinomial
                </div>
                <h1 className="text-6xl font-bold">
                  What People Say <br /> About Us
                </h1>
              </div>
              <div className="testinomial-review pr-12">
                <div className="review-txt mr-5 rounded-2xl p-5 px-10 min-w-[33rem]">
                  <div>
                    <p
                      className="mb-10 font-medium"
                      style={{ color: "#5e6282" }}
                    >
                      “On the Windows talking painted pasture yet its express
                      parties use. Sure last upon he same as knew next. Of
                      believed or diverted no.”
                    </p>
                    <h1 className="font-bold" style={{ color: "#5e6282" }}>
                      Mike Taylor
                    </h1>
                    <div style={{ color: "#5e6282" }}>Lahore, Pakistan</div>
                    <div className="review-img">
                      <img src="/images/founder-pic.png" alt="" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Testinomial;
