import "./App.css";

function App() {
  return (
    <main className="  m-20 pt-2 pl-3 rounded-4xl border-2 border-black ">
      <section className="flex items-center justify-between ">
        <h1 className="font-extrabold">user profile</h1>
        <img
          className="w-18 h-12 sticky pr-3"
          src="src\PNG_512\more-3-dots.png"
          alt="more-3-dots"
        />
      </section>
      <section className="flex">
        <img
          className=" items-start w-24 h-24"
          src="src\PNG_512\profile.png"
          alt="user-profile-pic"
        />
        <div className="ml-4 mt-4 font-bold pl-4">
          <h1>Adesh Anand</h1>
          <p>⭐⭐⭐⭐✰</p>
        </div>
      </section>
      <section className="">
        <div className="">
          <div>
            <img className="list-logo" src="src\PNG_512\mail.png" alt="mail" />
            <p>iadeshanand007@gmail.com</p>
            <img className="list-logo" src="src\PNG_512\mobile-number.png" />
            <p>+91 91101 90929</p>
            <img
              className="list-logo"
              src="src\PNG_512\location-pin.png"
              alt="location"
            />
            <p>Knowledge Nook Library, near BMP-16, Patna</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
