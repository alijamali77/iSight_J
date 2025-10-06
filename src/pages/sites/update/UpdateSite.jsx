import { useMutation } from "@tanstack/react-query";
import { Form, Formik, useFormikContext } from "formik";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import * as Yup from "yup";
import agent from "../../../app/agent";
import { store } from "../../../app/stores/store";
import AuthButton from "../../../components/auth/button/AuthButton";
import CustomInput from "../../../components/common/inputs/CustomInput";
import CustomRadiobox from "../../../components/common/inputs/CustomRadiobox";
import MultiTextInput from "../../../components/common/inputs/MultiTextInput";
import SelectOption from "../../../components/common/select/SelectOption";
import DashboardReports from "../../../components/dashboard/DashboardReports";
import MapComponent from "../../map/MapComponent";

const initialValues = {
  siteId: "",
  bsc: "",
  rnc: "",
  gsmVendor: "",
  siteType: "",
  region: "R1",
  priority: "P1",
  deviceSN: "",
  deviceInputs: [],
  deviceOutputs: [],
  province: null,
  city: null,
};

const validationSchema = Yup.object({
  siteId: Yup.string().required(),
  bsc: Yup.string().required(),
  rnc: Yup.string().required(),
  gsmVendor: Yup.string().required(),
  siteType: Yup.string().required(),
  deviceSN: Yup.string().required("devince serial number is requried"),
  province: Yup.string().required(),
  city: Yup.string().required(),
  latitude: Yup.number().required(),
  longitude: Yup.number().required(),
});

function ProvinceWatcher({ citiesMutation }) {
  const { values } = useFormikContext();

  useEffect(() => {
    if (values.province) {
      citiesMutation.mutate({ province: values.province });
    }
  }, [values.province]);

  return null;
}
function CityWatcher({ cities, setLatLng }) {
  const { values } = useFormikContext();

  useEffect(() => {
    if (values.city && cities.find((s) => s.city === values.city)) {
      setLatLng({
        lat: cities.find((s) => s.city === values.city).latitude,
        lng: cities.find((s) => s.city === values.city).longitude,
      });
    }
  }, [values.city]);

  return null;
}
function CoordsWatcher({ setLatLng }) {
  const { values } = useFormikContext();

  useEffect(() => {
    if (
      values.latitude &&
      values.longitude &&
      typeof values.latitude === Number
    ) {
      setLatLng({ lat: values.latitude, lng: values.longitude });
    }
  }, [values.longitude, values.latitude]);

  return null;
}

function SiteDetailsWatcher({ siteDetailsMutation }) {
  const { setValues } = useFormikContext();

  useEffect(() => {
    if (siteDetailsMutation.isSuccess && siteDetailsMutation.data) {
      const siteData = siteDetailsMutation.data.body.site;

      // تنظیم مقادیر جدید در فرم
      setValues((prevValues) => ({
        ...prevValues,
        siteId: siteData.siteId || prevValues.siteId,
        bsc: siteData.bsc || prevValues.bsc,
        rnc: siteData.rnc || prevValues.rnc,
        deviceSN: siteData.deviceSN || prevValues.deviceSN,
        region: siteData.region || prevValues.region,
        priority: siteData.priority || prevValues.priority,
        gsmVendor: siteData.gsmVendor || prevValues.gsmVendor,
        siteType: siteData.siteType || prevValues.siteType,
        deviceInputs : siteData.deviceIOs.filter(b=>b.port.startsWith('DI')).map(item=>item.name),
        deviceOutputs : siteData.deviceIOs.filter(b=>b.port.startsWith('DO')).map(item=>item.name),
        province: siteData.province || prevValues.province,
        city: siteData.city || prevValues.city,
        latitude: siteData.latitude || prevValues.latitude,
        longitude: siteData.longitude || prevValues.longitude,
      }));
    }
  }, [siteDetailsMutation.isSuccess, siteDetailsMutation.data]);

  return null;
}

