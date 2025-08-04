import { createContext, useState } from "react";
import main from "../config/gemini";

export const Context = createContext();

const ContextProvider = ({ children }) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  const delayPara = (index, nextWord) => {
    setTimeout(() => {
      setResultData(prev => prev + nextWord);
    }, 75*index)
  };

  const onSent = async (prompt) => {
    console.log(`onSent called with ${input}`);

    setResultData("");
    setLoading(true);
    setShowResult(true);
    setRecentPrompt(input);
    setPrevPrompts(prev => [
      ...prev,
      input
    ])
    try {
      if (!input || typeof input !== "string") {
        console.error(`Invalid input: ${input}`);
        return;
      }

      const result = await main(input);
      let resultArray = result.split("**");
      let newResult = "";
      for (let i = 0; i < resultArray.length; i++) {
        if (i === 0 || i % 2 !== 1) {
          newResult += resultArray[i];
        } else {
          newResult += "<b>" + resultArray[i] + "</b>";
        }
      }
      let newResult2 = newResult.split("*").join("<br />");
      let newResultArray = newResult2.split(" ");
      for (let i=0; i<newResultArray.length; i++){
        const nextWord =newResultArray[i];
        delayPara(i, nextWord+ " ")
      }
      setLoading(false);
      console.log(`Got results: ${result}`);
      return result;
    } catch (error) {
      console.error(`Error:`, error);
    }
  };

  const contextValue = {
    prevPrompts,
    setPrevPrompts,
    onSent,
    setRecentPrompt,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
  };
  return <Context.Provider value={contextValue}>{children}</Context.Provider>;
};

export default ContextProvider;
