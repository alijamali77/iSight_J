import React from 'react';
import { formatedClasses } from '../../../app/utilities/styleFotmatter';
import CitiesDropdown from './CitiesDropdown';
import ProvincesDropdown from './ProvincesDropdown';
import Styles from "./table.module.css";

export default function TableLocation() {
  return (
    <div className={"flex flex-row gap-2"}>
          <ProvincesDropdown />

          <CitiesDropdown />
        </div>
  )
}
