import React from "react";
import { BsBriefcase, BsDownload, BsChatDots, BsBootstrap, BsCode, BsPatchCheck } from "react-icons/bs";

const items = [
  {
    icon: <BsBriefcase size={48} color="#fff" />,
    title: "Fresh new layout",
    description: "With Bootstrap 5, we've created a fresh new layout for this template!"
  },
  {
    icon: <BsDownload size={48} color="#fff" />,
    title: "Free to download",
    description: "As always, Start Bootstrap has a powerful collectin of free templates."
  },
  {
    icon: <BsChatDots size={48} color="#fff" />,
    title: "Jumbotron hero header",
    description: "The heroic part of this template is the jumbotron hero header!"
  },
  {
    icon: <BsBootstrap size={48} color="#fff" />,
    title: "Feature boxes",
    description: "We've created some custom feature boxes using Bootstrap icons!"
  },
  {
    icon: <BsCode size={48} color="#fff" />,
    title: "Simple clean code",
    description: "We keep our dependencies up to date and squash bugs as they come!"
  },
  {
    icon: <BsPatchCheck size={48} color="#fff" />,
    title: "A name you trust",
    description: "Start Bootstrap has been the leader in free Bootstrap templates since 2013!"
  }
];

const Item = () => {
  return (
    <div className="container d-flex flex-wrap justify-content-center">
      {items.map((item, idx) => (
        <div
          className="card bg-dark text-white m-3 p-4 border-0 d-flex align-items-center"
          style={{ width: "22rem", minHeight: "260px" }}
          key={idx}
        >
          <div className="d-flex justify-content-center mb-3">
            <div
              className="bg-primary rounded-3 d-flex align-items-center justify-content-center"
              style={{ width: 80, height: 80 }}
            >
              {item.icon}
            </div>
          </div>
          <h3 className="fw-bold text-center">{item.title}</h3>
          <p className="text-center">{item.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Item;