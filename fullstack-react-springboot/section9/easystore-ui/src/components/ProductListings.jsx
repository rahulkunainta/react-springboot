import React from "react";
import { useState, useMemo } from "react";
import ProductCard from "./ProductCard";
import DropDown from "./DropDown";
import SearchBox from "./SearchBox";

const sortList = ["Popularity", "Price: Low to high", "Price: High to low"];

export default function ProductListings({ products }) {
  const [SearchText, setSearchText] = useState("");
  const [selectedSort, setSelectedSort] = useState("Popularity");

  const filteredAndSortedProducts = useMemo(() => {
    if (!Array.isArray(products)) {
      return [];
    }

    let filteredProducts = products.filter(
      (product) =>
        product.name.toLowerCase().includes(SearchText.toLowerCase()) ||
        product.description.toLowerCase().includes(SearchText.toLowerCase()),
    );

    return filteredProducts.slice().sort((a, b) => {
      switch (selectedSort) {
        case "Price: Low to high":
          return parseFloat(a.price) - parseFloat(b.price);
        case "Price: High to low":
          return (a, b) => parseFloat(b.price) - parseFloat(a.price);
        case "Popularity":
        default:
          return parseInt(b.popularity) - parseInt(a.popularity);
      }
    });
  }, [products, SearchText, selectedSort]);

  function handleSearchChange(inputSearch) {
    setSearchText(inputSearch);
  }

  function handleSortChange(sortType) {
    setSelectedSort(sortType);
  }

  // let filteredAndSortedProducts = Array.isArray(products)
  //   ? products.filter(
  //       (product) =>
  //         product.name.toLowerCase().includes(SearchText.toLowerCase()) ||
  //         product.description.toLowerCase().includes(SearchText.toLowerCase()),
  //     )
  //   : [];

  // switch (selectedSort) {
  //   case "Price: Low to high":
  //     filteredAndSortedProducts = filteredAndProducts.sort(
  //       (a, b) => parseFloat(a.price) - parseFloat(b.price),
  //     );
  //     break;
  //   case "Price: High to low":
  //     filteredAndSortedProducts = filteredAndProducts.sort(
  //       (a, b) => parseFloat(b.price) - parseFloat(a.price),
  //     );
  //     break;
  //   case "Popularity":
  //   default:
  //     filteredAndSortedProducts = filteredAndProducts.sort(
  //       (a, b) => parseInt(b.popularity) - parseInt(a.popularity),
  //     );
  //     break;
  // }

  return (
    <div className="max-w-[1152px] mx-auto ">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-12">
        <SearchBox
          label="Search"
          placeholder="Search products..."
          value={SearchText}
          handleSearch={(value) => handleSearchChange(value)}
        />
        <DropDown
          label="Sort By"
          options={sortList}
          value={selectedSort}
          handleSort={(value) => handleSortChange(value)}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-8 gap-x-6 py-12">
        {filteredAndSortedProducts.length > 0 ? (
          filteredAndSortedProducts.map((product) => (
            <ProductCard key={product.productId} product={product} />
          ))
        ) : (
          <p className="col-span-full text-center font-prmary font-bold text-lg text-primary">
            No products found
          </p>
        )}
      </div>
    </div>
  );
}
