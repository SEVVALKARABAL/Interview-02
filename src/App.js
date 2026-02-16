import "./styles.css";

import { useState } from "react";

function App() {
  return <RobotList />;
}

const RobotList = () => {
  // KODUNUZ BURAYA GELECEK
  const [text, setText] = useState("");
  const [robots, setRobots] = useState([]);
  function addRobot() {
    if (robots.includes(text)) {
      alert("Robot listede var");
      return;
    }
    setRobots([...robots, text]);
    setText("");
  }
  function removeRobot(name) {
    setRobots((pre) => pre.filter((r) => r !== name));
  }

  return (
    <div>
      <div className="flex justify-center ">
        <input
          name="text"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Generate Robot"
          className="rounded-xs border-4"
        />

        <button className="rounded-xs border-4" onClick={addRobot}>
          Enter
        </button>
      </div>
      <div className="flex justify-center font-bold text-2xl pt-5">
        <h1>Robot List</h1>
      </div>
      <div className=" flex flex-wrap justify-center ">
        {robots.map((robot) => (
          <img
            key={robot}
            src={`https://robohash.org/${robot}`}
            alt="{robot}"
            onClick={() => removeRobot(robot)}
          />
        ))}
      </div>
    </div>
  );
};
export default App;
