import Card from "../ui/Card";

function WelcomeCard() {
  const userName = "John";
  const welcomeText = `Good Morning , ${userName}`;
  const workOutText = "Let's do some workout today";
  return (
    <Card>
      <h1 className="text-text-primary font-bold text-[18px] pb-1.5">
        {welcomeText}
      </h1>
      <h3 className="text-text-gray text-[14px]">{workOutText}</h3>
    </Card>
  );
}

export default WelcomeCard;
