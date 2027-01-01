import "../index.css";
import profileAvatar from "../PNG_512/profile.png";
import moreDots from "../PNG_512/more-3-dots.png";

function Review() {
  const user = {
    name: "Adesh Anand",
    rating: 4,
    avtar: profileAvatar,
  };

  return (
    <main className="bg-amber-100 flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-80 pt-4 rounded-4xl border-2 border-black bg-white ">
        <section className="flex items-center justify-between ">
          <h1 className="font-semibold text-lg ml-2">user review</h1>
          <button className="w-12 h-8">
            <img src={moreDots} alt="more-3-dots" />
          </button>
        </section>

        <section className="flex items-center gap-4 mb-6">
          <img
            className="w-24 h-24 rounded-full object-cover"
            src={user.avtar}
            alt={user.name}
          />
          <div className="ml-4 mt-4 pl-4">
            <h1 className=" text-xl text-gray-700 font-bold leading-tight">
              {user.name}
            </h1>
            <div className="flex items-center text-3sm font-semibold text-gray-600 text-sm gap-2 mt-2">
              <p className="">Reviews</p>
            </div>
          </div>
        </section>

        <section className="flex flex-col ml-2 gap-4 mb-6">
          <div className="flex gap-1 mt-1.5">
            <p>⭐⭐⭐⭐✰</p>
          </div>
          <div>
            <p className="flex items-center text-3sm font-semibold text-gray-600 text-sm gap-2 mt-2">
              Date and Time
            </p>
          </div>
          <h3 className="font-bold ml-2 text-gray-700">Satisfied</h3>
          <div className="flex items-center ml-2 gap-2">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo
              aspernatur ex delectus. Ducimus id, excepturi quo animi ab odit
              voluptatum iure et labore commodi vitae esse molestias sapiente!
              Libero, officia.
            </p>
          </div>
        </section>
        <section className="space-y-3 p-2">
          <p>was this review helpful?</p>
          <button className="gap-y-4 rounded-full text-lg text-white bg-purple-600 w-full py-3 hover:bg-white hover:text-purple-600 pt-2 pb-2 pl-4 pr-4 border-2 border-purple-600  font-semibold">
            yes, helpful
          </button>
          <button className="gap-y-4 rounded-full text-lg text-purple-600 bg-white w-full py-3  pt-2 pb-2 pl-4 pr-4 border-2 hover:bg-purple-600 hover:text-white border-purple-600  font-semibold">
            No, didn't help
          </button>
          <div className="items-center justify-center gap-x-6 font-extrabold flex mt-18 mb-6"></div>
        </section>
      </div>
    </main>
  );
}

export default Review;
