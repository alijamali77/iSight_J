import React from "react";
import { observer } from "mobx-react-lite";
import { Switch, Modal } from "antd";
import agent from "../../../app/agent";
import { store } from "../../../app/stores/store";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./siteDetaila.module.css";

export default observer(function SiteOutput({ data, isUp }) {
  const updateDevice = async (input, checked) => {
    if (!store.accountStore.userDetails.permissions.includes("Control")) {
      return;
    }

    const model = {
      digitalOutputId: input.id,
      value: checked ? 1 : 0,
    };

    await agent.isite.updateSiteInputValue(model);
  };

  const [isModalVisible, setIsModalVisible] = React.useState(false);
  const [currentSwitch, setCurrentSwitch] = React.useState(null);
  const [checkedState, setCheckedState] = React.useState(false);

  const switchStyle = {
    "--antd-switch-on-color": "#FFCB05",
    "--antd-switch-off-color": "#D7D9DB",
  };

  const handleSwitchChange = (input, checked) => {
    if (!isUp || !store.accountStore.userDetails.permissions.includes("Control")) {
      return;
    }

    setCurrentSwitch(input);
    setCheckedState(checked);
    setIsModalVisible(true);
  };

  const handleConfirm = async () => {
    if (currentSwitch) {
      await updateDevice(currentSwitch, checkedState);
    }
    setIsModalVisible(false);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const modalButtonStyles = {
    yesButton: {
      backgroundColor: "#FFCB05",
      borderColor: "#FFCB05",
      color: "#000",
    },
    noButton: {
      backgroundColor: "#52c41a",
      borderColor: "#52c41a",
      color: "#fff",
    },
  };

  return (
      <div
          className={formatedClasses(
              Styles,
              "Dangerss bg-gray rounded-3 px-4 py-3 flex flex-column gap-3"
          )}
      >
        <p className="text-xs color-4">
          {isUp ? "Toggle switches to change status" : "Disconnected from Device"}
        </p>
        <div className="flex justify-between">
          <div className="flex gap-6">
            {data?.map((item) => (
                <div key={item.port} className="flex flex-column items-center gap-2">
                  <Switch
                      checked={item.value === 1}
                      onChange={(checked) => handleSwitchChange(item, checked)}
                      disabled={
                          !isUp ||
                          !store.accountStore.userDetails.permissions.includes("Control")
                      }
                      checkedChildren="ON"
                      unCheckedChildren="OFF"
                      style={{
                        backgroundColor: item.value === 1 ? "#FFCB05" : "#D7D9DB",
                        ...switchStyle,
                      }}
                  />
                  <span className="text-xs">{item.name}</span>
                </div>
            ))}
          </div>
          <div className={formatedClasses(Styles, "icon-setting")}>
            <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
              <path
                  d="M7.99967 14.6673C11.6663 14.6673 14.6663 11.6673 14.6663 8.00065C14.6663 4.33398 11.6663 1.33398 7.99967 1.33398C4.33301 1.33398 1.33301 4.33398 1.33301 8.00065C1.33301 11.6673 4.33301 14.6673 7.99967 14.6673Z"
                  stroke="#BCBFC2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
              <path
                  d="M8 5.33398V8.66732"
                  stroke="#BCBFC2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
              <path
                  d="M7.99609 10.666H8.00208"
                  stroke="#BCBFC2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <Modal
            title="Confirm Action"
            visible={isModalVisible}
            onOk={handleConfirm}
            onCancel={handleCancel}
            okText="Yes"
            cancelText="No"
            okButtonProps={{ style: modalButtonStyles.yesButton }}
            cancelButtonProps={{ style: modalButtonStyles.noButton }}
        >
          <p>Are you sure you want to change this setting?</p>
        </Modal>
      </div>
  );
});