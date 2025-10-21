import Header from "./Header";

function Logos() {
  return (
    <> 
    {/* <Header/> */}
      <div className="logo-section my-10">
        <div className="sm:grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2 small:flex small:flex-col small:items-center 2small:flex 2small:flex-col 2small:items-center ml-15">
          <div className="logo-1">
            <img src="/images/logo-avon.png" alt="" />
          </div>
          <div className="logo-2">
            <img src="/images/logo-jetstar.png" alt="" />
          </div>
          <div className="logo-3">
            <img src="/images/logo-expedia.png" alt="" />
          </div>
          <div className="logo-4">
            <img src="/images/logo-qantas.png" alt="" />
          </div>
          <div className="logo-5">
            <img src="/images/logo-alitalia.png" alt="" />
          </div>
        </div>
      </div>
    </>
  );
}

export default Logos;
