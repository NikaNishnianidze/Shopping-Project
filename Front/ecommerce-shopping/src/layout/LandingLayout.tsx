import { Outlet, useNavigate } from "react-router-dom";
import MainHeader from "../components/MainHeader";
import { useEffect } from "react";

export default function LandingLayout() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate("/home");
  }, []);
  return (
    <>
      <MainHeader />
      <Outlet />
    </>
  );
}