export default observer(function UpdateSite() {
  const { id } = useParams();
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [latLng, setLatLng] = useState({
    lat: null,
    lng: null,
  });

  const [site, setSite] = useState();

  const siteDetailsMutation = useMutation({
    mutationFn: (siteId) => agent.isite.getSiteById(siteId),
    onSuccess: (response) => {
      let siteData = response.body.site;
      setSite(siteData);
    },
  });

  const updateSiteMutation = useMutation({
    mutationFn: (model) => agent.isite.updateSite(model),
    onSuccess: (response) => {
      store.modalStore.clear();
      navigate("/admin/sites");
    },
  });

  const navigate = useNavigate();

  const provincesMutation = useMutation({
    mutationFn: () => agent.isite.provinces(),
    onSuccess: (response) => {
      setProvinces(response.body.provinces);
    },
  });

  const citiesMutation = useMutation({
    mutationFn: ({ province }) => agent.isite.cities(province),
    onSuccess: (response) => {
      setCities(response.body.cities);
    },
  });

  useEffect(() => {
    siteDetailsMutation.mutate(id);
    provincesMutation.mutate();
    citiesMutation.mutate();
  }, []);

  const handleSubmit = (values) => {
    let model = { ...values };
    model['id'] = id;

    model.deviceInputs = values.deviceInputs.map((name, index) => {
      return { name, port: `DI${index + 1}` };
    });
    model.deviceOutputs = values.deviceOutputs.map((name, index) => {
      return { name, port: `DO${index + 1}` };
    });
    // console.log(model)

    updateSiteMutation.mutate(model);
  };

  return (
    <div className="py-5 mt-2">
      <div className="flex justify-between border-b px-10 md:px-5 pb-5">
        <div className="flex gap-3 items-center">
          <button
            onClick={() => navigate(-1)}
            className="rounded-full w-9 h-9 border flex justify-center items-center"
          >
            <svg className="w-6 h-6">
              <use href="#icon-arrow-left"></use>
            </svg>
          </button>
          <h3 className="text-xl">Edit Site</h3>
        </div>
      </div>

      <div className="mt-10 px-10 md:px-5">
        <DashboardReports showFull={true} />

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched }) => (
            <Form className="mt-10">
              <ProvinceWatcher citiesMutation={citiesMutation} />
              <CityWatcher cities={cities} setLatLng={setLatLng} />
              <CoordsWatcher setLatLng={setLatLng} />
              <SiteDetailsWatcher siteDetailsMutation={siteDetailsMutation} />
              <h3 className="text-xl">General Data</h3>
              <div className="bg-white rounded-4 mt-4 py-13 px-5">
                <div className="flex md:flex-wrap gap-6 mb-4">
                  <div className="w-quarter md:w-full">
                    <CustomInput
                      name="siteId"
                      placeholder="Enter Site Id..."
                      label="Site Id"
                      errors={errors}
                      touched={touched}
                    />
                  </div>
                  <div className="w-quarter md:w-full">
                    <CustomInput
                      name="bsc"
                      placeholder="Enter BSC..."
                      label="BSC"
                      errors={errors}
                      touched={touched}
                    />
                  </div>
                  <div className="w-quarter md:w-full">
                    <CustomInput
                      name="rnc"
                      placeholder="Enter RNC..."
                      label="RNC"
                      errors={errors}
                      touched={touched}
                    />
                  </div>
                  <div className="w-quarter md:w-full">
                    <CustomInput
                      name="gsmVendor"
                      placeholder="Enter GSM Vendor..."
                      label="GSM Vendor"
                      errors={errors}
                      touched={touched}
                    />
                  </div>
                </div>
                <div className="w-quarter md:w-full mt-8">
                  <CustomInput
                    name="siteType"
                    placeholder="Enter Site Type..."
                    label="Site Type"
                    errors={errors}
                    touched={touched}
                  />
                </div>

                <div className="mt-8">
                  <CustomRadiobox
                    name="region"
                    options={Array.from({ length: 10 }).map((_, index) => {
                      return { text: `R${index + 1}`, value: `R${index + 1}` };
                    })}
                    label="Select Region"
                  />
                </div>

                <div className="mt-8 flex md:flex-wrap gap-6">
                  <div className="w-half md:w-full mt-6">
                    <CustomInput
                      name="deviceSN"
                      placeholder="Enter Device Serial Number..."
                      label="Device Serial Number"
                      errors={errors}
                      touched={touched}
                    />
                  </div>
                  <div className="w-half md:w-full">
                    <CustomRadiobox
                      name="priority"
                      options={Array.from({ length: 4 }).map((_, index) => {
                        return {
                          text: `P${index + 1}`,
                          value: `P${index + 1}`,
                        };
                      })}
                      label="Select Priority"
                    />
                  </div>
                </div>
              </div>
              <h3 className="text-xl mt-13">Digital Inputs</h3>
              <div className="bg-white rounded-4 mt-4 py-13 px-5">
                <MultiTextInput
                  name="deviceInputs"
                  label="Digital Input Name"
                  placeholder="Input Name for digital input"
                />
              </div>
              <h3 className="text-xl mt-13">Digital Outputs</h3>
              <div className="bg-white rounded-4 mt-4 py-13 px-5">
                <MultiTextInput
                  name="deviceOutputs"
                  label="Digital Output Name"
                  placeholder="Input Name for digital output"
                />
              </div>
              <h3 className="text-xl mt-13">Location</h3>
              <div className="bg-white rounded-4 mt-4 py-13 px-5">
                <div className="flex md:flex-wrap gap-6 mb-4">
                  <div className="w-quarter md:w-full">
                    <SelectOption
                      name="province"
                      placeHolder="Select Province..."
                      label="Province"
                      errors={errors}
                      touched={touched}
                      options={provinces.map((prov) => {
                        return { text: prov, value: prov };
                      })}
                    />
                  </div>
                  <div className="w-quarter md:w-full">
                    <SelectOption
                      name="city"
                      placeHolder="Select City..."
                      label="City"
                      errors={errors}
                      options={cities.map((city) => {
                        return { text: city.city, value: city.city };
                      })}
                      touched={touched}
                    />
                  </div>
                  <div className="w-quarter md:w-full">
                    <CustomInput
                      name="latitude"
                      placeholder="Enter Lat..."
                      label="Lat"
                      errors={errors}
                      touched={touched}
                      type="number"
                      value={latLng.lat}
                    />
                  </div>
                  <div className="w-quarter md:w-full">
                    <CustomInput
                      name="longitude"
                      placeholder="Enter Lng..."
                      label="Lng"
                      errors={errors}
                      touched={touched}
                      type="number"
                      value={latLng.lng}
                    />
                  </div>
                </div>
                <div className="mt-13">
                  <MapComponent
                    zoomChanger={true}
                    data={latLng}
                    setData={setLatLng}
                  />
                </div>
              </div>
              <div className="mt-10" dir="rtl">
                <AuthButton
                  disabled={updateSiteMutation.isPending}
                  type="submit"
                  text="Confirm"
                />
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
});
