import React, { Suspense } from "react";
import TestCard from "./TestCard";
import Loader from "./Loader";

const Testmonial = () => {
  const testmonialPromiss = () => {
    return fetch("Testmonial.json").then((res) => res.json());
  };
  const dataLoaded = testmonialPromiss();

  return (
    <div>
      <Suspense fallback={<Loader />}>
        <TestCard dataLoaded={dataLoaded}></TestCard>
      </Suspense>
    </div>
  );
};

export default Testmonial;
