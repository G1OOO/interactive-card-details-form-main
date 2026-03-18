import './App.css'
import { useState } from 'react'
import front from "../public/images/bg-card-front.png"
import back from "../public/images/bg-card-back.png"
import bgimage from "../public/images/bg-main-desktop.png"
import Logo from "../public/images/card-logo.svg"
import complete from "../public/images/icon-complete.svg"

function App() {
  const [number, setNumber] = useState("")
  const [name, setName] = useState("")
  const [month, setMonth] = useState("")
  const [year, setYear] = useState("")
  const [cvc, setCvc] = useState("")
  const [completed, setCompleted] = useState(false)
  console.log(completed)
  return (
    <main>

      <img src={bgimage} alt="" className='bg-image' />


      <div className="cards">
        <div className="front">
          <img className='fr' src={front} alt="" />
          <img src={Logo} alt="" className='logo' />

          <div className="info">
            <h1>{number || "0000 0000 0000 0000"}</h1>
            <div className="bottom">
              <p>{name || "JANE APPLESEED"}</p>
              <p>{month || "00"}/{year || "00"}</p>
            </div>
          </div>
        </div>

        <div className="back">
          <img className='ba' src={back} alt="" />
          <p>{cvc || "000"}</p>
        </div>
      </div>

      <div className='inputs' style={{ display: !completed ? "" : "none" }}>
        <div className='name'>
          <p>CARDHOLDER NAME</p>
          <input type="text" placeholder='e.g. Jane Appleseed' onChange={(e) => { setName(e.target.value) }} />
        </div>

        <div className='number'>
          <p>CARD NUMBER</p>
          <input
            type="text"
            value={number}
            placeholder='e.g. 1234 5678 9123 0000'
            onChange={(e) => {
              let value = e.target.value.split(" ").join(""); 
              value = value.slice(0, 16);
              let result = "";
              for (let i = 0; i < value.length; i++) {
                if (i > 0 && i % 4 === 0) {
                  result += " ";
                }
                result += value[i];
              }
              setNumber(result);
            }}
          />
        </div>

        <div className="bottom2">
          <div className="date">
            <p>EXP.DATE (MM/YY)</p>
            <input type="text" placeholder='MM' onChange={(e) => { setMonth(e.target.value) }} maxLength={2} />
            <input className='r' type="text" placeholder='YY' onChange={(e) => { setYear(e.target.value) }} maxLength={2} />
          </div>

          <div className="cvc">
            <p>CVC</p>
            <input type="text" placeholder='e.g. 123' onChange={(e) => { setCvc(e.target.value) }} maxLength={3} />
          </div>
        </div>

        <button onClick={() => { setCompleted(!completed) }}>Confirm</button>

      </div>


      <div className='ty-page' style={{ display: !completed ? "none" : "" }}>
        <img src={complete} alt="" />

        <div className='bottom3'>
          <h1>THANK YOU!</h1>
          <p>We’ve added your card details</p>
          <button onClick={() => window.location.reload()}>Continue</button>
        </div>
      </div>
    </main>
  )
}

export default App
