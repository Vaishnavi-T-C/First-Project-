import React from 'react'
import Port from './Port'
import { FaLaptopCode } from "react-icons/fa";
import { TbDeviceMobileCode } from "react-icons/tb";
import { GrCloudSoftware } from "react-icons/gr";


const Port2 = (props) => {
  let names=[
    {
      "name":"Website Development",
       "logo":<FaLaptopCode />

    },
    {
      "name":"App Development",
       "logo":<TbDeviceMobileCode />

    },
    {
      "name":"Website Hosting",
       "logo":<GrCloudSoftware />

    },
  ]
  return (
    <div className="flex flex-col gap-4 bg-black  text-white p-4">
      {names.map((e, index) => (
        <div key={index} className="flex items-center ml-[20vw] gap-3 mt-[20vh]">
          <span className="text-2xl hover:text-4xl">{e.logo}</span>
          <p className="text-lg hover:text-4xl">{e.name}</p>
        </div>
      ))}
    </div>
  );
};

export default Port2;