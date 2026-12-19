function Column({ title, children, className = "" }) {
  return (
    <div className={"main__column " + className}>
      <div className="column__title">
        <p>{title}</p>
      </div>

      <div className="cards">{children}</div>
    </div>
  );
}

export default Column;
