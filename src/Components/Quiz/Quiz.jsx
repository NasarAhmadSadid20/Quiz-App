import React, { useRef, useState } from "react";
import "./Quiz.css";
import { Data } from "../../assets/data";

const Quiz = () => {
    let [index, setIndex] = useState(0);
    let [question, setQuestion] = useState(Data[index]);
    let [lock, setLock] = useState(false);
    let [score, setScore] = useState(0);
    let [result, setResult] = useState(false)

    let option1 = useRef(null);
    let option2 = useRef(null);
    let option3 = useRef(null);
    let option4 = useRef(null);
    let option_array = [option1, option2, option3, option4];

    const chekAns = (e, ans) => {
        if (lock === false) {
            if (question.ans === ans) {
                e.target.classList.add("Correct");
                setLock(true);
                setScore(prev => prev + 1)
            } else {
                e.target.classList.add("Wrong");
                setLock(true);
                option_array[question.ans - 1].current.classList.add("Correct");
            }
        }
    };

    const next = () => {
        if (lock === true) {
            if (index === Data.length - 1) {
                setResult(true)
                return 0;
            }
            setIndex(++index);
            setQuestion(Data[index])
            setLock(false)
            option_array.map((option) => {
                option.current.classList.remove("Wrong")
                option.current.classList.remove("Correct")
                return null;
            })
        }
    }
    const Reset = () => {
        setIndex(0)
        setQuestion(Data[0]);
        setScore(0)
        setLock(false)
        setResult(false)
    }

    return (
        <div className="container">
            <h1>Quiz App</h1>
            <hr />
            {result ? <></> : <> <h2>
                {index + 1}. {question.question}
            </h2>
                <ul>
                    <li
                        ref={option1}
                        onClick={(e) => {
                            chekAns(e, 1);
                        }}
                    >
                        {question.option1}
                    </li>
                    <li
                        ref={option2}
                        onClick={(e) => {
                            chekAns(e, 2);
                        }}
                    >
                        {question.option2}
                    </li>
                    <li
                        ref={option3}
                        onClick={(e) => {
                            chekAns(e, 3);
                        }}
                    >
                        {question.option3}{" "}
                    </li>
                    <li
                        ref={option4}
                        onClick={(e) => {
                            chekAns(e, 4);
                        }}
                    >
                        {question.option4}
                    </li>
                </ul>
                <button onClick={next}>Next</button>
                <div className="index">{index + 1} of {Data.length} questions</div></>}
            {result ? <>    <h2>You Scored {score} out of {Data.length}</h2>
                <button onClick={Reset}>Reset</button>
            </> : <></>}


        </div>
    );
};

export default Quiz;
