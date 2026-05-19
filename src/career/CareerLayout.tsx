import { Link, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { cn } from '../utils/cn';

export default function CareerLayout() {
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  return (
    <div className={cn("min-h-screen", darkMode ? "bg-[#050505] text-white" : "bg-white text-black")}>
       <Outlet />
    </div>
  );
}
