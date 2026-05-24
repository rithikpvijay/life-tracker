function MainLayout() {
  return (
    <div className="grid grid-cols-[220px_1fr] h-screen">
      <div className="bg-layout-side">Sidebar </div>
      <div className="bg-layout-main">Main</div>
    </div>
  );
}

export default MainLayout;
