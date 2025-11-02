import React, { useEffect, useState } from "react";
import { useFilter } from "./FilterContext";
interface Product {
  category: string;
}

interface FetchResponse {
  products: Product[];
}

function Sidebar() {
  //type annotations
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    keyword,
    setKeyword,
  } = useFilter();
  const [categories, setCategories] = useState<string[]>([]);
  const [keywords] = useState<string[]>([
    "apple",
    "watch",
    "Fashion",
    "trend",
    "shoes",
    "shirt",
  ]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data: FetchResponse = await response.json();
        const uniqueCategories = Array.from(
          new Set(data.products.map((product) => product.category))
        );
        //console.log(uniqueCategories);
        setCategories(uniqueCategories);
      } catch (error) {
        console.error("error fetching products", error);
      }
    };
    fetchCategories();
  }, []);

  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setMinPrice(value ? parseFloat(value) : undefined);
  };

  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setMaxPrice(value ? parseFloat(value) : undefined);
  };

  const handleRadioChangeCategories = (category: string) => {
    setSelectedCategory(category);
  };

  const handleKeywordClick = (keyword: string) => {
    setKeyword(keyword);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setMinPrice(undefined);
    setMaxPrice(undefined);
    setKeyword("");
  };
  return (
    <div className="w-64 p-5 h-screen">
      <h1 className="text-2xl font-bold mb-10 mt-4">React store</h1>
      <section>
        <input
          type="text"
          className="border-2 rounded px-2 sm:mb-0"
          placeholder="search product"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className="flex justify-center items-center">
          <input
            type="text"
            className="border-2 mr-2 px-5 py-3 mb-3 w-full"
            placeholder="Min"
            value={minPrice ?? ""}
            onChange={handleMinPriceChange}
          />
          <input
            type="text"
            className="border-2 mr-2 px-5 py-3 mb-3 w-full"
            placeholder="Max"
            value={maxPrice ?? ""}
            onChange={handleMaxPriceChange}
          />
        </div>
        {/* categories section */}
        <div className="bg-amber-500">
          <h2>Categories</h2>
        </div>
        {categories.map((category, index) => (
          <label key={index} className="block mb-2">
            <input
              type="radio"
              name="category"
              value={category}
              onChange={() => handleRadioChangeCategories(category)}
              className="mr-2"
              checked={selectedCategory == category}
            />
            {category.toUpperCase()}
          </label>
        ))}
        {/* keyword section */}
        <div>
          {keywords.map((keyword, index) => (
            <button
              key={index}
              className="block mb-2 px-4 py-2 w-full text-left border rounded"
              onClick={() => handleKeywordClick(keyword)}
            >
              {keyword.toUpperCase()}
            </button>
          ))}
        </div>
        <button
          onClick={handleResetFilters}
          className="w-full mb-[4rem] py-2 bg-black text-white rounded mt-5"
        >
          Reset filters
        </button>
      </section>
    </div>
  );
}

export default Sidebar;
