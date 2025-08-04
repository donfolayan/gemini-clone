import { HiOutlineUserCircle } from "react-icons/hi";
import "./UserMessage.css";
import { RiGeminiFill } from "react-icons/ri";
import { useContext } from "react";
import { Context } from "../../context/Context";
import { SiGooglegemini } from "react-icons/si";
const UserMessage = () => {
  const { recentPrompt, resultData, loading } = useContext(Context);
  return (
    <>
      <div className="result">
        <div className="result-title">
          <HiOutlineUserCircle className="user-icon" />
          <p>{recentPrompt}</p>
        </div>
        <div className="result-data">
          <SiGooglegemini className="user-icon" />
          {loading ? (
            <div className="loader">
              <hr />
              <hr />
              <hr />
            </div>
          ) : (
            <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
          )}
        </div>
      </div>
    </>
  );
};
export default UserMessage;
