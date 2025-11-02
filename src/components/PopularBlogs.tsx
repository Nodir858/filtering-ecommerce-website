import React from "react";

const PopularBlogs = () => {
  const blogs = [
    {
      title: "My Amazing Blog Title 4",
      author: "Nodir",
      likes: 50,
      comments: 14,
    },
    {
      title: "My Amazing Blog Title 4",
      author: "Akbar",
      likes: 50,
      comments: 14,
    },
    {
      title: "My Amazing Blog Title 4",
      author: "Dilshod",
      likes: 50,
      comments: 14,
    },
  ];

  return (
    <div className="bg-white p-5 mx-5 mt-[5rem] border w-[23rem] rounded">
      <h1 className="font-bold text-xl mb-5">Popular blogs</h1>
      <ul>
        {blogs.map((blog, index) => (
          <li key={index}>
            <p className="font-bold">{blog.title}</p>
            <p className="text-gray-500">Publish by {blog.author}</p>
            <div className="flex justify-between w-[60%] ">
              <span>Com: {blog.comments}</span>
              <span>Like: {blog.likes}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PopularBlogs;
