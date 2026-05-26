import Gym from "../../pages/gym/Gym";

function MainLayout() {
  return (
    <div className="grid grid-cols-[200px_1fr_250px] h-screen">
      <div className="bg-layout-side">Sidebar </div>
      <div className="bg-layout-main">
        <div className="max-w-245 mx-auto pt-2">
          <Gym />
        </div>
      </div>
      <div>Calendar</div>
    </div>
  );
}

export default MainLayout;
