import {
  RiAccountCircleLine,
  RiCodeSSlashLine,
  RiCompassLine,
  RiLightbulbLine,
  RiMessage2Line,
  RiMicLine,
  RiSendPlane2Fill,
} from "react-icons/ri";
import "./Main.css";
import { FiPlus } from "react-icons/fi";
import { useContext } from "react";
import { Context } from "../../context/Context";
import UserMessage from "../UserMessages/UserMessage";

const Main = () => {
  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    setInput,
    input,
  } = useContext(Context);

  const handleSubmit = () => {
    if (input && input.trim()) {
      onSent(input);
      setInput("");
    }
  };

  return (
    <div className="main">
      <div className="nav">
        <p>Gemini</p>
        <RiAccountCircleLine className="user-icon" />
      </div>

      <div className="main-container">
        {!showResult ? (
          <>
            <div className="greeting">
              <p>
                <span>Hello, Dev</span>
              </p>
            </div>
            <div className="cards">
              <div className="card">
                <p>Suggest beautiful places to see on an upcoming road trip</p>
                <RiCompassLine className="icon" />
              </div>

              <div className="card">
                <p>Suggest beautiful places to see on an upcoming road trip</p>
                <RiLightbulbLine className="icon" />
              </div>

              <div className="card">
                <p>Suggest beautiful places to see on an upcoming road trip</p>
                <RiMessage2Line className="icon" />
              </div>

              <div className="card">
                <p>Suggest beautiful places to see on an upcoming road trip</p>
                <RiCodeSSlashLine className="icon" />
              </div>
            </div>
          </>
        ) : (
          <UserMessage />
        )}

        <div className="main-bottom">
          <div className="search-box">
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              type="text"
              placeholder="Ask Gemini"
            />

            <div className="features">
              <div className="options">
                <FiPlus className="feature-icon" />
                <span>Deep Research</span>
                <span>Canvas</span>
                <span>Image</span>
              </div>

              <div className="submit right" onClick={handleSubmit}>
                {input.trim() ? (
                  <RiSendPlane2Fill className="feature-icon" />
                ) : (
                  <RiMicLine className="feature-icon" />
                )}
              </div>
            </div>
          </div>
          <p className="bottom-info"></p>
        </div>
      </div>
    </div>
  );
};
export default Main;
