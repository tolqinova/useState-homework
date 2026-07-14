import { useState } from "react";
import "../main/Main.css"

useState
function Main() {

  const colors = ["orange", "red", "green"];
  const [name, setName] = useState("Hamid");
  const [age, setAge] = useState(0);
  const [index, setIndex] = useState(0);
  const [show, setShow] = useState(true);
  const [text, setText] = useState("Salom");
  const [texts, setTexts] = useState("");
  const [title, setTitle] = useState("");
  const [count, setCount] = useState(0);
  const [emoji, setEmoji] = useState("😀");
  const [status, setStatus] = useState("Ha");



  const changeColor = () => {
    setIndex((index + 1) % colors.length);
  };



  return (
    <main className="cards">

      <div className="cont">
        <h2>{status}</h2>

        <button onClick={() => setStatus("Yo'q")}>
          O'zgartirish
        </button>
      </div>

      <div className="cont">
        <h1>{emoji}</h1>

        <button onClick={() => setEmoji("😎")}>
          Emoji almashtirish
        </button>
      </div>

      <div className="cont">
        <h2>{count} marta bosildi</h2>

        <button onClick={() => setCount(count + 1)}>
          Bosish
        </button>
      </div>

      <div className="cont">
        <input
          type="text"
          placeholder="Matn kiriting"
          onChange={(e) => setTitle(e.target.value)}
        />

        <h2>Harflar soni: {title.length}</h2>
      </div>

      <div className="cont">
        <input
          type="text"
          placeholder="Matn kiriting"
          onChange={(e) => setTexts(e.target.value)} />
        <h2>{texts}</h2>
      </div>

      <div className="cont">
        <h2>{text}</h2>

        <button onClick={() => setText("Assalomu alaykum")}>
          Salomlashish
        </button>
      </div>

      <div className="cont">
        {show && <h2>React juda zo'r</h2>}

        <button onClick={() => setShow(!show)}>
          Yashirish
        </button>
      </div>

      <div className="cont">
        <h2 style={{ color: colors[index] }}>
          Salom
        </h2>

        <button onClick={changeColor}>
          Rangni almashtirish
        </button>
      </div>

      <div className="cont">
        <h2>{age} yosh</h2>

        <button onClick={() => setAge(age + 1)}>
          Yoshni oshirish
        </button>
      </div>

      <div className="cont">
        <h2>{name}</h2>
        <button onClick={() => setName("Ali")}>
          Ismni almashtir
        </button>
      </div>
    </main>
  )
}

export default Main