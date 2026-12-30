import "../App.css";
import profileAvatar from "../PNG_512/profile.png";
import moreDots from "../PNG_512/more-3-dots.png";
import mailIcon from "../PNG_512/mail.png";
import phoneIcon from "../PNG_512/mobile-number.png";
import locationIcon from "../PNG_512/location-pin.png";

function Profile() {
  const user = {
    name: "Adesh Anand",
    rating: 4,
    email: "user@example.com",
    phone: "+91 98765 43210",
    address: "Main Street, North Park 123, 12F Orchid Building",
    avtar: profileAvatar,
  };

  return (
    <main className="bg-amber-100 flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-80 pt-4 rounded-4xl border-2 border-black bg-white ">
        <section className="flex items-center justify-between ">
          <h1 className="font-extrabold text-lg ml-2">username</h1>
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
          <div className="ml-4 mt-4 font-bold pl-4">
            <h1 className=" text-xl text-gray-700 leading-tight">
              {user.name}
            </h1>
            <div className="flex gap-1 mt-1.5">
              <p>⭐⭐⭐⭐✰</p>
            </div>
          </div>
        </section>

        <section className="gap-y-3 text-lg text-gray-500 mb-8 pl-2">
          <div className="flex items-start gap-3">
            <div>
              <img
                className="list-logo"
                src={mailIcon}
                alt="mail"
              />
              <span>{user.email}</span>
              <div className="flex items-start gap-3">
                <img
                  className="list-logo"
                  src={phoneIcon}
                  alt="phone-number"
                />
                <span>{user.phone}</span>
              </div>
              <div className="flex items-start gap-3">
                <img
                  className="list-logo"
                  src={locationIcon}
                  alt="address"
                />
                <span>{user.address}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-3 p-2">
          <button className="gap-y-4 rounded-full text-lg text-white bg-purple-600 w-full py-3 hover:bg-white hover:text-purple-600 pt-2 pb-2 pl-4 pr-4 border-2 border-purple-600  font-semibold">
            Follow
          </button>
          <button className="gap-y-4 rounded-full text-lg text-purple-600 bg-white w-full py-3  pt-2 pb-2 pl-4 pr-4 border-2 hover:bg-purple-600 hover:text-white border-purple-600  font-semibold">
            Message
          </button>
          <div className="items-center justify-center gap-x-6 font-extrabold flex mt-18 mb-6"></div>
        </section>
      </div>
    </main>
  );
}

export default Profile;
