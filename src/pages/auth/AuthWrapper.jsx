import { Outlet } from 'react-router-dom';
import { formatedClasses } from '../../app/utilities/styleFotmatter';
import AuthLogo from '../../components/auth/logo/AuthLogo';
import Styles from "./auth.module.css";

export default function AuthWrapper() {
  return (
    <div className="min-h-screen flex justify-center items-center ">

      <div className={formatedClasses(Styles , 'login bg-white')}>
        <div className={formatedClasses(Styles , "form-container flex justify-center") }>
          <AuthLogo />
          <Outlet />
        </div>
        <div className={Styles.img}>
          <img srcSet="/images/auth.png" alt="" />
        </div>
      </div>
        <div className={"hidden md:absolute bottom-0 right-0"}>version 1.0.0</div>
    </div>
  );
}
