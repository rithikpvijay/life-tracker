interface Card {
  children: React.ReactNode;
  className?: string;
}

function Card(props: Card) {
  return (
    <div className={`bg-white rounded-2xl p-4 shadow-sm ${props.className}`}>
      {props.children}
    </div>
  );
}

export default Card;
