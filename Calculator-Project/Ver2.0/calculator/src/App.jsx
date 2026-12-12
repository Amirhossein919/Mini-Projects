import "./App.css";
/*npm install react-icons --save */

// import { FaBackspace, FaPercentage, FaDivide, FaTimes, FaMinus, FaPlus, LuDot, FaEquals } from "react-icons/fa";
import { FaBackspace } from "react-icons/fa";
import { FaPercentage } from "react-icons/fa";
import { FaDivide } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import { FaMinus } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import { LuDot } from "react-icons/lu";
import { FaEquals } from "react-icons/fa";

function Calculator() {
  return (
    <>
      <div>
        <div className="btn-row">
          <button className="Numbers" type="button">
            AC
          </button>
          <button className="Numbers" type="button">
            <FaBackspace />
          </button>
          <button className="Numbers" type="button">
            <FaPercentage />
          </button>
          <button className="Numbers" type="button">
            <FaDivide />
          </button>
        </div>
        <div className="btn-row">
          <button className="Numbers" type="button">
            7
          </button>
          <button className="Numbers" type="button">
            8
          </button>
          <button className="Numbers" type="button">
            9
          </button>
          <button className="Numbers" type="button">
            <FaTimes />
          </button>
        </div>
        <div className="btn-row">
          <button className="Numbers" type="button">
            4
          </button>
          <button className="Numbers" type="button">
            5
          </button>
          <button className="Numbers" type="button">
            6
          </button>
          <button className="Numbers" type="button">
            <FaMinus />
          </button>
        </div>
        <div className="btn-row">
          <button className="Numbers" type="button">
            1
          </button>
          <button className="Numbers" type="button">
            2
          </button>
          <button className="Numbers" type="button">
            3
          </button>
          <button className="Numbers" type="button">
            <FaPlus />
          </button>
        </div>
        <div className="btn-row">
          <button className="Numbers" type="button"></button>
          <button className="Numbers" type="button">
            0
          </button>
          <button className="Numbers" type="button">
            <LuDot />
          </button>
          <button className="Numbers" type="button">
            <FaEquals />
          </button>
        </div>
      </div>
    </>
  );
}
export default Calculator;
