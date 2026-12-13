import React from "react";
import PageTitle from "./PageTitle.jsx";

export default function PageHeading({ title, children }) {
  return (
    <div className="text-center max-w-[576px] mx-auto px-4 py-6 dark:text-lighter">
      <PageTitle title={title} />
      {children}
    </div>
  );
}
