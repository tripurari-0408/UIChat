import "../App.css";
import profileAvatar1 from "../PNG_512/profile_emerald_gold.png";
import moreDots from "../PNG_512/more-3-dots.png";
import plusIcon from "../PNG_512/plus-circle.png";
import sendIcon from "../PNG_512/send.png";

function ChatPage() {
  const user = {
    name: "User01",
    avtar: profileAvatar1,
  };

  return (
    <main className="bg-amber-100 flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-80  pt-4 rounded-4xl border-2 border-black bg-gray-100 h-142 overflow-hidden">
        <section className="flex items-center justify-between ">
          <div>
            <button className="flex items-center gap-2 pl-2">
              <img
                className="w-12 h-12 rounded-full object-cover"
                src={user.avtar}
                alt="profile-avatar"
              />
              <h1 className="font-semibold text-md">{user.name}</h1>
            </button>
          </div>
          <button>
            <img
              className="w-10 h-10 object-top-right ml-30"
              src={plusIcon}
              alt="plus-icon"
            />
          </button>
          <button>
            <img className="w-12 h-12" src={moreDots} alt="more-3-dots" />
          </button>
        </section>
        <section className="flex flex-col justify-bottom p-2 gap-2 h-full  max-h-110 rounded-4xl overflow-x-scroll">
          <div className="text-center text-sm text-gray-500">
            <div>Date</div>
            <div>time</div>
          </div>
          <p className="ml-2 text-left text-sm text-gray-500 rounded-2xl p-2 border-2 border-gray-300 border-l-blue-600 w-fit">
            Message lorem ipsum dolor sit amet consectetur adipisicing elit.
            Quisquam, quod.
          </p>
          <div className="flex justify-end">
            <p className="mr-2 text-right text-balance place-content-baseline text-sm text-gray-500 rounded-2xl p-2 border-2 border-gray-300 border-r-green-600 max-w-fit">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Distinctio quas quam, tempore inventore, et ratione possimus
              beatae maiores ducimus assumenda voluptates officiis aliquid in
              nostrum. Consequatur, rerum fuga. Reprehenderit eaque quaerat aut
              quos nam dolorem assumenda perferendis architecto dolorum optio
              similique molestiae nesciunt, a accusamus vitae. Neque sint, odio
              mollitia id dolores dolorem dicta consequuntur ipsum maxime,
              nostrum eius iste esse ipsa aliquam, totam eaque nam modi natus
              provident perferendis? Quia harum quisquam architecto ea aut.
              Laudantium expedita quidem exercitationem soluta commodi,
              doloremque accusamus pariatur architecto quasi quisquam fuga ad
              repudiandae hic. Deserunt optio ducimus qui voluptate corporis
              velit esse id hic iure soluta ipsam eaque non beatae delectus,
              suscipit exercitationem fuga atque quae maxime numquam ex! Fuga
              animi nihil incidunt magnam numquam, delectus deleniti dolores
              labore, consequatur blanditiis iusto, dignissimos et omnis!
              Mollitia voluptate facilis aliquam animi eaque autem aliquid
              officia nulla, voluptatibus id quidem odio aperiam nostrum
              incidunt doloremque cupiditate laboriosam tenetur est fuga quae
              vero. Quas error temporibus suscipit debitis, aliquid nulla iusto
              officiis possimus veritatis. Non distinctio pariatur doloribus
              reprehenderit tenetur saepe libero ab. Eum eius vel facere
              assumenda perferendis nulla porro adipisci hic animi! Quae vitae
              illo, provident perferendis esse impedit quibusdam excepturi minus
              omnis?
            </p>
          </div>
        </section>
        <div className="mb-2 flex items-center justify-between p-2 gap-2">
          <input
            type="text"
            placeholder="Type a message..."
            className="w-full p-2 rounded-2xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <button className="w-10 p-2 rounded-full hover:bg-blue-500 text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <img src={sendIcon} alt="Send-icon" />
          </button>
        </div>
      </div>
    </main>
  );
}

export default ChatPage;
