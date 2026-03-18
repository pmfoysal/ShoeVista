import axios from "axios";
import React, { useEffect, useState } from "react";
import HorSlider from "./HorSlider";
import { useNavigate } from "react-router-dom";
import data from "../data/brands.json";

const ShopBy = ({ filter, title }) => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/filter/${filter}`);
        if (isMounted) {
          setProducts(res.data);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          console.error(`Error while fetching products: ${err.message}`);
          setError(err);
          setLoading(false);
        }
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <div className="mt-10 mb-2 text-2xl">{title}</div>
      <div className="overflow-x-auto overflow-y-hidden md:max-w-full scroll-container mb-10 mx-auto relative scroll-container">
        {loading && <p>Loading...</p>}
        {error && <p>Error while fetching: {error.message}</p>}

        {filter !== "bestSellers" && (
          <div className="flex flex-nowrap space-x-4">
            {/* Ensure products is always an array */}
            {(Array.isArray(products) ? products : []).map((elem) => (
              <HorSlider
                product={elem}
                key={elem._id || elem.id} // fallback if _id is missing
                className="inline-block"
                home={true}
              />
            ))}
          </div>
        )}

        {filter === "bestSellers" && (
          <div className="flex flex-wrap justify-center w-full gap-4 ">
            {data.map((elem, id) => (
              <div key={id} className="relative w-[340px] h-[340px]  hover:text-white">
                <div className="absolute w-full flex justify-center items-center top-4  ">
                  <p className="logo font-semibold z-50 ">{elem.name}</p>
                </div>
                <img src={elem.src} alt={elem.name} className="w-full h-full object-cover" />
                <button
                  onClick={() => navigate(elem.to)}
                  className="absolute inset-0 flex items-center justify-center
                               bg-gray-800 text-white opacity-0 hover:opacity-80 transition-opacity duration-200"
                >
                  Explore →
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default ShopBy;
