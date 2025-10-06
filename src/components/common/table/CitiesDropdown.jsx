import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";
import agent from "../../../app/agent";
import { useStore } from "../../../app/stores/store";
import TableSelectOption from "./TableSelectOption";

export default observer(function CitiesDropdown() {
  const { commonStore } = useStore();
  const [data, setData] = useState();

  const citiesMutation = useMutation({
    mutationFn: (province) => agent.isite.cities(province),
    onSuccess: (response) => {
      setData(response.body.cities.map((item) => item.city));
    },
  });

  useEffect(() => {
    if (commonStore.province) {
      citiesMutation.mutate(commonStore.province);
    } else {
      setData([]); // Clear city list when province is "All"
    }
  }, [commonStore.province]);

  return (
      <TableSelectOption
          data={data?.map((city) => {
            return { text: city, value: city };
          })}
          active={commonStore.city}
          setActive={(city) => commonStore.setCity(city)}
          isNullabel={true}
          placeHolder="City"
      />
  );
});