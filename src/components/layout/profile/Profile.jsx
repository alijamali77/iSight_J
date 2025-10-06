import { observer } from "mobx-react-lite";
import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { store } from "../../../app/stores/store";
import { getRelativeTime } from "../../../app/utilities/datetimeUtility";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import CloseBtn from "../../common/buttons/CloseBtn";
import Styles from "./profile.module.css";
import axios from "axios";

export default observer(function Profile({ hideProfit }) {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(store.accountStore.userDetails);
  const [profileInfo, setprofileInfo] = useState(null);

  
  // تابع برای خواندن داده‌ها
  const fetchData = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/user/mine`); // آدرس API خود را وارد کنید
        setprofileInfo(response.data.Body);
      // setProfile(prevProfile => ({ ...prevProfile, ...response.data }));
    } catch (error) {
      console.error('Fetch data error:', error);
    }
  };

  useEffect(() => {
    fetchData(); // فراخوانی تابع در هنگام بارگذاری کامپوننت
  }, []);

  const handleLogout = async () => {
    try {
      await store.accountStore.logout();
      store.commonStore.setShowProfit(false);
      navigate("/");  
    } catch (error) {
      console.error('Logout error:', error);
      navigate("/");
    }
  };

  return (
      <div 
          className={formatedClasses(
              Styles,
              " Profile flex-column flex justify-between gap-4 px-3 py-4"
          )}
      >
        <div className={formatedClasses(Styles, "   flex justify-between  ")}>
          <div className={formatedClasses(Styles, " flex gap-2  items-center")}>
           
            <CloseBtn clicked={hideProfit} />
            <p
                className={formatedClasses(
                    Styles,
                    "color-4 text-sm  font-medium  leading-5"
                )}
            >
              Profile
            </p>
          </div>
          

          



          <p
              className={formatedClasses(
                  Styles,
                  "color-B   text-mini font-medium   leading-6 "
              )}
          >
            {profile?.createAt && getRelativeTime(profile?.createAt)}
          </p>
        </div>
        <div
            className={formatedClasses(
                Styles,
                "   flex justify-between  border-bottom-f  py-3 color-1 "
            )}
        >
          <div className={formatedClasses(Styles, " flex gap-2  items-cente  ")}>
            <p
                className={formatedClasses(
                    Styles,
                    "color-4 text-sm  font-medium  leading-5"
                )}
            >
              {profile?.firstname} {profile?.lastname}
            </p>
          </div>
        </div>
        <div className={formatedClasses(Styles, "   flex justify-between py-1")}>
          <div className={formatedClasses(Styles, " flex gap-2  items-cente  ")}>
            <p
                className={formatedClasses(
                    Styles,
                    "color-4 text-sm  font-medium  leading-5 color-1"
                )}
            >
              Top Alarm Menu
            </p>
          </div>
          <div className={formatedClasses(Styles, "togle-container")}>
            <input
                value={store.accountStore.showAlarmMenu}
                checked={store.accountStore.showAlarmMenu}
                onChange={() =>
                    store.accountStore.setShowAlarmMenu(
                        !store.accountStore.showAlarmMenu
                    )
                }
                type="checkbox"
                id="toggle"
            />
          </div>
        </div>
        <div
            onClick={handleLogout} // Updated to use the new async handler
            className={formatedClasses(
                Styles,
                "   flex justify-between pb-4 select-none"
            )}
        >
          <div className={formatedClasses(Styles, " flex gap-2  items-cente  ")}>
            <p
                className={formatedClasses(
                    Styles,
                    "color-1 text-sm  font-medium  leading-5 "
                )}
            >
              Logout
            </p>
          </div>
          <button>
            <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
              <path
                  d="M17.4404 14.62L20.0004 12.06L17.4404 9.5"
                  stroke="#292D32"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
              <path
                  d="M9.75977 12.0601H19.9298"
                  stroke="#292D32"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
              <path
                  d="M11.7598 20C7.33977 20 3.75977 17 3.75977 12C3.75977 7 7.33977 4 11.7598 4"
                  stroke="#292D32"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
         {profileInfo && (
        <div className={formatedClasses(Styles, "flex flex-col border-bottom-f py-3")}>
          <p className={formatedClasses(Styles, "color-4 text-lg")}><strong>Full Name:</strong>  {profileInfo.Fullname}</p>
          <br />
          <p className={formatedClasses(Styles, "color-4 text-sm")}><strong>Email:</strong>  {profileInfo.Email}</p>
          <br />

          <p className={formatedClasses(Styles, "color-4 text-sm")}><strong>Phone Number:</strong>  {profileInfo.Phonenumber}</p>
          <br />
          <p className={formatedClasses(Styles, "color-4 text-sm")}><strong>Group Name:</strong>  {profileInfo.GroupName}</p>
          <br />
          <p className={formatedClasses(Styles, "color-4 text-sm")}><strong>Created At:</strong>  {profileInfo.CreateAt}</p>
          <br />
          <p className={formatedClasses(Styles, "color-4 text-sm")}><strong>Last Succeed At:</strong>  {profileInfo.LastSucceedAt}</p>
        </div>
      )}

        <button
            className={formatedClasses(
                Styles,
                "btn-reject bg-yellow center w-full py-3 rounded-5 color-1"
            )}
            onClick={hideProfit}
        >
          Close
        </button>
      </div>
  );
});