import React from "react";
import { Select } from "antd";
import "./table.module.css";

const { Option } = Select;

const styles = `
  .ant-select-item-option {
    height: 40px;
    line-height: 40px;
    padding: 0 12px;
  }
 
  .ant-select-selector {
    border-radius: 32px !important;
  }

  .responsive-select {
    min-width: 100px;
  }

  @media (min-width: 768px) {
    .responsive-select {
      min-width: 150px;
    }
  }
`;

export default function TableSelectOption({
                                              data,
                                              active,
                                              setActive,
                                              isNullabel,
                                              placeHolder,
                                          }) {
    const handleChange = (value) => {
        setActive(value || "");
    };

    return (
        <>
            <style>{styles}</style>
            <Select
                value={active || undefined}
                onChange={handleChange}
                placeholder={placeHolder}
                allowClear={isNullabel}
                showSearch
                filterOption={(input, option) =>
                    option.children.toLowerCase().includes(input.toLowerCase())
                }
                className="responsive-select"
                style={{
                    height: 40,
                }}
                dropdownStyle={{ zIndex: 1000 }}
            >
                {isNullabel && (
                    <Option value="" style={{ opacity: 0.75 }}>
                        All
                    </Option>
                )}
                {data?.map((item) => (
                    <Option key={item.value} value={item.value}>
                        {item.text}
                    </Option>
                ))}
            </Select>
        </>
    );
}