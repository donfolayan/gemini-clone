import { RiEditBoxLine, RiMenuFill, RiSettings4Fill } from "react-icons/ri";
import "./Sidebar.css";
import { useContext, useState } from "react";
import { Context } from "../../context/Context";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(true);
  const { onSent, prevPrompts, setRecentPrompt } = useContext(Context);

  return (
    <div className="sidebar">
      <div className="top">
        <RiMenuFill
          className="menu"
          onClick={() => setCollapsed((prev) => !prev)}
        />
        <div className="new-chat">
          <RiEditBoxLine className="icon" />
          {collapsed ? null : <p>New Chat</p>}
        </div>
        <div className="recent">
          {collapsed ? null : (
            <>
              <p className="recent-title">Recent</p>
              {prevPrompts.map((item, index) => {
                return (
                  <div className="recent-container" key={index}>
                    <div className="recent-entry">
                      <p>{item}</p>
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>

      <div className="bottom">
        <div className="bottom-item">
          <RiSettings4Fill className="icon" />
          { collapsed ? null : <p>Settings and help</p> }
        </div>
      </div>
    </div>
  );
};
export default Sidebar;
