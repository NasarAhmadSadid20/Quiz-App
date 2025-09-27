import React from "react";
import Quiz from "./Components/Quiz/Quiz";

const App = () => {
  return (
    <>
      {/* اگر ادمین بود */}
      <Quiz isAdmin={true} />

      {/* اگر یوزر بود */}
      {/* <Quiz isAdmin={false} /> */}
    </>
  );
};

export default App;
