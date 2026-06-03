import Card from "../ui/Card";

function DateNavigator() {
  return (
    <div>
      <Card
        bgColor="bg-gray-100"
        className="w-fit border border-text-light-gray"
      >
        <div className="flex items-center gap-12">
          <Card
            bgColor="bg-gray-100"
            className="w-fit flex flex-col items-center justify-between py-4 px-6 border border-text-light-gray cursor-pointer"
          >
            <p className="text-2xl font-semibold">3</p>
            <p className="text-text-gray">Jun</p>
          </Card>
          <Card
            bgColor="bg-gray-100"
            className="w-fit flex flex-col items-center justify-between py-4 px-6 border border-text-light-gray cursor-pointer"
          >
            <p className="text-2xl font-semibold">4</p>
            <p className="text-text-gray">Jun</p>
          </Card>
          <Card
            bgColor="bg-gray-100"
            className="w-fit flex flex-col items-center justify-between py-4 px-6 border border-text-light-gray cursor-pointer"
          >
            <p className="text-2xl font-semibold">5</p>
            <p className="text-text-gray">Jun</p>
          </Card>
          <Card
            bgColor="bg-gray-100"
            className="w-fit flex flex-col items-center justify-between py-4 px-6 border border-text-light-gray cursor-pointer"
          >
            <p className="text-2xl font-semibold">6</p>
            <p className="text-text-gray">Jun</p>
          </Card>
          <Card
            bgColor="bg-gray-100"
            className="w-fit flex flex-col items-center justify-between py-4 px-6 border border-text-light-gray cursor-pointer"
          >
            <p className="text-2xl font-semibold">7</p>
            <p className="text-text-gray">Jun</p>
          </Card>
        </div>
      </Card>
    </div>
  );
}

export default DateNavigator;
