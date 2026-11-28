import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <main className="bg-violet-100 h-dvh flex justify-center items-center">
      <Outlet />
    </main>
  );
};

export default AuthLayout;
