import { useState } from "react";
import "./App.css";
import ProductCard from "./components/ProductCard";
import { useEffect } from "react";
/*Пользователь может:

https://fakestoreapi.com/products?utm_source=chatgpt.com

смотреть товары;
искать товары;
фильтровать товары;
открывать страницу товара;
добавлять товары в корзину;
удалять товары из корзины;
видеть итоговую сумму.
Технологии

Обязательно:

React
React Router
useState
useEffect
localStorage

Желательно:

Context API (для корзины)

Запрещено пока:

Redux
TypeScript
UI-библиотеки */

function App() {
  const [cards, setCards] = useState([]);
  const [isError, setErrorStatus] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setLoadind] = useState(false);
  const [filterValue, setFilterValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const cardOnPage = 4;
  const lastCardIndex = currentPage * cardOnPage;
  const firstCardIndex = lastCardIndex - cardOnPage;

  useEffect(() => {
    getCards();
  }, []);

  async function getCards() {
    try {
      setErrorStatus(false);
      setError("");
      setLoadind(true);
      const responce = await fetch(
        "https://fakestoreapi.com/products?utm_source=chatgpt.com",
      );
      if (!responce.ok) {
        throw new Error(responce.status);
      }
      const data = await responce.json();
      setCards(data);
    } catch (err) {
      setErrorStatus(true);
      setError(err.message);
    } finally {
      setLoadind(false);
    }
  }

  const filteredCards = cards.filter((card) =>
    card.title.toLowerCase().includes(filterValue.toLowerCase()),
  );
  const currentCards = filteredCards.slice(firstCardIndex, lastCardIndex);
  const totalPages = Math.ceil(filteredCards.length / cardOnPage);
  const pagesButtons = Array.from(
    { length: 5 },
    (_, index) => 1 + index,
  ).filter((page) => page <= totalPages);
  return (
    <div className="app">
      <div className="filterBlock">
        <input
          value={filterValue}
          onChange={(e) => setFilterValue(e.target.value)}
        ></input>
      </div>
      {isError ? (
        <p>{error}</p>
      ) : (
        <ul>
          {currentCards.map((cardInfo) => (
            <li key={cardInfo.id}>
              <ProductCard data={cardInfo} />
            </li>
          ))}
        </ul>
      )}
      <div className="buttonBlock">
        {currentPage === 1 ? (
          ""
        ) : (
          <button onClick={() => setCurrentPage(currentPage - 1)}>◀</button>
        )}
        {pagesButtons.map((page) => (
          <button
            style={
              page === currentPage ? { backgroundColor: " lightblue" } : {}
            }
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </button>
        ))}
        {currentPage === totalPages ? (
          ""
        ) : (
          <button onClick={() => setCurrentPage(currentPage + 1)}>►</button>
        )}
      </div>
    </div>
  );
}

export default App;
