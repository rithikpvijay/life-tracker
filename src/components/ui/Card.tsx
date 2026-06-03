interface Card {
  children: React.ReactNode;
  className?: string;
  bgColor?: string;
}

function Card({ children, className = "", bgColor = "bg-white" }: Card) {
  return (
    <div className={`${bgColor} rounded-2xl p-4 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export default Card;
