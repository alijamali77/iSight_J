import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";
import agent from "../../../app/agent";
import { useStore } from "../../../app/stores/store";
import TableSelectOption from "./TableSelectOption";


export default observer(function ProvincesDropdown({iNullabel}) {
  const { commonStore } = useStore();
  const [data, setData] = useState();

  const provincesMutation = useMutation({
    mutationFn: () => agent.isite.provinces(),
    onSuccess: (response) => {
      setData(response.body.provinces);
    },
  });

  useEffect(() => {
    provincesMutation.mutate();
  }, []);

  return (
    <TableSelectOption
      data={data?.map((province) => {
        return { text: province, value: province };
      })}
      active={commonStore.province}
      setActive={(province) => commonStore.setProvince(province)}
      isNullabel={true}
      placeHolder="Province"
    />
  );
});
