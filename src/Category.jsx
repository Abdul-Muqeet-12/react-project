import Header from "./Header";

function Category() {
  return (
    <>
      {/* <Header/> */}
      <div className="category mt-[70px]">
        <div className="main-text">
          <div
            className="text-center uppercase font-medium mb-5"
            style={{ color: "#5e6282" }}
          >
            Category
          </div>
          <div>
            <h1 className="serv-txt small:text-6xl 2small:text-3xl font-bold text-center">
              We Offer Best Services
            </h1>
          </div>
        </div>
        <div className="cards grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 my-20">
          {/* card - 1  */}
          <div className="card-1 text-center rounded-2xl w-[250px] h-[350px] m-auto flex flex-col gap-8 py-3">
            <img
              src="/images/calculated-weather.svg"
              alt=""
              style={{ margin: "auto", width: "110px" }}
            />
            <div>
              <h2 className="font-bold text-2xl">Calculated Weather</h2>
            </div>
            <div>
              <p className="text-center pb-8 px-5" style={{ color: "#5e6282" }}>
                Built Wicket longer admire do barton vanity itself do in it.
              </p>
            </div>
          </div>

          {/* card - 2 */}

          <div className="card-2 text-center rounded-2xl w-[250px] h-[350px] m-auto flex flex-col gap-8 py-3">
            <img
              src="/images/best-flights.svg"
              alt=""
              style={{ margin: "auto", width: "150px" }}
            />
            <div>
              <h2 className="font-bold text-2xl">Best Flights</h2>
            </div>
            <div>
              <p className="text-center pb-8 px-5" style={{ color: "#5e6282" }}>
                Engrossed listening. Park gate sell they west hard for the.
              </p>
            </div>
          </div>

          {/* card - 3 */}

          <div className="card-3 text-center rounded-2xl w-[250px] h-[350px] m-auto flex flex-col gap-8 py-3">
            <img
              src="/images/local-events.png"
              alt=""
              style={{ margin: "auto", width: "90px" }}
            />
            <div>
              <h2 className="font-bold text-2xl">Local Events</h2>
            </div>
            <div>
              <p className="text-center pb-8 px-5" style={{ color: "#5e6282" }}>
                Barton vanity itself do in it. Prefferd to men it engrossed
                listening.
              </p>
            </div>
          </div>

          {/* card - 4 */}

          <div className="card-4 text-center rounded-2xl w-[250px] h-[350px] m-auto flex flex-col gap-10 py-3">
            <img
              src="/images/customization.svg"
              alt=""
              style={{ margin: "auto", width: "100px" }}
            />
            <div>
              <h2 className="font-bold text-2xl">Customization</h2>
            </div>
            <div>
              <p className="text-center pb-8 px-5" style={{ color: "#5e6282" }}>
                We deliver outsourced aviation services for military customers
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Category;
