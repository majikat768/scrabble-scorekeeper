import { useState } from "react";
import Modal from "../ui/Modal";
import type { TileType } from "../types";

type NewWordProps = {
  onClose:()=>void;
}

export default function NewWord(props:NewWordProps) {
  const [word, setWord] = useState<TileType[]>([]);

  const handleWordChange = (newWord:string) => {
    const wordString:string = word.map(w => w.letter).join("");
    if(wordString === newWord.toUpperCase()) return;
  }

  return (
    <>
        <Modal onClose={props.onClose}>
          <div>
            <h4>Enter Word:</h4>
            <input type="text" value={word.map(w => w.letter).join("")} onChange={(e)=>handleWordChange(e.target.value)}></input>
          </div>
        </Modal>
    </>
  );
}
