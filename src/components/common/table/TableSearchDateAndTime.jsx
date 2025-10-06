import React, { useState } from "react";
import { DatePicker } from "antd";
import { observer } from "mobx-react-lite";
import { useStore } from "../../../app/stores/store";

const { RangePicker } = DatePicker;

const TableSearchDateAndTime = () => {
    const { commonStore } = useStore();
    const [dates, setDates] = useState([]);

    const onChange = (value, dateString) => {
        setDates(value);
        if (value && value.length === 2) {
            commonStore.setFromDate(value[0]);
            commonStore.setToDate(value[1]);
        } else {
            commonStore.setFromDate('');
            commonStore.setToDate('');
        }
    };

    return (
        <div className="container mx-auto">
            <div className="max-w-md mx-auto bg-white rounded-lg">
                <RangePicker
                    showTime
                    format="YYYY-MM-DD HH:mm:ss"
                    onChange={onChange}
                    value={dates}
                    className="w-full border rounded-2xl p-2"
                />
            </div>
        </div>
    );
};

export default observer(TableSearchDateAndTime);