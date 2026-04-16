import Button from "./button"
import { nanoid } from 'nanoid'
import { faker } from '@faker-js/faker'
import { useEffect, useState } from "react";
import Confetti from "react-confetti"
export default function Body() {




    function getRandomColor() {
        return "#" + Math.floor(Math.random() * 16777215).toString(16);
    }
    const [arr, sarr] = useState([
        { value: "Html", id: nanoid(), opacity: false, color: getRandomColor() },
        { value: "Css", id: nanoid(), opacity: false, color: getRandomColor() },
        { value: "React", id: nanoid(), opacity: false, color: getRandomColor() },
        { value: "JavaScript", id: nanoid(), opacity: false, color: getRandomColor() },
        { value: "Node.js", id: nanoid(), opacity: false, color: getRandomColor() },
        { value: "Ruby", id: nanoid(), opacity: false, color: getRandomColor() },
        { value: "Typescript", id: nanoid(), opacity: false, color: getRandomColor() },
        { value: "Python", id: nanoid(), opacity: false, color: getRandomColor() },
        { value: "Assembly", id: nanoid(), opacity: false, color: getRandomColor() }
    ]);
    const spanmaker = arr.map((data) => (
        <span
            className="hello"
            key={data.id}
            style={{
                opacity: data.opacity ? 0.3 : 1,
                backgroundColor: data.color
            }}
        >
            {data.value}
            {/* {data.opacity && " ❌ "} */}
        </span>
    ));

    const [count, scount] = useState(0)

    let x = 64;
    const [crr, scrr] = useState(new Array(26).fill(0).map(() => {
        x++; // increment before using
        return {
            value: String.fromCharCode(x),
            isHeld: false,
            color: "white",
            id: nanoid()
        }
    }))
    function holding(id) {
        scrr((prev) =>
            prev.map((data) =>
                data.id === id ? { ...data, isHeld: !data.isHeld } : data
            )
        );
    }


    const [letters, setLetters] = useState([]);
    const gamewon = letters.every((data) => data.isVisible)
    useEffect(() => {
        const word = faker.word.noun().toUpperCase();

        setLetters(
            word.split("").map((letter) => ({
                value: letter,
                isVisible: false
            }))
        );
    }, []);
    const buttonelements = letters.map((data, i) => (
        <button key={i} className="hellotwo">
            {data.isVisible ? data.value : "_"}
        </button>
    ));
    function revealLetter(clickedLetter) {
        setLetters((prev) =>
            prev.map((item) =>
                item.value === clickedLetter
                    ? { ...item, isVisible: true }
                    : item
            )
        )
    }
    function checkLetter(letter) {
        return letters.some((item) => item.value === letter);
    }

    function removeLife() {
        sarr((prev) => {
            let found = false;

            return prev.map((item) => {
                if (!found && item.opacity === false) {
                    found = true;
                    return { ...item, opacity: true };
                }
                return item;
            });
        });
    }
    function changecolor(id,c) {
        scrr((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, color: c }
                    : item
            )
        )
    }
    const buttons = crr.map((data) => (
        <Button
            key={data.id}
            value={data.value}
            id={data.id}
            hold={holding}
            isHeld={data.isHeld}
            check={checkLetter}
            changecolor={changecolor}
            reveal={revealLetter}
            countvalue={scount}
            removeLife={removeLife}
            color={data.color}
        />
    ));

    function newgame() {
        sarr(prev => prev.map((data) => ({ ...data, opacity: false })))
        const word = faker.word.noun().toUpperCase();

        setLetters(
            word.split("").map((letter) => ({
                value: letter,
                isVisible: false
            }))
        )
        scount(prev => 0)
        scrr(prev => prev.map((data) => ({...data,isHeld:false,color:"white"})))
    }
    
    return (
        <section>
            {gamewon && <Confetti />}
            <div className="hiddendiv">{count >= 8 ? <span className="losthidden">"YOU LOOSE!😔"</span> : gamewon ? <span className="hidden">"Congrates! YOU WON"</span> : ""}</div>
            <div className="lives">{spanmaker}</div>
            <div className="words">
                {buttonelements}
            </div>
            {count < 8 && <div className="buttons">{buttons}</div>}
            {gamewon || count >= 8 ? <button className="won" onClick={newgame}>New Game</button> : ""}
        </section>
    )
}