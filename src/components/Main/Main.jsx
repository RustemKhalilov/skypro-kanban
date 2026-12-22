import Column from "../Column/Column";
import Card from "../Card/Card";

const statuses = [
  "Без статуса",
  "Нужно сделать",
  "В работе",
  "Тестирование",
  "Готово",
];

function Main({ cards, isLoading }) {
  return (
    <main className="main">
      <div className="container">
        <div className="main__block">
          {isLoading ? (
            <p className="loading">Данные загружаются</p>
          ) : (
            <div className="main__content">
              {statuses.map((status) => (
                <Column key={status} title={status}>
                  {cards
                    .filter((card) => card.status === status)
                    .map((card) => (
                      <Card
                        key={card.id}
                        topic={card.topic}
                        title={card.title}
                        date={card.date}
                      />
                    ))}
                </Column>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default Main;
