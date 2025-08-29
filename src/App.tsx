import { useEffect, useState } from "react";
import "./App.css";
import shuffle from "./utilities/shuffle";
import Card from "./components/Card";
import Header from "./components/Header";

type cardType = {
  id: string;
  image: string;
  isMatched: boolean;
};

function App() {
  const [cards, setCards] = useState<cardType[]>(shuffle); // get cards array from assets
  const [pickOne, setPickOne] = useState<cardType | null>(null); // first selection
  const [pickTwo, setPickTwo] = useState<cardType | null>(null); // second selection
  const [disabled, setDisabled] = useState(false); // delay handler
  const [wins, setWins] = useState(0); // win streaks

  const handleClick = (card: cardType) => {
    if (!disabled) {
      // if clicking not disabled
      pickOne ? setPickTwo(card) : setPickOne(card);
    }
  };

  const handleTurn = () => {
    setPickOne(null);
    setPickTwo(null);
    setDisabled(false);
  };

  // used for selection and match handling
  useEffect(() => {
    let pickTimer: number;

    // Two cards have been clicked.
    if (pickOne && pickTwo) {
      // if cards are same.
      if (pickOne.image === pickTwo.image) {
        const updatedCards = cards.map((card) => {
          if (card.image === pickOne.image) {
            return { ...card, isMatched: true };
          }
          return card;
        });
        setCards(updatedCards);
        handleTurn();
      } else {
        //prevent new selection until after delay
        setDisabled(true);

        pickTimer = setTimeout(() => {
          handleTurn();
        }, 1000);
      }
    }

    return () => {
      clearTimeout(pickTimer);
    };
  }, [cards, pickOne, pickTwo]);

  // when user has found all the cards.
  // we can use as many useEffects as we want to handle mutations. but if logic gets to complicated we could extract a custom hook

  useEffect(() => {
    const notMatchedCards = cards.filter((card) => !card.isMatched);
    if (cards.length && notMatchedCards.length < 1) {
      setWins(wins + 1);
      handleTurn();

      setTimeout(() => {
        setCards(shuffle());
      }, 1000);
    }
  }, [cards, wins]);

  const handleNewGame = () => {
    setWins(0);
    handleTurn();
    setCards(shuffle());
  };

  return (
    <>
      <Header wins={wins} handleNewGame={handleNewGame} />
      <div className="grid">
        {cards.map((card) => (
          <Card
            key={card.id}
            image={card.image}
            selected={card === pickOne || card === pickTwo || card.isMatched}
            onClick={() => handleClick(card)}
          />
        ))}
      </div>
    </>
  );
}

export default App;
