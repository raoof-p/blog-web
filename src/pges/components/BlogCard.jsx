import React from "react";

export const BlogCard = ({ Blog }) => {
  return (
    <div className="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-base shadow-xs bg-blue-500 hover:bg-blue-200">
      <a href="#">

        <h5 className="mb-2 text-2xl font-semibold tracking-tight text-heading">{Blog.author}</h5>
      </a>
      <p className="mb-3 text-body">{Blog.description}</p>
    </div>
  );
};
