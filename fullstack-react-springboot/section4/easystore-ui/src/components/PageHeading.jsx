import React from 'react'
import PageTitle from "./PageTitle.jsx";

export default function PageHeading({title,children}) {
  return (
    <div className="page-heading-container">
    <PageTitle title={title} />
    {children}
    </div>
     
  );
}

 
